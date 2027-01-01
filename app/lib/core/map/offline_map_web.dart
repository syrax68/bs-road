import 'dart:typed_data';

import 'package:bs_road/core/map/offline_map.dart';
import 'package:flutter/services.dart';
import 'package:flutter_map_vector_tiles/flutter_map_vector_tiles.dart' as fvt;
import 'package:http/http.dart' as http;

/// Prépare la carte dans le navigateur. Pas de fichiers ni de SQLite ici : on
/// lit les paquets au format PMTiles, gardés en mémoire (17 Mo). Le service
/// worker fournit ces fichiers sans réseau, sans avoir à gérer les requêtes
/// partielles (« Range ») que Safari et certains hébergeurs traitent mal.
Future<OfflineMap?> openOfflineMap({required AssetBundle bundle}) async {
  final packs = await Future.wait([for (final id in embeddedPacks) openPmtilesAsset(id, bundle)]);
  return await assembleOfflineMap(bundle, packs.nonNulls.toList());
}

/// Ouvre un paquet PMTiles embarqué. Null s'il n'a pas été généré.
Future<MapPackSource?> openPmtilesAsset(String id, AssetBundle bundle) async {
  try {
    final data = await bundle.load('assets/maps/$id.pmtiles');
    final bytes = data.buffer.asUint8List(data.offsetInBytes, data.lengthInBytes);
    final provider = await fvt.PmTilesVectorTileProvider.open('asset:///$id.pmtiles', client: BytesClient(bytes));
    return MapPackSource(
      id: id,
      provider: provider,
      bounds: pmtilesBounds(bytes),
      minZoom: provider.minimumZoom,
      maxZoom: provider.maximumZoom,
    );
  } on Object {
    return null;
  }
}

/// Emprise inscrite dans l'en-tête PMTiles v3 : quatre entiers de 32 bits à
/// partir de l'octet 102, en dix-millionièmes de degré.
PackBounds pmtilesBounds(Uint8List bytes) {
  final data = ByteData.sublistView(bytes);
  double at(int offset) => data.getInt32(offset, Endian.little) / 1e7;
  return PackBounds(west: at(102), south: at(106), east: at(110), north: at(114));
}

/// Client HTTP factice : répond aux requêtes partielles du lecteur PMTiles
/// avec des morceaux d'un fichier déjà en mémoire.
class BytesClient extends http.BaseClient {
  BytesClient(this._bytes);

  final Uint8List _bytes;
  static final _range = RegExp(r'^bytes=(\d+)-(\d+)$');

  @override
  Future<http.StreamedResponse> send(http.BaseRequest request) async {
    final m = _range.firstMatch(request.headers['range'] ?? '');
    if (m == null) return _respond(200, _bytes);
    final start = int.parse(m.group(1)!);
    final end = int.parse(m.group(2)!) + 1;
    if (start >= _bytes.length) return _respond(416, Uint8List(0));
    return _respond(206, Uint8List.sublistView(_bytes, start, end > _bytes.length ? _bytes.length : end));
  }

  http.StreamedResponse _respond(int status, Uint8List body) =>
      http.StreamedResponse(Stream.value(body), status, contentLength: body.length);
}
