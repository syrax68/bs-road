import 'package:material_ui/material_ui.dart';

/// Police à empattement pour le chinois : donne au nom de l'enseigne
/// l'allure d'une plaque. Les polices CJK du système suffisent
/// (Noto CJK sur Android, PingFang ou Songti sur iPhone).
/// Langue des noms d'enseignes et des adresses.
const zhLocale = Locale('zh', 'CN');

/// Familles embarquées pour la version web (voir web_fonts.dart).
const zhSansFamily = 'Noto Sans SC';
const zhSerifFamily = 'Noto Serif SC';

const List<String> zhFontFallback = [zhSerifFamily, 'Noto Serif CJK SC', 'Songti SC', 'serif', zhSansFamily];

TextStyle zhStyle(double size, {Color? color, FontWeight weight = FontWeight.w900}) => TextStyle(
  fontSize: size,
  fontWeight: weight,
  height: 1.2,
  color: color,
  fontFamilyFallback: zhFontFallback,
  // Chinois simplifié : sans cette indication, un téléphone réglé en français
  // peut dessiner les caractères avec leurs variantes japonaises.
  locale: zhLocale,
);
