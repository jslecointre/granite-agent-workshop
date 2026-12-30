// Open every link in the page content in a new tab, except same-page anchors.
function openLinksInNewTab() {
  document.querySelectorAll(".md-content a[href]").forEach(function (link) {
    if (link.getAttribute("href").startsWith("#")) return;
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noopener");
  });
}

if (typeof document$ !== "undefined") {
  document$.subscribe(openLinksInNewTab);
} else {
  document.addEventListener("DOMContentLoaded", openLinksInNewTab);
}
