/* Shared by the website and the counter poster. */
const params = new URLSearchParams(location.search);
const S = window.SHOP;
if (S.demo && params.get("type")) S.storeType = params.get("type") === "hospital" ? "hospital" : "retail";

function esc(v) {
  return String(v).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function siteUrl() { return S.websiteUrl; }
function drawQR(el) {
  const q = qrcode(0, "M");
  q.addData(siteUrl()); q.make();
  el.innerHTML = q.createSvgTag({ cellSize: 4, margin: 8, scalable: true });
}
