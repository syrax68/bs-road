import 'dart:typed_data';

import 'package:bs_road/core/map/offline_map_web.dart';
import 'package:flutter_test/flutter_test.dart';
import 'package:http/http.dart' as http;

void main() {
  group('BytesClient', () {
    final client = BytesClient(Uint8List.fromList(List.generate(10, (i) => i)));
    Future<http.Response> get(String? range) => client.get(Uri.parse('asset:///x.pmtiles'), headers: {'range': ?range});

    test('sert le morceau demandé', () async {
      final r = await get('bytes=2-4');
      expect(r.statusCode, 206);
      expect(r.bodyBytes, [2, 3, 4]);
    });

    test('coupe à la fin du fichier, refuse au-delà', () async {
      expect((await get('bytes=8-99')).bodyBytes, [8, 9]);
      expect((await get('bytes=10-12')).statusCode, 416);
    });

    test('sert tout sans « Range »', () async {
      final r = await get(null);
      expect(r.statusCode, 200);
      expect(r.bodyBytes, hasLength(10));
    });
  });

  test('emprise lue dans l’en-tête PMTiles', () {
    final header = ByteData(127)
      ..setInt32(102, 1131900000, Endian.little)
      ..setInt32(106, 230700000, Endian.little)
      ..setInt32(110, 1134000000, Endian.little)
      ..setInt32(114, 231900000, Endian.little);
    final b = pmtilesBounds(header.buffer.asUint8List());
    expect([b.west, b.south, b.east, b.north], [113.19, 23.07, 113.4, 23.19]);
  });
}
