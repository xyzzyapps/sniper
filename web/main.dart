import 'package:sniper/src/web/app.dart';
import 'package:web/web.dart' as web;

void main() {
  final web.Element? element = web.document.querySelector('#screen');
  if (element == null) {
    throw StateError('Missing #screen canvas');
  }
  SniperApp(element as web.HTMLCanvasElement).start();
}
