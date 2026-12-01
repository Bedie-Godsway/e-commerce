/**
 * hero.js
 * Hero/Intro section HTML template and CTA actions.
 */

export function renderHero(container) {
  if (!container) return;

  container.innerHTML = `
    <section id="home" class="relative bg-[#FBF5ED] pt-8 sm:pt-14 pb-0 overflow-hidden">
      <div class="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <!-- Left Bold Orange Block Title -->
          <div class="lg:col-span-5 text-center lg:text-left space-y-2">
            <h1 class="font-display font-black text-5xl sm:text-6xl md:text-7xl lg:text-6xl xl:text-7xl leading-[1.05] tracking-tight text-[#F97316]">
              THE E-
              <span class="block text-[#F97316]">MILLENIAL</span>
              <span class="block text-[#F97316]">STORE</span>
            </h1>
          </div>

          <!-- Right Visual: Smartphone with surrounding gadgets -->
          <div class="lg:col-span-7 flex justify-center">
            <div class="relative w-full max-w-md aspect-square flex items-center justify-center">
              
              <!-- Central Smartphone -->
              <div class="relative z-10 w-44 sm:w-52 h-80 sm:h-92 rounded-[2.5rem] bg-gradient-to-b from-sky-100 via-sky-50 to-orange-50 p-2.5 shadow-2xl border-4 border-sky-200/90 flex flex-col items-center justify-between">
                <div class="w-16 h-3.5 bg-sky-200/80 rounded-full mt-1"></div>
                <div class="w-full flex-1 flex flex-col items-center justify-center px-3 text-center my-2">
                  <div class="bg-[#F97316] text-white px-3.5 py-1.5 rounded-xl font-display font-black text-2xl tracking-tight shadow-sm">
                    EMS
                  </div>
                  <p class="mt-2 text-[10px] sm:text-[11px] font-medium text-orange-950/70 leading-tight">
                    ...where millenials shop for gadgets
                  </p>
                </div>
                <div class="w-20 h-1.5 bg-sky-300/80 rounded-full mb-1"></div>
              </div>

              <!-- Surrounding Gadgets -->
              <div class="absolute top-4 left-6 z-20 w-12 h-12 bg-white/90 backdrop-blur-xs rounded-xl shadow-md border border-stone-200 flex items-center justify-center text-sky-600">
                <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="6" y="5" width="12" height="14" rx="4" />
                  <path d="M9 2h6v3H9zM9 19h6v3H9z" />
                </svg>
              </div>

              <div class="absolute top-8 right-6 z-20 w-12 h-12 bg-white/90 backdrop-blur-xs rounded-xl shadow-md border border-stone-200 flex items-center justify-center text-sky-600">
                <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <path d="M3 14h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a9 9 0 0 1 18 0v7a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3" />
                </svg>
              </div>

              <div class="absolute bottom-8 left-4 z-20 w-12 h-12 bg-white/90 backdrop-blur-xs rounded-xl shadow-md border border-stone-200 flex items-center justify-center text-sky-600">
                <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <rect x="2" y="4" width="20" height="16" rx="2" />
                  <path d="M6 8h.01M10 8h.01M14 8h.01M18 8h.01M6 12h.01M10 12h.01M14 12h.01M18 12h.01M8 16h8" />
                </svg>
              </div>

              <div class="absolute bottom-6 right-8 z-20 w-12 h-12 bg-white/90 backdrop-blur-xs rounded-xl shadow-md border border-stone-200 flex items-center justify-center text-sky-600">
                <svg class="w-7 h-7" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                  <line x1="6" y1="12" x2="10" y2="12" />
                  <line x1="8" y1="10" x2="8" y2="14" />
                  <circle cx="15" cy="13" r="1" />
                  <circle cx="17" cy="11" r="1" />
                  <rect x="2" y="6" width="20" height="12" rx="4" />
                </svg>
              </div>

            </div>
          </div>
        </div>

        <!-- Centered Orange SHOP NOW Button -->
        <div class="flex justify-center pt-8 pb-10">
          <button
            onclick="window.scrollToSection('shop')"
            class="py-3 px-12 bg-[#F97316] hover:bg-[#EA580C] active:scale-98 text-white font-display font-black text-lg sm:text-xl uppercase tracking-wider rounded-xs shadow-md transition-all duration-150 cursor-pointer"
          >
            SHOP NOW
          </button>
        </div>

      </div>
    </section>
  `;
}
