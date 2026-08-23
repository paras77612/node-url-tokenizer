function parseUrl(urlStr) {
  const match = urlStr.match(/^(https?:)\/\/([^:/]+)(?::(\d+))?(\/.*)?$/);
  if (!match) return null;
  return { protocol: match[1], host: match[2], port: match[3] || '80', path: match[4] || '/' };
}
console.log(parseUrl("http://localhost:8080/index.html"));
