/**
 * about.js
 * About section HTML template matching the photo banner.
 */

export function renderAbout(container) {
  if (!container) return;

  container.innerHTML = `
    <section id="about" class="w-full bg-black text-white py-12 sm:py-16 px-6 sm:px-12 md:px-20 text-center">
      <div class="max-w-4xl mx-auto">
        <p class="text-base sm:text-lg md:text-xl font-normal leading-relaxed text-[#F5F5F5]">
          E-Millenial Store is an hypothetical online store for gadgets we believe every ‘Millenial’ or ‘Gen-Z’ should have today. We’ve got mobile phones, laptops, smartwatches and other gadgets. Explore all our gadgets and choose the ones that suit you.
        </p>
      </div>
    </section>
  `;
}
