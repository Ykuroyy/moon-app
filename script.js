const moonData = {
    'new-moon': {
        icon: '🌑',
        name: '新月',
        reading: 'しんげつ',
        description: '月が太陽と同じ方向にあり、地球から見えない状態です。新しいサイクルの始まりを意味し、新たなスタートを切るのに最適な時期とされています。',
        facts: [
            '新月の夜は星が最もよく見える',
            '農業では種まきに最適な時期とされる',
            '潮の満ち引きが最も大きい（大潮）',
            '願い事をすると叶いやすいという言い伝えがある'
        ]
    },
    'waxing-crescent': {
        icon: '🌒',
        name: '三日月',
        reading: 'みかづき',
        description: '新月から3日目頃に見える細い月です。西の空に夕方頃から見え始め、成長していく月の最初の姿として親しまれています。',
        facts: [
            '実際には新月から2〜4日目の月を指す',
            'イスラム教のシンボルとしても有名',
            '日本では「月の船」とも呼ばれる',
            '夕方の西の空に見えやすい'
        ]
    },
    'first-quarter': {
        icon: '🌓',
        name: '上弦の月',
        reading: 'じょうげんのつき',
        description: '月の右半分が明るく見える半月です。昼頃に東から昇り、真夜中頃に西に沈みます。弓の弦が上を向いているように見えることから名付けられました。',
        facts: [
            '新月から約7日後に見える',
            '決断力が高まる時期とされる',
            '午後から夜の前半に観察しやすい',
            '月のクレーターが最も観察しやすい'
        ]
    },
    'waxing-gibbous': {
        icon: '🌔',
        name: '十三夜月',
        reading: 'じゅうさんやづき',
        description: '満月に近づきつつある月で、新月から13日目頃の月です。日本では十五夜に次いで美しいとされ、「後の月」とも呼ばれます。',
        facts: [
            '栗名月・豆名月とも呼ばれる',
            '十五夜に次ぐ名月とされる',
            '日本独自の風習で愛でられる',
            '満月の2日前の美しい月'
        ]
    },
    'full-moon': {
        icon: '🌕',
        name: '満月',
        reading: 'まんげつ',
        description: '月が太陽の反対側にあり、地球から見て完全に丸く輝く月です。最も明るく、古来より祝祭や収穫の時期の象徴とされています。',
        facts: [
            '月の引力が最も強く感じられる',
            '世界中で特別な意味を持つ',
            '一晩中観察できる',
            'スーパームーンは通常より14%大きく見える'
        ]
    },
    'waning-gibbous': {
        icon: '🌖',
        name: '十六夜月',
        reading: 'いざよいづき',
        description: '満月の翌日の月で、少しだけ欠け始めた月です。「いざよい」は「ためらう」という意味で、前日より遅れて昇ることから名付けられました。',
        facts: [
            '満月より約50分遅れて昇る',
            '「ためらいながら出る月」という意味',
            '満月に次いで明るい',
            '古典文学によく登場する'
        ]
    },
    'last-quarter': {
        icon: '🌗',
        name: '下弦の月',
        reading: 'かげんのつき',
        description: '月の左半分が明るく見える半月です。真夜中頃に東から昇り、昼頃に西に沈みます。弓の弦が下を向いているように見えることから名付けられました。',
        facts: [
            '満月から約7日後に見える',
            '手放しや浄化に最適な時期',
            '明け方から午前中に観察しやすい',
            '瞑想に適した時期とされる'
        ]
    },
    'waning-crescent': {
        icon: '🌘',
        name: '有明月',
        reading: 'ありあけづき',
        description: '新月に向かって細くなっていく月で、夜明け前の東の空に見えます。有明（夜明け）の空に残る月という意味で、風情ある名前がつけられています。',
        facts: [
            '明け方の東の空に見える',
            '新月の2〜3日前の月',
            '「残月」とも呼ばれる',
            '休息と内省の時期とされる'
        ]
    }
};

document.addEventListener('DOMContentLoaded', () => {
    const homeScreen = document.getElementById('homeScreen');
    const detailScreen = document.getElementById('detailScreen');
    const backButton = document.querySelector('.back-button');
    const moonCards = document.querySelectorAll('.moon-card');

    moonCards.forEach(card => {
        card.addEventListener('click', () => {
            const phase = card.dataset.phase;
            showDetail(phase);
        });
    });

    backButton.addEventListener('click', () => {
        showHome();
    });

    function showDetail(phase) {
        const data = moonData[phase];
        if (!data) return;

        document.querySelector('.detail-moon-icon').textContent = data.icon;
        document.querySelector('.detail-title').textContent = data.name;
        document.querySelector('.detail-subtitle').textContent = data.reading;
        document.querySelector('.detail-description').textContent = data.description;

        const factsList = document.querySelector('.facts-list');
        factsList.innerHTML = '';
        data.facts.forEach(fact => {
            const li = document.createElement('li');
            li.textContent = fact;
            factsList.appendChild(li);
        });

        homeScreen.classList.remove('active');
        detailScreen.classList.add('active');
    }

    function showHome() {
        detailScreen.classList.remove('active');
        homeScreen.classList.add('active');
    }
});