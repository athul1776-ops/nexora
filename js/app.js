/* ================================================================
   NEXORA — App Initialization
   Navigation, search, cart drawer, wishlist handlers, scroll
   ================================================================ */

// ---- DOM Ready ----
document.addEventListener('DOMContentLoaded', () => {
  initPreloader();
  initNav();
  initScrollReveal();
  initRipple();
  initStickyNav();
  initThreeDHero();
  initDynamicColors();
  initMegaMenuHover();
});

// ---- Navigation Injection ----
function initNav() {
  const navContainer = document.getElementById('nav-container');
  const footerContainer = document.getElementById('footer-container');
  if (navContainer) navContainer.innerHTML = Components.renderNav();
  if (footerContainer) footerContainer.innerHTML = Components.renderFooter();
}

function refreshNav() {
  initNav();
}

// ---- Sticky Nav ----
function initStickyNav() {
  const nav = document.getElementById('main-nav');
  if (!nav) return;

  window.addEventListener('scroll', Utils.throttle(() => {
    if (window.scrollY > 50) {
      nav.classList.add('scrolled');
    } else {
      nav.classList.remove('scrolled');
    }
  }, 50));
}

// ---- Announcement Bar ----
function dismissAnnouncement() {
  const bar = document.getElementById('announcement-bar');
  if (bar) {
    bar.style.transition = 'all 0.3s ease';
    bar.style.maxHeight = '0';
    bar.style.overflow = 'hidden';
    bar.style.padding = '0';
    setTimeout(() => bar.classList.add('hidden'), 300);
  }
}

// ---- Mobile Menu ----
function toggleMobileMenu() {
  const toggle = document.getElementById('mobile-toggle');
  const menu = document.getElementById('mobile-menu');
  const body = document.body;

  if (toggle && menu) {
    toggle.classList.toggle('active');
    menu.classList.toggle('active');
    body.classList.toggle('no-scroll');
  }
}

// ---- Search ----
function openSearch() {
  const overlay = document.getElementById('search-overlay');
  const input = document.getElementById('search-input');
  if (overlay) {
    overlay.classList.add('active');
    document.body.classList.add('no-scroll');
    setTimeout(() => input && input.focus(), 100);
  }
}

function closeSearch() {
  const overlay = document.getElementById('search-overlay');
  if (overlay) {
    overlay.classList.remove('active');
    document.body.classList.remove('no-scroll');
  }
}

const handleSearch = Utils.debounce((query) => {
  const resultsContainer = document.getElementById('search-results');
  const trendingContainer = document.getElementById('search-trending');
  if (!resultsContainer) return;

  if (query.length < 2) {
    resultsContainer.innerHTML = '';
    if (trendingContainer) trendingContainer.style.display = '';
    return;
  }

  if (trendingContainer) trendingContainer.style.display = 'none';
  const results = searchProducts(query);

  if (results.length === 0) {
    resultsContainer.innerHTML = `<div class="empty-state" style="padding:32px 0;"><p class="text-secondary">No products found for "${Utils.escapeHtml(query)}"</p></div>`;
    return;
  }

  resultsContainer.innerHTML = results.slice(0, 6).map(product => `
    <a href="product.html?id=${product.id}" class="cart-item" style="text-decoration:none; cursor:pointer;" onclick="closeSearch()">
      <div class="cart-item__image">
        <img src="${product.images[0]}" alt="${product.name}">
      </div>
      <div class="cart-item__details">
        <div class="cart-item__name">${product.name}</div>
        <div class="cart-item__variant">${product.category}</div>
        <div class="cart-item__price" style="margin-top:auto;">${Utils.formatPrice(product.price)}</div>
      </div>
    </a>
  `).join('');
}, 200);

function handleSearchTag(tag) {
  const input = document.getElementById('search-input');
  if (input) {
    input.value = tag;
    handleSearch(tag);
  }
}

// ---- Cart Drawer ----
function openCartDrawer() {
  const overlay = document.getElementById('cart-overlay');
  const drawer = document.getElementById('cart-drawer');
  if (overlay && drawer) {
    overlay.classList.add('active');
    drawer.classList.add('active');
    document.body.classList.add('no-scroll');
  }
}

