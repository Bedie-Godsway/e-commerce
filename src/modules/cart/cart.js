/**
 * cart.js
 * Cart modals HTML template, LocalStorage persistence,
 * quantity steppers with alert prompt, and strict input validation.
 */

import { PRODUCTS } from '../product/product.js';
import { openPaystackModal } from '../paystack/paystack.js';

const CART_KEY = 'ems_cart_items_v3';

function getCartFromStorage() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (raw) return JSON.parse(raw);
    return [
      { id: 'ps-5', name: 'PS 5', priceNaira: 300000, quantity: 1 }
    ];
  } catch {
    return [];
  }
}

function saveCartToStorage(cartData) {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(cartData));
  } catch (err) {
    console.error('Failed to save cart to localStorage', err);
  }
}

export let cart = getCartFromStorage();
window.cart = cart;

export function renderCartModals(container) {
  if (!container) return;

  container.innerHTML = `
    <!-- Cart Modal matching Screenshot 3 & 4 -->
    <div id="cart-modal" class="fixed inset-0 z-50 overflow-y-auto bg-black/45 backdrop-blur-2xs hidden items-center justify-center p-3 sm:p-6 animate-in fade-in duration-150">
      <div class="relative w-full max-w-xl bg-white rounded-md shadow-2xl p-6 sm:p-8 space-y-6" onclick="event.stopPropagation()">
        
        <!-- Empty Message -->
        <div id="cart-empty-message" class="text-center py-10 space-y-3 hidden">
          <p class="text-stone-600 font-medium">Your shopping cart is currently empty.</p>
          <button onclick="window.closeCart(); window.scrollToSection('shop')" class="px-6 py-2 bg-[#F97316] text-white font-bold text-sm rounded-xs cursor-pointer">
            Explore Gadgets
          </button>
        </div>

        <!-- Cart Table & Form Content Container -->
        <div id="cart-content-container" class="space-y-6">
          <div class="overflow-x-auto">
            <table class="w-full text-left text-xs sm:text-sm">
              <thead>
                <tr class="border-b border-stone-200 text-stone-800 font-bold">
                  <th class="pb-3 w-10">S/N</th>
                  <th class="pb-3">Item</th>
                  <th class="pb-3">Price</th>
                  <th class="pb-3 text-center">Quantity</th>
                  <th class="pb-3 text-right"></th>
                </tr>
              </thead>
              <tbody id="cart-table-body" class="divide-y divide-stone-100">
                <!-- Populated dynamically -->
              </tbody>
            </table>
          </div>

          <!-- Customer Input Fields (Peach background with black border) -->
          <div class="space-y-3 pt-2">
            <div>
              <input
                id="customer-name"
                type="text"
                placeholder="Your Name"
                class="peach-input"
              />
            </div>
            <div>
              <input
                id="customer-email"
                type="email"
                placeholder="Your Email"
                class="peach-input"
              />
            </div>
            <div>
              <input
                id="customer-phone"
                type="tel"
                inputmode="numeric"
                pattern="[0-9]*"
                placeholder="Your Phone Number"
                class="peach-input"
              />
            </div>
            <!-- Validation Error Alert Box -->
            <div id="validation-error" class="hidden text-xs text-rose-600 font-bold bg-rose-50 border border-rose-200 px-3 py-1.5 rounded-xs">
            </div>
          </div>

          <!-- Total Amount to be Paid -->
          <div class="text-center pt-2 space-y-1">
            <div class="text-sm sm:text-base font-bold text-stone-800">
              Total Amount to be Paid
            </div>
            <div id="cart-total-amount" class="font-display font-black text-2xl sm:text-3xl text-stone-950 tabular-nums">
              ₦0
            </div>
          </div>

          <!-- Buttons: Continue Shopping | Checkout -->
          <div class="grid grid-cols-2 gap-3 pt-2">
            <button
              onclick="window.closeCart()"
              class="py-2.5 px-4 btn-peach rounded-xs text-xs sm:text-sm cursor-pointer text-center"
            >
              Continue Shopping
            </button>
            <button
              onclick="window.handleCheckout()"
              class="py-2.5 px-4 btn-orange rounded-xs text-xs sm:text-sm cursor-pointer text-center"
            >
              Checkout
            </button>
          </div>
        </div>

      </div>
    </div>

    <!-- Alert Modal matching Screenshot 4: "You cannot have less than 1 item..." -->
    <div id="alert-modal" class="fixed inset-0 z-60 bg-black/35 hidden items-center justify-center p-4">
      <div class="bg-white rounded-md shadow-2xl border border-stone-300 max-w-sm w-full p-5 space-y-4" onclick="event.stopPropagation()">
        <div class="text-xs font-semibold text-stone-500 uppercase tracking-wider">
          This page says
        </div>
        <p class="text-sm font-medium text-stone-800 leading-normal">
          You cannot have less than 1 item. If you wish to remove the item click remove.
        </p>
        <div class="flex justify-end pt-2">
          <button
            onclick="window.closeAlertModal()"
            class="px-5 py-1.5 bg-[#0066CC] hover:bg-[#0052A3] text-white text-xs font-bold rounded-xs cursor-pointer"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  `;
}

