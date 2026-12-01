/**
 * footer.js
 * Footer HTML template.
 */

export function renderFooter(container) {
  if (!container) return;

  container.innerHTML = `
    <footer class="w-full bg-[#1A1A1A] text-stone-400 py-8 px-4 text-center text-xs">
      <div class="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
        <div class="flex items-center gap-2">
          <span class="bg-[#F97316] text-white font-black px-2 py-0.5 rounded-xs text-xs">EMS</span>
          <span class="font-bold text-white">THE E-MILLENIAL STORE</span>
        </div>
        <div>
          © 2026 E-Millenial Store · Built with simple HTML, CSS, JavaScript & Local Storage
        </div>
      </div>
    </footer>
  `;
}