function closeCartDrawer() {
  const overlay = document.getElementById('cart-overlay');
  const drawer = document.getElementById('cart-drawer');
  if (overlay && drawer) {
    overlay.classList.remove('active');
    drawer.classList.remove('active');
    document.body.classList.remove('no-scroll');
  }
}

function updateDrawerCartQty(productId, quantity, size, color) {
  if (quantity < 1) {
    removeDrawerCartItem(productId, size, color);
    return;
  }
  Store.updateCartQuantity(productId, quantity, size, color);
  refreshNav();
  openCartDrawer(); // Re-render drawer
}

function removeDrawerCartItem(productId, size, color) {
  Store.removeFromCart(productId, size, color);
  Components.showToast('Item removed from cart', 'info');
  refreshNav();
  openCartDrawer();
}

// ---- Wishlist ----
function handleWishlistToggle(productId, btn) {
  Store.toggleWishlist(productId);
  const isNowWishlisted = Store.isInWishlist(productId);

  // Update all wishlist buttons for this product
  document.querySelectorAll(`[data-product-id="${productId}"] .product-card__wishlist`).forEach(b => {
    b.classList.toggle('active', isNowWishlisted);
    b.innerHTML = isNowWishlisted ? Utils.Icons.heartFilled : Utils.Icons.heart;
    b.classList.add('wishlist-active');
    setTimeout(() => b.classList.remove('wishlist-active'), 400);
  });

  Components.showToast(
    isNowWishlisted ? 'Added to wishlist' : 'Removed from wishlist',
    isNowWishlisted ? 'success' : 'info'
  );

  refreshNav();
}

// ---- Quick Add to Cart ----
function handleQuickAddToCart(productId) {
  const product = getProductById(productId);
  if (!product) return;

  const size = product.sizes[0] || '';
  const color = product.colors[0]?.name || '';
  Store.addToCart(productId, 1, size, color);
  Components.showToast(`${product.name} added to cart`, 'success');
  refreshNav();
}

// ---- Quick View ----
function openQuickView(productId) {
  const product = getProductById(productId);
  if (!product) return;

  const overlay = document.getElementById('quickview-overlay');
  const modal = document.getElementById('quickview-modal');
  const content = document.getElementById('quickview-content');

  if (!overlay || !modal || !content) return;

  const isWishlisted = Store.isInWishlist(productId);
  const hasSale = product.originalPrice && product.originalPrice > product.price;

  content.innerHTML = `
    <div style="display:grid; grid-template-columns:1fr 1fr; gap:32px;">
      <div class="pdp__main-image" style="aspect-ratio:1/1;">
        <img src="${product.images[0]}" alt="${product.name}">
      </div>
      <div>
        <div class="pdp__category">${product.category}</div>
        <h2 class="pdp__title" style="font-size:var(--text-2xl);">${product.name}</h2>
        <div class="pdp__price">
          <span class="pdp__price-current">${Utils.formatPrice(product.price)}</span>
          ${product.originalPrice ? `<span class="pdp__price-original">${Utils.formatPrice(product.originalPrice)}</span>` : ''}
        </div>
        <div class="pdp__rating" style="margin-top:12px;">
          <div class="rating__stars">${Utils.renderStars(product.rating)}</div>
          <span class="pdp__rating-text">${product.rating} (${product.reviewCount} reviews)</span>
        </div>
        <p class="pdp__description">${product.description}</p>
        ${product.sizes.length > 1 ? `
        <div class="pdp__option-group">
          <div class="pdp__option-title">Size</div>
          <div class="size-selector" id="qv-size-selector">
            ${product.sizes.map((s, i) => `<button class="size-option ${i === 0 ? 'active' : ''}" onclick="selectQvSize(this, '${s}')">${s}</button>`).join('')}
          </div>
        </div>
        ` : ''}
        <div class="pdp__actions" style="border:none; padding:0;">
          <button class="btn btn--primary pdp__add-cart btn-ripple" onclick="addToCartFromQv('${productId}')">Add to Cart</button>
          <button class="pdp__wishlist-btn ${isWishlisted ? 'active' : ''}" onclick="handleWishlistToggle('${productId}', this)" style="width:48px;height:48px;">
            ${isWishlisted ? Utils.Icons.heartFilled : Utils.Icons.heart}
          </button>
        </div>
        <a href="product.html?id=${product.id}" class="btn btn--ghost" style="margin-top:8px;" onclick="closeQuickView()">View Full Details →</a>
      </div>
    </div>
  `;

  overlay.classList.add('active');
  modal.classList.add('active');
  document.body.classList.add('no-scroll');
}

