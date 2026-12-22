// In Microsoft Edge, single "Add to Chrome" buttons point to the Edge store instead.
if (/\bEdg\//.test(navigator.userAgent)) {
  for (const a of document.querySelectorAll("a[data-edge]")) {
    a.href = a.dataset.edge;
    a.textContent = "Add to Edge";
  }
}
