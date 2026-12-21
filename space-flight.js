(() => {
  const canvas = document.getElementById('space-flight');
  const toggle = document.getElementById('space-flight-toggle');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const { width, height } = canvas;
  const motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  // Use the artwork's coordinates at double resolution for small points of light.
  ctx.scale(2, 2);
  const stars = Array.from({ length: 135 }, () => ({
    x: Math.random() * width / 2,
    y: Math.random() * height / 2,
    radius: .35 + Math.random() * .95,
    phase: Math.random() * Math.PI * 2,
    speed: 1 + Math.random() * 3,
  }));

  function draw(time) {
    ctx.clearRect(0, 0, width / 2, height / 2);
    ctx.save();
    ctx.fillStyle = '#edfaff';
    for (const star of stars) {
      const y = (star.y - time * star.speed % (height / 2) + height / 2) % (height / 2);
      ctx.globalAlpha = .42 + .34 * Math.sin(time * star.speed + star.phase);
      ctx.beginPath();
      ctx.arc(star.x, y, star.radius, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.globalAlpha = 1;
    ctx.translate(330, 39);
    const pulse = .9 + .22 * Math.cos(time * 2.4);
    ctx.scale(pulse, pulse);
    ctx.shadowColor = '#94f6ff';
    ctx.shadowBlur = 18;
    ctx.beginPath();
    ctx.moveTo(0, -9);
    ctx.quadraticCurveTo(0, 0, 12, 0);
    ctx.quadraticCurveTo(0, 0, 0, 9);
    ctx.quadraticCurveTo(0, 0, -12, 0);
    ctx.quadraticCurveTo(0, 0, 0, -9);
    ctx.fill();
    ctx.restore();
  }

  let elapsed = 0;
  let lastFrame = null;
  let frame = 0;
  let playing = false;

  function animate(now) {
    if (lastFrame !== null) elapsed += Math.min(now - lastFrame, 40) / 1000;
    lastFrame = now;
    draw(elapsed);
    frame = requestAnimationFrame(animate);
  }

  function setPlaying(next) {
    canvas.parentElement.classList.toggle('paused', !next);
    toggle.title = next ? 'Pause animation' : 'Play animation';
    toggle.setAttribute('aria-label', toggle.title);
    if (playing === next) return;
    playing = next;
    lastFrame = null;
    if (playing) frame = requestAnimationFrame(animate);
    else cancelAnimationFrame(frame);
  }

  draw(0);
  toggle.textContent = '';
  toggle.hidden = false;
  toggle.addEventListener('click', () => setPlaying(!playing));
  motion.addEventListener('change', event => setPlaying(!event.matches));
  setPlaying(!motion.matches);
})();