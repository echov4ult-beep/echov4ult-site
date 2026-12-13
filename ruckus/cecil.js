(() => {
  const toggle = document.querySelector('#play-toggle');
  const time = document.querySelector('#play-time');
  const hint = document.querySelector('#play-hint');
  const initialHint = hint.textContent;
  let remaining = 30000;
  let deadline;
  let task = null;

  function stop() {
    clearInterval(task);
    task = null;
  }

  function tick() {
    remaining = Math.max(0, deadline - performance.now());
    const seconds = String(Math.ceil(remaining / 1000));
    if (time.textContent !== seconds) time.textContent = seconds;
    if (remaining === 0) {
      stop();
      toggle.textContent = 'Play again';
      hint.textContent = 'Time’s up! Did you keep a straight face?';
    } else if (remaining <= 15000 && hint.textContent === initialHint) {
      hint.textContent = 'Hint — Point to the guilty shoe.';
    }
  }

  toggle.addEventListener('click', () => {
    if (task !== null) {
      tick();
      stop();
      if (remaining) toggle.textContent = 'Resume';
      return;
    }
    if (!remaining) {
      remaining = 30000;
      hint.textContent = initialHint;
    }
    deadline = performance.now() + remaining;
    toggle.textContent = 'Pause';
    task = setInterval(tick, 100);
    tick();
  });

  document.querySelector('#play-reset').addEventListener('click', () => {
    stop();
    remaining = 30000;
    time.textContent = '30';
    toggle.textContent = 'Start round';
    hint.textContent = initialHint;
  });
  document.querySelector('.game-clock').hidden = false;
})();
