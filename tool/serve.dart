import 'dart:io';

/// Minimal static file server for the compiled web game.
///
/// Usage: dart run tool/serve.dart [port]
Future<void> main(List<String> args) async {
  final int requestedPort = args.isEmpty ? 8080 : int.parse(args.first);
  final Directory root = Directory('web');
  if (!root.existsSync()) {
    stderr.writeln('web/ directory not found. Run from the project root.');
    exit(1);
  }
  final String rootPath = root.absolute.path;

  final int attempts = args.isEmpty ? 8 : 1;
  HttpServer? bound;
  for (int i = 0; i < attempts; i++) {
    try {
      bound = await HttpServer.bind(
        InternetAddress.loopbackIPv4,
        requestedPort + i,
      );
      break;
    } on SocketException {
      // Port busy: when no explicit port was given, try the next one.
    }
  }
  if (bound == null) {
    stderr.writeln(
      'Could not bind a dev server port in '
      '$requestedPort..${requestedPort + attempts - 1}.',
    );
    exit(1);
  }
  final HttpServer server = bound;
  stdout.writeln('SNIPER dev server: http://localhost:${server.port}/');

  await for (final HttpRequest request in server) {
    final String uriPath = request.uri.path == '/'
        ? '/index.html'
        : request.uri.path;
    if (uriPath.contains('..') || uriPath.contains(r'\')) {
      request.response.statusCode = HttpStatus.notFound;
      await request.response.close();
      continue;
    }
    final String filePath = uriPath.replaceAll('/', Platform.pathSeparator);
    final File file = File('${root.path}$filePath');

    if (!file.existsSync() || !file.absolute.path.startsWith(rootPath)) {
      request.response.statusCode = HttpStatus.notFound;
      request.response.write('Not found');
      await request.response.close();
      continue;
    }

    final List<int> bytes = await file.readAsBytes();
    request.response.headers.contentType = _contentType(file.path);
    request.response.headers.set('Cache-Control', 'no-store');
    request.response.add(bytes);
    await request.response.close();
  }
}

ContentType _contentType(String path) {
  final String lower = path.toLowerCase();
  if (lower.endsWith('.html')) return ContentType.html;
  if (lower.endsWith('.js')) {
    return ContentType('text', 'javascript', charset: 'utf-8');
  }
  if (lower.endsWith('.css')) {
    return ContentType('text', 'css', charset: 'utf-8');
  }
  if (lower.endsWith('.png')) return ContentType('image', 'png');
  if (lower.endsWith('.svg')) return ContentType('image', 'svg+xml');
  if (lower.endsWith('.wav')) return ContentType('audio', 'wav');
  return ContentType.binary;
}
