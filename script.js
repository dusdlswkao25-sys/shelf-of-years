/* ==========================================================================
   1. 데이터 영역 (테스트용 도서 데이터)
   추후 YES24 Open API(sideCover, cover) 및 Notion API 연동 시
   이 영역만 별도 파일(예: data.js)로 분리하거나 fetchBooksData()로 교체하세요.
   ========================================================================== */

const BOOK_STORAGE_KEY = 'shelf-of-years-books';
const MOCK_BOOKS_DATA = [
  // 2026년 독서 기록 (5권)
  {
    id: 1,
    year: 2026,
    title: '소년이 온다',
    author: '한강',
    publisher: '창비',
    pages: 216,
    readDate: '2026.11.12',
    sideCover: null, // YES24 실제 책등 이미지 URL
    cover: null, // YES24 책 표지 이미지 URL (sideCover 없을 때 색상 추출용)
    color: '#2B3A42',
    rating: 5,
    font: 'serif',
    review:
      '담담하고도 날카로운 문장들이 가슴 깊은 곳에 오래도록 머무는 작품. 우리가 잊지 말아야 할 기억의 무게.',
  },
  {
    id: 2,
    year: 2026,
    title: '도둑맞은 집중력',
    author: '요한 하리',
    publisher: '어크로스',
    pages: 464,
    readDate: '2026.09.24',
    sideCover: null,
    cover: null,
    color: '#D97736',
    rating: 4,
    font: 'sans',
    review:
      '집중력 저하는 개인의 의지 부족이 아니라 환경의 문제임을 날카롭게 지적한다. 스마트폰 사용 습관을 되돌아보게 된 책.',
  },
  {
    id: 3,
    year: 2026,
    title: '불편한 편의점',
    author: '김호연',
    publisher: '나무옆의자',
    pages: 268,
    readDate: '2026.06.03',
    sideCover: null,
    cover: null,
    color: '#E8E2D2',
    rating: 4,
    font: 'sans',
    review:
      '골목길 작은 편의점을 오가는 사람들의 소소하고 따뜻한 이야기. 지친 하루 끝에 읽기 좋은 편안한 소설.',
  },
  {
    id: 4,
    year: 2026,
    title: '물고기는 존재하지 않는다',
    author: '룰루 밀러',
    publisher: '곰출판',
    pages: 300,
    readDate: '2026.03.18',
    sideCover: null,
    cover: null,
    color: '#1F5673',
    rating: 5,
    font: 'serif',
    review:
      '분류학자의 삶을 따라가다 마주하는 예상치 못한 반전과 깊은 철학적 울림. 단숨에 읽어 내려갔다.',
  },
  {
    id: 5,
    year: 2026,
    title: '모순',
    author: '양귀자',
    publisher: '쓰다',
    pages: 308,
    readDate: '2026.01.29',
    sideCover: null,
    cover: null,
    color: '#5C6B57',
    rating: 5,
    font: 'serif',
    review:
      '인생은 탐구하면서 살아가는 것이 아니라, 살아가면서 탐구하는 것. 스물다섯 안진진의 시선이 참 매력적이다.',
  },

  // 2025년 독서 기록 (5권)
  {
    id: 6,
    year: 2025,
    title: '세이노의 가르침',
    author: '세이노',
    publisher: '데이원',
    pages: 736,
    readDate: '2025.10.15',
    sideCover: null,
    cover: null,
    color: '#1C1C1C',
    rating: 4,
    font: 'sans',
    review:
      '두꺼운 분량만큼이나 직설적이고 강렬한 현실 조언들. 스스로를 채찍질하고 싶을 때 꺼내 보기 좋다.',
  },
  {
    id: 7,
    year: 2025,
    title: '코스모스',
    author: '칼 세이건',
    publisher: '사이언스북스',
    pages: 719,
    readDate: '2025.08.08',
    sideCover: null,
    cover: null,
    color: '#1A233A',
    rating: 5,
    font: 'serif',
    review:
      '광활한 우주 속에서 우리의 존재가 얼마나 작고 동시에 경이로운지 깨닫게 해주는 영원한 고전.',
  },
  {
    id: 8,
    year: 2025,
    title: '아주 작은 습관의 힘',
    author: '제임스 클리어',
    publisher: '비즈니스북스',
    pages: 360,
    readDate: '2025.05.21',
    sideCover: null,
    cover: null,
    color: '#F3EFE6',
    rating: 5,
    font: 'sans',
    review:
      '매일 1%의 변화가 만드는 복리의 마법. 목표보다 시스템에 집중하라는 말이 가장 기억에 남는다.',
  },
  {
    id: 9,
    year: 2025,
    title: '싯다르타',
    author: '헤르만 헤세',
    publisher: '민음사',
    pages: 224,
    readDate: '2025.03.11',
    sideCover: null,
    cover: null,
    color: '#8C3B32',
    rating: 4,
    font: 'serif',
    review:
      '진리는 가르침으로 전해지는 것이 아니라 스스로의 경험으로 깨닫는 것. 강물 소리가 들리는 듯한 여운.',
  },
  {
    id: 10,
    year: 2025,
    title: '데미안',
    author: '헤르만 헤세',
    publisher: '민음사',
    pages: 236,
    readDate: '2025.01.05',
    sideCover: null,
    cover: null,
    color: '#C49A45',
    rating: 5,
    font: 'serif',
    review:
      '새는 알에서 나오려고 투쟁한다. 새해의 시작마다 다시 펼쳐보게 되는 성장 소설의 정수.',
  },
];

