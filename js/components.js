/* ================================================================
   NEXORA — Component Renderers
   Dynamic HTML rendering for reusable UI pieces
   ================================================================ */

const Components = (() => {

  // ---- Product Card ----
  function renderProductCard(product, options = {}) {
    const { index = 0, showQuickView = true } = options;
    const isWishlisted = Store.isInWishlist(product.id);
    const hasSale = product.originalPrice && product.originalPrice > product.price;
    const discount = hasSale ? Math.round((1 - product.price / product.originalPrice) * 100) : 0;

    // Hover secondary image fallback
    let hoverImg = product.images[1] || product.images[0];
    if (product.images.length === 1) {
      if (product.category === 'Sneakers') hoverImg = 'images/products/sneakers-black.png';
      else if (product.category === 'Jackets') hoverImg = 'images/products/jacket-black.png';
      else if (product.category === 'Bags') hoverImg = 'images/products/bag-leather.png';
      else if (product.category === 'Accessories') hoverImg = 'images/products/watch-minimal.png';
    }

    const isLowStock = product.stock < 15;
    const stockText = isLowStock ? 'Low Stock' : 'In Stock';
    const stockClass = isLowStock ? 'product-card__stock--low' : 'product-card__stock--in';

    return `
      <div class="product-card reveal stagger-${(index % 8) + 1}" data-product-id="${product.id}">
        <div class="product-card__image">
          <a href="product.html?id=${product.id}">
            <img src="${product.images[0]}" alt="${product.name}" class="product-card__img-main" loading="lazy">
            <img src="${hoverImg}" alt="${product.name} hover view" class="product-card__img-hover" loading="lazy">
          </a>
          <div class="product-card__badges">
            ${product.tags.includes('new') ? '<span class="badge badge--new">New</span>' : ''}
            ${product.tags.includes('sale') || hasSale ? `<span class="badge badge--sale">-${discount || 'Sale'}%</span>` : ''}
          </div>
          <button class="product-card__wishlist ${isWishlisted ? 'active' : ''}" 
                  onclick="handleWishlistToggle('${product.id}', this); event.stopPropagation();" 
                  aria-label="${isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}">
            ${isWishlisted ? Utils.Icons.heartFilled : Utils.Icons.heart}
          </button>
          ${showQuickView ? `
          <div class="product-card__actions">
            <button class="product-card__quick-view" onclick="openQuickView('${product.id}'); event.stopPropagation();">Quick View</button>
            <button class="product-card__add-cart" onclick="handleQuickAddToCart('${product.id}'); event.stopPropagation();">Add to Cart</button>
          </div>
          ` : ''}
        </div>
        <div class="product-card__info">
          <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:var(--space-1);">
            <span class="product-card__brand" style="font-size:var(--text-xs); font-weight:var(--weight-bold); text-transform:uppercase; letter-spacing:var(--tracking-wider); color:var(--color-accent);">${product.brand}</span>
            <span class="product-card__category" style="font-size:10px; color:var(--color-text-tertiary); text-transform:uppercase; letter-spacing:var(--tracking-wide); margin:0;">${product.category}</span>
          </div>
          <h3 class="product-card__name" style="margin-top:0;">
            <a href="product.html?id=${product.id}">${product.name}</a>
          </h3>
          
          <div class="product-card__meta-row">
            <span class="product-card__material">${product.material || 'Japanese Cotton'}</span>
            <span class="product-card__stock ${stockClass}">${stockText}</span>
          </div>

          <div class="product-card__swatches">
            ${product.colors.map((c, i) => `
              <span class="product-card__swatch ${i === 0 ? 'active' : ''}" 
                    style="background-color: ${c.hex};" 
                    title="${c.name}" 
                    data-image="${c.images[0]}"
                    onclick="const card = this.closest('.product-card'); if (card) { const img = card.querySelector('.product-card__img-main'); if (img) img.src = '${c.images[0]}'; card.querySelectorAll('.product-card__swatch').forEach(sw => sw.classList.remove('active')); this.classList.add('active'); } applyColorTheme('${c.name}'); event.stopPropagation();"></span>
            `).join('')}
          </div>

          <div class="product-card__sizes">
            ${product.sizes.slice(0, 3).map(s => `
              <span class="product-card__size">${s}</span>
            `).join('')}
            ${product.sizes.length > 3 ? `<span class="product-card__size">+${product.sizes.length - 3}</span>` : ''}
          </div>

          <div class="product-card__rating">
            <div class="product-card__stars">${Utils.renderStars(product.rating)}</div>
            <span class="product-card__rating-count">(${product.reviewCount})</span>
          </div>
          <div class="product-card__price">
            <span class="product-card__price-current">${Utils.formatPrice(product.price)}</span>
            ${product.originalPrice ? `<span class="product-card__price-original">${Utils.formatPrice(product.originalPrice)}</span>` : ''}
            ${hasSale ? `<span class="product-card__price-discount">-${discount}%</span>` : ''}
          </div>
        </div>
      </div>
    `;
  }

  // ---- Collection Card ----
  function renderCollectionCard(collection, index = 0) {
    return `
      <a href="shop.html?category=${collection.slug}" class="collection-card reveal stagger-${(index % 6) + 1}">
        <img class="collection-card__image" src="${collection.image}" alt="${collection.name}" loading="lazy">
        <div class="collection-card__overlay">
          <h3 class="collection-card__title">${collection.name}</h3>
          <span class="collection-card__count">${collection.count} ${collection.count === 1 ? 'Product' : 'Products'}</span>
        </div>
        <div class="collection-card__arrow">
          ${Utils.Icons.arrowRight}
        </div>
      </a>
    `;
  }

  // ---- Cart Item (Drawer) ----
  function renderCartDrawerItem(item) {
    const product = item.product;
    if (!product) return '';

    // Find color-specific image
    let itemImg = product.images[0];
    if (item.color && product.colors) {
      const variant = product.colors.find(c => c.name === item.color);
      if (variant && variant.images) {
        itemImg = variant.images[0];
      }
    }

    return `
      <div class="cart-item" data-product-id="${item.productId}" data-size="${item.size}" data-color="${item.color}">
        <div class="cart-item__image">
          <img src="${itemImg}" alt="${product.name}">
        </div>
        <div class="cart-item__details">
          <div class="cart-item__name">${product.name}</div>
          <div class="cart-item__variant">${item.size ? `Size: ${item.size}` : ''}${item.size && item.color ? ' / ' : ''}${item.color ? `Color: ${item.color}` : ''}</div>
          <div class="cart-item__bottom">
            <div class="quantity-selector">
              <button class="quantity-selector__btn" onclick="updateDrawerCartQty('${item.productId}', ${item.quantity - 1}, '${item.size}', '${item.color}')" ${item.quantity <= 1 ? 'disabled' : ''}>
                ${Utils.Icons.minus}
              </button>
              <span class="quantity-selector__value">${item.quantity}</span>
              <button class="quantity-selector__btn" onclick="updateDrawerCartQty('${item.productId}', ${item.quantity + 1}, '${item.size}', '${item.color}')">
                ${Utils.Icons.plus}
              </button>
            </div>
            <span class="cart-item__price">${Utils.formatPrice(product.price * item.quantity)}</span>
          </div>
          <button class="cart-item__remove" onclick="removeDrawerCartItem('${item.productId}', '${item.size}', '${item.color}')">Remove</button>
        </div>
      </div>
    `;
  }

  // ---- Toast ----
  function showToast(message, type = 'success', duration = 3000) {
    const container = document.getElementById('toast-container') || createToastContainer();
    const icons = {
      success: Utils.Icons.check,
      error: Utils.Icons.close,
      info: Utils.Icons.info,
      warning: Utils.Icons.info
    };

    const toastId = Utils.generateId('toast-');
    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.id = toastId;
    toast.innerHTML = `
      <span class="toast__icon">${icons[type]}</span>
      <div class="toast__content">
        <div class="toast__message">${message}</div>
      </div>
      <button class="toast__close" onclick="removeToast('${toastId}')">${Utils.Icons.close}</button>
    `;

    container.appendChild(toast);

    setTimeout(() => removeToast(toastId), duration);
  }

  function createToastContainer() {
    const container = document.createElement('div');
    container.id = 'toast-container';
    container.className = 'toast-container';
    document.body.appendChild(container);
    return container;
  }

  // ---- Navigation ----
  function renderNav() {
    const cartCount = Store.getCartCount();
    const wishlistCount = Store.getWishlistCount();
    const isLoggedIn = Store.isLoggedIn();

    return `
      <div class="announcement-bar" id="announcement-bar">
        <div class="announcement-bar__track">
          <span class="announcement-bar__item">Free Shipping on Orders Over ₹8,000</span>
          <span class="announcement-bar__divider"></span>
          <span class="announcement-bar__item">Festive Season Drop Now Live</span>
          <span class="announcement-bar__divider"></span>
          <span class="announcement-bar__item">Easy 30-Day Domestic Returns</span>
          <span class="announcement-bar__divider"></span>
          <span class="announcement-bar__item">Free Shipping on Orders Over ₹8,000</span>
          <span class="announcement-bar__divider"></span>
          <span class="announcement-bar__item">Festive Season Drop Now Live</span>
          <span class="announcement-bar__divider"></span>
          <span class="announcement-bar__item">Easy 30-Day Domestic Returns</span>
          <span class="announcement-bar__divider"></span>
        </div>
        <button class="announcement-bar__close" onclick="dismissAnnouncement()" aria-label="Close announcement">
          ${Utils.Icons.close}
        </button>
      </div>
      <nav class="nav" id="main-nav">
        <div class="nav__container">
          <div class="nav__left">
            <button class="nav__mobile-toggle" id="mobile-toggle" onclick="toggleMobileMenu()" aria-label="Toggle menu">
              <div class="nav__hamburger">
                <span></span>
                <span></span>
                <span></span>
              </div>
            </button>
            <a href="index.html" class="nav__logo">NEXORA</a>
            <div class="nav__links">
              <div class="nav__link-wrapper">
                <a href="shop.html" class="nav__link">Shop All</a>
              </div>
              <div class="nav__link-wrapper" data-mega="sneakers">
                <a href="shop.html?category=sneakers" class="nav__link">Sneakers</a>
              </div>
              <div class="nav__link-wrapper" data-mega="jackets">
                <a href="shop.html?category=jackets" class="nav__link">Jackets</a>
              </div>
              <div class="nav__link-wrapper" data-mega="tops">
                <a href="shop.html?category=tops" class="nav__link">Tops</a>
              </div>
              <div class="nav__link-wrapper" data-mega="bags">
                <a href="shop.html?category=bags" class="nav__link">Bags</a>
              </div>
              <div class="nav__link-wrapper" data-mega="accessories">
                <a href="shop.html?category=accessories" class="nav__link">Accessories</a>
              </div>
            </div>
          </div>
          <div class="nav__right">
            <button class="nav__action" onclick="openSearch()" aria-label="Search" id="nav-search-btn">
              ${Utils.Icons.search}
            </button>
            <a href="wishlist.html" class="nav__action" aria-label="Wishlist">
              ${Utils.Icons.heart}
              ${wishlistCount > 0 ? `<span class="nav__badge badge-animate">${wishlistCount}</span>` : ''}
            </a>
            <button class="nav__action" onclick="openCartDrawer()" aria-label="Cart" id="nav-cart-btn">
              ${Utils.Icons.cart}
              ${cartCount > 0 ? `<span class="nav__badge badge-animate">${cartCount}</span>` : ''}
            </button>
            <a href="account.html" class="nav__action" aria-label="${isLoggedIn ? 'Account' : 'Login'}">
              ${Utils.Icons.user}
            </a>
          </div>
        </div>
        <!-- Mega Menu Dropdown -->
        <div class="mega-menu" id="mega-menu">
          <div class="mega-menu__container" id="mega-menu-content"></div>
        </div>
      </nav>

      <!-- Mobile Menu -->
      <div class="mobile-menu" id="mobile-menu">
        <div class="mobile-menu__links">
          <a href="shop.html" class="mobile-menu__link">Shop All</a>
          <a href="shop.html?category=sneakers" class="mobile-menu__link">Sneakers</a>
          <a href="shop.html?category=jackets" class="mobile-menu__link">Jackets</a>
          <a href="shop.html?category=tops" class="mobile-menu__link">Tops</a>
          <a href="shop.html?category=bottoms" class="mobile-menu__link">Bottoms</a>
          <a href="shop.html?category=bags" class="mobile-menu__link">Bags</a>
          <a href="shop.html?category=accessories" class="mobile-menu__link">Accessories</a>
          <a href="shop.html?tag=new" class="mobile-menu__link">New Arrivals</a>
          <a href="shop.html?tag=sale" class="mobile-menu__link">Sale</a>
        </div>
        <div class="mobile-menu__footer">
          <div class="mobile-menu__footer-links">
            <a href="account.html" class="mobile-menu__footer-link">${isLoggedIn ? 'My Account' : 'Sign In'}</a>
            <a href="orders.html" class="mobile-menu__footer-link">Orders</a>
            <a href="wishlist.html" class="mobile-menu__footer-link">Wishlist (${wishlistCount})</a>
          </div>
        </div>
      </div>

      <!-- Search Overlay -->
      <div class="search-overlay" id="search-overlay">
        <button class="search-overlay__close" onclick="closeSearch()" aria-label="Close search">
          ${Utils.Icons.close}
        </button>
        <div class="search-overlay__inner">
          <div class="search-overlay__input-wrap">
            <input type="text" class="search-overlay__input" id="search-input" placeholder="Search products..." oninput="handleSearch(this.value)" autocomplete="off">
          </div>
          <div id="search-results" class="search-overlay__results"></div>
          <div id="search-trending" class="search-overlay__trending">
            <div class="search-overlay__section-title">Trending</div>
            <div style="display:flex; flex-wrap:wrap; gap:8px;">
              <span class="tag cursor-pointer" onclick="handleSearchTag('Sneakers')">Sneakers</span>
              <span class="tag cursor-pointer" onclick="handleSearchTag('Jackets')">Jackets</span>
              <span class="tag cursor-pointer" onclick="handleSearchTag('New Arrivals')">New Arrivals</span>
              <span class="tag cursor-pointer" onclick="handleSearchTag('Sale')">Sale</span>
            </div>
          </div>
        </div>
      </div>

      <!-- Cart Drawer -->
      <div class="overlay" id="cart-overlay" onclick="closeCartDrawer()"></div>
      <div class="drawer" id="cart-drawer">
        <div class="drawer__header">
          <h2 class="drawer__title">Your Cart (${cartCount})</h2>
          <button class="drawer__close" onclick="closeCartDrawer()" aria-label="Close cart">${Utils.Icons.close}</button>
        </div>
        <div class="drawer__body" id="cart-drawer-items">
          ${cartCount === 0 ? `
            <div class="empty-state">
              <div class="empty-state__icon">${Utils.Icons.cart}</div>
              <h3 class="empty-state__title">Your cart is empty</h3>
              <p class="empty-state__description">Explore our collection and add your favorites.</p>
              <a href="shop.html" class="btn btn--primary" onclick="closeCartDrawer()">Shop Now</a>
            </div>
          ` : Store.getCartItems().map(item => renderCartDrawerItem(item)).join('')}
        </div>
        ${cartCount > 0 ? `
        <div class="drawer__footer">
          <div class="order-summary__row order-summary__row--total" style="margin:0 0 16px 0; padding-top:0; border:none;">
            <span>Subtotal</span>
            <span>${Utils.formatPrice(Store.getCartTotal())}</span>
          </div>
          <a href="cart.html" class="btn btn--secondary btn--full" style="margin-bottom:8px;" onclick="closeCartDrawer()">View Cart</a>
          <a href="checkout.html" class="btn btn--primary btn--full" onclick="closeCartDrawer()">Checkout</a>
        </div>
        ` : ''}
      </div>

      <!-- Quick View Modal -->
      <div class="overlay" id="quickview-overlay" onclick="closeQuickView()"></div>
      <div class="modal" id="quickview-modal" style="max-width:800px;">
        <button class="modal__close" onclick="closeQuickView()">${Utils.Icons.close}</button>
        <div id="quickview-content"></div>
      </div>
    `;
  }

  // ---- Footer ----
  function renderFooter() {
    return `
      <section class="newsletter">
        <div class="container">
          <div class="newsletter__inner reveal">
            <div class="newsletter__eyebrow">Join the Movement</div>
            <h2 class="newsletter__title">Stay in the Loop</h2>
            <p class="newsletter__subtitle">Subscribe for early access to new drops, exclusive offers, and stories from the world of NEXORA.</p>
            <form class="newsletter__form" onsubmit="handleNewsletter(event)">
              <input type="email" class="newsletter__input" placeholder="Enter your email" required id="newsletter-email">
              <button type="submit" class="btn btn--primary">Subscribe</button>
            </form>
            <p class="newsletter__success" id="newsletter-success">Thank you for subscribing! Welcome to NEXORA.</p>
          </div>
        </div>
      </section>
      <footer class="footer">
        <div class="container">
          <div class="footer__top">
            <div class="footer__brand">
              <a href="index.html" class="footer__logo">NEXORA</a>
              <p class="footer__description">Redefining modern luxury through clean design, premium materials, and Japanese-inspired minimalism. Every piece is crafted to endure.</p>
              <div class="footer__social">
                <a href="#" class="footer__social-link" aria-label="Instagram">${Utils.Icons.instagram}</a>
                <a href="#" class="footer__social-link" aria-label="Twitter">${Utils.Icons.twitter}</a>
                <a href="#" class="footer__social-link" aria-label="Facebook">${Utils.Icons.facebook}</a>
              </div>
            </div>
            <div>
              <h4 class="footer__column-title">Shop</h4>
              <div class="footer__links">
                <a href="shop.html?tag=new" class="footer__link">New Arrivals</a>
                <a href="shop.html?category=sneakers" class="footer__link">Sneakers</a>
                <a href="shop.html?category=jackets" class="footer__link">Jackets</a>
                <a href="shop.html?category=bottoms" class="footer__link">Bottoms</a>
                <a href="shop.html?tag=sale" class="footer__link">Sale</a>
              </div>
            </div>
            <div>
              <h4 class="footer__column-title">Company</h4>
              <div class="footer__links">
                <a href="#" class="footer__link">About Us</a>
                <a href="#" class="footer__link">Careers</a>
                <a href="#" class="footer__link">Blog</a>
                <a href="#" class="footer__link">Store Locator</a>
              </div>
            </div>
            <div>
              <h4 class="footer__column-title">Support</h4>
              <div class="footer__links">
                <span class="footer__link" style="color:var(--color-white); font-weight:var(--weight-semibold);">Call: 1800-309-8474</span>
                <span class="footer__link" style="font-size:var(--text-xs); line-height:1.4;">9:00 AM - 6:00 PM IST<br>Monday to Saturday</span>
                <a href="mailto:support@nexora.in" class="footer__link" style="text-decoration:underline;">support@nexora.in</a>
                <a href="#" class="footer__link">Shipping & Returns FAQ</a>
                <a href="#" class="footer__link">Size Guide (UK/India)</a>
              </div>
            </div>
          </div>
          <div class="footer__bottom">
            <span class="footer__copyright">&copy; ${new Date().getFullYear()} NEXORA. All rights reserved.</span>
            <div class="footer__payment">
              <span class="footer__payment-icon">VISA</span>
              <span class="footer__payment-icon">MC</span>
              <span class="footer__payment-icon">AMEX</span>
              <span class="footer__payment-icon">PP</span>
              <span class="footer__payment-icon">GPay</span>
            </div>
            <div class="footer__bottom-links">
              <a href="#" class="footer__bottom-link">Privacy Policy</a>
              <a href="#" class="footer__bottom-link">Terms of Service</a>
              <a href="#" class="footer__bottom-link">Cookie Policy</a>
            </div>
          </div>
        </div>
      </footer>
    `;
  }

  return {
    renderProductCard,
    renderCollectionCard,
    renderCartDrawerItem,
    showToast,
    renderNav,
    renderFooter
  };
})();
