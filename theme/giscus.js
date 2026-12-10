(function () {
  function isPrintPage() {
    return (
      Boolean(document.querySelector('meta[name="robots"][content="noindex"]')) ||
      window.location.pathname.endsWith("/print.html")
    );
  }

  function getGiscusTheme() {
    var cls = document.documentElement.classList;
    if (cls.contains("light") || cls.contains("rust")) return "light";
    if (cls.contains("coal") || cls.contains("navy")) return "dark_dimmed";
    if (cls.contains("ayu")) return "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches
      ? "dark_dimmed"
      : "light";
  }

  function syncGiscusTheme() {
    var iframe = document.querySelector("iframe.giscus-frame");
    if (!iframe || !iframe.contentWindow) return;
    iframe.contentWindow.postMessage(
      { giscus: { setConfig: { theme: getGiscusTheme() } } },
      "https://giscus.app"
    );
  }

  function mountGiscus() {
    if (isPrintPage()) return;

    var main = document.querySelector("#content main");
    if (!main || document.getElementById("giscus-container")) return;

    var wrapper = document.createElement("section");
    wrapper.className = "giscus-wrapper";
    wrapper.setAttribute("aria-label", "评论区");

    var hr = document.createElement("hr");
    hr.className = "giscus-divider";

    var container = document.createElement("div");
    container.id = "giscus-container";

    wrapper.appendChild(hr);
    wrapper.appendChild(container);
    main.appendChild(wrapper);

    var script = document.createElement("script");
    script.src = "https://giscus.app/client.js";
    script.setAttribute("data-repo", "kajimi16/kajimi_doc");
    script.setAttribute("data-repo-id", "R_kgDONddKPg");
    script.setAttribute("data-category", "Announcements");
    script.setAttribute("data-category-id", "DIC_kwDONddKPs4ClOQ6");
    script.setAttribute("data-mapping", "title");
    script.setAttribute("data-strict", "0");
    script.setAttribute("data-reactions-enabled", "1");
    script.setAttribute("data-emit-metadata", "0");
    script.setAttribute("data-input-position", "top");
    script.setAttribute("data-theme", getGiscusTheme());
    script.setAttribute("data-lang", "zh-CN");
    script.setAttribute("data-loading", "lazy");
    script.crossOrigin = "anonymous";
    script.async = true;

    container.appendChild(script);

    // 监听 mdBook 主题切换并实时同步到 Giscus
    var observer = new MutationObserver(syncGiscusTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountGiscus);
  } else {
    mountGiscus();
  }
})();
