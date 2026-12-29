// AI 대화창에 쓰는 단축 프롬프트 100개. 공식 명령어가 아니라 뜻이 통하는 약속어다.
const promptShortcuts = [
    {
        category: "먼저 써볼 5개",
        color: "#16A34A",
        icon: "⭐",
        foldedByDefault: false,
        items: [
            { desc: "어려운 내용을 쉽게 설명", keys: ["/eli5 주제"] },
            { desc: "긴 글을 짧게 요약", keys: ["/tldr 내용"] },
            { desc: "여러 대상을 표로 비교", keys: ["/comparison A와 B"] },
            { desc: "실패할 이유를 미리 찾기", keys: ["/premortem 계획"] },
            { desc: "문제의 근본 원인 찾기", keys: ["/5whys 문제"] }
        ]
    },
    {
        category: "설계 및 구조 분석 (15개)",
        color: "#2563EB",
        icon: "📐",
        foldedByDefault: true,
        items: [
            { desc: "기술 설계도", keys: ["/blueprint"] },
            { desc: "엑스레이 투시도", keys: ["/xray"] },
            { desc: "부품 분해도", keys: ["/explode"] },
            { desc: "입체 분해 조립도", keys: ["/explodedview"] },
            { desc: "내부 절개도", keys: ["/cutaway"] },
            { desc: "단면도", keys: ["/crosssection"] },
            { desc: "입체 투상도", keys: ["/isometric"] },
            { desc: "골격 구조도", keys: ["/wireframe"] },
            { desc: "회로 및 개략도", keys: ["/schematic"] },
            { desc: "해부 구조도", keys: ["/anatomy"] },
            { desc: "정면·측면·평면도", keys: ["/orthographic"] },
            { desc: "건축 평면도", keys: ["/floorplan"] },
            { desc: "특허 도면", keys: ["/patent"] },
            { desc: "조립 설명서", keys: ["/assembly"] },
            { desc: "공학 도면", keys: ["/technicaldrawing"] }
        ]
    },
    {
        category: "정보 시각화 및 교육 (15개)",
        color: "#0891B2",
        icon: "📊",
        foldedByDefault: true,
        items: [
            { desc: "인포그래픽", keys: ["/infographic"] },
            { desc: "구조도", keys: ["/diagram"] },
            { desc: "순서도", keys: ["/flowchart"] },
            { desc: "마인드맵", keys: ["/mindmap"] },
            { desc: "연대표", keys: ["/timeline"] },
            { desc: "로드맵", keys: ["/roadmap"] },
            { desc: "비교 분석표", keys: ["/comparison"] },
            { desc: "계층 구조도", keys: ["/hierarchy"] },
            { desc: "과정 시각화", keys: ["/process"] },
            { desc: "화이트보드 강의", keys: ["/whiteboard"] },
            { desc: "손그림 필기", keys: ["/sketchnote"] },
            { desc: "암기 카드", keys: ["/flashcards"] },
            { desc: "핵심 요약집", keys: ["/cheatsheet"] },
            { desc: "시각적 설명서", keys: ["/visualguide"] },
            { desc: "단계별 설명", keys: ["/stepbystep"] }
        ]
    },
    {
        category: "이미지 스타일 변환 (20개)",
        color: "#DB2777",
        icon: "🎨",
        foldedByDefault: true,
        items: [
            { desc: "픽셀 아트", keys: ["/pixelart"] },
            { desc: "입체 블록", keys: ["/voxel"] },
            { desc: "로우폴리 3D", keys: ["/lowpoly"] },
            { desc: "점토 모형", keys: ["/clay"] },
            { desc: "종이접기", keys: ["/origami"] },
            { desc: "종이 공예", keys: ["/papercraft"] },
            { desc: "수채화", keys: ["/watercolor"] },
            { desc: "유화", keys: ["/oilpainting"] },
            { desc: "연필 스케치", keys: ["/sketch"] },
            { desc: "목탄화", keys: ["/charcoal"] },
            { desc: "선화", keys: ["/lineart"] },
            { desc: "대리석 조각", keys: ["/marble"] },
            { desc: "유리 조형물", keys: ["/glass"] },
            { desc: "금속 재질", keys: ["/chrome"] },
            { desc: "네온 효과", keys: ["/neon"] },
            { desc: "사이버펑크", keys: ["/cyberpunk"] },
            { desc: "복고풍", keys: ["/retro"] },
            { desc: "미니어처", keys: ["/miniature"] },
            { desc: "디오라마", keys: ["/diorama"] },
            { desc: "극사실주의", keys: ["/photorealistic"] }
        ]
    },
    {
        category: "디자인 및 마케팅 (15개)",
        color: "#D97706",
        icon: "🛍️",
        foldedByDefault: true,
        items: [
            { desc: "제품 목업", keys: ["/mockup"] },
            { desc: "패키지 디자인", keys: ["/packaging"] },
            { desc: "브랜드 디자인", keys: ["/branding"] },
            { desc: "브랜드 콘셉트", keys: ["/brandboard"] },
            { desc: "분위기 시각화", keys: ["/moodboard"] },
            { desc: "홍보 포스터", keys: ["/poster"] },
            { desc: "유튜브 썸네일", keys: ["/thumbnail"] },
            { desc: "광고 배너", keys: ["/banner"] },
            { desc: "제품 카탈로그", keys: ["/catalog"] },
            { desc: "상업용 제품 사진", keys: ["/productshot"] },
            { desc: "수직 촬영 구도", keys: ["/flatlay"] },
            { desc: "스튜디오 촬영", keys: ["/studio"] },
            { desc: "고급 브랜드 스타일", keys: ["/luxury"] },
            { desc: "미니멀 디자인", keys: ["/minimalist"] },
            { desc: "영상 스토리보드", keys: ["/storyboard"] }
        ]
    },
    {
        category: "개발 및 바이브코딩 (15개)",
        color: "#059669",
        icon: "💻",
        foldedByDefault: true,
        items: [
            { desc: "제품 요구사항 정의서", keys: ["/prd"] },
            { desc: "기술 요구사항 정의서", keys: ["/trd"] },
            { desc: "최소 기능 제품 기획", keys: ["/mvp"] },
            { desc: "시스템 설계", keys: ["/architecture"] },
            { desc: "데이터베이스 관계도", keys: ["/erd"] },
            { desc: "소프트웨어 구조도", keys: ["/uml"] },
            { desc: "의사코드", keys: ["/pseudocode"] },
            { desc: "오류 분석", keys: ["/debug"] },
            { desc: "코드 구조 개선", keys: ["/refactor"] },
            { desc: "코드 검토", keys: ["/review"] },
            { desc: "성능 최적화", keys: ["/optimize"] },
            { desc: "테스트 코드 작성", keys: ["/test"] },
            { desc: "기술 문서화", keys: ["/document"] },
            { desc: "API 설계", keys: ["/api"] },
            { desc: "시스템 점검", keys: ["/audit"] }
        ]
    },
    {
        category: "사고력 및 심층 분석 (20개)",
        color: "#7C3AED",
        icon: "🧠",
        foldedByDefault: true,
        items: [
            { desc: "어린이 눈높이 설명", keys: ["/eli5"] },
            { desc: "핵심 요약", keys: ["/tldr"] },
            { desc: "심층 분석", keys: ["/deepdive"] },
            { desc: "세부 요소 분석", keys: ["/breakdown"] },
            { desc: "제1원칙 사고", keys: ["/firstprinciples"] },
            { desc: "소크라테스식 질문", keys: ["/socratic"] },
            { desc: "반대 관점 검토", keys: ["/devilsadvocate"] },
            { desc: "약점 및 위험 분석", keys: ["/redteam"] },
            { desc: "실패 원인 사전 분석", keys: ["/premortem"] },
            { desc: "강점·약점·기회·위협 분석", keys: ["/swot"] },
            { desc: "80대 20 법칙 적용", keys: ["/pareto"] },
            { desc: "근본 원인 추적", keys: ["/5whys"] },
            { desc: "장단점 분석", keys: ["/proscons"] },
            { desc: "사실관계 검증 요청", keys: ["/factcheck"] },
            { desc: "아이디어 발굴", keys: ["/brainstorm"] },
            { desc: "역설계 및 원리 분석", keys: ["/reverseengineer"] },
            { desc: "시나리오 모의실험", keys: ["/simulate"] },
            { desc: "비판적 평가", keys: ["/critique"] },
            { desc: "복잡한 내용 단순화", keys: ["/simplify"] },
            { desc: "실행 계획 수립", keys: ["/actionplan"] }
        ]
    }
];