function closeQuickView() {
  const overlay = document.getElementById('quickview-overlay');
  const modal = document.getElementById('quickview-modal');
  if (overlay && modal) {
    overlay.classList.remove('active');
    modal.classList.remove('active');
    document.body.classList.remove('no-scroll');
  }
}

let selectedQvSize = '';
function selectQvSize(el, size) {
  document.querySelectorAll('#qv-size-selector .size-option').forEach(s => s.classList.remove('active'));
  el.classList.add('active');
  selectedQvSize = size;
}

function addToCartFromQv(productId) {
  const product = getProductById(productId);
  if (!product) return;
  const size = selectedQvSize || product.sizes[0] || '';
  const color = product.colors[0]?.name || '';
  Store.addToCart(productId, 1, size, color);
  Components.showToast(`${product.name} added to cart`, 'success');
  closeQuickView();
  refreshNav();
}

// ---- Toast ----
function removeToast(id) {
  const toast = document.getElementById(id);
  if (toast) {
    toast.classList.add('toast--removing');
    setTimeout(() => toast.remove(), 300);
  }
}

// ---- Newsletter ----
function handleNewsletter(e) {
  e.preventDefault();
  const email = document.getElementById('newsletter-email');
  const success = document.getElementById('newsletter-success');
  if (email && success) {
    success.classList.add('show');
    email.value = '';
    Components.showToast('Subscribed successfully!', 'success');
    setTimeout(() => success.classList.remove('show'), 5000);
  }
}

// ---- Scroll Reveal (IntersectionObserver) ----
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });

  document.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
    observer.observe(el);
  });
}

// Re-init for dynamically added content
function observeNewElements(container) {
  if (!container) return;
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  container.querySelectorAll('.reveal, .reveal-left, .reveal-right, .reveal-scale').forEach(el => {
    observer.observe(el);
  });
}

// ---- Ripple Effect ----
function initRipple() {
  document.addEventListener('click', (e) => {
    const btn = e.target.closest('.btn-ripple');
    if (!btn) return;

    const rect = btn.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;

    const ripple = document.createElement('span');
    ripple.className = 'ripple-effect';
    ripple.style.cssText = `width:${size}px;height:${size}px;left:${x}px;top:${y}px;`;
    btn.appendChild(ripple);
    setTimeout(() => ripple.remove(), 600);
  });
}

// ---- Keyboard shortcuts ----
document.addEventListener('keydown', (e) => {
  // ESC to close overlays
  if (e.key === 'Escape') {
    closeSearch();
    closeCartDrawer();
    closeQuickView();
    const mobileMenu = document.getElementById('mobile-menu');
    const toggle = document.getElementById('mobile-toggle');
    if (mobileMenu && mobileMenu.classList.contains('active')) {
      mobileMenu.classList.remove('active');
      toggle && toggle.classList.remove('active');
      document.body.classList.remove('no-scroll');
    }
  }
  // / to open search
  if (e.key === '/' && !e.target.closest('input, textarea')) {
    e.preventDefault();
    openSearch();
  }
});

// ---- Preloader Loader ----
function initPreloader() {
  const preloader = document.getElementById('preloader');
  const progress = document.getElementById('preloader-progress');
  if (!preloader) return;
  
  document.body.classList.add('no-scroll');
  
  let percent = 0;
  const timer = setInterval(() => {
    percent += Math.floor(Math.random() * 15) + 5;
    if (percent >= 100) {
      percent = 100;
      clearInterval(timer);
      if (progress) progress.style.width = '100%';
      setTimeout(() => {
        preloader.classList.add('hidden');
        document.body.classList.remove('no-scroll');
        setTimeout(() => preloader.remove(), 800);
      }, 300);
    } else {
      if (progress) progress.style.width = percent + '%';
    }
  }, 60);
}



