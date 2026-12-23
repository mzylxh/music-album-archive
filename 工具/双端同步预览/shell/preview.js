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

  function safeStartPage() {
    const requested = new URLSearchParams(window.location.search).get("page");
    if (!requested || !requested.startsWith("/") || requested.startsWith("//")) return "/index.html";
    return requested;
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
      const pathname = frame.contentWindow.location.pathname;
      currentPath.textContent = decodeURIComponent(pathname);
      currentPath.title = decodeURIComponent(pathname);
    } catch (_) {
      // The path readout is optional; same-origin navigation still works normally.
    }
  }

  devices.forEach((device) => {
    device.frame.addEventListener("load", () => showCurrentPath(device.frame));
    device.frame.src = startPage;
  });

  if ("ResizeObserver" in window) {
    const observer = new ResizeObserver(layoutAll);
    observer.observe(document.getElementById("workbench"));
    devices.forEach((device) => observer.observe(device.canvas));
  }
  window.addEventListener("resize", layoutAll);
  layoutAll();
})();
