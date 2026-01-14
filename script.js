// Script to animate the dashboard image when it enters the viewport.
// Uses the IntersectionObserver API to detect when the element is visible
// and then adds a class to trigger CSS transitions.

document.addEventListener('DOMContentLoaded', () => {
  const target = document.querySelector('.dashboard-card');
  if (!target) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('animate');
          obs.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.2,
    },
  );

  observer.observe(target);
});