/* ==========================================================================
   2. API 연동 어댑터 영역 (추후 확장용)
   현재는 외부 API를 호출하지 않고 MOCK_BOOKS_DATA를 그대로 반환합니다.
   ========================================================================== */

/**
 * 도서 목록을 불러오는 함수 (향후 Notion API / YES24 API 연동 지점)
 * @returns {Promise<Array<object>>} 도서 객체 배열
 */
async function fetchBooksData() {
  try {
    const savedBooks = localStorage.getItem(BOOK_STORAGE_KEY);

    if (savedBooks) {
      return JSON.parse(savedBooks);
    }

    return MOCK_BOOKS_DATA;
  } catch (error) {
    console.error('저장된 도서 불러오기 오류:', error);
    return MOCK_BOOKS_DATA;
  }
}

/* ==========================================================================
   3. 유틸리티 함수 영역 (색상 계산, 대표 색상 추출, 크기 계산)
   ========================================================================== */

/**
 * 배경색(HEX 또는 RGB)의 명도를 계산하여 가독성이 좋은 글자색을 자동 반환하는 함수
 * @param {string} color - HEX 색상 코드 (예: #2B3A42) 또는 rgb(r, g, b)
 * @returns {string} '#1F1E1C' (어두운 글자) 또는 '#FFFFFF' (밝은 글자)
 */
function getContrastTextColor(color) {
  if (!color) return '#FFFFFF';
  let r = 0,
    g = 0,
    b = 0;

  if (color.startsWith('#')) {
    const hex = color.replace('#', '');
    const fullHex =
      hex.length === 3
        ? hex
            .split('')
            .map((c) => c + c)
            .join('')
        : hex;
    r = parseInt(fullHex.substring(0, 2), 16);
    g = parseInt(fullHex.substring(2, 4), 16);
    b = parseInt(fullHex.substring(4, 6), 16);
  } else {
    const match = color.match(/\d+/g);
    if (match && match.length >= 3) {
      [r, g, b] = match.map(Number);
    }
  }

  const brightness = (r * 299 + g * 587 + b * 114) / 1000;
  return brightness > 155 ? '#1F1E1C' : '#FFFFFF';
}

/**
 * 책 표지 이미지(cover)에서 대표 색상을 자동 추출하는 함수
 * CORS 정책으로 픽셀 접근이 제한되거나 실패할 경우 기본 색상(fallbackColor)을 반환합니다.
 * @param {string} imageUrl - 책 표지 이미지 URL
 * @param {string} fallbackColor - 추출 실패 시 사용할 기본 색상
 * @returns {Promise<string>} 추출된 대표 색상 (rgb 또는 hex)
 */
