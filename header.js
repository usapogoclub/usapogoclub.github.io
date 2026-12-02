(async function(){
  const mount = document.getElementById('shared-header');
  if (!mount) return;
  try {
    const response = await fetch(new URL('../index.html', document.baseURI));
    if (!response.ok) throw new Error('Shared header could not be loaded');
    const source = await response.text();
    const parsed = new DOMParser().parseFromString(source, 'text/html');
    const header = parsed.querySelector('#site-header');
    if (!header) throw new Error('Shared header element is missing');
    mount.replaceWith(header.cloneNode(true));
  } catch (error) {
    mount.innerHTML = '<header class="site-header"><div class="header-inner"><a class="brand" href="../index.html">Pogo Club Guide</a><nav class="nav-actions"><a class="nav-btn" href="#">Login</a><a class="nav-btn secondary" href="#">Sign In</a></nav></div></header>';
  }
})();
