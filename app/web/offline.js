// Installe le service worker (sw.js) et dit à l'écran où en est la copie hors ligne.
(() => {
  window.addEventListener('flutter-first-frame', () => document.getElementById('splash')?.remove());

  if (!('serviceWorker' in navigator)) return;
  const box = document.getElementById('offline');
  let timer;
  const show = (text, ms) => {
    clearTimeout(timer);
    box.textContent = text;
    box.hidden = false;
    if (ms) timer = setTimeout(() => { box.hidden = true; }, ms);
  };

  navigator.serviceWorker.addEventListener('message', ({ data }) => {
    if (data?.type === 'progress' && data.first) {
      show(`Préparation du mode hors ligne : ${Math.floor((100 * data.done) / data.total)} %. Garde l’app ouverte.`);
    } else if (data?.type === 'ready') {
      show(data.first
        ? 'Prêt : l’app marche maintenant sans réseau.'
        : 'Mise à jour prête. Ferme puis rouvre l’app pour l’utiliser.', 6000);
    } else if (data?.type === 'failed' && data.first) {
      show('Copie hors ligne interrompue. Rouvre l’app avec du réseau pour la terminer.', 8000);
    }
  });

  // Demande au navigateur de ne pas effacer les notes et la carte.
  navigator.storage?.persist?.();
  navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }).catch(() => {});
})();