// ---- Dynamic Color Themes ----
function initDynamicColors() {
  window.applyColorTheme = function(colorName) {
    const body = document.body;
    body.classList.remove('theme-charcoal', 'theme-silver', 'theme-blue', 'theme-orange', 'theme-green');
    
    const nameLower = colorName.toLowerCase();
    if (nameLower.includes('black') || nameLower.includes('charcoal') || nameLower.includes('dark')) {
      body.classList.add('theme-charcoal');
    } else if (nameLower.includes('white') || nameLower.includes('silver') || nameLower.includes('gray') || nameLower.includes('grey')) {
      body.classList.add('theme-silver');
    } else if (nameLower.includes('blue') || nameLower.includes('navy')) {
      body.classList.add('theme-blue');
    } else if (nameLower.includes('orange') || nameLower.includes('red') || nameLower.includes('peach') || nameLower.includes('yellow')) {
      body.classList.add('theme-orange');
    } else if (nameLower.includes('green') || nameLower.includes('olive') || nameLower.includes('emerald')) {
      body.classList.add('theme-green');
    } else {
      body.classList.add('theme-charcoal');
    }
  };
  
  const colorNameEl = document.getElementById('selected-color-name');
  if (colorNameEl && colorNameEl.textContent) {
    applyColorTheme(colorNameEl.textContent);
  }
}

// ---- Navigation Mega Menu ----
let megaMenuTimeout = null;
function initMegaMenuHover() {
  const menu = document.getElementById('mega-menu');
  if (!menu) return;

  const links = document.querySelectorAll('.nav__link-wrapper');
  links.forEach(wrapper => {
    wrapper.addEventListener('mouseenter', () => {
      const megaType = wrapper.getAttribute('data-mega');
      if (megaType) {
        clearTimeout(megaMenuTimeout);
        renderMegaMenuContent(megaType);
        menu.classList.add('active');
      } else {
        closeMegaMenu();
      }
    });
    
    wrapper.addEventListener('mouseleave', () => {
      closeMegaMenu();
    });
  });

  menu.addEventListener('mouseenter', () => {
    clearTimeout(megaMenuTimeout);
  });

  menu.addEventListener('mouseleave', () => {
    closeMegaMenu();
  });
}

function closeMegaMenu() {
  const menu = document.getElementById('mega-menu');
  if (!menu) return;
  
  clearTimeout(megaMenuTimeout);
  megaMenuTimeout = setTimeout(() => {
    menu.classList.remove('active');
  }, 200);
}

function renderMegaMenuContent(category) {
  const content = document.getElementById('mega-menu-content');
  if (!content) return;
  
  const catProducts = PRODUCTS.filter(p => p.category.toLowerCase() === category.toLowerCase()).slice(0, 2);
  const categoryTitles = {
    sneakers: 'Step into Kanso minimalism',
    jackets: 'Structured weather defense',
    tops: 'Refined basic streetwear silhouette',
    bottoms: 'Functional utility cargo panels',
    bags: 'Durable modular technical storage',
    accessories: 'Curated premium accents'
  };
  
  const campaignImages = {
    sneakers: 'images/products/sneakers-white.png',
    jackets: 'images/products/jacket-black.png',
    tops: 'images/products/hoodie-gray.png',
    bottoms: 'images/products/pants-cargo.png',
    bags: 'images/products/bag-leather.png',
    accessories: 'images/products/watch-minimal.png'
  };

  const title = categoryTitles[category] || 'Curated street design';
  const imgUrl = campaignImages[category] || 'images/products/sneakers-white.png';
  
  content.innerHTML = `
    <div class="mega-menu__links-col">
      <div class="mega-menu__heading">${category}</div>
      <a href="shop.html?category=${category}" class="mega-menu__link">Shop All ${category}</a>
      <a href="shop.html?category=${category}&tag=new" class="mega-menu__link">New Releases</a>
      <a href="shop.html?category=${category}&tag=sale" class="mega-menu__link">Limited Sale Drop</a>
      <a href="shop.html?category=${category}" class="mega-menu__link">Size & Fit Guide</a>
      <a href="shop.html?category=${category}" class="mega-menu__link">Materials & Care Guide</a>
    </div>
    
    <div class="mega-menu__featured-img-col">
      <img src="${imgUrl}" alt="${category} campaign" style="width:100%; height:100%; object-fit:contain; background:var(--color-bg-warm);">
      <div class="mega-menu__img-overlay">
        <div class="mega-menu__img-title">${category} Collection</div>
        <p style="font-size:11px; opacity:0.8; margin-top:2px; font-family:var(--font-body);">${title}</p>
      </div>
    </div>
    
    <div class="mega-menu__links-col">
      <div class="mega-menu__heading">Featured Products</div>
      <div class="mega-menu__products-col">
        ${catProducts.map(p => `
          <a href="product.html?id=${p.id}" class="mega-menu-card">
            <img src="${p.images[0]}" alt="${p.name}" class="mega-menu-card__image">
            <div class="mega-menu-card__info">
              <div class="mega-menu-card__name">${p.name}</div>
              <div class="mega-menu-card__price">${Utils.formatPrice(p.price)}</div>
            </div>
          </a>
        `).join('')}
      </div>
    </div>
  `;
}

