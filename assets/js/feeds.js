(() => {
  const input = document.getElementById('feed-query');
  if (!input) return;
  const normalize = value => value.normalize('NFKC').toLocaleLowerCase().replace(/\s+/g, ' ').trim();
  const entries = Array.from(document.querySelectorAll('.feed-item'), element => ({ element, text: normalize(element.dataset.search) }));
  const status = document.getElementById('feed-status');
  const empty = document.getElementById('feed-empty');
  document.querySelector('.feeds-search').hidden = false;
  function filter() {
    const query = normalize(input.value);
    const terms = query.split(' ').filter(Boolean);
    let count = 0;
    entries.forEach(({ element, text }) => {
      element.hidden = !terms.every(term => text.includes(term));
      if (!element.hidden) count++;
    });
    status.textContent = query ? `검색 결과 · ${count}개` : `전체 메모 · ${count}개`;
    empty.hidden = count > 0;
    empty.querySelector('h2').textContent = query ? '검색 결과가 없습니다.' : '아직 메모가 없습니다.';
    empty.querySelector('p').textContent = query ? '다른 키워드로 검색해 보세요. 제목, 본문, 태그에서 찾아드려요.' : '자주 쓰는 명령어나 기억해 둘 개념을 기록해 보세요.';
  }
  input.addEventListener('input', filter);
  filter();
})();
