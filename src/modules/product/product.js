/**
 * product.js
 * Product catalog data and section rendering with faint hover price pop-up.
 */

export const PRODUCTS = [
  {
    id: 'samsung-tv',
    name: 'SAMSUNG TV',
    priceNaira: 500000,
    renderImage: () => `
      <div class="relative w-full aspect-[4/3] bg-[#EAEAEA] flex flex-col items-center justify-end overflow-hidden">
        <div class="absolute inset-0 bg-gradient-to-b from-[#F5F5F5] to-[#E5E5E5]"></div>
        <div class="relative z-10 w-[82%] aspect-[16/9] bg-[#111] rounded-xs p-1.5 shadow-xl border border-stone-800 flex items-center justify-center -translate-y-8">
          <div class="w-full h-full bg-gradient-to-tr from-slate-900 via-slate-800 to-sky-950 flex flex-col items-center justify-center relative overflow-hidden">
            <span class="text-white/30 font-bold text-xs tracking-widest uppercase">SAMSUNG</span>
            <div class="absolute inset-0 bg-gradient-to-t from-sky-500/10 via-transparent to-white/5 pointer-events-none"></div>
          </div>
          <div class="absolute -bottom-6 w-1 h-6 bg-stone-300"></div>
        </div>
        <div class="relative z-20 w-full h-12 bg-white border-t border-stone-200 shadow-md flex items-center justify-around px-4">
          <div class="w-14 h-7 bg-stone-300/80 rounded-xs flex items-center justify-center text-[8px] text-stone-600 font-semibold shadow-inner">STORAGE</div>
          <div class="w-14 h-7 bg-stone-300/80 rounded-xs flex items-center justify-center text-[8px] text-stone-600 font-semibold shadow-inner">STORAGE</div>
          <div class="w-14 h-7 bg-stone-300/80 rounded-xs flex items-center justify-center text-[8px] text-stone-600 font-semibold shadow-inner">STORAGE</div>
        </div>
      </div>
    `
  },
  {
    id: 'pixel-4a',
    name: 'PIXEL 4a',
    priceNaira: 250000,
    renderImage: () => `
      <div class="relative w-full aspect-[4/3] bg-[#E8E8E8] flex items-center justify-center overflow-hidden p-4">
        <div class="absolute inset-0 bg-gradient-to-br from-[#F0F0F0] to-[#DFDFDF]"></div>
        <div class="relative z-10 w-28 h-36 bg-white rounded-md shadow-lg border border-stone-200 p-2.5 flex flex-col justify-between -rotate-6 transform">
          <div class="w-4 h-4 rounded-full border-2 border-stone-300 flex items-center justify-center">
            <span class="text-[7px] font-bold text-sky-600">G</span>
          </div>
          <div class="space-y-1">
            <div class="text-[10px] font-bold text-stone-800 tracking-tight">Pixel 4a</div>
            <div class="h-1 w-8 bg-orange-400 rounded-full"></div>
          </div>
        </div>
        <div class="relative z-20 w-24 h-40 bg-[#1A1A1A] rounded-2xl shadow-2xl border-2 border-stone-700 p-1.5 flex flex-col justify-between rotate-6 transform -ml-6">
          <div class="w-full h-full bg-[#242424] rounded-xl flex flex-col items-center justify-between p-2">
            <div class="self-start w-2 h-2 rounded-full bg-black ml-1 mt-0.5"></div>
            <div class="text-center text-[9px] text-white/70 font-semibold">Google</div>
            <div class="w-6 h-0.5 bg-stone-500 rounded-full mb-1"></div>
          </div>
          <div class="absolute -top-1 right-2 w-4 h-4 bg-stone-900 rounded-xs border border-stone-700"></div>
        </div>
      </div>
    `
  },
  {
    id: 'ps-5',
    name: 'PS 5',
    priceNaira: 300000,
    renderImage: () => `
      <div class="relative w-full aspect-[4/3] bg-[#EEEEEE] flex items-center justify-center overflow-hidden p-3">
        <div class="absolute inset-0 bg-gradient-to-tr from-[#E6E6E6] via-[#F2F2F2] to-[#EAEAEA]"></div>
        <div class="relative z-10 w-28 h-44 flex items-center justify-center">
          <div class="absolute left-1 w-10 h-40 bg-white rounded-tr-3xl rounded-br-md shadow-md border-r border-stone-200 transform -skew-y-3"></div>
          <div class="relative z-10 w-12 h-38 bg-[#0D0D11] rounded-xs shadow-xl flex flex-col justify-between py-3 items-center">
            <div class="w-1 h-14 bg-sky-500 shadow-[0_0_8px_#0ea5e9]"></div>
            <div class="w-6 h-0.5 bg-stone-600 rounded-full"></div>
            <div class="w-2 h-2 rounded-full bg-stone-700"></div>
          </div>
          <div class="absolute right-1 w-10 h-40 bg-white rounded-tl-3xl rounded-bl-md shadow-md border-l border-stone-200 transform skew-y-3"></div>
          <div class="absolute -bottom-2 w-20 h-4 bg-stone-900 rounded-full shadow-md"></div>
        </div>
      </div>
    `
  },
  {
    id: 'macbook-pro',
    name: 'MACBOOK PRO',
    priceNaira: 650000,
    renderImage: () => `
      <div class="relative w-full aspect-[4/3] bg-[#EAEAEA] flex items-center justify-center overflow-hidden p-4">
        <div class="absolute inset-0 bg-gradient-to-br from-[#F4F4F4] to-[#DBDBDB]"></div>
        <div class="relative z-10 flex flex-col items-center">
          <div class="w-40 h-26 bg-[#181818] rounded-t-lg border-2 border-stone-400 p-1 shadow-xl flex items-center justify-center">
            <div class="w-full h-full bg-gradient-to-tr from-sky-900 via-indigo-900 to-slate-900 rounded flex items-center justify-center">
              <span class="text-[9px] text-white/40 font-mono">macOS</span>
            </div>
          </div>
          <div class="w-48 h-10 bg-[#D4D4D8] rounded-b-md shadow-2xl border-t border-stone-300 flex flex-col items-center justify-between p-1">
            <div class="w-36 h-4 bg-[#262626] rounded-xs shadow-inner"></div>
            <div class="w-14 h-3 bg-stone-200 rounded-xs border border-stone-300"></div>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 'airpods',
    name: 'AIRPODS',
    priceNaira: 120000,
    renderImage: () => `
      <div class="relative w-full aspect-[4/3] bg-[#EAEAEA] flex items-center justify-center overflow-hidden p-4">
        <div class="absolute inset-0 bg-gradient-to-tr from-[#EFEFEF] to-[#DCDCDC]"></div>
        <div class="relative z-10 flex items-center gap-3">
          <div class="w-6 h-14 bg-white rounded-t-full rounded-b-lg shadow-md border border-stone-200 transform -rotate-12 flex flex-col items-center p-1">
            <div class="w-4 h-4 rounded-full bg-white shadow-xs"></div>
            <div class="w-1.5 h-7 bg-white mt-1"></div>
            <div class="w-1.5 h-1 bg-stone-300 rounded-full mt-auto"></div>
          </div>
          <div class="w-24 h-20 bg-white rounded-2xl shadow-xl border border-stone-200 p-2 flex flex-col items-center justify-between">
            <div class="w-full h-1 border-b border-stone-200"></div>
            <div class="w-2 h-2 rounded-full bg-emerald-500 shadow-sm"></div>
            <div class="w-5 h-1 bg-stone-200 rounded-full"></div>
          </div>
          <div class="w-6 h-14 bg-white rounded-t-full rounded-b-lg shadow-md border border-stone-200 transform rotate-12 flex flex-col items-center p-1">
            <div class="w-4 h-4 rounded-full bg-white shadow-xs"></div>
            <div class="w-1.5 h-7 bg-white mt-1"></div>
            <div class="w-1.5 h-1 bg-stone-300 rounded-full mt-auto"></div>
          </div>
        </div>
      </div>
    `
  },
  {
    id: 'smart-watch',
    name: 'SMART WATCH',
    priceNaira: 85000,
    renderImage: () => `
      <div class="relative w-full aspect-[4/3] bg-[#EAEAEA] flex items-center justify-center overflow-hidden p-4">
        <div class="absolute inset-0 bg-gradient-to-tr from-[#EDEDED] to-[#DADADA]"></div>
        <div class="relative z-10 flex flex-col items-center">
          <div class="w-10 h-7 bg-stone-800 rounded-t-md shadow-xs"></div>
          <div class="relative w-22 h-26 bg-stone-900 rounded-2xl border-2 border-stone-600 shadow-xl flex items-center justify-center p-1.5">
            <div class="w-full h-full bg-black rounded-xl flex flex-col items-center justify-center text-white">
              <span class="text-xs font-mono font-bold text-orange-500">10:09</span>
              <span class="text-[7px] text-stone-400">72 BPM</span>
            </div>
            <div class="absolute -right-2 top-6 w-1.5 h-4 bg-stone-400 rounded-r-xs"></div>
          </div>
          <div class="w-10 h-7 bg-stone-800 rounded-b-md shadow-xs"></div>
        </div>
      </div>
    `
  }
];

export function renderProductSection(container) {
  if (!container) return;

  container.innerHTML = `
    <section id="shop" class="w-full bg-white py-14 px-4 sm:px-6 lg:px-8">
      <div class="max-w-6xl mx-auto">
        <h2 class="text-center font-display font-black text-3xl sm:text-4xl text-[#111111] uppercase tracking-wide mb-10">
          OUR GADGETS
        </h2>

        <!-- 3-Column Product Grid -->
        <div id="products-grid" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10">
          ${PRODUCTS.map(
            (product) => `
            <article class="product-card group relative flex flex-col items-center bg-white rounded-lg p-2 transition-all">
              <div class="product-image-wrap relative w-full overflow-hidden rounded-md border border-stone-200 shadow-xs">
                ${product.renderImage()}
                
                <!-- Faint Pop Up Price on Hover directly on the photo -->
                <div class="price-popup-overlay">
                  <div class="price-popup-badge">
                    ₦${product.priceNaira.toLocaleString()}
                  </div>
                </div>
              </div>

              <!-- Title: Bold Uppercase Centered -->
              <h3 class="mt-4 font-display font-black text-lg sm:text-xl text-[#111111] uppercase tracking-wide text-center">
                ${product.name}
              </h3>

              <!-- Orange ADD TO CART button -->
              <button
                onclick="window.handleAddToCart('${product.id}')"
                class="mt-3 w-full py-2.5 px-4 bg-[#F97316] hover:bg-[#EA580C] active:scale-98 text-white font-black text-xs sm:text-sm tracking-wider uppercase rounded-xs shadow-xs transition-all duration-150 cursor-pointer"
              >
                ADD TO CART
              </button>
            </article>
          `
          ).join('')}
        </div>
      </div>
    </section>
  `;
}
