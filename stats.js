// Anonymous usage events, sent to GA4's Measurement Protocol: an event name and a random install id.
// No URLs, titles or anything else from the browser. The popup's "anonymous usage stats" switch turns it off.
const MP = 'https://www.google-analytics.com/mp/collect?measurement_id=G-39WB9QW2ET&api_secret=8GUwFa42QM-GdokwJVQIsA';
const session = Date.now();
let cid; // cached so two quick events cannot each mint an id

export async function track(name) {
  const { stats = true, cid: saved } = await chrome.storage.local.get(['stats', 'cid']);
  if (!stats) return;
  cid ||= saved || crypto.randomUUID();
  if (!saved) chrome.storage.local.set({ cid });
  navigator.sendBeacon(MP, JSON.stringify({ client_id: cid, events: [{ name, params: { session_id: session, engagement_time_msec: 1 } }] }));
}
