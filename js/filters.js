/**
 * MAAZ SOLKAR - CLOUD OPERATIONS PROFILE
 * Category Filtering Module for Experience & Projects
 */

(function () {
  'use strict';

  // Initialize Filter Tabs
  const filterContainers = document.querySelectorAll('[data-filter-group]');

  filterContainers.forEach(group => {
    const targetSelector = group.getAttribute('data-filter-group');
    const items = document.querySelectorAll(targetSelector);
    const tabs = group.querySelectorAll('.filter-tab');

    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        // Toggle active state on buttons
        tabs.forEach(t => {
          t.classList.toggle('active', t === tab);
          t.setAttribute('aria-pressed', String(t === tab));
        });

        const filterValue = tab.getAttribute('data-filter');

        items.forEach(item => {
          const itemCategory = item.getAttribute('data-category') || '';
          const categories = itemCategory.split(' ');

          if (filterValue === 'all' || categories.includes(filterValue)) {
            item.style.display = '';
            item.style.opacity = '0';
            setTimeout(() => {
              item.style.transition = 'opacity 250ms ease';
              item.style.opacity = '1';
            }, 10);
          } else {
            item.style.display = 'none';
          }
        });
      });
    });
  });

  // Skills live search
  const skillSearchInput = document.getElementById('skillSearchInput');
  if (skillSearchInput) {
    const cards = document.querySelectorAll('.skill-category-card');
    const empty = document.getElementById('skillEmpty');
    const emptyText = document.getElementById('skillEmptyText');
    const status = document.getElementById('skillStatus');

    const runSearch = () => {
      const typed = skillSearchInput.value.trim();
      const query = typed.toLowerCase();
      let matches = 0;

      cards.forEach(card => {
        let inCard = 0;
        card.querySelectorAll('.skill-pill').forEach(pill => {
          const match = !query || pill.textContent.toLowerCase().includes(query);
          pill.hidden = !match;
          if (match) inCard += 1;
        });
        card.hidden = inCard === 0;
        matches += inCard;
      });

      empty.hidden = matches > 0;
      emptyText.textContent = matches > 0 ? '' : `No skill here matches “${typed}”.`;
      status.textContent = !query ? '' : matches > 0 ? `${matches} matching skills` : emptyText.textContent;
    };

    skillSearchInput.addEventListener('input', runSearch);
    document.getElementById('skillClear').addEventListener('click', () => {
      skillSearchInput.value = '';
      runSearch();
      skillSearchInput.focus();
    });
  }

})();
