/* ================================================================
   NEXORA — State Management (Store)
   LocalStorage-powered state for cart, wishlist, auth, orders
   ================================================================ */

const Store = (() => {
  const KEYS = {
    CART: 'nexora_cart',
    WISHLIST: 'nexora_wishlist',
    USER: 'nexora_user',
    ORDERS: 'nexora_orders',
    ADDRESSES: 'nexora_addresses',
    COUPON: 'nexora_coupon'
  };

  const listeners = {};

  // ---- Core helpers ----
  function get(key) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : null;
    } catch { return null; }
  }

  function set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      emit(key, value);
    } catch (e) {
      console.warn('Store: Unable to save', e);
    }
  }

  function remove(key) {
    localStorage.removeItem(key);
    emit(key, null);
  }

  // ---- Event System ----
  function on(event, callback) {
    if (!listeners[event]) listeners[event] = [];
    listeners[event].push(callback);
    return () => {
      listeners[event] = listeners[event].filter(cb => cb !== callback);
    };
  }

  function emit(event, data) {
    if (listeners[event]) {
      listeners[event].forEach(cb => cb(data));
    }
    // Also emit a generic change event
    if (listeners['change']) {
      listeners['change'].forEach(cb => cb({ key: event, data }));
    }
  }

  // ---- Cart ----
  function getCart() {
    return get(KEYS.CART) || [];
  }

  function addToCart(productId, quantity = 1, size = '', color = '') {
    const cart = getCart();
    const existing = cart.find(item =>
      item.productId === productId && item.size === size && item.color === color
    );

    if (existing) {
      existing.quantity += quantity;
    } else {
      cart.push({ productId, quantity, size, color, addedAt: Date.now() });
    }

    set(KEYS.CART, cart);
    return cart;
  }

  function removeFromCart(productId, size = '', color = '') {
    let cart = getCart();
    cart = cart.filter(item =>
      !(item.productId === productId && item.size === size && item.color === color)
    );
    set(KEYS.CART, cart);
    return cart;
  }

  function updateCartQuantity(productId, quantity, size = '', color = '') {
    const cart = getCart();
    const item = cart.find(i =>
      i.productId === productId && i.size === size && i.color === color
    );
    if (item) {
      item.quantity = Math.max(1, quantity);
      set(KEYS.CART, cart);
    }
    return cart;
  }

  function clearCart() {
    set(KEYS.CART, []);
  }

  function getCartCount() {
    return getCart().reduce((sum, item) => sum + item.quantity, 0);
  }

  function getCartTotal() {
    const cart = getCart();
    return cart.reduce((sum, item) => {
      const product = getProductById(item.productId);
      if (!product) return sum;
      return sum + (product.price * item.quantity);
    }, 0);
  }

  function getCartItems() {
    return getCart().map(item => {
      const product = getProductById(item.productId);
      return { ...item, product };
    }).filter(item => item.product);
  }

  // ---- Wishlist ----
  function getWishlist() {
    return get(KEYS.WISHLIST) || [];
  }

  function toggleWishlist(productId) {
    let wishlist = getWishlist();
    const index = wishlist.indexOf(productId);
    if (index > -1) {
      wishlist.splice(index, 1);
    } else {
      wishlist.push(productId);
    }
    set(KEYS.WISHLIST, wishlist);
    return wishlist;
  }

  function isInWishlist(productId) {
    return getWishlist().includes(productId);
  }

  function getWishlistItems() {
    return getWishlist().map(id => getProductById(id)).filter(Boolean);
  }

  function getWishlistCount() {
    return getWishlist().length;
  }

  // ---- Auth ----
  function getUser() {
    return get(KEYS.USER);
  }

  function login(email, password) {
    // Simulated authentication
    const user = {
      id: 'usr_' + Date.now(),
      email,
      name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      joinedAt: Date.now()
    };
    set(KEYS.USER, user);
    return user;
  }

  function register(name, email, password) {
    const user = {
      id: 'usr_' + Date.now(),
      email,
      name,
      joinedAt: Date.now()
    };
    set(KEYS.USER, user);
    return user;
  }

  function logout() {
    remove(KEYS.USER);
  }

  function isLoggedIn() {
    return !!getUser();
  }

  // ---- Orders ----
  function getOrders() {
    return get(KEYS.ORDERS) || [];
  }

  function createOrder(shippingInfo, paymentInfo) {
    const orders = getOrders();
    const cart = getCartItems();
    const subtotal = getCartTotal();
    const coupon = getAppliedCoupon();
    let discount = 0;
    
    // Shipping: Free shipping above ₹8,000, else ₹150
    let shipping = subtotal >= 8000 ? 0 : 150;

    if (coupon) {
      discount = calculateDiscount(coupon, subtotal);
      if (coupon.type === 'freeshipping') shipping = 0;
    }

    const finalAmount = subtotal - discount;
    // Calculate GST (18% inclusive in India: GST = finalAmount * 18 / 118)
    const gstTotal = Math.round(finalAmount * 18 / 118);
    const isKarnataka = (shippingInfo.state || '').toLowerCase().includes('karnataka');
    const cgst = isKarnataka ? Math.round(gstTotal / 2) : 0;
    const sgst = isKarnataka ? Math.round(gstTotal / 2) : 0;
    const igst = !isKarnataka ? gstTotal : 0;

    // Pick dynamic shipping partner based on state/pincode
    const partners = ['Delhivery', 'Blue Dart', 'DTDC', 'Xpressbees', 'Ekart'];
    const shippingPartner = shippingInfo.zip.charAt(0) === '5' ? 'Delhivery' : partners[Math.floor(Math.random() * partners.length)];
    const estDelivery = Utils.getShippingEstimate(shippingInfo.zip, shippingPartner);

    const order = {
      id: 'NXR-' + String(Date.now()).slice(-8),
      items: cart.map(item => ({
        productId: item.productId,
        name: item.product.name,
        price: item.product.price,
        quantity: item.quantity,
        size: item.size,
        color: item.color,
        hsn: item.product.hsn || '6101',
        image: (() => {
          let img = item.product.images[0];
          if (item.color && item.product.colors) {
            const variant = item.product.colors.find(c => c.name === item.color);
            if (variant && variant.images) {
              img = variant.images[0];
            }
          }
          return img;
        })()
      })),
      subtotal,
      discount,
      shipping,
      gst: {
        total: gstTotal,
        cgst,
        sgst,
        igst,
        isLocal: isKarnataka
      },
      total: finalAmount + shipping,
      coupon: coupon ? coupon.code : null,
      shippingInfo,
      shippingPartner,
      paymentInfo: { 
        type: paymentInfo.method || 'UPI',
        last4: paymentInfo.cardNumber ? paymentInfo.cardNumber.slice(-4) : null,
        upiId: paymentInfo.upiId || null
      },
      status: 'processing',
      createdAt: Date.now(),
      estimatedDelivery: estDelivery
    };

    orders.unshift(order);
    set(KEYS.ORDERS, orders);
    clearCart();
    removeCoupon();
    return order;
  }

  function getOrderById(orderId) {
    return getOrders().find(o => o.id === orderId);
  }

  // ---- Coupon ----
  function getAppliedCoupon() {
    return get(KEYS.COUPON);
  }

  function applyCoupon(code) {
    const subtotal = getCartTotal();
    const result = validateCoupon(code, subtotal);
    if (result.valid) {
      set(KEYS.COUPON, result.coupon);
    }
    return result;
  }

  function removeCoupon() {
    remove(KEYS.COUPON);
  }

  // ---- Addresses ----
  function getAddresses() {
    return get(KEYS.ADDRESSES) || [];
  }

  function saveAddress(address) {
    const addresses = getAddresses();
    address.id = 'addr_' + Date.now();
    addresses.push(address);
    set(KEYS.ADDRESSES, addresses);
    return addresses;
  }

  function removeAddress(addressId) {
    let addresses = getAddresses();
    addresses = addresses.filter(a => a.id !== addressId);
    set(KEYS.ADDRESSES, addresses);
    return addresses;
  }

  // Seed data if empty
  (function seed() {
    if (!localStorage.getItem(KEYS.ORDERS)) {
      const mockOrders = [
        {
          id: 'NXR-837482',
          items: [
            {
              productId: 'nxr-001',
              name: 'Kaze Low-Top Sneakers',
              price: 11999,
              quantity: 1,
              size: 'UK 8',
              color: 'White',
              hsn: '6403',
              image: 'images/products/sneakers-white.png'
            },
            {
              productId: 'nxr-005',
              name: 'Riku Structured Cap',
              price: 3499,
              quantity: 1,
              size: 'One Size',
              color: 'Black',
              hsn: '6505',
              image: 'images/products/cap-black.png'
            }
          ],
          subtotal: 15498,
          discount: 1000,
          shipping: 0,
          gst: {
            total: 2212,
            cgst: 0,
            sgst: 0,
            igst: 2212,
            isLocal: false
          },
          total: 14498,
          coupon: 'NEXORA1000',
          shippingInfo: {
            name: 'Rajesh Kumar',
            firstName: 'Rajesh',
            lastName: 'Kumar',
            email: 'rajesh@gmail.com',
            phone: '9845012345',
            address: '42, 10th Cross, Indiranagar',
            landmark: 'Near Metro Station',
            city: 'Bengaluru',
            district: 'Bengaluru Urban',
            state: 'Karnataka',
            zip: '560038',
            gstin: '29AAAAA1111A1Z0'
          },
          shippingPartner: 'Delhivery',
          paymentInfo: {
            type: 'UPI',
            upiId: 'rajesh@okaxis'
          },
          status: 'delivered',
          createdAt: Date.now() - 3 * 24 * 60 * 60 * 1000, // 3 days ago
          estimatedDelivery: 'Delivered on ' + new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toLocaleDateString('en-IN')
        },
        {
          id: 'NXR-294719',
          items: [
            {
              productId: 'nxr-002',
              name: 'Shadow Bomber Jacket',
              price: 24999,
              quantity: 1,
              size: 'L',
              color: 'Black',
              hsn: '6101',
              image: 'images/products/jacket-black.png'
            }
          ],
          subtotal: 24999,
          discount: 3000,
          shipping: 0,
          gst: {
            total: 3356,
            cgst: 1678,
            sgst: 1678,
            igst: 0,
            isLocal: true
          },
          total: 21999,
          coupon: 'FESTIVE3000',
          shippingInfo: {
            name: 'Priya Sharma',
            firstName: 'Priya',
            lastName: 'Sharma',
            email: 'priya@outlook.com',
            phone: '9810098765',
            address: 'A-204, Oberoi Springs, Andheri West',
            landmark: 'Opposite Fame Adlabs',
            city: 'Mumbai',
            district: 'Mumbai Suburban',
            state: 'Maharashtra',
            zip: '400053'
          },
          shippingPartner: 'Blue Dart',
          paymentInfo: {
            type: 'CARD',
            last4: '4321'
          },
          status: 'shipped',
          createdAt: Date.now() - 1 * 24 * 60 * 60 * 1000, // 1 day ago
          estimatedDelivery: '2 business days'
        }
      ];
      localStorage.setItem(KEYS.ORDERS, JSON.stringify(mockOrders));
    }

    if (!localStorage.getItem(KEYS.USER)) {
      const mockUser = {
        id: 'usr_rajesh',
        email: 'rajesh@gmail.com',
        name: 'Rajesh Kumar',
        joinedAt: Date.now() - 30 * 24 * 60 * 60 * 1000 // 30 days ago
      };
      localStorage.setItem(KEYS.USER, JSON.stringify(mockUser));
    }
  })();

  // Public API
  return {
    on,
    KEYS,
    // Cart
    getCart, addToCart, removeFromCart, updateCartQuantity, clearCart,
    getCartCount, getCartTotal, getCartItems,
    // Wishlist
    getWishlist, toggleWishlist, isInWishlist, getWishlistItems, getWishlistCount,
    // Auth
    getUser, login, register, logout, isLoggedIn,
    // Orders
    getOrders, createOrder, getOrderById,
    // Coupon
    getAppliedCoupon, applyCoupon, removeCoupon,
    // Addresses
    getAddresses, saveAddress, removeAddress
  };
})();
