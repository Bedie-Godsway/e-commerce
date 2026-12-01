/**
 * paystack.js
 * Paystack Inline v2 SDK integration, SweetAlert2 success alert,
 * and Order Summary modal rendering matching screenshot.
 */

let activeCustomerName = '';
let activePurchasedItems = [];

export function renderPaystackAndSummaryModals(container) {
  if (!container) return;

  container.innerHTML = `
    <!-- Paystack Simulation Modal (Fallback) -->
    <div id="paystack-modal" class="fixed inset-0 z-50 overflow-y-auto bg-stone-900/60 backdrop-blur-xs hidden items-center justify-center p-4 animate-in fade-in duration-150">
      <div class="relative w-full max-w-md bg-white rounded-xl shadow-2xl overflow-hidden border border-stone-200" onclick="event.stopPropagation()">
        <!-- Paystack Top Header -->
        <div class="bg-[#0BA4DB] text-white px-6 py-4 flex items-center justify-between">
          <div class="flex items-center gap-2">
            <div class="font-display font-black text-lg tracking-tight">paystack</div>
            <span class="text-[10px] bg-white/20 px-2 py-0.5 rounded font-mono uppercase">Sandbox</span>
          </div>
          <button onclick="window.closePaystackModal()" class="text-white/80 hover:text-white p-1" aria-label="Cancel">✕</button>
        </div>

        <!-- Success Message -->
        <div id="paystack-success" class="p-8 text-center space-y-4 hidden">
          <div class="w-16 h-16 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center mx-auto text-2xl font-bold">✓</div>
          <h3 class="font-display font-black text-xl text-stone-900">Payment Successful!</h3>
          <p class="text-xs text-stone-600">Your order has been recorded and your cart is now cleared.</p>
        </div>

        <!-- Paystack Card Form -->
        <div id="paystack-form" class="p-6 space-y-5">
          <div class="flex items-center justify-between pb-3 border-b border-stone-100 text-xs">
            <span id="paystack-email" class="text-stone-500">customer@example.com</span>
            <span id="paystack-amount" class="font-display font-black text-base text-stone-900">Pay ₦800,000</span>
          </div>
          <div class="space-y-4 text-xs">
            <div>
              <label class="block text-stone-700 font-bold mb-1">Card Number</label>
              <input type="text" value="4084 0840 8408 4084" class="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-md font-mono text-sm" readonly />
            </div>
            <div class="grid grid-cols-2 gap-3">
              <div>
                <label class="block text-stone-700 font-bold mb-1">Card Expiry</label>
                <input type="text" value="08/28" class="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-md font-mono text-sm" readonly />
              </div>
              <div>
                <label class="block text-stone-700 font-bold mb-1">CVV</label>
                <input type="password" value="408" class="w-full px-3 py-2 bg-stone-50 border border-stone-200 rounded-md font-mono text-sm" readonly />
              </div>
            </div>
            <button
              id="paystack-pay-btn"
              onclick="window.simulatePaystackSuccess()"
              class="w-full py-3 bg-[#0BA4DB] hover:bg-[#0993C5] text-white font-bold text-sm rounded-md shadow-md transition-all cursor-pointer"
            >
              Pay ₦800,000
            </button>
          </div>
          <div class="pt-2 flex items-center justify-center gap-1.5 text-[10px] text-stone-400">
            <span>🔒 Secured by Paystack 256-Bit SSL</span>
          </div>
        </div>
      </div>
    </div>

    <!-- Order Summary Modal matching Screenshot_2026-11-11_214214_5cb49d51.png -->
    <div id="summary-modal" class="fixed inset-0 z-50 overflow-y-auto bg-black/45 backdrop-blur-2xs hidden items-center justify-center p-3 sm:p-6 animate-in fade-in duration-150">
      <div class="relative w-full max-w-lg bg-white rounded-md shadow-2xl p-6 sm:p-8 space-y-5 text-center" onclick="event.stopPropagation()">
        
        <!-- Header with customer's name in bold orange matching screenshot -->
        <h3 class="text-base sm:text-lg font-bold text-stone-900 leading-snug">
          Thank You, <span id="summary-customer-name" class="text-[#F97316]">Ade Adamu Chuks</span>, Your Order Has been Received
        </h3>

        <!-- Black circular checkmark icon matching photo -->
        <div class="flex justify-center my-2">
          <div class="w-18 h-18 sm:w-20 sm:h-20 rounded-full border-4 border-black flex items-center justify-center">
            <svg class="w-9 h-9 sm:w-10 sm:h-10 text-black stroke-black" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round">
              <polyline points="20 6 9 17 4 12"></polyline>
            </svg>
          </div>
        </div>

        <!-- Subtitle: Summary -->
        <h4 class="font-display font-bold text-xl text-stone-900">
          Summary
        </h4>

        <!-- Items Table: S/N, Item, Quantity -->
        <div class="overflow-x-auto text-left">
          <table class="w-full text-xs sm:text-sm">
            <thead>
              <tr class="border-b border-stone-200 text-stone-800 font-bold">
                <th class="pb-2 w-16">S/N</th>
                <th class="pb-2">Item</th>
                <th class="pb-2 text-right">Quantity</th>
              </tr>
            </thead>
            <tbody id="summary-table-body" class="divide-y divide-stone-100">
              <!-- Populated dynamically -->
            </tbody>
          </table>
        </div>

        <!-- Bottom right Ok button matching photo -->
        <div class="flex justify-end pt-3">
          <button
            onclick="window.closeSummaryModal()"
            class="py-2 px-8 bg-[#F97316] hover:bg-[#EA580C] text-white font-bold text-sm rounded-xs cursor-pointer shadow-xs transition-colors"
          >
            Ok
          </button>
        </div>

      </div>
    </div>
  `;
}

