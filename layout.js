const requestedLayout = new URLSearchParams(window.location.search).get('layout');
const layout = requestedLayout === 'projects' ? 'projects' : 'evidence';
document.body.dataset.layout = layout;
for (const link of document.querySelectorAll('a[data-layout]')) {
  if (link.dataset.layout === layout) link.setAttribute('aria-current', 'page');
}