// Update Cart Badge counter (number of items, not total quantity)
export function updateCartBadge() {
  const countBadge = document.getElementById('cart-count');
  if (countBadge) {
    countBadge.textContent = cart.length;
  }
}

// Add Item to Cart
export function handleAddToCart(productId) {
  const product = PRODUCTS.find((p) => p.id === productId);
  if (!product) return;

  const existing = cart.find((item) => item.id === productId);
  if (existing) {
    existing.quantity += 1;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      priceNaira: product.priceNaira,
      quantity: 1
    });
  }

  window.cart = cart;
  saveCartToStorage(cart);
  updateCartBadge();
  renderCartModal();
}

// Render Cart Table & Calculation inside Modal
export function renderCartModal() {
  const tableBody = document.getElementById('cart-table-body');
  const cartEmpty = document.getElementById('cart-empty-message');
  const cartContent = document.getElementById('cart-content-container');
  const totalDisplay = document.getElementById('cart-total-amount');

  if (!tableBody || !totalDisplay) return;

  if (cart.length === 0) {
    if (cartEmpty) cartEmpty.classList.remove('hidden');
    if (cartContent) cartContent.classList.add('hidden');
    totalDisplay.textContent = '₦0';
    return;
  }

  if (cartEmpty) cartEmpty.classList.add('hidden');
  if (cartContent) cartContent.classList.remove('hidden');

  let total = 0;

  tableBody.innerHTML = cart.map((item, index) => {
    total += item.priceNaira * item.quantity;
    return `
      <tr class="align-middle border-b border-stone-100">
        <td class="py-3 font-semibold text-stone-700">${index + 1}</td>
        <td class="py-3 font-medium text-stone-900">${item.name}</td>
        <td class="py-3 font-semibold text-stone-800">₦${item.priceNaira}</td>
        <td class="py-3">
          <div class="flex items-center justify-center gap-1.5">
            <button
              onclick="window.handleMinusItem('${item.id}')"
              class="w-5 h-5 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs flex items-center justify-center cursor-pointer"
              title="Decrease quantity"
            >
              -
            </button>
            <span class="w-6 text-center font-bold text-stone-900 tabular-nums">
              ${item.quantity}
            </span>
            <button
              onclick="window.handlePlusItem('${item.id}')"
              class="w-5 h-5 rounded-full bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-xs flex items-center justify-center cursor-pointer"
              title="Increase quantity"
            >
              +
            </button>
          </div>
        </td>
        <td class="py-3 text-right">
          <button
            onclick="window.handleRemoveItem('${item.id}')"
            class="px-2.5 py-1 bg-[#FDE5D2] hover:bg-[#FCD2B3] text-stone-800 font-semibold text-xs rounded-xs cursor-pointer transition-colors"
          >
            Remove
          </button>
        </td>
      </tr>
    `;
  }).join('');

  totalDisplay.textContent = `₦${total}`;
}

// Decrease Quantity or trigger Alert Dialog if quantity is 1
export function handleMinusItem(productId) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  if (item.quantity <= 1) {
    showAlertModal();
  } else {
    item.quantity -= 1;
    window.cart = cart;
    saveCartToStorage(cart);
    updateCartBadge();
    renderCartModal();
  }
}

// Increase Quantity
export function handlePlusItem(productId) {
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.quantity += 1;
  window.cart = cart;
  saveCartToStorage(cart);
  updateCartBadge();
  renderCartModal();
}

