/**
 * navbar.js
 * Navbar HTML template, navigation scrolling, and cart badge counter.
 */

export function renderNavbar(container) {
  if (!container) return;

  container.innerHTML = `
    <header class="fixed inset-x-0 top-0 z-40 bg-[#FBF5ED] border-b border-[#EEDFCE] transition-all">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        
        <!-- EMS Logo Badge: Orange box with bold white EMS -->
        <a href="#home" class="flex items-center cursor-pointer focus:outline-none" aria-label="EMS Home">
          <div class="bg-[#F97316] hover:bg-[#EA580C] text-white px-4 py-1.5 rounded-xs font-display font-black text-2xl tracking-tight transition-colors">
            EMS
          </div>
        </a>

        <!-- Center Nav Links: Intro About Shop -->
        <nav class="hidden md:flex items-center gap-10">
          <button onclick="window.scrollToSection('home')" class="text-base font-bold text-stone-800 hover:text-[#F97316] transition-colors cursor-pointer">
            Intro
          </button>
          <button onclick="window.scrollToSection('about')" class="text-base font-bold text-stone-800 hover:text-[#F97316] transition-colors cursor-pointer">
            About
          </button>
          <button onclick="window.scrollToSection('shop')" class="text-base font-bold text-stone-800 hover:text-[#F97316] transition-colors cursor-pointer">
            Shop
          </button>
        </nav>

        <!-- Right Cart Pill: Orange pill with cart icon & distinct item count -->
        <div class="flex items-center gap-3">
          <button
            onclick="window.openCart()"
            aria-label="View Shopping Cart"
            class="flex items-center gap-2.5 bg-[#F97316] hover:bg-[#EA580C] active:scale-95 text-white px-5 py-2 rounded-full font-bold shadow-xs transition-all cursor-pointer"
          >
            <svg class="w-5 h-5 fill-white" viewBox="0 0 24 24">
              <path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96 0 1.1.9 2 2 2h12v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63h7.45c.75 0 1.41-.41 1.75-1.03l3.58-6.49c.08-.14.12-.31.12-.48 0-.55-.45-1-1-1H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/>
            </svg>
            <span id="cart-count" class="font-display font-black text-lg tabular-nums leading-none">
              0
            </span>
          </button>
        </div>
      </div>
    </header>
  `;
}
