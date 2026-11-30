(() => {
  'use strict';
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  let dialogSequence = 0;

  function syncTabs(container, panelId) {
    const tabs = $$('button', container);
    if (!tabs.length) return;
    if (!container.hasAttribute('role')) container.setAttribute('role', 'tablist');
    const active = tabs.find(tab => tab.getAttribute('aria-selected') === 'true') || tabs.find(tab => tab.classList.contains('active')) || tabs[0];
    tabs.forEach((tab, index) => {
      if (!tab.hasAttribute('role')) tab.setAttribute('role', 'tab');
      if (!tab.id) tab.id = `${container.id || 'tabs'}-tab-${index}`;
      const controls = panelId || tab.dataset.panel || (tab.dataset.lab ? `lab-${tab.dataset.lab}` : null);
      if (controls && document.getElementById(controls)) tab.setAttribute('aria-controls', controls);
      const selected = tab === active;
      tab.setAttribute('aria-selected', String(selected));
      tab.tabIndex = selected ? 0 : -1;
      if (controls) {
        const panel = document.getElementById(controls);
        if (panel) {
          panel.setAttribute('role', 'tabpanel');
          panel.setAttribute('aria-labelledby', selected ? tab.id : panel.getAttribute('aria-labelledby') || tab.id);
          if (!panel.hasAttribute('tabindex')) panel.tabIndex = 0;
        }
      }
    });
  }

  function enhanceTabs(container, panelId) {
    if (!container) return;
    syncTabs(container, panelId);
    if (container.dataset.a11yTabs) return;
    container.dataset.a11yTabs = 'true';
    container.addEventListener('keydown', event => {
      const vertical = container.getAttribute('aria-orientation') === 'vertical';
      const previousKey = vertical ? 'ArrowUp' : 'ArrowLeft';
      const nextKey = vertical ? 'ArrowDown' : 'ArrowRight';
      if (![previousKey, nextKey, 'Home', 'End'].includes(event.key)) return;
      const tabs = $$('button', container);
      const current = tabs.indexOf(document.activeElement);
      if (current < 0) return;
      const next = event.key === 'Home' ? 0 : event.key === 'End' ? tabs.length - 1
        : (current + (event.key === nextKey ? 1 : -1) + tabs.length) % tabs.length;
      event.preventDefault();
      tabs[next].click();
      $$('button', container)[next]?.focus();
    });
    container.addEventListener('click', event => {
      const tab = event.target.closest('[role="tab"]');
      if (!tab || !container.contains(tab)) return;
      $$('button', container).forEach(item => {
        const selected = item === tab;
        item.setAttribute('aria-selected', String(selected));
        item.tabIndex = selected ? 0 : -1;
        item.classList.toggle('active', selected);
      });
    });
  }

  function nameDialog(dialog) {
    if (!dialog) return;
    const heading = $('h2', dialog);
    if (!heading) return;
    if (!heading.id) heading.id = `dialog-title-${++dialogSequence}`;
    dialog.setAttribute('aria-labelledby', heading.id);
    const description = $('.latin-name, .dialog-header > p:not(.mini-label), .dialog-section > p', dialog);
    if (description) {
      if (!description.id) description.id = `dialog-description-${++dialogSequence}`;
      dialog.setAttribute('aria-describedby', description.id);
    } else {
      dialog.removeAttribute('aria-describedby');
    }
  }

  function focusSection(id) {
    const target = document.getElementById(id);
    if (!target) return null;
    if (!target.hasAttribute('tabindex')) target.tabIndex = -1;
    target.focus({ preventScroll: true });
    return target;
  }

  function enhanceAllTabs() {
    $$('[role="tablist"]').forEach(container => {
      const panel = container.id === 'season-tabs' ? 'season-info'
        : container.id === 'culture-tabs' ? 'culture-panel'
          : container.id === 'photo-tabs' ? 'photo-guide'
            : container.id === 'path-tabs' ? 'lesson-detail'
              : container.id === 'lab-tabs' ? null
                : container.classList.contains('depth-tabs') ? 'lesson-reading' : null;
      enhanceTabs(container, panel || undefined);
    });
  }

  window.LIZZ_A11Y = { enhanceTabs, enhanceAllTabs, syncTabs, nameDialog, focusSection };
})();
