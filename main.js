const svg = document.getElementById('topology');
const nodes = document.querySelectorAll('g.node');

const syncActiveState = () => {
  const anyActive = Array.from(nodes).some((n) => n.classList.contains('active'));
  svg.classList.toggle('has-active', anyActive);
};

// Ambient cursor spotlight across the dot-grid canvas
window.addEventListener('pointermove', (event) => {
  document.documentElement.style.setProperty('--mx', `${event.clientX}px`);
  document.documentElement.style.setProperty('--my', `${event.clientY}px`);
}, { passive: true });

// Click or keyboard toggle to pin/unpin a letter node
nodes.forEach((node) => {
  node.addEventListener('click', (event) => {
    if (event.target.closest('a')) return;
    node.classList.toggle('active');
    syncActiveState();
  });

  node.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      node.classList.toggle('active');
      syncActiveState();
    }
  });
});

// Press Esc to unpin all nodes
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape') {
    nodes.forEach((node) => node.classList.remove('active'));
    syncActiveState();
  }
});
