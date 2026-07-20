/* ================================================================
   NEXORA — Utility Functions
   Formatters, validators, and helpers
   ================================================================ */

const Utils = (() => {

  const STATES = [
    "Andhra Pradesh", "Arunachal Pradesh", "Assam", "Bihar", "Chhattisgarh", "Goa", "Gujarat",
    "Haryana", "Himachal Pradesh", "Jharkhand", "Karnataka", "Kerala", "Madhya Pradesh",
    "Maharashtra", "Manipur", "Meghalaya", "Mizoram", "Nagaland", "Odisha", "Punjab", "Rajasthan",
    "Sikkim", "Tamil Nadu", "Telangana", "Tripura", "Uttar Pradesh", "Uttarakhand", "West Bengal",
    "Andaman and Nicobar Islands", "Chandigarh", "Dadra and Nagar Haveli and Daman and Diu",
    "Delhi", "Jammu and Kashmir", "Ladakh", "Lakshadweep", "Puducherry"
  ];

  function formatPrice(amount) {
    // Indian Currency formatting (e.g. ₹12,499.00 or lakh-style ₹1,50,000.00)
    const x = amount.toFixed(2).split('.');
    let x1 = x[0];
    const x2 = x.length > 1 ? '.' + x[1] : '';
    const rgx = /(\d+)(\d{3})/;
    if (rgx.test(x1)) {
      // First split off the last 3 digits
      const lastThree = x1.substr(x1.length - 3);
      const otherNumbers = x1.substr(0, x1.length - 3);
      if (otherNumbers !== '') {
        x1 = otherNumbers.replace(/\B(?=(\d{2})+(?!\d))/g, ",") + ',' + lastThree;
      }
    }
    return '₹' + x1 + x2;
  }

  function validatePinCode(pin) {
    // Indian pin code is exactly 6 digits
    return /^[1-9][0-9]{5}$/.test(pin);
  }

  function getShippingEstimate(pin, partner = 'Delhivery') {
    if (!validatePinCode(pin)) return '4-6 business days';
    const firstDigit = pin.charAt(0);
    // Dynamic estimates based on Indian regions (South, North, West, East, Central)
    if (firstDigit === '5' || firstDigit === '6') {
      // South India (Fastest since warehouse in Bengaluru)
      return partner === 'Blue Dart' ? '1-2 business days' : '2-3 business days';
    } else if (firstDigit === '4' || firstDigit === '3') {
      // West / Central India (e.g. Mumbai, Pune)
      return partner === 'Blue Dart' ? '2 business days' : '3-4 business days';
    } else {
      // Rest of India
      return '4-5 business days';
    }
  }

  function downloadTaxInvoice(order) {
    // Generate printable tax invoice layout
    const invoiceWindow = window.open('', '_blank');
    const gstPct = 18;
    const cgst = (order.subtotal * 0.09).toFixed(2);
    const sgst = (order.subtotal * 0.09).toFixed(2);
    const state = order.shippingInfo?.state || '';
    const isLocalState = state.toLowerCase().includes('karnataka'); // NEXORA Warehousing in KA

    const taxRowHtml = isLocalState ? `
      <tr><td>CGST (9%)</td><td>₹${cgst}</td></tr>
      <tr><td>SGST (9%)</td><td>₹${sgst}</td></tr>
    ` : `
      <tr><td>IGST (18%)</td><td>₹${(order.subtotal * 0.18).toFixed(2)}</td></tr>
    `;

    const html = `
      <!DOCTYPE html>
      <html>
      <head>
        <title>Tax Invoice - ${order.id}</title>
        <style>
          body { font-family: 'Inter', sans-serif; color: #1A1A1A; margin: 40px; }
          .header { display: flex; justify-content: space-between; border-bottom: 2px solid #1A1A1A; padding-bottom: 20px; }
          .logo { font-size: 24px; font-weight: 900; letter-spacing: 2px; }
          .details { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; margin-top: 30px; }
          .section-title { font-size: 12px; font-weight: 700; text-transform: uppercase; color: #9B9B9B; margin-bottom: 8px; }
          table { width: 100%; border-collapse: collapse; margin-top: 30px; }
          th, td { padding: 12px; border-bottom: 1px solid #E8E8E8; text-align: left; }
          th { background-color: #F6F6F6; font-size: 12px; font-weight: 700; text-transform: uppercase; }
          .totals { width: 300px; margin-left: auto; margin-top: 30px; }
          .totals table { margin-top: 0; }
          .totals td { padding: 8px 12px; }
          .footer { margin-top: 50px; font-size: 12px; color: #9B9B9B; text-align: center; }
          @media print {
            body { margin: 0; }
            button { display: none; }
          }
        </style>
      </head>
      <body>
        <div style="text-align: right; margin-bottom: 20px;">
          <button onclick="window.print()" style="padding: 10px 20px; background: #1A1A1A; color: white; border: none; cursor: pointer; text-transform: uppercase; letter-spacing: 1px; font-size: 12px;">Print Invoice</button>
        </div>
        <div class="header">
          <div>
            <div class="logo">NEXORA</div>
            <div style="font-size: 12px; color: #6B6B6B; margin-top: 6px;">
              Nexora India Private Limited<br>
              GSTIN: 29AAACN8374M1ZP (Karnataka)<br>
              Warehouse & Fulfillment Hub, Bengaluru, KA - 560001
            </div>
          </div>
          <div style="text-align: right;">
            <h2 style="margin: 0; font-family: serif;">TAX INVOICE</h2>
            <p style="margin: 6px 0 0 0; font-size: 14px;">Invoice No: INV-${order.id}</p>
            <p style="margin: 4px 0 0 0; font-size: 14px;">Date: ${new Date(order.createdAt).toLocaleDateString('en-IN')}</p>
          </div>
        </div>

        <div class="details">
          <div>
            <div class="section-title">Billed & Shipped To:</div>
            <div style="font-size: 14px; line-height: 1.6;">
              <strong>${order.shippingInfo.firstName} ${order.shippingInfo.lastName}</strong><br>
              ${order.shippingInfo.address}<br>
              ${order.shippingInfo.landmark ? 'Landmark: ' + order.shippingInfo.landmark + '<br>' : ''}
              ${order.shippingInfo.city}, ${order.shippingInfo.district || ''}, ${order.shippingInfo.state} - ${order.shippingInfo.zip}<br>
              Mobile: +91 ${order.shippingInfo.phone}<br>
              ${order.shippingInfo.gstin ? 'Customer GSTIN: ' + order.shippingInfo.gstin : ''}
            </div>
          </div>
          <div>
            <div class="section-title">Order Info:</div>
            <div style="font-size: 14px; line-height: 1.6;">
              Order ID: #${order.id}<br>
              Payment Method: ${order.paymentInfo.type}<br>
              Shipping Partner: ${order.shippingPartner || 'Delhivery'}<br>
              Estimated Delivery: ${order.estimatedDelivery}
            </div>
          </div>
        </div>

        <table>
          <thead>
            <tr>
              <th>Description</th>
              <th>HSN Code</th>
              <th>Unit Price</th>
              <th>Qty</th>
              <th>Total Value</th>
            </tr>
          </thead>
          <tbody>
            ${order.items.map(item => `
              <tr>
                <td>${item.name} (${item.size || ''}/${item.color || ''})</td>
                <td style="font-family: monospace;">${item.hsn || '6101'}</td>
                <td>₹${item.price.toFixed(2)}</td>
                <td>${item.quantity}</td>
                <td>₹${(item.price * item.quantity).toFixed(2)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>

        <div class="totals">
          <table>
            <tr><td>Subtotal (incl. GST)</td><td>₹${order.subtotal.toFixed(2)}</td></tr>
            ${order.discount > 0 ? `<tr><td>Discount</td><td style="color: #2D7A3A;">-₹${order.discount.toFixed(2)}</td></tr>` : ''}
            ${taxRowHtml}
            <tr><td>Shipping Fee</td><td>${order.shipping === 0 ? 'Free' : '₹' + order.shipping.toFixed(2)}</td></tr>
            <tr style="font-weight: bold; font-size: 16px; border-top: 2px solid #1A1A1A;">
              <td>Total Payable</td><td>₹${order.total.toFixed(2)}</td>
            </tr>
          </table>
        </div>

        <div class="footer">
          <p>This is a computer-generated tax invoice and does not require a physical signature.</p>
          <p>Thank you for choosing NEXORA.</p>
        </div>
      </body>
      </html>
    `;

    invoiceWindow.document.write(html);
    invoiceWindow.document.close();
  }

  function formatDate(timestamp) {
    return new Date(timestamp).toLocaleDateString('en-IN', {
      year: 'numeric', month: 'long', day: 'numeric'
    });
  }

  function formatDateShort(timestamp) {
    return new Date(timestamp).toLocaleDateString('en-IN', {
      month: 'short', day: 'numeric', year: 'numeric'
    });
  }

  function generateId(prefix = '') {
    return prefix + Math.random().toString(36).substr(2, 9);
  }

  function debounce(fn, delay = 300) {
    let timer;
    return function(...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), delay);
    };
  }

  function throttle(fn, limit = 100) {
    let inThrottle;
    return function(...args) {
      if (!inThrottle) {
        fn.apply(this, args);
        inThrottle = true;
        setTimeout(() => inThrottle = false, limit);
      }
    };
  }

  function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  function validateRequired(value) {
    return value && value.trim().length > 0;
  }

  function getUrlParam(param) {
    const url = new URLSearchParams(window.location.search);
    return url.get(param);
  }

  function setUrlParam(param, value) {
    const url = new URL(window.location);
    url.searchParams.set(param, value);
    window.history.replaceState({}, '', url);
  }

  function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }

  function truncate(text, maxLength = 100) {
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength).trim() + '...';
  }

  // Render star rating HTML
  function renderStars(rating, maxStars = 5) {
    let html = '';
    for (let i = 1; i <= maxStars; i++) {
      if (i <= Math.floor(rating)) {
        html += `<svg class="rating__star rating__star--filled" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;
      } else if (i - 0.5 <= rating) {
        html += `<svg class="rating__star rating__star--half" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77V2z"/></svg>`;
      } else {
        html += `<svg class="rating__star" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`;
      }
    }
    return html;
  }

  // SVG Icons (inline)
  const Icons = {
    search: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>`,
    heart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    heartFilled: `<svg viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" stroke-width="2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/></svg>`,
    cart: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"/></svg>`,
    user: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>`,
    close: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>`,
    menu: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
    chevronDown: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"/></svg>`,
    chevronRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>`,
    chevronLeft: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>`,
    arrowRight: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
    minus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    plus: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>`,
    trash: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"/><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/></svg>`,
    check: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`,
    star: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>`,
    truck: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`,
    refresh: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="23 4 23 10 17 10"/><path d="M20.49 15a9 9 0 1 1-2.12-9.36L23 10"/></svg>`,
    shield: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
    mapPin: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
    grid: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>`,
    list: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="8" y1="6" x2="21" y2="6"/><line x1="8" y1="12" x2="21" y2="12"/><line x1="8" y1="18" x2="21" y2="18"/><line x1="3" y1="6" x2="3.01" y2="6"/><line x1="3" y1="12" x2="3.01" y2="12"/><line x1="3" y1="18" x2="3.01" y2="18"/></svg>`,
    filter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="22 3 2 3 10 12.46 10 19 14 21 14 12.46 22 3"/></svg>`,
    eye: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"/><circle cx="12" cy="12" r="3"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    twitter: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4l11.733 16h4.267l-11.733 -16h-4.267z"/><path d="M4 20l6.768 -6.768m2.46 -2.46l6.772 -6.772"/></svg>`,
    facebook: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>`,
    package: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="16.5" y1="9.4" x2="7.5" y2="4.21"/><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>`,
    info: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="12" y1="16" x2="12" y2="12"/><line x1="12" y1="8" x2="12.01" y2="8"/></svg>`
  };

  return {
    formatPrice, formatDate, formatDateShort, generateId,
    debounce, throttle, validateEmail, validateRequired,
    getUrlParam, setUrlParam, escapeHtml, truncate,
    renderStars, Icons
  };
})();
