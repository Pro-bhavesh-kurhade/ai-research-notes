(function () {
  var prompts = Array.isArray(window.AI_PROMPTS) ? window.AI_PROMPTS : [];
  var categories = [
    'All',
    'Thinking',
    'Writing',
    'Research',
    'Visuals & Buying',
    'Study & Practice',
    'Templates'
  ];

  var state = {
    category: 'All',
    query: '',
    expanded: {}
  };

  var promptsList = document.getElementById('promptsList');
  var categoryChips = document.getElementById('categoryChips');
  var searchInput = document.getElementById('searchInput');
  var promptCount = document.getElementById('promptCount');
  var emptyState = document.getElementById('emptyState');
  var resetFiltersBtn = document.getElementById('resetFiltersBtn');
  var themeBtn = document.getElementById('themeBtn');
  var shareBtn = document.getElementById('shareBtn');
  var footerShareBtn = document.getElementById('footerShareBtn');
  var toastEl = document.getElementById('toast');
  var toastTimer = null;

  var ICON_COPY =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<rect x="9" y="9" width="13" height="13" rx="2" />' +
    '<path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" /></svg>';

  var ICON_CHECK =
    '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
    '<polyline points="20 6 9 17 4 12" /></svg>';

  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.hidden = true;
    }, 2200);
  }

  function copyText(text, onDone) {
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(onDone).catch(function () {
        fallbackCopy(text, onDone);
      });
    } else {
      fallbackCopy(text, onDone);
    }
  }

  function fallbackCopy(text, onDone) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.position = 'fixed';
    ta.style.left = '-9999px';
    document.body.appendChild(ta);
    ta.select();
    try {
      document.execCommand('copy');
      onDone();
    } catch (e) {
      showToast('Press Ctrl+C to copy');
    }
    document.body.removeChild(ta);
  }

  function getCategoryCount(cat) {
    if (cat === 'All') return prompts.length;
    return prompts.filter(function (p) {
      return p.category === cat;
    }).length;
  }

  function renderChips() {
    categoryChips.innerHTML = '';
    categories.forEach(function (cat) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'chip';
      btn.setAttribute('role', 'tab');
      btn.setAttribute('aria-selected', state.category === cat ? 'true' : 'false');

      var label = document.createTextNode(cat + ' ');
      var count = document.createElement('span');
      count.className = 'chip-count';
      count.textContent = getCategoryCount(cat);

      btn.appendChild(label);
      btn.appendChild(count);
      btn.addEventListener('click', function () {
        state.category = cat;
        renderChips();
        renderPrompts();
      });
      categoryChips.appendChild(btn);
    });
  }

  function getFiltered() {
    var q = state.query.trim().toLowerCase();
    return prompts.filter(function (p) {
      var matchCat = state.category === 'All' || p.category === state.category;
      if (!matchCat) return false;
      if (!q) return true;
      var haystack = (p.title + ' ' + p.subtitle + ' ' + p.category + ' ' + p.useCase + ' ' + p.prompt).toLowerCase();
      return haystack.indexOf(q) !== -1;
    });
  }

  function isLongPrompt(text) {
    var lineCount = (text.match(/\n/g) || []).length + 1;
    return text.length > 420 || lineCount > 7;
  }

  function renderPrompts() {
    var list = getFiltered();
    promptCount.textContent = list.length + (list.length === 1 ? ' prompt' : ' prompts');
    promptsList.innerHTML = '';

    if (list.length === 0) {
      emptyState.hidden = false;
      return;
    }
    emptyState.hidden = true;

    list.forEach(function (p) {
      var card = document.createElement('article');
      card.className = 'prompt-item';
      card.id = 'prompt-' + p.id;

      var top = document.createElement('div');
      top.className = 'prompt-top';

      var titleGroup = document.createElement('div');
      titleGroup.className = 'prompt-title-group';

      var headingRow = document.createElement('div');
      headingRow.className = 'prompt-heading-row';

      var num = document.createElement('span');
      num.className = 'prompt-num';
      num.textContent = p.num;

      var title = document.createElement('h3');
      title.className = 'prompt-title';
      title.textContent = p.title;

      headingRow.appendChild(num);
      headingRow.appendChild(title);

      if (p.subtitle) {
        var subBadge = document.createElement('span');
        subBadge.className = 'badge' + (p.refined ? ' badge-accent' : '');
        subBadge.textContent = p.subtitle;
        headingRow.appendChild(subBadge);
      }

      var catBadge = document.createElement('span');
      catBadge.className = 'badge';
      catBadge.textContent = p.category;
      headingRow.appendChild(catBadge);

      var use = document.createElement('p');
      use.className = 'prompt-use';
      use.textContent = p.useCase;

      titleGroup.appendChild(headingRow);
      titleGroup.appendChild(use);

      var actions = document.createElement('div');
      actions.className = 'prompt-actions';

      var copyBtn = document.createElement('button');
      copyBtn.type = 'button';
      copyBtn.className = 'btn btn-secondary btn-sm';
      copyBtn.innerHTML = ICON_COPY + '<span>Copy</span>';
      copyBtn.setAttribute('aria-label', 'Copy ' + p.title + (p.subtitle ? ' (' + p.subtitle + ')' : '') + ' prompt');
      copyBtn.addEventListener('click', function () {
        copyText(p.prompt, function () {
          copyBtn.classList.add('is-copied');
          copyBtn.innerHTML = ICON_CHECK + '<span>Copied</span>';
          showToast('Copied "' + p.title + '"');
          setTimeout(function () {
            copyBtn.classList.remove('is-copied');
            copyBtn.innerHTML = ICON_COPY + '<span>Copy</span>';
          }, 1800);
        });
      });

      actions.appendChild(copyBtn);
      top.appendChild(titleGroup);
      top.appendChild(actions);

      var body = document.createElement('div');
      var collapsible = isLongPrompt(p.prompt);
      var expanded = Boolean(state.expanded[p.id]);
      body.className = 'prompt-body' + (collapsible && !expanded ? ' is-collapsed' : '');

      var pre = document.createElement('pre');
      pre.className = 'prompt-code';
      pre.textContent = p.prompt;
      body.appendChild(pre);

      if (collapsible) {
        var expBtn = document.createElement('button');
        expBtn.type = 'button';
        expBtn.className = 'expand-btn';
        expBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
        expBtn.textContent = expanded ? 'Show less' : 'Read full prompt';
        expBtn.addEventListener('click', function () {
          state.expanded[p.id] = !state.expanded[p.id];
          renderPrompts();
        });
        body.appendChild(expBtn);
      }

      card.appendChild(top);
      card.appendChild(body);
      promptsList.appendChild(card);
    });
  }

  function initPrompts() {
    searchInput.addEventListener('input', function () {
      state.query = searchInput.value;
      renderPrompts();
    });

    resetFiltersBtn.addEventListener('click', function () {
      state.category = 'All';
      state.query = '';
      searchInput.value = '';
      renderChips();
      renderPrompts();
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === '/' && document.activeElement !== searchInput && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') {
        e.preventDefault();
        searchInput.focus();
      } else if (e.key === 'Escape' && document.activeElement === searchInput && searchInput.value) {
        searchInput.value = '';
        state.query = '';
        renderPrompts();
      }
    });

    renderChips();
    renderPrompts();
  }

  themeBtn.addEventListener('click', function () {
    var current = document.documentElement.getAttribute('data-theme') || 'light';
    var next = current === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      localStorage.setItem('arn-theme', next);
    } catch (e) {}
  });

  function sharePage() {
    copyText(window.location.href, function () {
      showToast('Page link copied');
    });
  }

  shareBtn.addEventListener('click', sharePage);
  footerShareBtn.addEventListener('click', sharePage);

  function makeCopyButton(text, label, toastMsg) {
    var btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'btn btn-secondary btn-sm';
    btn.innerHTML = ICON_COPY + '<span>' + label + '</span>';
    btn.addEventListener('click', function () {
      copyText(text, function () {
        btn.classList.add('is-copied');
        btn.innerHTML = ICON_CHECK + '<span>Copied</span>';
        showToast(toastMsg);
        setTimeout(function () {
          btn.classList.remove('is-copied');
          btn.innerHTML = ICON_COPY + '<span>' + label + '</span>';
        }, 1800);
      });
    });
    return btn;
  }

  function renderPythonGuide() {
    var guide = window.PYTHON_GUIDE;
    var setupEl = document.getElementById('pythonSetup');
    var gridEl = document.getElementById('pythonGrid');
    if (!guide || !setupEl || !gridEl) return;

    // Quick Setup + Reusable Diverging Chart Prompt
    setupEl.innerHTML = '';
    var setupBar = document.createElement('div');
    setupBar.className = 'py-setup-grid';

    var installCard = document.createElement('div');
    installCard.className = 'py-setup-card';
    var installHead = document.createElement('div');
    installHead.className = 'py-setup-head';
    var installTitle = document.createElement('h3');
    installTitle.textContent = 'Quick Setup';
    installHead.appendChild(installTitle);
    installHead.appendChild(makeCopyButton(guide.setupCmd, 'Copy', 'Copied install command'));
    var installPre = document.createElement('pre');
    installPre.className = 'prompt-code';
    installPre.textContent = guide.setupCmd + '\n# Export high-res PNG:\n' + guide.saveHint;
    installCard.appendChild(installHead);
    installCard.appendChild(installPre);

    var promptCard = document.createElement('div');
    promptCard.className = 'py-setup-card';
    var promptHead = document.createElement('div');
    promptHead.className = 'py-setup-head';
    var promptTitle = document.createElement('h3');
    promptTitle.textContent = 'Diverging Chart Prompt';
    promptHead.appendChild(promptTitle);
    promptHead.appendChild(makeCopyButton(guide.divergingPrompt, 'Copy prompt', 'Copied chart prompt'));
    var promptPre = document.createElement('pre');
    promptPre.className = 'prompt-code';
    promptPre.textContent = guide.divergingPrompt;
    promptCard.appendChild(promptHead);
    promptCard.appendChild(promptPre);

    setupBar.appendChild(installCard);
    setupBar.appendChild(promptCard);
    setupEl.appendChild(setupBar);

    // Chart & Helper cards
    gridEl.innerHTML = '';
    guide.items.forEach(function (item) {
      var card = document.createElement('article');
      card.className = 'chart-card' + (item.wide ? ' chart-card-wide' : '');
      card.id = 'py-' + item.id;

      if (item.img) {
        var link = document.createElement('a');
        link.className = 'chart-frame';
        link.href = item.img;
        link.target = '_blank';
        link.rel = 'noopener';
        var img = document.createElement('img');
        img.src = item.img;
        img.alt = item.alt;
        img.loading = 'lazy';
        link.appendChild(img);
        card.appendChild(link);
      }

      var meta = document.createElement('div');
      meta.className = 'chart-meta';

      var topRow = document.createElement('div');
      topRow.className = 'chart-top-row';
      var titleWrap = document.createElement('div');
      var h3 = document.createElement('h3');
      h3.textContent = item.title;
      var badge = document.createElement('span');
      badge.className = 'badge';
      badge.textContent = item.tag;
      titleWrap.className = 'prompt-heading-row';
      titleWrap.appendChild(h3);
      titleWrap.appendChild(badge);
      topRow.appendChild(titleWrap);
      meta.appendChild(topRow);

      var p = document.createElement('p');
      p.textContent = item.summary;
      meta.appendChild(p);

      if (item.output) {
        var outLabel = document.createElement('div');
        outLabel.className = 'py-sublabel';
        outLabel.textContent = 'Sample Output';
        var outPre = document.createElement('pre');
        outPre.className = 'prompt-code py-output';
        outPre.textContent = item.output;
        meta.appendChild(outLabel);
        meta.appendChild(outPre);
      }

      var actionBar = document.createElement('div');
      actionBar.className = 'py-card-actions';
      var toggleBtn = document.createElement('button');
      toggleBtn.type = 'button';
      toggleBtn.className = 'expand-btn';
      toggleBtn.style.marginTop = '0';
      toggleBtn.setAttribute('aria-expanded', 'false');
      toggleBtn.textContent = 'View Python script';

      var copyBtn = makeCopyButton(item.code, 'Copy code', 'Copied "' + item.title + '" script');

      actionBar.appendChild(toggleBtn);
      actionBar.appendChild(copyBtn);
      meta.appendChild(actionBar);

      var codeWrap = document.createElement('div');
      codeWrap.className = 'py-code-drawer';
      codeWrap.hidden = true;
      var codePre = document.createElement('pre');
      codePre.className = 'prompt-code';
      codePre.textContent = item.code;
      codeWrap.appendChild(codePre);
      meta.appendChild(codeWrap);

      toggleBtn.addEventListener('click', function () {
        var open = codeWrap.hidden;
        codeWrap.hidden = !open;
        toggleBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
        toggleBtn.textContent = open ? 'Hide Python script' : 'View Python script';
      });

      card.appendChild(meta);
      gridEl.appendChild(card);
    });
  }

  if (searchInput) initPrompts();
  renderPythonGuide();
})();
