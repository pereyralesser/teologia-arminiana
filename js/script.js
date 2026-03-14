
document.addEventListener('DOMContentLoaded', () => {
  const quick = document.querySelector('[data-quick-search]');
  if (quick) {
    quick.addEventListener('input', () => {
      const q = quick.value.trim().toLowerCase();
      document.querySelectorAll('[data-filter-card]').forEach(card => {
        const hay = card.dataset.filterCard.toLowerCase();
        card.style.display = hay.includes(q) ? '' : 'none';
      });
    });
  }

  const searchInput = document.querySelector('#site-search');
  const resultsBox = document.querySelector('#search-results');
  if (searchInput && resultsBox && window.SEARCH_INDEX) {
    const render = (q) => {
      const terms = q.toLowerCase().trim().split(/\s+/).filter(Boolean);
      if (!terms.length) {
        resultsBox.innerHTML = '<p class="muted">Escribe un tema, texto bíblico o palabra clave. Ejemplos: gracia preveniente, Romanos 7, justificación, Hebreos 6.</p>';
        return;
      }
      const scored = window.SEARCH_INDEX.map(item => {
        const hay = `${item.title} ${item.summary} ${item.keywords} ${item.refs.join(' ')}`.toLowerCase();
        let score = 0;
        for (const t of terms) {
          if (item.title.toLowerCase().includes(t)) score += 6;
          if (item.keywords.toLowerCase().includes(t)) score += 4;
          if (item.summary.toLowerCase().includes(t)) score += 2;
          if (item.refs.join(' ').toLowerCase().includes(t)) score += 3;
          if (hay.includes(t)) score += 1;
        }
        return {...item, score};
      }).filter(x => x.score > 0).sort((a,b) => b.score - a.score || a.title.localeCompare(b.title)).slice(0, 40);

      if (!scored.length) {
        resultsBox.innerHTML = '<p>No hubo coincidencias. Prueba con otra expresión o busca por pasaje bíblico.</p>';
        return;
      }

      resultsBox.innerHTML = scored.map(item => `
        <article class="result">
          <h3><a href="${item.path}">${item.title}</a></h3>
          <p class="muted">${item.section}</p>
          <p>${item.summary}</p>
          <div class="chips">
            ${item.refs.slice(0,6).map(r => `<span class="chip">${r}</span>`).join('')}
          </div>
        </article>
      `).join('');
    };
    searchInput.addEventListener('input', () => render(searchInput.value));
    render(searchInput.value || '');
  }
});


document.addEventListener('DOMContentLoaded', () => {
  const glossaryInput = document.querySelector('#glossary-search');
  if (glossaryInput) {
    glossaryInput.addEventListener('input', () => {
      const q = glossaryInput.value.trim().toLowerCase();
      document.querySelectorAll('.glossary-item').forEach(item => {
        const hay = item.dataset.glossary || '';
        item.style.display = hay.includes(q) ? '' : 'none';
      });
    });
  }
});
