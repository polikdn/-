document.addEventListener('DOMContentLoaded', () => {
  const timers = document.querySelectorAll('.timer');

  timers.forEach(initTimer);

  function initTimer(timerEl) {
    const p = timerEl.querySelector('p');
    if (!p) return;

    const startText = (p.textContent || '').trim();
    const parts = startText.split(':').map(s => parseInt(s, 10));
    if (parts.some(isNaN) || (parts.length !== 2 && parts.length !== 3)) {
      console.warn('timer: неверный формат времени — ожидается HH:MM:SS или MM:SS:', startText);
      return;
    }

    let totalSeconds = 0;
    if (parts.length === 3) { 
      totalSeconds = parts[0]*3600 + parts[1]*60 + parts[2];
    } else { 
      totalSeconds = parts[0]*60 + parts[1];
    }

    const endTs = Date.now() + totalSeconds * 1000;

    let intervalId = null;
    let finished = false;

    function formatTime(sec) {
      sec = Math.max(0, sec);
      const h = Math.floor(sec / 3600);
      const m = Math.floor((sec % 3600) / 60);
      const s = sec % 60;
      if (h > 0) {
        return String(h).padStart(2,'0') + ':' + String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
      } else {
        return String(m).padStart(2,'0') + ':' + String(s).padStart(2,'0');
      }
    }

    function tick() {
      const remainMs = endTs - Date.now();
      const remainSec = Math.ceil(remainMs / 1000);
      if (remainSec <= 0) {
        p.textContent = (parts.length === 3 ? '00:00:00' : '00:00');
        stop();
        onEnd();
      } else {
        p.textContent = formatTime(remainSec);
      }
    }

    function start() {
      if (intervalId) return;
      tick();
      intervalId = setInterval(tick, 250);
    }

    function stop() {
      if (intervalId) {
        clearInterval(intervalId);
        intervalId = null;
      }
    }

    function onEnd() {
      if (finished) return;
      finished = true;
      const ev = new CustomEvent('timerEnded', { detail: { element: timerEl } });
      timerEl.dispatchEvent(ev);
    }

    start();

    timerEl._countdown = {
      stop,
      start,
      isRunning: () => !!intervalId
    };
  }
});