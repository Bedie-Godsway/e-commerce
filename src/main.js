/**
 * main.js
 * Central entry point importing and mounting each module into its respective section.
 */

import { renderNavbar } from './modules/navbar/navbar.js';
import { renderHero } from './modules/hero/hero.js';
import { renderAbout } from './modules/about/about.js';
import { renderProductSection } from './modules/product/product.js';
import { renderFooter } from './modules/footer/footer.js';
import { renderCartModals, updateCartBadge, setupInputValidation } from './modules/cart/cart.js';
import { renderPaystackAndSummaryModals } from './modules/paystack/paystack.js';

// Smooth scrolling function for navigation links
export function scrollToSection(id) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
}

window.scrollToSection = scrollToSection;

// Initialize and mount all modules on DOM load
document.addEventListener('DOMContentLoaded', () => {
  // 1. Mount navigation bar
  renderNavbar(document.getElementById('navbar-root'));

  // 2. Mount hero intro section
  renderHero(document.getElementById('hero-root'));

  // 3. Mount about section
  renderAbout(document.getElementById('about-root'));

  // 4. Mount shop product section
  renderProductSection(document.getElementById('shop-root'));

  // 5. Mount footer
  renderFooter(document.getElementById('footer-root'));

  // 6. Mount cart modals (cart table + alert dialog)
  renderCartModals(document.getElementById('cart-modals-root'));

  // 7. Mount Paystack simulation & Order Summary modals
  renderPaystackAndSummaryModals(document.getElementById('paystack-modals-root'));

  // 8. Set up cart badge and input validation
  updateCartBadge();
  setupInputValidation();
});
