(function () {
  function initImageEnhancements() {
    var images = document.querySelectorAll("#content main img");
    if (!images.length) return;

    // 懒加载 + 异步解码
    images.forEach(function (img) {
      if (!img.hasAttribute("loading")) img.setAttribute("loading", "lazy");
      if (!img.hasAttribute("decoding")) img.setAttribute("decoding", "async");
      if (!img.closest("a")) {
        img.classList.add("zoomable-img");
      }
    });

    // 轻量图片灯箱（点击放大 / ESC 或点击背景关闭）
    var overlay = document.createElement("div");
    overlay.id = "img-lightbox";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-label", "图片预览");
    overlay.hidden = true;

    var preview = document.createElement("img");
    preview.alt = "";
    overlay.appendChild(preview);
    document.body.appendChild(overlay);

    function openLightbox(src, alt) {
      preview.src = src;
      preview.alt = alt || "";
      overlay.hidden = false;
      requestAnimationFrame(function () {
        overlay.classList.add("is-open");
      });
      document.documentElement.classList.add("lightbox-lock");
    }

    function closeLightbox() {
      overlay.classList.remove("is-open");
      document.documentElement.classList.remove("lightbox-lock");
      window.setTimeout(function () {
        if (!overlay.classList.contains("is-open")) {
          overlay.hidden = true;
          preview.removeAttribute("src");
        }
      }, 180);
    }

    document.addEventListener("click", function (e) {
      var target = e.target;
      if (target && target.matches && target.matches("#content main img.zoomable-img")) {
        openLightbox(target.currentSrc || target.src, target.alt);
      }
    });

    overlay.addEventListener("click", closeLightbox);
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && !overlay.hidden) {
        closeLightbox();
      }
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initImageEnhancements);
  } else {
    initImageEnhancements();
  }
})();
