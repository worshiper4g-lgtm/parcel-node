# Parcel pickup check in Node liveness

Releases a parcel only to the face that matches the order. This is the Node liveness version, written in JavaScript.

The collector scans their face at the counter and the match runs against the order photo.

Face matching is done by the FaceOnLive engine. This project only wires it up.

## Setup

1. Run `npm start`. There are no dependencies to install.
2. Keep the liveness service running on port 8093.
3. Send a POST to /check with a JSON body like `{"image": "<base64 jpeg>"}`. This one has no web page.

## Files

- `package.json`
- `server.js`

## Notes

There is no auth on this endpoint. Put it behind something before you expose it.

Thanks for reading. Pull requests with small fixes are fine.
