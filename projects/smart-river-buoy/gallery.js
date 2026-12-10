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

  const gallery = document.querySelector('#gallery');
  if (!gallery) return;

  const intro = gallery.querySelector('.sectionhead p');
  if (intro) intro.textContent = 'From the working buoy to its sensing and alert systems, these are the parts we can show and explain.';

  gallery.querySelectorAll('.gallerygrid img').forEach((image, index) => {
    const replacement = galleryImages[index];
    if (!replacement) return;
    image.src = replacement.src;
    image.alt = replacement.alt;
  });
})();

