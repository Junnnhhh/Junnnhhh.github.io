(() => {
  const input = document.getElementById('feed-query');
  if (!input) return;
  const normalize = value => value.normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim();
  const filters = document.querySelector('.feeds-filters');
  const labels = new Map([['', '전체']]);
  let selected = '';
  const entries = Array.from(document.querySelectorAll('.feed-item'), element => {
    const tags = new Set();
    element.querySelectorAll('.feed-tags li').forEach(item => {
      const label = item.textContent.trim();
      const key = normalize(label);
      if (!labels.has(key)) labels.set(key, label);
      tags.add(key);
    });
    return { element, text: normalize(element.dataset.search), tags };
  });
  labels.forEach((label, key) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = label;
    button.setAttribute('aria-controls', 'feed-list');
    button.setAttribute('aria-pressed', String(key === selected));
    button.addEventListener('click', () => {
      selected = key;
      filters.querySelector('[aria-pressed="true"]').setAttribute('aria-pressed', 'false');
      button.setAttribute('aria-pressed', 'true');
      updateTags();
      filter();
    });
    filters.append(button);
  });
  const row = filters.parentElement;
  const toggle = row.querySelector('.feeds-toggle');
  const buttons = Array.from(filters.children);
  let expanded = false;
  function updateTags() {
    // Measure all tags at full width before reserving space for the toggle.
    filters.classList.add('is-folded');
    buttons.forEach(button => button.hidden = false);
    toggle.hidden = true;
    const wraps = buttons.some(button => button.offsetTop > 0);
    toggle.hidden = !wraps;
    toggle.setAttribute('aria-label', expanded ? '해시태그 접기' : '해시태그 펼치기');
    toggle.setAttribute('aria-expanded', String(expanded));
    filters.classList.toggle('is-folded', !expanded);
    if (wraps && !expanded) {
      const overflow = buttons.filter(button => button.offsetTop > 0);
      overflow.forEach(button => button.hidden = true);
    }
  }
  toggle.addEventListener('click', () => {
    expanded = !expanded;
    updateTags();
  });
  const status = document.getElementById('feed-status');
  const empty = document.getElementById('feed-empty');
  document.querySelector('.feeds-search').hidden = false;
  if (labels.size > 1) {
    row.hidden = false;
    updateTags();
    new ResizeObserver(updateTags).observe(row);
    document.fonts.ready.then(updateTags);
  }
  function filter() {
    const query = normalize(input.value);
    const terms = query.split(' ').filter(Boolean);
    let count = 0;
    entries.forEach(({ element, text, tags }) => {
      element.hidden = (selected !== '' && !tags.has(selected)) || !terms.every(term => text.includes(term));
      if (!element.hidden) count++;
    });
    status.textContent = query || selected ? `검색 결과 · ${count}개` : `전체 메모 · ${count}개`;
    empty.hidden = count > 0;
    empty.querySelector('h2').textContent = query ? '검색 결과가 없습니다.' : '아직 메모가 없습니다.';
    empty.querySelector('p').textContent = query ? '다른 키워드로 검색해 보세요. 제목, 본문, 태그에서 찾아드려요.' : '자주 쓰는 명령어나 기억해 둘 개념을 기록해 보세요.';
  }
  input.addEventListener('input', filter);
  filter();
})();
