(() => {
  const galleryImages = [
    {
      src: '../../assets/smart-river-buoy-real-build.jpg',
      alt: 'Working Smart River Buoy prototype with solar panels, display and electronics'
    },
    {
      src: '../../assets/smart-river-buoy-river-alert.jpg',
      alt: 'RiverGuard alert shown on a phone beside the river'
    },
    {
      src: '../../assets/smart-river-buoy-sensor-board.jpg',
      alt: 'Smart River Buoy sensor board showing pH, turbidity, temperature and GPS wiring'
    }
  ];

  let gallery = document.querySelector('#gallery');
  if (!gallery) {
    // Compatibility fallback for an older Pages cache that may still serve the
    // buoy page without its gallery section. Keep the project usable while the
    // page cache catches up, and still use the supplied local images.
    gallery = document.createElement('section');
    gallery.className = 'gallery';
    gallery.id = 'gallery';
    gallery.innerHTML = `
      <div class="wrap">
        <div class="sectionhead">
          <div class="kicker">A look at the working system</div>
          <h2>Built for the river environment.</h2>
          <p>From the working buoy to its sensing and alert systems, these are the parts we can show and explain.</p>
        </div>
        <div class="gallerygrid">
          <div class="gallerymain"><img alt=""></div>
          <div class="galleryside"><img alt=""><img alt=""></div>
        </div>
      </div>`;
    const duststorm = document.querySelector('#duststorm');
    (duststorm || document.querySelector('footer') || document.body.lastElementChild)?.before(gallery);
  }

  const intro = gallery.querySelector('.sectionhead p');
  if (intro) intro.textContent = 'From the working buoy to its sensing and alert systems, these are the parts we can show and explain.';

  gallery.querySelectorAll('.gallerygrid img').forEach((image, index) => {
    const replacement = galleryImages[index];
    if (!replacement) return;
    image.src = replacement.src;
    image.alt = replacement.alt;
  });
})();

