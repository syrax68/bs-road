import 'dart:io';

import 'package:bs_road/app/providers.dart';
import 'package:bs_road/core/map/offline_map.dart';
import 'package:bs_road/core/map/offline_map_io.dart';
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:path_provider/path_provider.dart';

/// Dossiers où vivent les cartes : copies des paquets embarqués et paquets
/// téléchargés. Remplacé dans les tests.
final mapDirectoriesProvider = FutureProvider<({Directory work, Directory downloaded})>((ref) async {
  final support = await getApplicationSupportDirectory();
  return (work: Directory('${support.path}/maps/embedded'), downloaded: Directory('${support.path}/maps/packs'));
});

/// Sur téléphone : paquets MBTiles copiés dans le stockage de l'app.
Future<OfflineMap?> loadOfflineMap(Ref ref) async {
  final bundle = ref.watch(assetBundleProvider);
  final dirs = await ref.watch(mapDirectoriesProvider.future);
  return await openOfflineMap(bundle: bundle, workDir: dirs.work, downloadedDir: dirs.downloaded);
}
