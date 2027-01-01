import 'package:bs_road/core/ui/zh_text.dart';
import 'package:flutter/foundation.dart' show kIsWeb;
import 'package:flutter/services.dart';
// Seule classe qui fixe les polices des étiquettes, non exportée par le paquet.
// ignore: implementation_imports
import 'package:flutter_map_vector_tiles/src/render/label_painter.dart' show LabelPainter;

/// Polices du site. Un navigateur ne donne pas accès aux polices du téléphone,
/// et Flutter irait chercher les caractères chinois chez Google, bloqué en
/// Chine : on les embarque, réduites par tools/subset_fonts.py.
const String? webFontFamily = kIsWeb ? 'Roboto' : null;
const List<String>? webFontFallback = kIsWeb ? [zhSansFamily] : null;

/// À appeler avant le premier affichage. Sans effet sur téléphone, où les
/// polices du système suffisent.
Future<void> loadWebFonts(AssetBundle bundle) async {
  if (!kIsWeb) return;
  await Future.wait([
    (FontLoader(zhSansFamily)..addFont(bundle.load('assets/fonts/NotoSansSC-Regular.ttf'))).load(),
    (FontLoader(zhSerifFamily)..addFont(bundle.load('assets/fonts/NotoSerifSC-Black.ttf'))).load(),
  ]);
  // Étiquettes de la carte : le paquet n'offre pas d'autre moyen de choisir
  // leurs polices, et compte sinon sur celles du système.
  // ignore: invalid_use_of_visible_for_testing_member
  LabelPainter.debugFontFamilies = const ['Roboto', zhSansFamily];
}