export function openPaystackModal(name, email, phone, total, onCartCleared) {
  activeCustomerName = name || 'Customer';

  // Snapshot current cart items for the summary modal before cart is emptied
  if (window.cart && Array.isArray(window.cart)) {
    activePurchasedItems = window.cart.map((item) => ({ ...item }));
  } else {
    activePurchasedItems = [];
  }

  // Retrieve test public key from .env file
  const publicKey =
    (import.meta.env && import.meta.env.VITE_PAYSTACK_PUBLIC_KEY) ||
    'pk_test_74af2fca92cd2363d82791f3f8b3fe76e73208b8';

  // Total amount in kobo (Paystack requires lowest currency denomination)
  const amountInKobo = Math.round(total * 100);

  // Check if Paystack Inline v2 is loaded
  if (typeof window.PaystackPop !== 'undefined') {
    try {
      const paystack = new window.PaystackPop();
      paystack.newTransaction({
        key: publicKey,
        email: email,
        amount: amountInKobo,
        onSuccess: () => {
          handleSuccessfulPayment(name, activePurchasedItems, onCartCleared);
        },
        onCancel: () => {
          console.log('Paystack transaction was closed by user.');
        }
      });
      return;
    } catch (err) {
      console.warn('PaystackPop v2 failed, falling back to legacy popup or simulation', err);
      if (typeof window.PaystackPop.setup === 'function') {
        const handler = window.PaystackPop.setup({
          key: publicKey,
          email: email,
          amount: amountInKobo,
          callback: () => {
            handleSuccessfulPayment(name, activePurchasedItems, onCartCleared);
          },
          onClose: () => {
            console.log('Paystack closed');
          }
        });
        handler.openIframe();
        return;
      }
    }
  }

  // Fallback interactive popup
  openSimulatedModal(name, email, total);
}

function openSimulatedModal(name, email, total) {
  const modal = document.getElementById('paystack-modal');
  const emailLabel = document.getElementById('paystack-email');
  const amountLabel = document.getElementById('paystack-amount');
  const payBtn = document.getElementById('paystack-pay-btn');

  if (emailLabel) emailLabel.textContent = email;
  if (amountLabel) amountLabel.textContent = `Pay ₦${total.toLocaleString()}`;
  if (payBtn) payBtn.textContent = `Pay ₦${total.toLocaleString()}`;

  const successBox = document.getElementById('paystack-success');
  const formBox = document.getElementById('paystack-form');
  if (successBox) successBox.classList.add('hidden');
  if (formBox) formBox.classList.remove('hidden');

  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

export function closePaystackModal() {
  const modal = document.getElementById('paystack-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

export function simulatePaystackSuccess() {
  closePaystackModal();
  handleSuccessfulPayment(activeCustomerName, activePurchasedItems, window.clearCartAndSave);
}

// Payment success handler
function handleSuccessfulPayment(customerName, items, onCartCleared) {
  // 1. Clear cart & update storage
  if (typeof onCartCleared === 'function') {
    onCartCleared();
  } else if (typeof window.clearCartAndSave === 'function') {
    window.clearCartAndSave();
  }

  // 2. Trigger SweetAlert for payment successful
  if (typeof window.Swal !== 'undefined') {
    window.Swal.fire({
      icon: 'success',
      title: 'Payment Successful',
      text: 'Your transaction has been processed successfully.',
      confirmButtonColor: '#F97316',
      confirmButtonText: 'View Order Summary',
      customClass: {
        confirmButton: 'font-bold'
      }
    }).then(() => {
      // 3. Show Summary Modal matching screenshot
      showSummaryModal(customerName, items);
    });
  } else {
    showSummaryModal(customerName, items);
  }
}

export function showSummaryModal(customerName, items) {
  const modal = document.getElementById('summary-modal');
  const nameSpan = document.getElementById('summary-customer-name');
  const tableBody = document.getElementById('summary-table-body');

  if (nameSpan) {
    nameSpan.textContent = customerName || 'Valued Customer';
  }

  if (tableBody) {
    if (!items || items.length === 0) {
      tableBody.innerHTML = `
        <tr>
          <td colspan="3" class="py-3 text-center text-stone-500">No items recorded</td>
        </tr>
      `;
    } else {
      tableBody.innerHTML = items
        .map(
          (item, index) => `
        <tr class="align-middle border-b border-stone-100">
          <td class="py-2.5 font-semibold text-stone-700">${index + 1}</td>
          <td class="py-2.5 font-medium text-stone-900">${item.name}</td>
          <td class="py-2.5 text-right font-bold text-stone-900 tabular-nums">${item.quantity}</td>
        </tr>
      `
        )
        .join('');
    }
  }

  if (modal) {
    modal.classList.remove('hidden');
    modal.classList.add('flex');
  }
}

export function closeSummaryModal() {
  const modal = document.getElementById('summary-modal');
  if (modal) {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
  }
}

// Global window attachments
window.openPaystackModal = openPaystackModal;
window.closePaystackModal = closePaystackModal;
window.simulatePaystackSuccess = simulatePaystackSuccess;
window.showSummaryModal = showSummaryModal;
window.closeSummaryModal = closeSummaryModal;
