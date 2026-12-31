  const card = document.getElementById('card');
  const song = document.getElementById('song');
  const note = document.getElementById('note');
  card.addEventListener('click', () => {
    const open = card.classList.toggle('open');
    if (!open) { song.pause(); return; }
    song.play().catch(() => note.textContent = "Add mundo.mp3 beside this file to hear the song 🎵");
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for (let i = 0; i < 40; i++) {
      const b = document.createElement('span');
      b.className = 'bit';
      b.textContent = ['❤️','💖','✨','🎉'][i % 4];
      b.style.left = Math.random() * 100 + 'vw';
      b.style.fontSize = 14 + Math.random() * 20 + 'px';
      b.style.animationDuration = 2.5 + Math.random() * 2.5 + 's';
      b.style.animationDelay = Math.random() + 's';
      b.onanimationend = () => b.remove();
      document.body.appendChild(b);
    }
  });
