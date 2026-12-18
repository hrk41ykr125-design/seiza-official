/**
 * seiza Official Website — Instant Time-of-Day Theme Resolver
 * Runs synchronously in <head> before first paint to prevent theme flicker (FOUC).
 *
 * Schedule (visitor's local system time):
 *   05:00 - 10:59 -> morning (朝)
 *   11:00 - 15:59 -> day     (昼)
 *   16:00 - 18:59 -> evening (夕方)
 *   19:00 - 04:59 -> night   (夜)
 */
(function () {
  var VALID = { morning: true, day: true, evening: true, night: true };

  function detectSystemTime() {
    var h = new Date().getHours();
    if (h >= 5 && h < 11) return 'morning';
    if (h >= 11 && h < 16) return 'day';
    if (h >= 16 && h < 19) return 'evening';
    return 'night';
  }

  function resolveInitialTime() {
    try {
      var q = new URLSearchParams(window.location.search).get('time');
      if (q === 'auto') {
        sessionStorage.removeItem('seiza_time_override');
        return { mode: 'auto', time: detectSystemTime() };
      }
      if (q && VALID[q]) {
        sessionStorage.setItem('seiza_time_override', q);
        return { mode: 'manual', time: q };
      }
      var saved = sessionStorage.getItem('seiza_time_override');
      if (saved && VALID[saved]) {
        return { mode: 'manual', time: saved };
      }
    } catch (_) {}
    return { mode: 'auto', time: detectSystemTime() };
  }

  var state = resolveInitialTime();
  document.documentElement.dataset.time = state.time;
  document.documentElement.dataset.timeMode = state.mode;

  window.SeizaTime = {
    detectSystemTime: detectSystemTime,
    getTime: function () {
      return document.documentElement.dataset.time || detectSystemTime();
    },
    getMode: function () {
      return document.documentElement.dataset.timeMode || 'auto';
    },
    setTime: function (value) {
      var mode = 'auto';
      var nextTime;
      if (value && VALID[value]) {
        mode = 'manual';
        nextTime = value;
        try { sessionStorage.setItem('seiza_time_override', value); } catch (_) {}
      } else {
        mode = 'auto';
        nextTime = detectSystemTime();
        try { sessionStorage.removeItem('seiza_time_override'); } catch (_) {}
      }
      document.documentElement.dataset.time = nextTime;
      document.documentElement.dataset.timeMode = mode;
      window.dispatchEvent(new CustomEvent('seiza:timechange', { detail: { time: nextTime, mode: mode } }));
      return { time: nextTime, mode: mode };
    }
  };
})();