// Remove Item from Cart
export function handleRemoveItem(productId) {
  cart = cart.filter((i) => i.id !== productId);
  window.cart = cart;
  saveCartToStorage(cart);
  updateCartBadge();
  renderCartModal();
}

// Clear Cart when checkout succeeds
export function clearCartAndSave() {
  cart = [];
  window.cart = cart;
  saveCartToStorage(cart);
  updateCartBadge();
  renderCartModal();
}

// Modal Open / Close Handlers
export function openCart() {
  const modal = document.getElementById('cart-modal');
  if (modal) {
    renderCartModal();
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

export function closeCart() {
  const modal = document.getElementById('cart-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

// Alert Modal Handlers
export function showAlertModal() {
  const alertEl = document.getElementById('alert-modal');
  if (alertEl) {
    alertEl.classList.remove('hidden');
    alertEl.classList.add('flex');
  }
}

export function closeAlertModal() {
  const alertEl = document.getElementById('alert-modal');
  if (alertEl) {
    alertEl.classList.add('hidden');
    alertEl.classList.remove('flex');
  }
}

// Input Validation: Numbers only for Phone Number & Valid Email
export function setupInputValidation() {
  const phoneInput = document.getElementById('customer-phone');
  const emailInput = document.getElementById('customer-email');
  const errorMsg = document.getElementById('validation-error');

  if (phoneInput) {
    phoneInput.addEventListener('input', function(e) {
      e.target.value = e.target.value.replace(/\D/g, '');
      if (errorMsg) errorMsg.classList.add('hidden');
    });

    phoneInput.addEventListener('keydown', function(e) {
      const allowed = ['Backspace', 'Delete', 'Tab', 'Escape', 'Enter', 'ArrowLeft', 'ArrowRight', 'Home', 'End'];
      if (allowed.includes(e.key) || e.ctrlKey || e.metaKey) return;
      if (!/^[0-9]$/.test(e.key)) {
        e.preventDefault();
      }
    });
  }

  if (emailInput) {
    emailInput.addEventListener('input', function() {
      if (errorMsg) errorMsg.classList.add('hidden');
    });
  }
}

// Checkout Validation & Trigger Paystack Simulation
export function handleCheckout() {
  const nameInput = document.getElementById('customer-name');
  const emailInput = document.getElementById('customer-email');
  const phoneInput = document.getElementById('customer-phone');
  const errorMsg = document.getElementById('validation-error');

  const name = nameInput ? nameInput.value.trim() : '';
  const email = emailInput ? emailInput.value.trim() : '';
  const phone = phoneInput ? phoneInput.value.trim() : '';

  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

  if (cart.length === 0) {
    showValidationError('Your cart is empty. Add gadgets to checkout.');
    return;
  }
  if (!name) {
    showValidationError('Please enter your name.');
    if (nameInput) nameInput.focus();
    return;
  }
  if (!email) {
    showValidationError('Please enter your email.');
    if (emailInput) emailInput.focus();
    return;
  }
  if (!emailRegex.test(email)) {
    showValidationError('Please enter a valid email address (e.g. name@example.com).');
    if (emailInput) emailInput.focus();
    return;
  }
  if (!phone) {
    showValidationError('Please enter your phone number (numbers only).');
    if (phoneInput) phoneInput.focus();
    return;
  }
  if (phone.length < 7) {
    showValidationError('Phone number must contain at least 7 digits.');
    if (phoneInput) phoneInput.focus();
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.priceNaira * item.quantity, 0);

  // Hide validation errors & open Paystack Modal
  if (errorMsg) errorMsg.classList.add('hidden');
  closeCart();
  openPaystackModal(name, email, phone, total, clearCartAndSave);
}

function showValidationError(text) {
  const errorMsg = document.getElementById('validation-error');
  if (errorMsg) {
    errorMsg.textContent = `⚠️ ${text}`;
    errorMsg.classList.remove('hidden');
  }
}

// Attach all methods to window for global access
window.handleAddToCart = handleAddToCart;
window.handleMinusItem = handleMinusItem;
window.handlePlusItem = handlePlusItem;
window.handleRemoveItem = handleRemoveItem;
window.clearCartAndSave = clearCartAndSave;
window.openCart = openCart;
window.closeCart = closeCart;
window.showAlertModal = showAlertModal;
window.closeAlertModal = closeAlertModal;
window.handleCheckout = handleCheckout;
