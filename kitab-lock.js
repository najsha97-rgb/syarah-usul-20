(function () {
  if (window.__kitabFullLockInstalled) return;
  window.__kitabFullLockInstalled = true;

  var PROTECTED_MSG = 'Kandungan dilindungi. Sila baca secara terus dalam aplikasi \uD83D\uDCD6';

  // Lapisan CSS penuh (sepadan versi 27_SEERAH)
  var styleId = 'kitab-full-lock-css';
  if (!document.getElementById(styleId)) {
    var st = document.createElement('style');
    st.id = styleId;
    st.textContent = [
      'html, body, body * { -webkit-user-select: none !important; user-select: none !important; -webkit-touch-callout: none !important; }',
      'input, textarea, select, [contenteditable="true"], input *, textarea * { -webkit-user-select: text !important; user-select: text !important; -webkit-touch-callout: default !important; }',
      'img, svg { -webkit-user-drag: none !important; user-drag: none !important; }',
      '@media print { body { display: none !important; } }'
    ].join('\n');
    (document.head || document.documentElement).appendChild(st);
  }

  function isEditableTarget(target) {
    return (
      target &&
      typeof target.closest === 'function' &&
      Boolean(target.closest('input, textarea, select, [contenteditable="true"]'))
    );
  }

  function isSelectionInsideEditable(sel) {
    if (!sel || !sel.anchorNode) return false;
    var node = sel.anchorNode.nodeType === 1 ? sel.anchorNode : sel.anchorNode.parentElement;
    return isEditableTarget(node);
  }

  var toastTimer = null;
  function showToast(msg) {
    if (!document.body) return;
    var toast = document.getElementById('kitab-copy-lock-toast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'kitab-copy-lock-toast';
      toast.setAttribute('role', 'status');
      toast.setAttribute('aria-live', 'polite');
      Object.assign(toast.style, {
        position: 'fixed',
        bottom: '24px',
        left: '50%',
        transform: 'translateX(-50%) translateY(12px)',
        zIndex: '99999',
        padding: '9px 16px',
        borderRadius: '999px',
        background: 'rgba(15, 23, 42, 0.94)',
        color: '#f8fafc',
        fontSize: '13px',
        fontWeight: '600',
        boxShadow: '0 10px 28px rgba(0, 0, 0, 0.35)',
        border: '1px solid rgba(251, 191, 36, 0.35)',
        opacity: '0',
        pointerEvents: 'none',
        transition: 'opacity 0.2s ease, transform 0.2s ease',
        maxWidth: 'calc(100vw - 32px)',
        textAlign: 'center'
      });
      document.body.appendChild(toast);
    }
    toast.textContent = msg;
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
    if (toastTimer !== null) window.clearTimeout(toastTimer);
    toastTimer = window.setTimeout(function () {
      if (toast) {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(12px)';
      }
    }, 2400);
  }

  function onBlockedAction(evt) {
    return function (e) {
      if (isEditableTarget(e.target)) return;
      e.preventDefault();
      if (evt === 'copy' || evt === 'cut') {
        try {
          if (e.clipboardData) e.clipboardData.setData('text/plain', '');
        } catch (_) {}
        try {
          var s = window.getSelection();
          if (s) s.removeAllRanges();
        } catch (_) {}
      }
      if (evt === 'copy' || evt === 'cut' || evt === 'contextmenu') {
        showToast(PROTECTED_MSG);
      }
    };
  }

  function onSelectionChange() {
    if (isEditableTarget(document.activeElement)) return;
    var sel = window.getSelection();
    if (!sel || sel.isCollapsed) return;
    if (isSelectionInsideEditable(sel)) return;
    try {
      sel.removeAllRanges();
    } catch (_) {}
  }

  function onBeforePrint(e) {
    e.preventDefault();
    showToast(PROTECTED_MSG);
  }

  function onKeyDown(e) {
    var key = String(e.key || '').toLowerCase();
    if (key === 'f12' || ((e.ctrlKey || e.metaKey) && e.shiftKey && (key === 'i' || key === 'j' || key === 'c'))) {
      e.preventDefault();
      e.stopPropagation();
      showToast(PROTECTED_MSG);
      return;
    }
    if (!(e.ctrlKey || e.metaKey)) return;
    if (key === 'c' || key === 'x' || key === 'a' || key === 's' || key === 'u' || key === 'p') {
      if ((key === 'c' || key === 'x' || key === 'a') && isEditableTarget(e.target)) return;
      e.preventDefault();
      e.stopPropagation();
      try {
        if (!isEditableTarget(e.target)) {
          var s = window.getSelection();
          if (s) s.removeAllRanges();
        }
      } catch (_) {}
      showToast(PROTECTED_MSG);
    }
  }

  ['copy', 'cut', 'contextmenu', 'dragstart', 'selectstart'].forEach(function (evt) {
    document.addEventListener(evt, onBlockedAction(evt), true);
  });
  document.addEventListener('selectionchange', onSelectionChange, true);
  window.addEventListener('keydown', onKeyDown, true);
  window.addEventListener('beforeprint', onBeforePrint, true);
})();