function extractDominantColor(imageUrl, fallbackColor = '#4A5568') {
  return new Promise((resolve) => {
    if (!imageUrl) {
      resolve(fallbackColor);
      return;
    }

    const img = new Image();
    img.crossOrigin = 'Anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        const ctx = canvas.getContext('2d');
        canvas.width = 24;
        canvas.height = 36;
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
        let r = 0,
          g = 0,
          b = 0,
          count = 0;

        for (let i = 0; i < data.length; i += 4) {
          const alpha = data[i + 3];
          if (alpha < 128) continue;
          r += data[i];
          g += data[i + 1];
          b += data[i + 2];
          count++;
        }

        if (count === 0) {
          resolve(fallbackColor);
          return;
        }

        resolve(
          `rgb(${Math.round(r / count)}, ${Math.round(g / count)}, ${Math.round(
            b / count
          )})`
        );
      } catch (e) {
        resolve(fallbackColor);
      }
    };
    img.onerror = () => resolve(fallbackColor);
    img.src = imageUrl;
  });
}

/**
 * 페이지 수에 따라 책등의 너비(두께)를 계산하는 함수
 * @param {number} pages - 도서 페이지 수
 * @returns {number} 픽셀 단위의 책등 너비
 */
function calculateSpineWidth(pages) {
  const baseWidth = 18;
  const widthPerPage = 0.085;
  return Math.min(
    82,
    Math.max(30, Math.round(baseWidth + pages * widthPerPage))
  );
}

/**
 * 책의 고유 ID를 기반으로 자연스러운 높이 차이를 반환하는 함수
 * @param {object} book - 도서 객체
 * @returns {number} 픽셀 단위의 책등 높이
 */
function calculateSpineHeight(book) {
  const heights = [248, 282, 234, 268, 252, 292, 286, 262, 228, 240];
  return heights[(book.id - 1) % heights.length];
}

/* ==========================================================================
   4. UI 렌더링 영역 (책등, 선반, 전체 책장)
   ========================================================================== */

/**
 * 책등 이미지가 없을 때 깔끔하고 단순한 직사각형 책등을 구성하는 함수
 * @param {HTMLButtonElement} spine - 책등 버튼 요소
 * @param {object} book - 도서 객체
 */
function applyFallbackSpine(spine, book) {
  const width = calculateSpineWidth(book.pages);
  const fontClass = book.font === 'serif' ? 'font-serif' : 'font-sans';
  const initialColor = book.resolvedColor || book.color || '#4A5568';
  const textColor = getContrastTextColor(initialColor);

  spine.innerHTML = '';
  spine.className = `book-spine flex-shrink-0 flex flex-col items-center justify-between py-5 px-1 ${fontClass} focus:outline-none focus:ring-2 focus:ring-stone-400`;
  spine.style.width = `${width}px`;
  spine.style.backgroundColor = initialColor;
  spine.style.color = textColor;

  spine.innerHTML = `
        <span class="spine-text text-[13px] font-semibold tracking-wider truncate max-h-[65%] leading-none">
            ${book.title}
        </span>
        <span class="spine-text text-[10px] opacity-80 tracking-widest truncate max-h-[25%] leading-none">
            ${book.author}
        </span>
    `;

  // 표지 이미지(cover)가 있고 아직 대표 색상을 추출하지 않았다면 비동기로 색상 추출 후 적용
  if (book.cover && !book.resolvedColor) {
    extractDominantColor(book.cover, initialColor).then((extractedColor) => {
      book.resolvedColor = extractedColor;
      spine.style.backgroundColor = extractedColor;
      spine.style.color = getContrastTextColor(extractedColor);
    });
  }
}

/**
 * 개별 책등 DOM 요소를 생성하는 함수
 * 1순위: YES24 실제 책등 이미지(sideCover) - 원본 비율 유지
 * 2순위: sideCover가 없을 경우 표지(cover) 대표 색상 기반 자동 대체 책등
 * @param {object} book - 도서 객체
 * @returns {HTMLButtonElement} 책등 요소
 */
function createBookSpineElement(book) {
  const height = calculateSpineHeight(book);
  const spine = document.createElement('button');
  spine.type = 'button';
  spine.dataset.bookId = book.id;
  spine.setAttribute('aria-label', `${book.title} - ${book.author}`);
  spine.style.height = `${height}px`;

  if (book.sideCover) {
    spine.className =
      'book-spine book-spine--image flex-shrink-0 focus:outline-none focus:ring-2 focus:ring-stone-400';

    const img = document.createElement('img');
    img.src = book.sideCover;
    img.alt = `${book.title} 책등`;
    img.className = 'book-spine-img';
    img.loading = 'lazy';
    img.onerror = () => applyFallbackSpine(spine, book);

    spine.appendChild(img);
  } else {
    applyFallbackSpine(spine, book);
  }

  spine.addEventListener('click', () => openModal(book));
  return spine;
}

