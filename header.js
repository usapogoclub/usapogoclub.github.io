/* Loads the single editable header template stored in index.html on every page. */
(async function () {
  const target = document.getElementById('site-header');
  if (!target) return;
  try {
    const response = await fetch('/index.html', { cache: 'no-cache' });
    if (!response.ok) throw new Error('Unable to load the homepage header source.');
    const source = await response.text();
    const parsed = new DOMParser().parseFromString(source, 'text/html');
    const template = parsed.getElementById('shared-site-header');
    if (!template) throw new Error('The shared header template was not found in index.html.');
    target.replaceChildren(template.content.cloneNode(true));
  } catch (error) {
    console.error(error);
    target.innerHTML = '<header class="site-header"><div class="header-inner"><a class="brand" href="/">Pogo Games Help</a><nav><a class="nav-button" href="#">Update Now</a><a class="nav-button" href="#">Login Now</a><a class="nav-button" href="#">Get Support</a></nav></div></header>';
  }
})();