const countEl = document.getElementById("count");
const out = document.getElementById("out");
let count = 0;

try { count = parseInt(localStorage.getItem("count") || "0", 10); } catch (e) {}
render();

function render() {
  countEl.textContent = count;
  try { localStorage.setItem("count", String(count)); } catch (e) {}
}

document.getElementById("inc").addEventListener("click", () => { count++; render(); });
document.getElementById("reset").addEventListener("click", () => { count = 0; render(); });

const hasBridge = typeof window.Android !== "undefined";

document.getElementById("toast").addEventListener("click", () => {
  if (hasBridge) Android.showToast("Hello from JavaScript!");
  else out.textContent = "Not running inside the Android app.";
});

document.getElementById("info").addEventListener("click", () => {
  out.textContent = hasBridge ? Android.getDeviceInfo() : "Not running inside the Android app.";
});
