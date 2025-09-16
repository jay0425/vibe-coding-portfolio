const navToggleButton = document.querySelector('.nav-toggle');
const nav = document.querySelector('.site-nav');

function setAriaExpanded(expanded) {
  navToggleButton.setAttribute('aria-expanded', String(expanded));
}

function toggleMenu() {
  const willOpen = !nav.classList.contains('open');
  nav.classList.toggle('open', willOpen);
  document.body.classList.toggle('nav-open', willOpen);
  setAriaExpanded(willOpen);
}

navToggleButton.addEventListener('click', toggleMenu);

// 닫기: 링크 클릭 시
nav.addEventListener('click', (e) => {
  const target = e.target;
  if (target instanceof Element && target.tagName === 'A') {
    nav.classList.remove('open');
    document.body.classList.remove('nav-open');
    setAriaExpanded(false);
  }
});

// 헤더 스크롤 상태 스타일 토글 (선택적 효과)
const header = document.querySelector('.site-header');
const onScroll = () => {
  const elevated = window.scrollY > 8;
  header.style.boxShadow = elevated ? '0 6px 24px rgba(0,0,0,0.25)' : 'none';
};
window.addEventListener('scroll', onScroll, { passive: true });
onScroll();
