// Parcel pickup check. A small API in front of the liveness service on port 8093.
const http = require('http');

const SERVICE = process.env.FACE_SDK_URL || 'http://127.0.0.1:8093';
const PORT = process.env.PORT || 8000;

function send(res, status, obj) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(obj));
}

const server = http.createServer((req, res) => {
  if (req.method !== 'POST' || req.url !== '/check') {
    return send(res, 404, { error: 'POST /check with {"image": "<base64>"}' });
  }

  let raw = '';
  req.on('data', (chunk) => {
    raw += chunk;
    if (raw.length > 14 * 1024 * 1024) req.destroy();
  });
  req.on('end', async () => {
    try {
      const { image } = JSON.parse(raw);
      const r = await fetch(`${SERVICE}/api/v1/liveness/detect`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image }),
      });
      send(res, 200, await r.json());
    } catch (err) {
      send(res, 500, { error: String(err) });
    }
  });
});

server.listen(PORT, () => console.log('listening on', PORT));
