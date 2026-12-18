document.documentElement.classList.add('js');

const header = document.querySelector('.header');
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.getElementById('site-nav');
const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const updateHeader = () => header.classList.toggle('is-scrolled', window.scrollY > 40);
updateHeader();
window.addEventListener('scroll', updateHeader, { passive: true });

const setMenu = (open) => {
  menuToggle.setAttribute('aria-expanded', String(open));
  header.classList.toggle('is-open', open);
};
menuToggle.addEventListener('click', () => {
  setMenu(menuToggle.getAttribute('aria-expanded') !== 'true');
});
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

document.querySelectorAll('.brand-tile').forEach((tile) => {
  const img = tile.querySelector('img');
  tile.dataset.brand = img ? img.alt : tile.textContent.trim();
});

document.querySelectorAll('[data-carousel]').forEach((carousel) => {
  const track = carousel.querySelector('.carousel-track');
  const isLoop = carousel.classList.contains('loop-carousel');
  let busy = false;

  const loopStep = (direction) => {
    if (busy || !track.firstElementChild) return;
    busy = true;
    track.scrollLeft = 0;
    const distance = track.firstElementChild.offsetWidth + 20;
    const setShift = (value, animate) => {
      track.style.setProperty('--shift', `${value}px`);
      track.classList.toggle('is-animating', animate);
    };
    if (direction > 0) {
      setShift(-distance, true);
      setTimeout(() => {
        setShift(0, false);
        track.appendChild(track.firstElementChild);
        busy = false;
      }, 400);
    } else {
      track.prepend(track.lastElementChild);
      setShift(-distance, false);
      void track.offsetWidth;
      setShift(0, true);
      setTimeout(() => {
        track.classList.remove('is-animating');
        busy = false;
      }, 400);
    }
  };

  carousel.querySelectorAll('[data-step]').forEach((button) => {
    button.addEventListener('click', () => {
      if (isLoop) {
        loopStep(Number(button.dataset.step));
        return;
      }
      const item = track.firstElementChild;
      const step = item ? item.offsetWidth + 20 : track.clientWidth;
      track.scrollBy({ left: Number(button.dataset.step) * step });
    });
  });
});

if ('IntersectionObserver' in window && !reduceMotion.matches) {
  const sections = document.querySelectorAll('main section:not(.hero)');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  sections.forEach((section) => {
    section.classList.add('reveal');
    observer.observe(section);
  });
}
