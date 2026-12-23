/* The game as an app: a sign to put it on the home screen, play without a connection, and new versions that come by themselves.
   sw.js keeps the files; site/build.js writes it when the game is published, so it does not exist while one works on the game. */
'use strict';

const INSTALL = (() => {
  let ask = null, // the browser's own question, kept until the player wants it
    reg = null;
  addEventListener('beforeinstallprompt', e => {
    e.preventDefault();
    ask = e;
    $('bInstall').hidden = false;
  });
  addEventListener('appinstalled', () => {
    ask = null;
    $('bInstall').hidden = true;
    toast('Lantern Tides is on your home screen now.');
  });
  $('bInstall').onclick = async () => {
    closeMenu();
    await ask?.prompt();
    ask = null; // a browser asks only once
    $('bInstall').hidden = true;
    canvas.focus();
  };
  /* the waiting version takes over, and the page opens again with it. The voyage is saved first and is not touched */
  function renew() {
    if (!reg?.waiting) return;
    saveGame();
    navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true });
    reg.waiting.postMessage('now');
  }
  async function start() {
    if (!navigator.serviceWorker || !document.querySelector('meta[name="published"]')) return;
    try {
      const was = !!navigator.serviceWorker.controller;
      reg = await navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' });
      /* fetched the last time he played: change over now, before he does anything */
      if (reg.waiting && was) return renew();
      reg.addEventListener('updatefound', () => {
        const w = reg.installing;
        w?.addEventListener('statechange', () => {
          if (w.state === 'installed' && was)
            toast('A new version is here. It opens next time, or now from Settings.', 6);
        });
      });
    } catch {} // without it the game is an ordinary page
  }
  return {
    start,
    renew,
    get fresh() {
      return !!reg?.waiting;
    },
  };
})();
