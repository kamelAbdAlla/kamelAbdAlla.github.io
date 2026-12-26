// Kamel Abdalla portfolio. Each nav item is one screen, chosen by the #hash.
// Links ending in #soc or #ai open the home screen tailored for that role.
(function () {
  function all(selector, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(selector));
  }
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---- role switch ---- */
  var firstProject = { all: 'sentinel', soc: 'sentinel', ai: 'roadvision' };

  function setLens(lens) {
    document.body.dataset.lens = lens;
    all('[data-set-lens]').forEach(function (b) {
      b.setAttribute('aria-pressed', b.dataset.setLens === lens);
    });
    filter('all');
    pick('projects', firstProject[lens]);
  }

  all('[data-set-lens]').forEach(function (b) {
    b.addEventListener('click', function () {
      var lens = b.dataset.setLens;
      setLens(lens);
      try { history.replaceState(null, '', '#' + (lens === 'all' ? 'home' : lens)); } catch (e) {}
    });
  });

  /* ---- experience and projects lists ---- */
  function pick(group, id) {
    var root = document.querySelector('[data-md="' + group + '"]');
    all('[data-pick]', root).forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.pick === id); });
    all('[data-panel]', root).forEach(function (p) { p.classList.toggle('on', p.dataset.panel === id); });
  }

  all('[data-md]').forEach(function (root) {
    all('[data-pick]', root).forEach(function (b) {
      b.addEventListener('click', function () {
        pick(root.dataset.md, b.dataset.pick);
        if (window.innerWidth <= 960) root.querySelector('.panel').scrollIntoView({ block: 'nearest' });
      });
    });
  });

  /* ---- project filter ---- */
  function filter(kind) {
    all('[data-filter]').forEach(function (b) { b.setAttribute('aria-pressed', b.dataset.filter === kind); });
    var buttons = all('[data-md="projects"] [data-pick]');
    buttons.forEach(function (b) { b.hidden = kind !== 'all' && b.dataset.kind !== kind; });
    var current = buttons.filter(function (b) { return b.getAttribute('aria-pressed') === 'true'; })[0];
    if (!current || current.hidden) {
      pick('projects', buttons.filter(function (b) { return !b.hidden; })[0].dataset.pick);
    }
  }
  all('[data-filter]').forEach(function (b) {
    b.addEventListener('click', function () { filter(b.dataset.filter); });
  });

  /* ---- jump to a specific role or project ---- */
  function go(view, id) {
    if (view === 'projects') { filter('all'); }
    if (id) pick(view, id);
    location.hash = view;
  }
  all('[data-go]').forEach(function (b) {
    b.addEventListener('click', function () { go(b.dataset.go, b.dataset.item); });
  });

  /* ---- skills with proof ---- */
  var proof = {
    onyx: ['OnyxNode', 'Flagship platform', 'onyxnode'],
    sentinel: ['Intelligent Sentinel', 'Project', 'projects'],
    wanis: ['Wanis', 'Graduation project', 'projects'],
    roadvision: ['RoadVision', 'Project', 'projects'],
    sniffer: ['Network sniffer', 'Project', 'projects'],
    fashion: ['Fashion MNIST', 'Project', 'projects'],
    itlegend: ['IT Legend', 'SOC Tier 1 Engineer', 'experience'],
    nti: ['National Telecommunication Institute', 'CyberOps Trainee', 'experience'],
    iti: ['Information Technology Institute', 'Cybersecurity Trainee', 'experience'],
    cnn: ['Convolutional Neural Networks', 'DeepLearning.AI course', 'credentials'],
    mlops: ['ML Engineering for Production', 'DeepLearning.AI course', 'credentials'],
    langchain: ['LangChain for LLM apps', 'DeepLearning.AI course', 'credentials'],
    fastapi: ['API Development for AI Models', 'Self-paced course', 'credentials']
  };

  function showProof(button) {
    all('[data-proof]').forEach(function (b) { b.setAttribute('aria-pressed', b === button); });
    document.getElementById('proof-title').textContent = button.textContent;
    var list = document.getElementById('proof-list');
    list.textContent = '';
    button.dataset.proof.split(' ').forEach(function (key) {
      var item = proof[key];
      var li = document.createElement('li');
      var b = document.createElement('button');
      b.type = 'button';
      var name = document.createElement('b');
      name.textContent = item[0];
      var kind = document.createElement('span');
      kind.textContent = item[1];
      b.appendChild(name);
      b.appendChild(kind);
      b.addEventListener('click', function () {
        var hasList = item[2] === 'projects' || item[2] === 'experience';
        go(item[2], hasList ? key : null);
      });
      li.appendChild(b);
      list.appendChild(li);
    });
  }
  all('[data-proof]').forEach(function (b) {
    b.addEventListener('click', function () {
      showProof(b);
      if (window.innerWidth <= 960) document.querySelector('aside').scrollIntoView({ block: 'nearest' });
    });
  });

  /* ---- OnyxNode alert walkthrough ---- */
  var tabs = all('[role="tab"]');
  var stages = all('.stage');
  var steps = document.querySelector('.steps');
  var play = document.getElementById('play');
  var current = 0, timer = null, autoplayed = false;

  function select(i) {
    current = i;
    tabs.forEach(function (t, n) {
      t.setAttribute('aria-selected', n === i);
      t.tabIndex = n === i ? 0 : -1;
      t.classList.toggle('done', n < i);
    });
    stages.forEach(function (s, n) { s.classList.toggle('on', n === i); });
    steps.style.setProperty('--p', i / (tabs.length - 1));
  }
  function stop() {
    clearTimeout(timer);
    timer = null;
    play.textContent = 'Play';
  }
  function step() {
    select(current + 1);
    if (current === tabs.length - 1) return stop();
    timer = setTimeout(step, 1600);
  }
  function start() {
    stop();
    select(0);
    play.textContent = 'Pause';
    timer = setTimeout(step, 1600);
  }
  play.addEventListener('click', function () { if (timer) stop(); else start(); });
  tabs.forEach(function (t, i) {
    t.addEventListener('click', function () { stop(); select(i); });
    t.addEventListener('keydown', function (e) {
      var move = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (!move) return;
      e.preventDefault();
      stop();
      var next = (i + move + tabs.length) % tabs.length;
      select(next);
      tabs[next].focus();
    });
  });

  /* ---- logo follows the pointer ---- */
  var hero = document.querySelector('.hero');
  var tilt = document.querySelector('.tilt');
  if (!calm && window.matchMedia('(pointer: fine)').matches) {
    hero.addEventListener('pointermove', function (e) {
      var box = tilt.getBoundingClientRect();
      var x = Math.max(-1, Math.min(1, (e.clientX - box.left - box.width / 2) / 420));
      var y = Math.max(-1, Math.min(1, (e.clientY - box.top - box.height / 2) / 420));
      tilt.style.transform = 'rotateY(' + x * 14 + 'deg) rotateX(' + -y * 14 + 'deg)';
    });
    hero.addEventListener('pointerleave', function () { tilt.style.transform = ''; });
  }

  /* ---- contact ---- */
  var copy = document.getElementById('copy');
  copy.addEventListener('click', function () {
    var addr = document.getElementById('addr');
    function fallback() {
      var range = document.createRange();
      range.selectNodeContents(addr);
      getSelection().removeAllRanges();
      getSelection().addRange(range);
      copy.textContent = 'Selected';
    }
    try {
      navigator.clipboard.writeText(addr.textContent).then(function () { copy.textContent = 'Copied'; }, fallback);
    } catch (e) { fallback(); }
  });
  // The number is assembled on click so simple scrapers do not find it in the page.
  var phoneButton = document.getElementById('phone');
  var phoneText = document.getElementById('phones');
  phoneButton.addEventListener('click', function () {
    var shown = phoneText.textContent !== '';
    phoneText.textContent = shown ? '' : ['+20', '122', '0179230'].join(' ');
    phoneButton.textContent = shown ? 'Show phone' : 'Hide phone';
  });

  /* ---- views ---- */
  function show(moveFocus) {
    var name = location.hash.slice(1) || 'home';
    if (name === 'soc' || name === 'ai') { setLens(name); name = 'home'; }
    if (!document.querySelector('.view[data-view="' + name + '"]')) name = 'home';
    all('.view').forEach(function (v) {
      var on = v.dataset.view === name;
      v.classList.toggle('active', on);
      if (on && moveFocus) v.querySelector('h1').focus({ preventScroll: true });
    });
    all('nav a').forEach(function (a) {
      if (a.hash === '#' + name) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    window.scrollTo(0, 0);
    if (name !== 'onyxnode') stop();
    else if (!autoplayed && !calm) { autoplayed = true; start(); }
  }

  setLens('all');
  pick('experience', 'itlegend');
  filter('all');
  select(0);
  showProof(all('[data-proof]').filter(function (b) { return b.textContent === 'Python'; })[0]);
  show(false);
  window.addEventListener('hashchange', function () { show(true); });
})();
