if (window.location.origin === "https://vietblock.io.vn") {
  window.va ??= (...args) => (window.vaq ??= []).push(args);
  window.va("beforeSend", (event) => {
    const url = new URL(event.url);
    url.search = "";
    url.hash = "";
    return { ...event, url: url.href };
  });

  const analytics = document.createElement("script");
  analytics.src = "/_vercel/insights/script.js";
  analytics.defer = true;
  document.head.appendChild(analytics);
}
