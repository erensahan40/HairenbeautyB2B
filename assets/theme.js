/**
 * Hairen Beauty B2B - Theme JavaScript
 * Supports 500+ products: quick add, cart count, mobile menu, filters
 */

(function () {
  'use strict';

  // Mobile menu
  const toggle = document.querySelector('[data-mobile-menu-toggle]');
  const closeBtn = document.querySelector('[data-mobile-menu-close]');
  const drawer = document.querySelector('[data-mobile-drawer]');

  if (toggle && drawer) {
    toggle.addEventListener('click', function () {
      drawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    });
  }
  if (closeBtn && drawer) {
    closeBtn.addEventListener('click', function () {
      drawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    });
  }

  // Quick add to cart (single variant)
  document.querySelectorAll('[data-quick-add]').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      e.preventDefault();
      const variantId = this.getAttribute('data-quick-add');
      const url = this.getAttribute('data-product-url');
      if (!variantId) return;
      const formData = {
        items: [{ id: parseInt(variantId, 10), quantity: 1 }]
      };
      fetch('/cart/add.js', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      })
        .then(function (res) { return res.json(); })
        .then(function (data) {
          if (data.status && data.status === 422) {
            if (data.description && data.description.indexOf('sold out') !== -1) {
              window.location.href = url;
            } else {
              window.location.href = url;
            }
            return;
          }
          updateCartCount();
          if (url) window.location.href = '/cart';
        })
        .catch(function () {
          if (url) window.location.href = url;
        });
    });
  });

  // Update cart count in header
  function updateCartCount() {
    fetch('/cart.js')
      .then(function (res) { return res.json(); })
      .then(function (cart) {
        const el = document.querySelector('[data-cart-count]');
        if (el) el.textContent = cart.item_count;
      });
  }

  // Product form variant change (update hidden id and price if needed)
  const productForm = document.querySelector('[data-product-form]');
  if (productForm) {
    const variantInput = productForm.querySelector('[data-variant-id]');
    const optionInputs = productForm.querySelectorAll('[data-option-input]');
    const productData = productForm.closest('[data-section-id]');
    if (variantInput && optionInputs.length && productData) {
      const sectionId = productData.getAttribute('data-section-id');
      const variants = window[ 'ProductVariants_' + sectionId ];
      if (variants) {
        optionInputs.forEach(function (input) {
          input.addEventListener('change', function () {
            const selectedOptions = Array.from(productForm.querySelectorAll('[data-option-input]:checked')).map(function (i) { return i.value; });
            const match = variants.find(function (v) {
              return v.options && v.options.join('') === selectedOptions.join('');
            });
            if (match) {
              variantInput.value = match.id;
            }
          });
        });
      }
    }
  }

  // Cart count on load
  if (document.querySelector('[data-cart-count]')) {
    updateCartCount();
  }
})();
