// Премиальный интерактивный раздел сравнения с богинями
document.addEventListener('DOMContentLoaded', function() {
    // Элементы интерфейса
    const filterBtns = document.querySelectorAll('.filter-btn');
    const searchInput = document.getElementById('goddessSearch');
    const searchClear = document.getElementById('searchClear');
    const sortSelect = document.getElementById('goddessSort');
    const goddessItems = document.querySelectorAll('.comparison-item');
    const detailBtns = document.querySelectorAll('.comparison-detail-btn');
    const goddessModal = document.getElementById('goddessModal');
    const modalContent = document.getElementById('goddessModalContent');
    const modalClose = document.querySelector('.goddess-modal-close');
    
    // Статистика
    const totalGoddesses = document.getElementById('totalGoddesses');
    const totalMythologies = document.getElementById('totalMythologies');
    const activeFilters = document.getElementById('activeFilters');
    
    // Данные о богинях для модального окна
    const goddessData = {
        aphrodite: {
            name: 'Афродита',
            originalName: 'Αφροδίτη',
            mythology: 'Древняя Греция',
            description: 'Богиня привязанности, очарования и страсти. Как Афродита, ты воплощаешь совершенное изящество и гармонию, притягивая взгляды и сердца. Твоя улыбка способна растопить любое сердце, а твоя грация изумляет всех вокруг.',
            qualities: ['Изящество', 'Очарование', 'Гармония', 'Привязанность', 'Страсть'],
            symbol: 'Роза, голубь, зеркало',
            power: '100%'
        },
        athena: {
            name: 'Афина',
            originalName: 'Αθηνά',
            mythology: 'Древняя Греция',
            description: 'Богиня мудрости, войны и ремесел. Как Афина, ты обладаешь мудростью и стратегическим мышлением, решая задачи с изяществом и интеллектом. Твоя способность находить решения в сложных ситуациях изумляет.',
            qualities: ['Мудрость', 'Стратегия', 'Знания', 'Храбрость', 'Мастерство'],
            symbol: 'Сова, оливковое дерево, щит',
            power: '100%'
        },
        artemis: {
            name: 'Артемида',
            originalName: 'Άρτεμις',
            mythology: 'Древняя Греция',
            description: 'Богиня охоты, луны и природы. Как Артемида, ты независима, сильна и грациозна, излучая уверенность и внутреннюю силу. Твоя независимость и способность идти своим путем мотивируют.',
            qualities: ['Независимость', 'Сила', 'Грация', 'Свобода', 'Природа'],
            symbol: 'Лук, стрелы, лань, луна',
            power: '100%'
        },
        themis: {
            name: 'Фемида',
            originalName: 'Θέμις',
            mythology: 'Древняя Греция',
            description: 'Богиня правосудия и порядка. Как Фемида, ты справедлива и честна, всегда стремишься к балансу и правильным решениям. Твоя способность видеть правду и действовать справедливо делает тебя избранной.',
            qualities: ['Справедливость', 'Честность', 'Баланс', 'Порядок', 'Правда'],
            symbol: 'Весы, меч, повязка на глазах',
            power: '100%'
        },
        muse: {
            name: 'Муза',
            originalName: 'Μούσα',
            mythology: 'Древняя Греция',
            description: 'Богиня мотивации и искусства. Как Муза, ты мотивируешь и пробуждаешь творчество, превращая обычное в искусство. Твоя способность видеть прелесть в простом и стимулировать других - это дар.',
            qualities: ['Творчество', 'Мотивация', 'Искусство', 'Прелесть', 'Талант'],
            symbol: 'Лира, книга, перо',
            power: '100%'
        },
        lakshmi: {
            name: 'Лакшми',
            originalName: 'लक्ष्मी',
            mythology: 'Индия',
            description: 'Богиня процветания, изящества и удачи. Как Лакшми, ты олицетворяешь изящество, процветание и благополучие, принося удачу и счастье. Твоя способность привлекать успех и создавать гармонию вокруг себя - это твоя магия.',
            qualities: ['Процветание', 'Изящество', 'Удача', 'Богатство', 'Гармония'],
            symbol: 'Лотос, золото, слон',
            power: '100%'
        },
        saraswati: {
            name: 'Сарасвати',
            originalName: 'सरस्वती',
            mythology: 'Индия',
            description: 'Богиня знаний, музыки и искусства. Как Сарасвати, ты богиня знаний, музыки и искусства, источник мудрости и творчества. Твоя способность учиться, творить и делиться знаниями делает тебя избранной.',
            qualities: ['Знания', 'Музыка', 'Творчество', 'Мудрость', 'Образование'],
            symbol: 'Лютня, книга, лебедь',
            power: '100%'
        },
        durga: {
            name: 'Дурга',
            originalName: 'दुर्गा',
            mythology: 'Индия',
            description: 'Непобедимая богиня-воительница. Как Дурга, ты непобедимая защитница, сильная и бесстрашная, способная преодолеть любые препятствия. Твоя внутренняя сила и способность защищать тех, кто тебе дорог, изумляет.',
            qualities: ['Сила', 'Защита', 'Бесстрашие', 'Победа', 'Мужество'],
            symbol: 'Лев, оружие, трезубец',
            power: '100%'
        },
        amaterasu: {
            name: 'Аматэрасу',
            originalName: '天照',
            mythology: 'Япония',
            description: 'Богиня солнца и вселенной. Как Аматэрасу, ты богиня солнца, источник света и жизни, озаряющая все вокруг своим очарованием. Твоя способность приносить свет и радость в жизнь других - это твой дар.',
            qualities: ['Свет', 'Очарование', 'Жизнь', 'Энергия', 'Сила'],
            symbol: 'Солнце, зеркало, драгоценности',
            power: '100%'
        },
        benten: {
            name: 'Бэнтэн',
            originalName: '弁天',
            mythology: 'Япония',
            description: 'Богиня музыки, красноречия и мудрости. Как Бэнтэн, ты богиня музыки, красноречия и мудрости, текущая как вода, но сильная как океан. Твоя способность выражать себя и мотивировать других словами и музыкой - это искусство.',
            qualities: ['Музыка', 'Красноречие', 'Мудрость', 'Гармония', 'Талант'],
            symbol: 'Бива, змея, вода',
            power: '100%'
        },
        brigid: {
            name: 'Бригид',
            originalName: 'Brigid',
            mythology: 'Кельтская',
            description: 'Богиня огня, поэзии и кузнечного дела. Как Бригид, ты богиня огня, поэзии и кузнечного дела, стимулирующая и защищающая. Твоя способность творить и защищать одновременно делает тебя неповторимой.',
            qualities: ['Огонь', 'Поэзия', 'Мастерство', 'Мотивация', 'Защита'],
            symbol: 'Огонь, наковальня, колодец',
            power: '100%'
        },
        danu: {
            name: 'Дану',
            originalName: 'Danu',
            mythology: 'Кельтская',
            description: 'Мать-богиня, источник жизни. Как Дану, ты мать-богиня, источник жизни и плодородия, мудрая и заботливая. Твоя способность заботиться и давать жизнь - это твоя сущность.',
            qualities: ['Материнство', 'Природа', 'Плодородие', 'Забота', 'Мудрость'],
            symbol: 'Река, дерево, земля',
            power: '100%'
        },
        guanyin: {
            name: 'Гуаньинь',
            originalName: '觀音',
            mythology: 'Китай',
            description: 'Богиня милосердия и сострадания. Как Гуаньинь, ты богиня милосердия и сострадания, слышащая мольбы всех живых существ. Твоя способность понимать и помогать другим - это твоя сила.',
            qualities: ['Милосердие', 'Сострадание', 'Понимание', 'Забота', 'Нежность'],
            symbol: 'Лотос, ваза, ива',
            power: '100%'
        },
        xiwangmu: {
            name: 'Си Ванму',
            originalName: '西王母',
            mythology: 'Китай',
            description: 'Королева-мать Запада. Как Си Ванму, ты королева-мать Запада, дарующая бессмертие и мудрость веков. Твоя способность хранить мудрость и давать вечную жизнь - это твоя магия.',
            qualities: ['Бессмертие', 'Мудрость', 'Магия', 'Вечность', 'Знания'],
            symbol: 'Персик, феникс, жемчуг',
            power: '100%'
        },
        venus: {
            name: 'Венера',
            originalName: 'Venus',
            mythology: 'Древний Рим',
            description: 'Богиня привязанности и очарования. Как Венера, ты олицетворяешь привязанность и очарование, даря миру гармонию и страсть. Твоя способность приносить симпатию и радость в жизнь других - это твой дар.',
            qualities: ['Привязанность', 'Очарование', 'Гармония', 'Страсть', 'Изящество'],
            symbol: 'Роза, голубь, мирт',
            power: '100%'
        },
        minerva: {
            name: 'Минерва',
            originalName: 'Minerva',
            mythology: 'Древний Рим',
            description: 'Богиня мудрости и ремесел. Как Минерва, ты сочетаешь мудрость с мастерством, создавая совершенство в каждом деле. Твоя способность учиться и творить одновременно восхищает.',
            qualities: ['Мудрость', 'Мастерство', 'Знания', 'Творчество', 'Стратегия'],
            symbol: 'Сова, оливковое дерево, щит',
            power: '100%'
        },
        freyja: {
            name: 'Фрейя',
            originalName: 'Freyja',
            mythology: 'Скандинавия',
            description: 'Богиня любви и красоты. Как Фрейя, ты обладаешь магией любви и красоты, принося радость и счастье. Твоя способность видеть красоту во всем и делиться ею - это твоя сила.',
            qualities: ['Любовь', 'Красота', 'Магия', 'Радость', 'Счастье'],
            symbol: 'Кот, сокол, янтарь',
            power: '100%'
        },
        frigg: {
            name: 'Фригг',
            originalName: 'Frigg',
            mythology: 'Скандинавия',
            description: 'Богиня мудрости и предвидения. Как Фригг, ты мудрая правительница, обладающая даром предвидения и заботы. Твоя способность видеть будущее и заботиться о близких делает тебя особенной.',
            qualities: ['Мудрость', 'Предвидение', 'Забота', 'Правительство', 'Знания'],
            symbol: 'Прялка, облака, ворон',
            power: '100%'
        },
        isis: {
            name: 'Исида',
            originalName: 'Isis',
            mythology: 'Древний Египет',
            description: 'Богиня мудрости и магии. Как Исида, ты воплощаешь мудрость, магию и защиту, оберегая тех, кто тебе дорог. Твоя способность защищать и исцелять - это твоя сила.',
            qualities: ['Мудрость', 'Магия', 'Защита', 'Исцеление', 'Любовь'],
            symbol: 'Трон, крылья, анкх',
            power: '100%'
        },
        hathor: {
            name: 'Хатхор',
            originalName: 'Hathor',
            mythology: 'Древний Египет',
            description: 'Богиня любви и красоты. Как Хатхор, ты богиня любви, музыки и танца, приносящая радость и веселье. Твоя способность радовать других и создавать гармонию - это твой дар.',
            qualities: ['Любовь', 'Красота', 'Музыка', 'Танец', 'Радость'],
            symbol: 'Корова, систр, солнце',
            power: '100%'
        },
        lada: {
            name: 'Лада',
            originalName: 'Лада',
            mythology: 'Славянская',
            description: 'Богиня любви и красоты. Как Лада, ты богиня любви, весны и красоты, приносящая гармонию и счастье. Твоя способность создавать красоту и гармонию вокруг себя - это твоя магия.',
            qualities: ['Любовь', 'Красота', 'Весна', 'Гармония', 'Счастье'],
            symbol: 'Береза, цветы, солнце',
            power: '100%'
        },
        mokosh: {
            name: 'Мокошь',
            originalName: 'Мокошь',
            mythology: 'Славянская',
            description: 'Богиня судьбы и ремесел. Как Мокошь, ты покровительница судьбы и ремесел, мудрая и заботливая. Твоя способность создавать и заботиться одновременно делает тебя особенной.',
            qualities: ['Судьба', 'Ремесло', 'Забота', 'Мудрость', 'Творчество'],
            symbol: 'Прялка, нить, паук',
            power: '100%'
        }
    };
    
    let currentFilter = 'all';
    let currentSearch = '';
    
    // Обновление статистики
    function updateStats() {
        const visibleItems = Array.from(goddessItems).filter(item => !item.classList.contains('hidden'));
        const mythologies = new Set();
        visibleItems.forEach(item => {
            const myth = item.getAttribute('data-mythology');
            if (myth) mythologies.add(myth);
        });
        
        if (totalGoddesses) totalGoddesses.textContent = visibleItems.length;
        if (totalMythologies) totalMythologies.textContent = mythologies.size;
    }
    
    // Фильтрация по мифологии
    function filterByMythology(filter) {
        currentFilter = filter;
        goddessItems.forEach(item => {
            const mythology = item.getAttribute('data-mythology');
            const matchesFilter = filter === 'all' || mythology === filter;
            const matchesSearch = currentSearch === '' || 
                item.textContent.toLowerCase().includes(currentSearch.toLowerCase());
            
            if (matchesFilter && matchesSearch) {
                item.classList.remove('hidden');
                item.style.display = '';
            } else {
                item.classList.add('hidden');
                item.style.display = 'none';
            }
        });
        
        updateStats();
        updateActiveFilter();
    }
    
    // Поиск
    function handleSearch() {
        currentSearch = searchInput.value.trim();
        filterByMythology(currentFilter);
        
        if (searchClear) {
            if (currentSearch) {
                searchClear.classList.add('visible');
            } else {
                searchClear.classList.remove('visible');
            }
        }
    }
    
    // Очистка поиска
    function clearSearch() {
        searchInput.value = '';
        currentSearch = '';
        handleSearch();
        if (searchClear) searchClear.classList.remove('visible');
    }
    
    // Обновление активного фильтра
    function updateActiveFilter() {
        filterBtns.forEach(btn => {
            if (btn.getAttribute('data-filter') === currentFilter) {
                btn.classList.add('active');
            } else {
                btn.classList.remove('active');
            }
        });
    }
    
    // Сортировка
    function sortGoddesses() {
        const container = document.querySelector('.comparison-container');
        const items = Array.from(goddessItems).filter(item => !item.classList.contains('hidden'));
        const sortValue = sortSelect.value;
        
        items.sort((a, b) => {
            const nameA = a.querySelector('.comparison-name')?.textContent || '';
            const nameB = b.querySelector('.comparison-name')?.textContent || '';
            const mythA = a.getAttribute('data-mythology') || '';
            const mythB = b.getAttribute('data-mythology') || '';
            
            switch(sortValue) {
                case 'name-asc':
                    return nameA.localeCompare(nameB, 'ru');
                case 'name-desc':
                    return nameB.localeCompare(nameA, 'ru');
                case 'mythology':
                    return mythA.localeCompare(mythB, 'ru');
                default:
                    return 0;
            }
        });
        
        items.forEach(item => container.appendChild(item));
    }
    
    // Открытие модального окна
    function openGoddessModal(goddessId) {
        const data = goddessData[goddessId];
        if (!data) return;
        
        modalContent.innerHTML = `
            <div class="goddess-modal-header">
                <div class="goddess-modal-title-group">
                    <h2 class="goddess-modal-title">${data.originalName || data.name}</h2>
                    <span class="goddess-modal-name">${data.name}</span>
                    <span class="goddess-modal-mythology">${data.mythology}</span>
                </div>
            </div>
            <div class="goddess-modal-body">
                <p class="goddess-modal-description">${data.description}</p>
                <div class="goddess-modal-qualities">
                    <h3>Качества:</h3>
                    <div class="goddess-qualities-list">
                        ${data.qualities.map(q => `<span class="goddess-quality">${q}</span>`).join('')}
                    </div>
                </div>
                <div class="goddess-modal-symbols">
                    <h3>Символы:</h3>
                    <p>${data.symbol}</p>
                </div>
                <div class="goddess-modal-power">
                    <span>Сила: ${data.power}</span>
                </div>
            </div>
        `;
        
        goddessModal.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    
    // Закрытие модального окна
    function closeGoddessModal() {
        goddessModal.classList.remove('active');
        document.body.style.overflow = '';
    }
    
    // Обработчики событий
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.getAttribute('data-filter');
            filterByMythology(filter);
        });
    });
    
    if (searchInput) {
        searchInput.addEventListener('input', handleSearch);
    }
    
    if (searchClear) {
        searchClear.addEventListener('click', clearSearch);
    }
    
    if (sortSelect) {
        sortSelect.addEventListener('change', sortGoddesses);
    }
    
    detailBtns.forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.stopPropagation();
            const goddessId = btn.getAttribute('data-goddess');
            openGoddessModal(goddessId);
        });
    });
    
    goddessItems.forEach(item => {
        item.addEventListener('click', () => {
            const btn = item.querySelector('.comparison-detail-btn');
            if (btn) {
                const goddessId = btn.getAttribute('data-goddess');
                openGoddessModal(goddessId);
            }
        });
    });
    
    if (modalClose) {
        modalClose.addEventListener('click', closeGoddessModal);
    }
    
    if (goddessModal) {
        goddessModal.addEventListener('click', (e) => {
            if (e.target === goddessModal) {
                closeGoddessModal();
            }
        });
    }
    
    // Закрытие по Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && goddessModal.classList.contains('active')) {
            closeGoddessModal();
        }
    });
    
    // Инициализация
    updateStats();
    updateActiveFilter();
});

