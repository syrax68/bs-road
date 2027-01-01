import 'package:bs_road/core/map/offline_map.dart';
import 'package:bs_road/data/maps/map_loader_web.dart'
    if (dart.library.io) 'package:bs_road/data/maps/map_loader_io.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Carte hors ligne ouverte une fois pour toute l'app ; null si l'app a été
/// construite sans cartes. Invalidée après le téléchargement d'un paquet.
final offlineMapProvider = FutureProvider<OfflineMap?>((ref) async {
  final map = await loadOfflineMap(ref);
  ref.onDispose(() => map?.dispose());
  return map;
});