/**
 * 하나의 책장 선반 섹션을 생성하는 함수
 * @param {string} title - 선반 제목 (예: '전체 도서', '2026')
 * @param {Array<object>} books - 해당 선반에 배치할 도서 배열
 * @returns {HTMLElement} 선반 섹션 요소
 */
function createShelfSection(title, books) {
  const section = document.createElement('section');
  section.className = 'relative';

  const header = document.createElement('div');
  header.className = 'flex items-baseline justify-between mb-5 px-1';
  header.innerHTML = `
        <div class="flex items-baseline gap-3">
            <h2 class="text-2xl font-serif font-bold text-stone-800">${title}</h2>
            <span class="text-xs font-medium text-stone-400 tracking-wide">${books.length}권</span>
        </div>
    `;
  section.appendChild(header);

  const booksRow = document.createElement('div');
  booksRow.className =
    'books-row flex items-end gap-[3px] px-4 sm:px-8 overflow-x-auto pb-0 pt-6 min-h-[300px]';

  books.forEach((book) => {
    booksRow.appendChild(createBookSpineElement(book));
  });

  section.appendChild(booksRow);

  const shelfLedge = document.createElement('div');
  shelfLedge.className = 'shelf-ledge w-full';
  section.appendChild(shelfLedge);

  return section;
}

/**
 * 전체 도서 책장 및 연도별 책장을 DOM에 렌더링하는 메인 함수
 * @param {Array<object>} booksData - 도서 목록 데이터
 */
function renderBookshelf(booksData) {
  const container = document.getElementById('bookshelf-container');
  container.innerHTML = '';

  // 전체 통계 업데이트
  const totalBooks = booksData.length;
  const totalPages = booksData.reduce((sum, book) => sum + book.pages, 0);
  document.getElementById('total-books-count').textContent = totalBooks;
  document.getElementById('total-pages-count').textContent =
    totalPages.toLocaleString();

  // 1. 가장 상단에 '전체 도서' 책장 추가 (책 제목 가나다순 정렬)
  const allBooksSorted = [...booksData].sort((a, b) =>
    a.title.localeCompare(b.title, 'ko')
  );
  container.appendChild(createShelfSection('전체 도서', allBooksSorted));

  // 2. 그 아래에 연도별 책장 추가 (최신 연도 내림차순)
  const booksByYear = booksData.reduce((acc, book) => {
    if (!acc[book.year]) acc[book.year] = [];
    acc[book.year].push(book);
    return acc;
  }, {});

  const sortedYears = Object.keys(booksByYear).sort((a, b) => b - a);
  sortedYears.forEach((year) => {
    container.appendChild(createShelfSection(year, booksByYear[year]));
  });
}

/* ==========================================================================
   5. 모달 제어 및 이벤트 리스너 영역
   ========================================================================== */

const modal = document.getElementById('book-modal');
const modalContent = modal.querySelector('.modal-content');
const closeModalBtn = document.getElementById('close-modal-btn');

/**
 * 도서 상세 정보 모달을 여는 함수
 * @param {object} book - 선택된 도서 객체
 */
