const trees = {
  changwon: {
    number: '01', name: '창원 북부리 팽나무', latin: '마을의 안녕을 비는 신목', visual: 'changwon',
    summary: '넓게 뻗은 수관 아래에는 마을의 시간과 공동체의 기억이 머뭅니다. 북부리 동부마을의 팽나무는 자연의 생명력과 마을 사람들의 믿음이 만나는 장소입니다.',
    biology: '오랜 세월 자란 팽나무의 넓은 수관은 마을 경관을 이루고, 그늘과 가지는 여러 생물이 머물 수 있는 공간이 됩니다. 고목의 굵은 줄기와 복잡한 가지는 긴 생장 과정을 보여 줍니다.',
    story: '동부마을 주민들은 이 나무를 신목으로 여기고 오랫동안 당산제를 지내며 마을의 안녕과 풍요를 빌어 왔습니다. 나무는 주민이 모이고 마음을 나누는 공동체의 중심이었습니다.',
    note: '당산제와 신목에 관한 내용은 지역 관광 안내에 소개된 마을의 기억과 전승입니다.',
    points: ['넓게 퍼진 수관과 마을 어귀의 풍경', '당산제의 기억이 남은 마을 신목', '생물의 쉼터이자 주민의 모임터'],
    sources: [['국가유산청 국가유산포털', 'https://heritage.go.kr/heri/cul/culSelectDetail.do?ccbaAsno=0005730000000&ccbaCpno=1363805730000&ccbaCtcd=38&ccbaKdcd=16&pageNo=1_1_1_0'], ['창원관광', 'https://www.changwon.go.kr/tour/index.do?menuCode=001_003000000000&page.pageNo=1&search.searchKeyword=%EB%A7%88%EC%9D%84&tourProgramNo=249']]
  },
  damyang: {
    number: '02', name: '담양 대치리 느티나무', latin: '전설과 그늘을 품은 정자나무', visual: 'damyang',
    summary: '한재골의 넓은 그늘 아래에는 오래된 생명의 시간과 마을이 전해 온 이야기가 함께 쌓여 있습니다. 느티나무는 쉼터이자 지역의 기억을 담는 상징입니다.',
    biology: '느티나무는 넓은 그늘을 만드는 대표적인 정자나무입니다. 오래 자란 줄기와 가지는 긴 생장 과정을 보여 주며, 나무의 틈과 수관은 작은 생물이 이용할 수 있는 미세한 공간이 됩니다.',
    story: '이 나무에는 조선 태조 이성계가 이곳에서 기도를 올린 뒤 기념으로 심었다는 전설이 전해집니다. 사람들은 이 이야기와 함께 느티나무를 마을의 역사와 자부심을 담는 존재로 기억해 왔습니다.',
    note: '이성계가 심었다는 내용은 전승입니다. 전시는 이를 역사적 사실로 단정하지 않고, 나무에 지역의 기억을 연결해 온 방식으로 소개합니다.',
    points: ['넓은 그늘을 만드는 정자나무의 형태', '줄기와 가지에 드러난 오랜 생장 흔적', '전설을 통해 이어지는 마을의 기억'],
    sources: [['국가유산청 국가유산포털', 'https://www.heritage.go.kr/heri/cul/culSelectDetail.do?ccbaCpno=1363602840000&pageNo=1_1_2_0'], ['한국민족문화대백과사전', 'https://encykorea.aks.ac.kr/Article/E0013803']]
  },
  jeju: {
    number: '03', name: '제주 산천단 곰솔 군', latin: '제사의 터를 감싸는 고목의 숲', visual: 'jeju',
    summary: '산천단의 곰솔은 한 그루가 아닌 여러 그루가 함께 만드는 고목 경관입니다. 숲의 생태적 연결과 제사의 공간이 한자리에서 만납니다.',
    biology: '곰솔은 소나무과 식물로 해송 또는 흑송이라고도 합니다. 산천단 곰솔 군은 여러 그루의 나무가 함께 만드는 숲의 경관을 보여 주며, 개별 고목과 주변 환경의 연결을 생각하게 합니다.',
    story: '산천단은 한라산과 관련된 제사의 기억이 남아 있는 장소입니다. 곰솔 군은 제단 주변의 역사적 공간과 함께 보호되어 왔고, 자연과 의례의 기억을 함께 품은 경관으로 인식됩니다.',
    note: '한라산 제사를 산천단으로 옮겼다는 이야기는 지역 안내 자료를 바탕으로 소개하며, 전승과 장소의 기억으로 구분해 읽습니다.',
    points: ['여러 그루가 만드는 고목의 숲', '곰솔의 짙은 수피와 소나무 경관', '제사의 터와 결합한 자연·문화 경관'],
    sources: [['국가유산청 국가유산포털', 'https://heritage.go.kr/heri/cul/culSelectDetail.do?ccbaAsno=0001600000000&ccbaCpno=1363901600000&ccbaCtcd=50&ccbaKdcd=16&pageNo=1_1_1_0'], ['제주관광정보', 'https://www.jeju.to/CS/TourInfo/detail.aspx?cid=719']]
  }
};