// 카드 접기 상태는 공용 enhance.js와 같은 저장 위치를 사용한다.
const COLLAPSE_STORE_KEY = "scs:prompts";
const defaultCollapsedCategories = Object.fromEntries(
    promptShortcuts.filter(cat => cat.foldedByDefault).map(cat => [cat.category, true])
);

// 100개가 한꺼번에 보이지 않도록 첫 방문에만 접고, 이후에는 사용자가 펼친 상태를 유지한다.
function initializeCollapsedCategories() {
    try {
        if (localStorage.getItem(COLLAPSE_STORE_KEY) === null) {
            localStorage.setItem(COLLAPSE_STORE_KEY, JSON.stringify({ collapsed: defaultCollapsedCategories }));
        }
    } catch (error) {
        console.warn("접기 상태를 저장하지 못했습니다.", error);
    }
}

function loadCollapsedCategories() {
    try {
        return JSON.parse(localStorage.getItem(COLLAPSE_STORE_KEY))?.collapsed || {};
    } catch (error) {
        return defaultCollapsedCategories;
    }
}

initializeCollapsedCategories();

function renderShortcuts(filter = "") {
    const grid = document.getElementById('shortcutGrid');
    grid.innerHTML = "";
    const collapsedCategories = loadCollapsedCategories();

    promptShortcuts.forEach(cat => {
        const filteredItems = cat.items.filter(item => matchesShortcut(item, cat.category, filter));

        if (filteredItems.length > 0) {
            const card = document.createElement('section');
            card.className = collapsedCategories[cat.category] ? "card collapsed" : "card";
            card.style.setProperty('--accent-color', cat.color);

            let itemsHtml = filteredItems.map(item => `
                <li class="shortcut-item">
                    <span class="desc">${item.desc}</span>
                    <div class="keys">
                        ${item.keys.map(key => `<kbd>${key}</kbd>`).join('<span style="font-size: 0.6rem; margin: 0 1px;">+</span>')}
                    </div>
                </li>
            `).join('');

            card.innerHTML = `
                <div class="card-header">
                    <span class="icon">${cat.icon}</span>
                    <h2>${cat.category}</h2>
                </div>
                <ul class="shortcut-list">
                    ${itemsHtml}
                </ul>
            `;
            grid.appendChild(card);
        }
    });
}

// Initial Render
renderShortcuts();

// Search Logic
document.getElementById('searchInput').addEventListener('input', (e) => {
    renderShortcuts(e.target.value);
});

// Keyboard Focus for Search
window.addEventListener('keydown', (e) => {
    if (e.key === '/' && document.activeElement.tagName !== 'INPUT') {
        e.preventDefault();
        document.getElementById('searchInput').focus();
    }
});