function openModal(book) {
  document.getElementById(
    'modal-year-badge'
  ).textContent = `${book.year}년 완독`;
  document.getElementById(
    'modal-pages-badge'
  ).textContent = `${book.pages}페이지`;
  document.getElementById('modal-title').textContent = book.title;
  document.getElementById(
    'modal-author'
  ).textContent = `${book.author} · ${book.publisher}`;
  document.getElementById('modal-review').textContent = `"${book.review}"`;
  document.getElementById(
    'modal-read-date'
  ).textContent = `완독일: ${book.readDate}`;

  const stars = '★'.repeat(book.rating) + '☆'.repeat(5 - book.rating);
  document.getElementById('modal-rating').textContent = stars;

  const coverBg = document.getElementById('modal-cover-bg');
  const coverCard = document.getElementById('modal-cover-card');
  const coverColor = book.resolvedColor || book.color || '#4A5568';
  coverBg.style.backgroundColor = '#F4F4F1';
  coverCard.style.backgroundColor = coverColor;
  coverCard.style.color = getContrastTextColor(coverColor);
  document.getElementById('modal-cover-publisher').textContent = book.publisher;
  document.getElementById('modal-cover-title').textContent = book.title;
  document.getElementById('modal-cover-author').textContent = book.author;

  modal.classList.remove('hidden');
  modal.classList.add('flex');
  requestAnimationFrame(() => {
    modal.classList.remove('opacity-0');
    modalContent.classList.remove('scale-95', 'opacity-0');
    modalContent.classList.add('scale-100', 'opacity-100');
  });
  document.body.style.overflow = 'hidden';
}

/**
 * 도서 상세 정보 모달을 닫는 함수
 */
function closeModal() {
  modal.classList.add('opacity-0');
  modalContent.classList.remove('scale-100', 'opacity-100');
  modalContent.classList.add('scale-95', 'opacity-0');

  setTimeout(() => {
    modal.classList.add('hidden');
    modal.classList.remove('flex');
    document.body.style.overflow = '';
  }, 250);
}

// 모달 닫기 이벤트
closeModalBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.classList.contains('hidden')) {
    closeModal();
  }
});

// 앱 초기화
async function init() {
  const books = await fetchBooksData();
  renderBookshelf(books);
}

window.addEventListener('DOMContentLoaded', init);

// 도서 추가 모달 제어
const addBookModal = document.getElementById('add-book-modal');
const openAddBookBtn = document.getElementById('open-add-book-btn');
const closeAddBookBtn = document.getElementById('close-add-book-btn');

// 도서 추가 버튼을 누르면 검색창 열기
openAddBookBtn.addEventListener('click', () => {
  addBookModal.classList.remove('hidden');
  addBookModal.classList.add('flex');
});

// 닫기 버튼을 누르면 검색창 닫기
closeAddBookBtn.addEventListener('click', () => {
  addBookModal.classList.add('hidden');
  addBookModal.classList.remove('flex');
});

// 검색창 바깥 영역을 누르면 닫기
addBookModal.addEventListener('click', (event) => {
  if (event.target === addBookModal) {
    addBookModal.classList.add('hidden');
    addBookModal.classList.remove('flex');
  }
});

// YES24 도서 검색 기능
const searchBookBtn = document.getElementById('search-book-btn');
const bookSearchInput = document.getElementById('book-search-input');
const bookSearchResults = document.getElementById('book-search-results');

// 검색 버튼 클릭
searchBookBtn.addEventListener('click', searchBooks);

// 엔터키로도 검색 가능
bookSearchInput.addEventListener('keydown', (event) => {
  if (event.key === 'Enter') {
    searchBooks();
  }
});

