import 'package:bs_road/app/app.dart';
import 'package:bs_road/core/ui/web_fonts.dart';
import 'package:flutter/services.dart' show rootBundle;
import 'package:flutter_riverpod/flutter_riverpod.dart';
import 'package:material_ui/material_ui.dart';

Future<void> main() async {
  WidgetsFlutterBinding.ensureInitialized();
  await loadWebFonts(rootBundle);
  runApp(const ProviderScope(child: BsRoadApp()));
}
