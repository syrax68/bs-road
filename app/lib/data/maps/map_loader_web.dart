import 'package:bs_road/app/providers.dart';
import 'package:bs_road/core/map/offline_map.dart';
import 'package:bs_road/core/map/offline_map_web.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';

/// Dans le navigateur : paquets PMTiles lus depuis les fichiers du site.
Future<OfflineMap?> loadOfflineMap(Ref ref) => openOfflineMap(bundle: ref.watch(assetBundleProvider));