const keys = Object.keys(trees);
const detailContent = document.querySelector('#detail-content');
let currentKey = 'changwon';

function renderDetail(key) {
  currentKey = key;
  const tree = trees[key];
  const position = keys.indexOf(key);
  const previous = keys[(position + keys.length - 1) % keys.length];
  const next = keys[(position + 1) % keys.length];
  const sourceLinks = tree.sources.map(([label, url]) => `<li><a href="${url}" target="_blank" rel="noreferrer">${label}</a></li>`).join('');
  detailContent.innerHTML = `
    <div class="detail-head">
      <div>
        <p class="detail-index">TREE ${tree.number}</p>
        <h1 class="detail-title">${tree.name}<small>${tree.latin}</small></h1>
        <p class="detail-summary">${tree.summary}</p>
      </div>
      <div class="detail-visual ${tree.visual}" role="img" aria-label="${tree.name}을 상징적으로 표현한 나무 그림">
        <div class="tree"><i></i><b></b><span></span></div>
        <span class="visual-label">이미지 자료 준비 전, 나무의 형태를 표현한 안내 그림입니다.</span>
      </div>
    </div>
    <div class="detail-body">
      <article><h3>오래된 생명의 가치</h3><p>${tree.biology}</p></article>
      <article><h3>나무와 마을의 기억</h3><p>${tree.story}</p></article>
      <article><h3>눈여겨볼 특징</h3><ul>${tree.points.map(point => `<li>${point}</li>`).join('')}</ul><div class="tradition"><strong>전승을 읽는 방법</strong><p>${tree.note}</p></div></article>
    </div>
    <div class="source-box"><strong>설명 자료 출처</strong><ul>${sourceLinks}</ul><p>실제 사진을 추가할 때에는 이미지별 저작권과 이용 조건을 별도로 확인해 표시해야 합니다.</p></div>
    <div class="detail-nav"><button type="button" data-detail="${previous}">← 이전 나무</button><button type="button" data-detail="${next}">다음 나무 →</button></div>`;
}

function changeView(id) {
  document.querySelectorAll('.view').forEach(view => view.classList.remove('active'));
  document.querySelector(`#${id}`).classList.add('active');
  window.scrollTo({ top: 0, behavior: 'smooth' });
  document.querySelector('#main-content').focus?.();
}

document.addEventListener('click', (event) => {
  const viewButton = event.target.closest('[data-view]');
  const detailButton = event.target.closest('[data-detail]');
  if (viewButton) changeView(viewButton.dataset.view);
  if (detailButton) { renderDetail(detailButton.dataset.detail); changeView('detail'); }
});

renderDetail(currentKey);
