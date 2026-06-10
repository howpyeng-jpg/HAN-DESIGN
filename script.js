// script.js

const siteHeader = document.getElementById("siteHeader");
const menuButton = document.getElementById("menuButton");
const nav = document.getElementById("nav");
const navLinks = document.querySelectorAll(".nav a");
const waveProgressSvg = document.getElementById("waveProgressSvg");
const cursorGlow = document.getElementById("cursorGlow");
const topButton = document.getElementById("topButton");
const detailButtons = document.querySelectorAll(".detail-button");
const productDetailPanel = document.getElementById("productDetailPanel");
const revealElements = document.querySelectorAll(".reveal");

/* 모바일 메뉴 열기 / 닫기 */
menuButton.addEventListener("click", () => {
  nav.classList.toggle("open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
  });
});

/* 스크롤 이벤트 */
window.addEventListener("scroll", () => {
  updateHeader();
  updateScrollProgress();
  updateActiveNav();
  updateTopButton();
});

/* 화면 크기 바뀔 때 물결 진행바 다시 그림 */
window.addEventListener("resize", () => {
  updateScrollProgress();
});

/* 마우스 따라오는 은은한 배경 */
window.addEventListener("mousemove", (event) => {
  if (!cursorGlow) return;

  cursorGlow.style.left = `${event.clientX}px`;
  cursorGlow.style.top = `${event.clientY}px`;
});

/* 헤더 상태 변경 */
function updateHeader() {
  if (!siteHeader) return;

  if (window.scrollY > 40) {
    siteHeader.classList.add("scrolled");
  } else {
    siteHeader.classList.remove("scrolled");
  }
}

/* 물결형 스크롤 진행바 */
function updateScrollProgress() {
  const scrollTop = window.scrollY;
  const documentHeight = document.documentElement.scrollHeight - window.innerHeight;
  const progress = documentHeight > 0 ? scrollTop / documentHeight : 0;

  drawWaveProgress(progress);
}

function drawWaveProgress(progress) {
  if (!waveProgressSvg) return;

  const width = window.innerWidth;
  const height = 18;
  const progressWidth = Math.max(width * progress, 0);

  waveProgressSvg.setAttribute("viewBox", `0 0 ${width} ${height}`);
  waveProgressSvg.innerHTML = "";

  if (progressWidth < 6) return;

  const waveHeight = 4;
  const waveLength = 42;
  const centerY = 9;

  let pathData = `M 0 ${centerY}`;

  for (let x = 0; x <= progressWidth; x += waveLength) {
    const firstControlX = x + waveLength / 4;
    const middleX = x + waveLength / 2;
    const secondControlX = x + (waveLength * 3) / 4;
    const endX = Math.min(x + waveLength, progressWidth);

    pathData += ` Q ${firstControlX} ${centerY - waveHeight}, ${middleX} ${centerY}`;
    pathData += ` Q ${secondControlX} ${centerY + waveHeight}, ${endX} ${centerY}`;
  }

  const path = document.createElementNS("http://www.w3.org/2000/svg", "path");
  path.setAttribute("d", pathData);
  path.setAttribute("class", "wave-progress-path");

  waveProgressSvg.appendChild(path);
}

/* 현재 보고 있는 메뉴 활성화 */
function updateActiveNav() {
  const sections = document.querySelectorAll("section[id]");
  let currentId = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 180;

    if (window.scrollY >= sectionTop) {
      currentId = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");

    if (link.getAttribute("href") === `#${currentId}`) {
      link.classList.add("active");
    }
  });
}

/* 맨 위로 버튼 */
function updateTopButton() {
  if (!topButton) return;

  if (window.scrollY > 800) {
    topButton.classList.add("show");
  } else {
    topButton.classList.remove("show");
  }
}

topButton.addEventListener("click", () => {
  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });
});

/* 스크롤 등장 애니메이션 */
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  {
    threshold: 0.14,
    rootMargin: "0px 0px -40px 0px"
  }
);

revealElements.forEach((element) => {
  revealObserver.observe(element);
});

/* 굿즈 자세히 보기 버튼 */
detailButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const title = button.dataset.title;
    const kicker = button.dataset.kicker;
    const body = button.dataset.body;

    productDetailPanel.innerHTML = `
      <p>${kicker}</p>
      <h3>${title}</h3>
      <span>${body}</span>
    `;

    productDetailPanel.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  });
});

/* 초기 실행 */
updateHeader();
updateScrollProgress();
updateActiveNav();
updateTopButton();