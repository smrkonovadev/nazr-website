// Pages taken out of the site menus for now (header bar, its More dropdown and the phone menu). The pages
// themselves still work at their URLs. To bring one back, delete its path here.
export const HIDDEN_PAGES = ["/business", "/community", "/resources"];

export const isHiddenPage = (href: string) =>
  HIDDEN_PAGES.some((path) => href === path || href.startsWith(`${path}/`));
