{{flutter_js}}
{{flutter_build_config}}

// Tout vient du site lui-même : aucun serveur de Google, bloqué en Chine.
// Une seule variante de CanvasKit, pour n'en garder qu'une hors ligne.
_flutter.loader.load({
  config: {
    canvasKitBaseUrl: 'canvaskit/',
    canvasKitVariant: 'full',
    fontFallbackBaseUrl: 'assets/fonts/absentes/',
  },
});
