import 'package:material_ui/material_ui.dart';

/// Remplace l'écran d'essai des lecteurs de carte dans la version web : il
/// mesure des lecteurs de fichiers qui n'existent pas dans un navigateur.
class MapSpikeScreen extends StatelessWidget {
  const MapSpikeScreen({super.key});

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(),
    body: const Center(child: Text('Disponible seulement dans l’app installée.')),
  );
}
