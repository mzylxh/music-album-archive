(() => {
  "use strict";

  const devices = [
    {
      key: "desktop",
      canvas: document.getElementById("desktop-canvas"),
      slot: document.getElementById("desktop-slot"),
      shell: document.getElementById("desktop-shell"),
      scaleLabel: document.getElementById("desktop-scale"),
      frame: document.getElementById("desktop-frame"),
      baseWidth: 1440 + 16,
      baseHeight: 900 + 16
    },
    {
      key: "mobile",
      canvas: document.getElementById("mobile-canvas"),
      slot: document.getElementById("mobile-slot"),
      shell: document.getElementById("mobile-shell"),
      scaleLabel: document.getElementById("mobile-scale"),
      frame: document.getElementById("mobile-frame"),
      baseWidth: 390 + 20,
      baseHeight: 844 + 20
    }
  ];

  const currentPath = document.getElementById("current-path");
  const homeButton = document.getElementById("open-home");
  const albumButton = document.getElementById("open-album");

  function safeStartPage() {
    const requested = new URLSearchParams(window.location.search).get("page");
    if (!requested || !requested.startsWith("/") || requested.startsWith("//")) return "/index.html";
    return requested;
  }

  function decodePath(pathname) {
    try { return decodeURIComponent(pathname); } catch (_) { return pathname; }
  }

  function encodePath(decodedPath) {
    return decodedPath.split("/").map((segment, index) => index === 0 ? "" : encodeURIComponent(segment)).join("/");
  }

  function syncAddressBar(decodedPath) {
    try {
      const url = new URL(window.location.href);
      if (url.searchParams.get("page") !== decodedPath) {
        url.searchParams.set("page", decodedPath);
        window.history.replaceState(null, "", url);
      }
    } catch (_) {
      // Address persistence is optional; the preview still works without it.
    }
  }

  function updateContextActions(decodedPath) {
    currentPath.textContent = decodedPath;
    currentPath.title = decodedPath;
    syncAddressBar(decodedPath);

    const match = decodedPath.match(/^\/专辑\/([^/]+)\//);
    const isFullAlbum = /^\/专辑\/[^/]+\/网页\/index\.html$/.test(decodedPath);
    if (!match || isFullAlbum) {
      albumButton.hidden = true;
      delete albumButton.dataset.target;
      return;
    }

    albumButton.hidden = false;
    albumButton.dataset.target = encodePath(`/专辑/${match[1]}/网页/index.html`);
  }

  function navigateBoth(target) {
    devices.forEach((device) => { device.frame.src = target; });
    updateContextActions(decodePath(target));
  }

  const startPage = safeStartPage();

  function layoutDevice(device) {
    const rect = device.canvas.getBoundingClientRect();
    const availableWidth = Math.max(1, rect.width - 24);
    const availableHeight = Math.max(1, rect.height - 24);
    const scale = Math.max(0.12, Math.min(1, availableWidth / device.baseWidth, availableHeight / device.baseHeight));
    device.slot.style.width = `${device.baseWidth * scale}px`;
    device.slot.style.height = `${device.baseHeight * scale}px`;
    device.shell.style.transform = `scale(${scale})`;
    device.scaleLabel.textContent = `适配 ${Math.round(scale * 100)}%`;
  }

  let resizeFrame = 0;
  function layoutAll() {
    window.cancelAnimationFrame(resizeFrame);
    resizeFrame = window.requestAnimationFrame(() => devices.forEach(layoutDevice));
  }

  function showCurrentPath(frame) {
    try {
      updateContextActions(decodePath(frame.contentWindow.location.pathname));
    } catch (_) {
      // The path readout is optional; same-origin navigation still works normally.
    }
  }

  homeButton.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    navigateBoth("/index.html");
  });

  albumButton.addEventListener("click", (event) => {
    event.preventDefault();
    event.stopPropagation();
    if (albumButton.dataset.target) navigateBoth(albumButton.dataset.target);
  });

  devices.forEach((device) => {
    device.frame.addEventListener("load", () => showCurrentPath(device.frame));
    device.frame.src = startPage;
  });

  updateContextActions(decodePath(startPage));

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(layoutAll);
    observer.observe(document.getElementById("workbench"));
    devices.forEach((device) => observer.observe(device.canvas));
  }
  window.addEventListener("resize", layoutAll);
  layoutAll();
})();
