/**
 * Standardized postMessage Studio <-> Sandbox Bridge.
 * Allows live parameter updates, speed multiplier (0.5x / 1x / 1.5x), stage theme (light/dark), and reset.
 */
export const STUDIO_BRIDGE_JS = `
(function(global) {
  const FORMA = global.FORMA || (global.FORMA = {});
  const listeners = new Set();

  FORMA.speed = FORMA.speed || 1;
  FORMA.theme = FORMA.theme || 'light';
  FORMA.params = FORMA.params || {};

  function applyTheme(theme) {
    FORMA.theme = theme === 'dark' ? 'dark' : 'light';
    document.documentElement.setAttribute('data-theme', FORMA.theme);
    document.body.setAttribute('data-theme', FORMA.theme);
  }

  function applyAccentVar() {
    if (FORMA.params && typeof FORMA.params.accent === 'string') {
      document.documentElement.style.setProperty('--accent', FORMA.params.accent);
      if (document.body) {
        document.body.style.setProperty('--accent', FORMA.params.accent);
      }
    }
  }

  FORMA.onUpdate = function(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  };

  function emit(reason) {
    applyAccentVar();
    listeners.forEach(fn => {
      try { fn({ params: FORMA.params, theme: FORMA.theme, speed: FORMA.speed, reason }); } catch (e) {}
    });
  }

  window.addEventListener('message', (event) => {
    const msg = event.data;
    if (!msg || msg.source !== 'forma-studio') return;
    if (msg.type === 'SET_SPEED' && typeof msg.speed === 'number') {
      FORMA.speed = msg.speed;
      emit('speed');
    } else if (msg.type === 'SET_THEME' && (msg.theme === 'light' || msg.theme === 'dark')) {
      applyTheme(msg.theme);
      emit('theme');
    } else if (msg.type === 'SET_PARAMS' && msg.params && typeof msg.params === 'object') {
      FORMA.params = Object.assign({}, FORMA.params, msg.params);
      emit('params');
    } else if (msg.type === 'RESET') {
      if (msg.params) FORMA.params = Object.assign({}, msg.params);
      if (msg.theme) applyTheme(msg.theme);
      if (typeof msg.speed === 'number') FORMA.speed = msg.speed;
      emit('reset');
    }
  });

  applyTheme(FORMA.theme);
  applyAccentVar();
})(window);
`;