// 도서 검색 함수
async function searchBooks() {
  const keyword = bookSearchInput.value.trim();

  if (!keyword) {
    alert('검색어를 입력해 주세요.');
    return;
  }

  bookSearchResults.innerHTML = `
    <p class="text-sm text-stone-400 text-center py-6">
      도서를 검색하고 있습니다...
    </p>
  `;

  try {
    const response = await fetch(
      `https://my-bookshelf-api.dusdlswkao25.workers.dev/search?q=${encodeURIComponent(
        keyword
      )}`
    );

    const data = await response.json();
    console.log('YES24 전체 응답:', data);
    console.log('YES24 첫 번째 도서:', data.data?.items?.[0]);

    console.log('YES24 검색 결과:', data);

    if (!response.ok || data.success === false) {
      throw new Error(data.message || '도서 검색에 실패했습니다.');
    }

    const books = data.data?.items || [];

    if (books.length === 0) {
      bookSearchResults.innerHTML = `
        <p class="text-sm text-stone-400 text-center py-6">
          검색 결과가 없습니다.
        </p>
      `;
      return;
    }

    // 검색 결과 표시
    bookSearchResults.innerHTML = books
      .map(
        (book, index) => `
    <button
      type="button"
      class="search-book-item w-full text-left border border-stone-200 rounded-xl p-3 flex gap-4 items-center hover:bg-stone-50 transition-colors"
      data-book-index="${index}"
    >
      <img
        src="${book.cover || ''}"
        alt="책 표지"
        class="w-16 h-24 object-contain rounded shadow-sm flex-shrink-0"
        onerror="this.style.display='none'"
      />

      <div class="min-w-0">
        <p class="font-medium text-sm text-stone-800">
          ${book.title}
        </p>
        <p class="text-xs text-stone-500 mt-2">
          ${book.author || '저자 정보 없음'}
        </p>
        <p class="text-xs text-stone-400 mt-1">
          ${book.publisher || ''}
        </p>
      </div>
    </button>
  `
      )
      .join('');

    // 검색 결과 클릭 이벤트
    document.querySelectorAll('.search-book-item').forEach((item) => {
      item.addEventListener('click', () => {
        const selectedBook = books[Number(item.dataset.bookIndex)];

        // 검색창과 안내 문구 숨기기
        const searchControls = bookSearchInput.parentElement;
        const searchDescription = searchControls.previousElementSibling;

        searchControls.classList.add('hidden');
        searchDescription.classList.add('hidden');

        // 검색 결과 영역의 높이 제한 해제
        bookSearchResults.classList.remove(
          'max-h-[240px]',
          'overflow-y-auto',
          'pr-2'
        );

        // 독서 기록 입력 화면 표시
        bookSearchResults.innerHTML = `
      <div class="space-y-3">

        <button
          type="button"
          id="back-to-search-btn"
          class="text-sm text-stone-500 hover:text-stone-800"
        >
          ← 검색 결과로 돌아가기
        </button>

        
<div class="space-y-3">

<!-- 책 표지와 책등 -->
<div class="flex gap-3 items-center">
  <img
    src="${selectedBook.cover || ''}"
    alt="책 표지"
    class="w-16 h-24 object-contain rounded shadow-sm flex-shrink-0"
    onerror="this.style.display='none'"
  />

  <img
    src="${selectedBook.sideCover || ''}"
    alt="책등"
    class="w-5 h-24 object-contain shadow-sm flex-shrink-0"
    onerror="this.style.display='none'"
  />

  <div class="min-w-0 flex-1">
    <label class="block text-xs text-stone-500 mb-1">책 제목</label>
    <input
      id="new-book-title"
      type="text"
      value="${selectedBook.title || ''}"
      class="w-full border border-stone-200 rounded-lg p-2 text-sm font-bold"
    />
  </div>
</div>

<!-- 책 기본 정보 -->
<div class="grid grid-cols-2 gap-3">
  <div>
    <label class="block text-xs font-medium mb-1">저자</label>
    <input
      id="new-book-author"
      type="text"
      value="${selectedBook.author || ''}"
      class="w-full border border-stone-200 rounded-lg p-2 text-sm"
    />
  </div>

  <div>
    <label class="block text-xs font-medium mb-1">출판사</label>
    <input
      id="new-book-publisher"
      type="text"
      value="${selectedBook.publisher || ''}"
      class="w-full border border-stone-200 rounded-lg p-2 text-sm"
    />
  </div>

  <div>
    <label class="block text-xs font-medium mb-1">장르</label>
    <input
      id="new-book-genre"
      type="text"
      value="${selectedBook.goodsSortNm || ''}"
      class="w-full border border-stone-200 rounded-lg p-2 text-sm"
    />
  </div>

  <div>
    <label class="block text-xs font-medium mb-1">페이지 수</label>
    <input
      id="new-book-pages"
      type="number"
      min="1"
      value="${selectedBook.pages || ''}"
      placeholder="페이지 수"
      class="w-full border border-stone-200 rounded-lg p-2 text-sm"
    />
  </div>
</div>

<div class="border-t border-stone-200 pt-3">
  <p class="text-sm font-bold text-stone-700 mb-3">나의 독서 기록</p>

  <!-- 독서 기간 -->
  <div class="grid grid-cols-2 gap-3">
    <div>
      <label class="block text-xs font-medium mb-1">독서 시작일</label>
      <input
        id="new-book-start-date"
        type="date"
        class="w-full border border-stone-200 rounded-lg p-2 text-sm"
      />
    </div>

    <div>
      <label class="block text-xs font-medium mb-1">완독일</label>
      <input
        id="new-book-date"
        type="date"
        value="${new Date().toISOString().slice(0, 10)}"
        class="w-full border border-stone-200 rounded-lg p-2 text-sm"
      />
    </div>
  </div>

  <!-- 별점 -->
  <div class="mt-3">
    <label class="block text-xs font-medium mb-1">별점</label>
    <select
      id="new-book-rating"
      class="w-full border border-stone-200 rounded-lg p-2 text-sm"
    >
      <option value="5">★★★★★</option>
      <option value="4">★★★★☆</option>
      <option value="3">★★★☆☆</option>
      <option value="2">★★☆☆☆</option>
      <option value="1">★☆☆☆☆</option>
    </select>
  </div>

  <!-- 한 줄 평 -->
  <div class="mt-3">
    <label class="block text-xs font-medium mb-1">한 줄 평</label>
    <input
      id="new-book-review"
      type="text"
      placeholder="책을 읽고 느낀 점을 한 줄로 남겨보세요."
      class="w-full border border-stone-200 rounded-lg p-2 text-sm"
    />
  </div>
</div>

<button
  type="button"
  id="save-new-book-btn"
  class="w-full bg-stone-800 text-white rounded-lg py-3 text-sm hover:bg-stone-700"
>
  책장에 추가하기
</button>

</div>
</div>
`;
        // 책장에 추가하기 버튼 저장 기능
        document
          .getElementById('save-new-book-btn')
          .addEventListener('click', async () => {
            try {
              const title = document
                .getElementById('new-book-title')
                .value.trim();

              if (!title) {
                alert('책 제목을 입력해 주세요.');
                return;
              }

              const startDate = document.getElementById(
                'new-book-start-date'
              ).value;
              const readDate = document.getElementById('new-book-date').value;
              const pages =
                Number(document.getElementById('new-book-pages').value) || 0;
              const rating = Number(
                document.getElementById('new-book-rating').value
              );
              const review = document
                .getElementById('new-book-review')
                .value.trim();

              const existingBooks = await fetchBooksData();

              const newBook = {
                id: Date.now(),
                year: readDate
                  ? Number(readDate.slice(0, 4))
                  : new Date().getFullYear(),
                title,
                author: document.getElementById('new-book-author').value.trim(),
                publisher: document
                  .getElementById('new-book-publisher')
                  .value.trim(),
                genre: document.getElementById('new-book-genre').value.trim(),
                pages,
                startDate,
                readDate: readDate ? readDate.replaceAll('-', '.') : '',
                sideCover: selectedBook.sideCover || '',
                cover: selectedBook.cover || '',
                color: '#4A5568',
                rating,
                font: 'serif',
                review,
              };

              const updatedBooks = [...existingBooks, newBook];

              localStorage.setItem(
                BOOK_STORAGE_KEY,
                JSON.stringify(updatedBooks)
              );

              renderBookshelf(updatedBooks);

              alert('책장에 책이 추가되었습니다!');

              addBookModal.classList.add('hidden');
              addBookModal.classList.remove('flex');

              document.getElementById('book-search-input').value = '';
              bookSearchResults.innerHTML = `
                <p class="text-sm text-stone-400 text-center py-6">
                  검색어를 입력해 주세요.
                </p>
              `;

              searchControls.classList.remove('hidden');
              searchDescription.classList.remove('hidden');
            } catch (error) {
              console.error('도서 저장 오류:', error);
              alert('책을 저장하지 못했습니다. 다시 시도해 주세요.');
            }
          });
        // 검색 결과 화면으로 돌아가기
        document
          .getElementById('back-to-search-btn')
          .addEventListener('click', () => {
            searchControls.classList.remove('hidden');
            searchDescription.classList.remove('hidden');

            bookSearchResults.classList.add(
              'max-h-[240px]',
              'overflow-y-auto',
              'pr-2'
            );

            searchBooks();
          });
      });
    });
  } catch (error) {
    console.error('도서 검색 오류:', error);

    bookSearchResults.innerHTML = `
    <p class="text-sm text-red-500 text-center py-6">
      ${error.message || '도서 검색 중 오류가 발생했습니다.'}
    </p>
  `;
  }
}
