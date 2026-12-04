document.getElementById('demoBtn')?.addEventListener('click', () => {
  console.log('best.js ran!');
  document.getElementById('status').textContent = 'best.js executed at ' + new Date().toLocaleTimeString();
});