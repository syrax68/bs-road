import 'dart:io';

import 'package:bs_road/core/map/offline_map.dart';
import 'package:flutter/services.dart';
import 'package:flutter_map_vector_tiles_mbtiles/flutter_map_vector_tiles_mbtiles.dart' as fvtm;

/// Copie un fichier embarqué vers [dir] : le lecteur MBTiles ouvre un vrai
/// fichier, pas un asset. Renvoie null si le fichier n'a pas été généré.
Future<File?> copyAssetToFile(AssetBundle bundle, String asset, Directory dir) async {
  final ByteData data;
  try {
    data = await bundle.load(asset);
  } on Object {
    return null;
  }
  await dir.create(recursive: true);
  final file = File('${dir.path}/${asset.split('/').last}');
  if (!file.existsSync() || file.lengthSync() != data.lengthInBytes) {
    await file.writeAsBytes(data.buffer.asUint8List(data.offsetInBytes, data.lengthInBytes), flush: true);
  }
  return file;
}

/// Ouvre un paquet MBTiles. L'emprise et les zooms viennent de ses métadonnées.
Future<MapPackSource?> openPack(String id, File file) async {
  try {
    final provider = await fvtm.MbTilesVectorTileProvider.open(file.path);
    final b = provider.metadata.bounds;
    return MapPackSource(
      id: id,
      provider: provider,
      bounds: b == null ? PackBounds.world : PackBounds(west: b.west, south: b.south, east: b.east, north: b.north),
      minZoom: provider.minimumZoom,
      maxZoom: provider.maximumZoom,
    );
  } on Object {
    return null;
  }
}

/// Prépare la carte : copie les paquets embarqués, ajoute ceux téléchargés
/// dans [downloadedDir], et lit les deux styles. Null s'il n'y a aucun paquet.
Future<OfflineMap?> openOfflineMap({
  required AssetBundle bundle,
  required Directory workDir,
  Directory? downloadedDir,
}) async {
  final packs = <MapPackSource>[];
  for (final id in embeddedPacks) {
    final file = await copyAssetToFile(bundle, 'assets/maps/$id.mbtiles', workDir);
    final pack = file == null ? null : await openPack(id, file);
    if (pack != null) packs.add(pack);
  }
  if (downloadedDir != null && downloadedDir.existsSync()) {
    for (final f in downloadedDir.listSync().whereType<File>().where((f) => f.path.endsWith('.mbtiles'))) {
      final id = f.uri.pathSegments.last.replaceAll('.mbtiles', '');
      if (packs.any((p) => p.id == id)) continue;
      final pack = await openPack(id, f);
      if (pack != null) packs.add(pack);
    }
  }
  return await assembleOfflineMap(bundle, packs);
}