// ---- Three.js 3D Hero Viewer ----
function initThreeDHero() {
  const container = document.getElementById('interactive-3d');
  if (!container) return;
  
  container.innerHTML = '';
  
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, container.clientWidth / container.clientHeight, 0.1, 100);
  camera.position.z = 5.5;
  
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  container.appendChild(renderer.domElement);
  
  // Realistic Lighting setup
  const ambientLight = new THREE.AmbientLight(0xffffff, 0.55);
  scene.add(ambientLight);
  
  const dirLight1 = new THREE.DirectionalLight(0xffffff, 0.85);
  dirLight1.position.set(5, 6, 4);
  dirLight1.castShadow = true;
  dirLight1.shadow.mapSize.width = 1024;
  dirLight1.shadow.mapSize.height = 1024;
  dirLight1.shadow.bias = -0.001;
  scene.add(dirLight1);
  
  const dirLight2 = new THREE.DirectionalLight(0xffffff, 0.3);
  dirLight2.position.set(-5, -3, -2);
  scene.add(dirLight2);
  
  const spotlight = new THREE.SpotLight(0xffffff, 0.5);
  spotlight.position.set(0, 5, 0);
  scene.add(spotlight);
  
  // Set up procedural group
  let currentModel = createSneakerMesh();
  scene.add(currentModel);
  
  // Procedural sneaker generator
  function createSneakerMesh() {
    const group = new THREE.Group();
    
    // Sole
    const soleGeom = new THREE.BoxGeometry(2.3, 0.35, 0.9);
    const soleMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.15 });
    const sole = new THREE.Mesh(soleGeom, soleMat);
    sole.position.y = -0.4;
    sole.castShadow = true;
    sole.receiveShadow = true;
    group.add(sole);
    
    // Main Body
    const bodyGeom = new THREE.BoxGeometry(1.9, 0.75, 0.86);
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.75, metalness: 0.1 });
    const body = new THREE.Mesh(bodyGeom, bodyMat);
    body.position.y = 0.05;
    body.castShadow = true;
    group.add(body);
    
    // Toe Cap
    const toeGeom = new THREE.CylinderGeometry(0.42, 0.42, 0.7, 16);
    toeGeom.rotateZ(Math.PI / 2);
    const toeMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.3 });
    const toe = new THREE.Mesh(toeGeom, toeMat);
    toe.position.set(0.7, -0.15, 0);
    toe.scale.set(1, 0.7, 1.2);
    toe.castShadow = true;
    group.add(toe);
    
    // Ankle Collar
    const collarGeom = new THREE.CylinderGeometry(0.4, 0.4, 0.7, 16);
    const collarMat = new THREE.MeshStandardMaterial({ color: 0x151515, roughness: 0.8 });
    const collar = new THREE.Mesh(collarGeom, collarMat);
    collar.position.set(-0.4, 0.5, 0);
    collar.rotateZ(Math.PI / 9);
    collar.castShadow = true;
    group.add(collar);
    
    // Signature Stripes
    const stripeGeom = new THREE.BoxGeometry(1.1, 0.08, 0.88);
    const stripeMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.1, metalness: 0.15 });
    const stripe = new THREE.Mesh(stripeGeom, stripeMat);
    stripe.position.set(0, -0.05, 0);
    stripe.rotateZ(-Math.PI / 10);
    group.add(stripe);
    
    return group;
  }
  
  // Procedural watch generator
  function createWatchMesh() {
    const group = new THREE.Group();
    
    // Case
    const caseGeom = new THREE.CylinderGeometry(0.75, 0.75, 0.18, 32);
    caseGeom.rotateX(Math.PI / 2);
    const caseMat = new THREE.MeshStandardMaterial({ color: 0xD4AF37, metalness: 0.88, roughness: 0.12 });
    const watchCase = new THREE.Mesh(caseGeom, caseMat);
    watchCase.castShadow = true;
    group.add(watchCase);
    
    // Dial
    const dialGeom = new THREE.CylinderGeometry(0.66, 0.66, 0.04, 32);
    dialGeom.rotateX(Math.PI / 2);
    const dialMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.4 });
    const dial = new THREE.Mesh(dialGeom, dialMat);
    dial.position.z = 0.08;
    group.add(dial);
    
    // Straps
    const strapMat = new THREE.MeshStandardMaterial({ color: 0x222222, roughness: 0.85 });
    const topStrapGeom = new THREE.BoxGeometry(0.48, 1.2, 0.07);
    const topStrap = new THREE.Mesh(topStrapGeom, strapMat);
    topStrap.position.set(0, 1.05, 0);
    topStrap.castShadow = true;
    group.add(topStrap);
    
    const bottomStrapGeom = new THREE.BoxGeometry(0.48, 1.2, 0.07);
    const bottomStrap = new THREE.Mesh(bottomStrapGeom, strapMat);
    bottomStrap.position.set(0, -1.05, 0);
    bottomStrap.castShadow = true;
    group.add(bottomStrap);
    
    // Dial ticking hands
    const handMat = new THREE.MeshStandardMaterial({ color: 0xffffff, metalness: 0.8, roughness: 0.1 });
    const hourHandGeom = new THREE.BoxGeometry(0.03, 0.32, 0.01);
    const hourHand = new THREE.Mesh(hourHandGeom, handMat);
    hourHand.position.set(0, 0.14, 0.11);
    hourHand.name = "hourHand";
    group.add(hourHand);
    
    const minHandGeom = new THREE.BoxGeometry(0.02, 0.45, 0.01);
    const minHand = new THREE.Mesh(minHandGeom, handMat);
    minHand.position.set(0, 0.18, 0.12);
    minHand.name = "minHand";
    group.add(minHand);
    
    return group;
  }
  
  // Procedural sunglasses generator
  function createGlassesMesh() {
    const group = new THREE.Group();
    const frameMat = new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.25, metalness: 0.85 });
    const lensMat = new THREE.MeshStandardMaterial({ color: 0x2c3e50, roughness: 0.05, metalness: 0.9, transparent: true, opacity: 0.65 });
    
    // Left Lens
    const leftFrameGeom = new THREE.TorusGeometry(0.4, 0.05, 12, 24);
    const leftFrame = new THREE.Mesh(leftFrameGeom, frameMat);
    leftFrame.position.x = -0.42;
    group.add(leftFrame);
    
    const leftLensGeom = new THREE.CylinderGeometry(0.38, 0.38, 0.02, 24);
    leftLensGeom.rotateX(Math.PI / 2);
    const leftLens = new THREE.Mesh(leftLensGeom, lensMat);
    leftLens.position.x = -0.42;
    group.add(leftLens);
    
    // Right Lens
    const rightFrame = new THREE.Mesh(leftFrameGeom, frameMat);
    rightFrame.position.x = 0.42;
    group.add(rightFrame);
    
    const rightLens = new THREE.Mesh(leftLensGeom, lensMat);
    rightLens.position.x = 0.42;
    group.add(rightLens);
    
    // Bridge
    const bridgeGeom = new THREE.BoxGeometry(0.18, 0.03, 0.03);
    const bridge = new THREE.Mesh(bridgeGeom, frameMat);
    bridge.position.y = 0.08;
    group.add(bridge);
    
    // Side temples
    const leftTempleGeom = new THREE.BoxGeometry(0.03, 0.03, 0.9);
    const leftTemple = new THREE.Mesh(leftTempleGeom, frameMat);
    leftTemple.position.set(-0.78, 0.08, -0.42);
    leftTemple.rotateY(Math.PI / 16);
    group.add(leftTemple);
    
    const rightTemple = new THREE.Mesh(leftTempleGeom, frameMat);
    rightTemple.position.set(0.78, 0.08, -0.42);
    rightTemple.rotateY(-Math.PI / 16);
    group.add(rightTemple);
    
    return group;
  }
  
  // Wireframe Background geometry
  const bgGeom = new THREE.IcosahedronGeometry(3.2, 1);
  const bgMat = new THREE.MeshBasicMaterial({ color: 0x888888, wireframe: true, transparent: true, opacity: 0.025 });
  const bgMesh = new THREE.Mesh(bgGeom, bgMat);
  scene.add(bgMesh);
  
  // Dynamic Drag & Orbit variables
  let isDragging = false;
  let prevPos = { x: 0, y: 0 };
  let rotY = -0.4;
  let rotX = 0.15;
  let idleTimer = 0;
  
  const canvas = renderer.domElement;
  canvas.addEventListener('mousedown', (e) => {
    isDragging = true;
    prevPos = { x: e.clientX, y: e.clientY };
    idleTimer = 0;
  });
  
  window.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const delta = { x: e.clientX - prevPos.x, y: e.clientY - prevPos.y };
    rotY += delta.x * 0.0075;
    rotX += delta.y * 0.0075;
    rotX = Math.max(-0.4, Math.min(0.4, rotX));
    prevPos = { x: e.clientX, y: e.clientY };
    idleTimer = 0;
  });
  
  window.addEventListener('mouseup', () => { isDragging = false; });
  
  // Touch gestures for rotation
  canvas.addEventListener('touchstart', (e) => {
    if (e.touches.length === 1) {
      isDragging = true;
      prevPos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
      idleTimer = 0;
    }
  }, { passive: true });
  
  window.addEventListener('touchmove', (e) => {
    if (!isDragging || e.touches.length !== 1) return;
    const delta = { x: e.touches[0].clientX - prevPos.x, y: e.touches[0].clientY - prevPos.y };
    rotY += delta.x * 0.0075;
    rotX += delta.y * 0.0075;
    rotX = Math.max(-0.4, Math.min(0.4, rotX));
    prevPos = { x: e.touches[0].clientX, y: e.touches[0].clientY };
    idleTimer = 0;
  }, { passive: true });
  
  window.addEventListener('touchend', () => { isDragging = false; });
  
  // Window Resize
  window.addEventListener('resize', () => {
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });
  
  // Loop
  const clock = new THREE.Clock();
  function draw() {
    requestAnimationFrame(draw);
    const delta = clock.getDelta();
    const elapsed = clock.getElapsedTime();
    
    idleTimer += delta;
    if (idleTimer > 2) {
      rotY += delta * 0.12; // slow auto-rotation
    }
    
    // Smooth lerps
    currentModel.rotation.y += (rotY - currentModel.rotation.y) * 0.09;
    currentModel.rotation.x += (rotX - currentModel.rotation.x) * 0.09;
    
    // Subtle float animation
    currentModel.position.y = Math.sin(elapsed * 1.4) * 0.12;
    
    bgMesh.rotation.y += delta * 0.04;
    bgMesh.rotation.x += delta * 0.02;
    
    // Ticking hands
    const hr = currentModel.getObjectByName("hourHand");
    const mn = currentModel.getObjectByName("minHand");
    if (hr && mn) {
      hr.rotation.z = -elapsed * 0.015;
      mn.rotation.z = -elapsed * 0.18;
    }
    
    renderer.render(scene, camera);
  }
  
  draw();
  
  // Global switcher
  window.swapHeroModel = function(modelName) {
    scene.remove(currentModel);
    if (modelName === 'watches') {
      currentModel = createWatchMesh();
    } else if (modelName === 'accessories' || modelName === 'sunglasses') {
      currentModel = createGlassesMesh();
    } else {
      currentModel = createSneakerMesh();
    }
    scene.add(currentModel);
    rotY = -0.4;
    rotX = 0.15;
    idleTimer = 0;
  };
}
