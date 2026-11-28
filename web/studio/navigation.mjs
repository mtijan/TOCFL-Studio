import { parseRoute, routeFor } from "./routes.mjs";

export function createNavigation(onRouteChange) {
  const sidebar = document.getElementById("appSidebar");
  const main = document.querySelector(".app-main");
  const backdrop = document.getElementById("sidebarBackdrop");
  const toggle = document.getElementById("btnToggleSidebar");
  const close = document.getElementById("btnCloseSidebarMobile");
  const compact = window.matchMedia("(max-width: 960px)");
  const tabViews = document.querySelectorAll(".tab-view");
  const links = document.querySelectorAll(".sidebar-nav [data-tab], .lesson-chapters [data-tab]");
  const breadcrumb = document.getElementById("studioRouteTitle");
  let drawerOpen = false;
  let collapsed = false;
  let current;

  function updateMenu() {
    const visible = compact.matches ? drawerOpen : !collapsed;
    sidebar.classList.toggle("open", compact.matches && visible);
    backdrop.classList.toggle("open", compact.matches && visible);
    document.body.classList.toggle("sidebar-collapsed", !compact.matches && !visible);
    document.body.classList.toggle("drawer-open", compact.matches && visible);
    sidebar.inert = !visible;
    main.inert = compact.matches && visible;
    toggle.setAttribute("aria-expanded", String(visible));
    toggle.setAttribute("aria-label", visible ? "Tutup menu" : "Buka menu");
  }

  function dismissMenu(restoreFocus = true) {
    if (!drawerOpen) return;
    drawerOpen = false;
    updateMenu();
    if (restoreFocus) toggle.focus();
  }

  function show(route, focus) {
    const changed = !current || current.href !== route.href;
    const active = document.getElementById(route.tab);
    if (!active) return;

    dismissMenu(false);
    onRouteChange(route, changed);
    current = route;
    document.body.dataset.tab = route.tab;
    const lessonId = route.lesson || document.getElementById("lessonDetailSelect").value;
    for (const view of tabViews) view.hidden = view !== active;
    for (const link of links) {
      const activeTab = link.dataset.tab === route.tab;
      const activeChapter = link.dataset.lesson === lessonId;
      const selected = activeTab && (!link.dataset.lesson || activeChapter);
      link.classList.toggle("active", selected);
      if (selected) link.setAttribute("aria-current", link.dataset.lesson ? "location" : "page");
      else link.removeAttribute("aria-current");
    }
    breadcrumb.textContent = route.title;
    document.title = route.title + " | TOCFL Studio";
    if (focus) {
      const heading = [...active.querySelectorAll("[data-screen-title]")]
        .find(title => title.getClientRects().length > 0) || active;
      heading.focus({ preventScroll: true });
      if (changed) window.scrollTo({ top: 0, behavior: "instant" });
    }
  }

  function go(tab, lessonId = null, { focus = true } = {}) {
    const route = routeFor(tab, lessonId);
    if (window.location.hash !== route.href) window.history.pushState(null, "", route.href);
    show(route, focus);
  }

  function start() {
    updateMenu();
    toggle.addEventListener("click", () => {
      if (compact.matches) drawerOpen = !drawerOpen;
      else collapsed = !collapsed;
      updateMenu();
      if (drawerOpen) close.focus();
    });
    close.addEventListener("click", () => dismissMenu());
    backdrop.addEventListener("click", () => dismissMenu());
    document.querySelector(".skip-link").addEventListener("click", event => {
      event.preventDefault();
      main.focus();
    });
    compact.addEventListener("change", () => {
      const fromDrawer = drawerOpen && sidebar.contains(document.activeElement);
      drawerOpen = false;
      updateMenu();
      if (fromDrawer && sidebar.inert) toggle.focus();
    });
    document.addEventListener("keydown", event => {
      if (event.key !== "Escape" || !drawerOpen || event.defaultPrevented) return;
      event.preventDefault();
      dismissMenu();
    });
    document.addEventListener("click", event => {
      const link = event.target.closest("a[data-tab], button[data-tab]");
      if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      go(link.dataset.tab, link.dataset.lesson);
    });
    function restoreRoute() {
      show(parseRoute(window.location.hash), true);
    }
    window.addEventListener("hashchange", restoreRoute);
    show(parseRoute(window.location.hash), false);
  }

  return { go, start };
}
