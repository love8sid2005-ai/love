// Премиальный интерактивный раздел комплиментов
document.addEventListener('DOMContentLoaded', function() {
    // База данных комплиментов
    const complimentsDatabase = {
        beauty: [
            "Твои глаза - это две вселенные, в которых я готов потеряться навсегда.",
            "Твоя улыбка способна развеять даже самые тяжелые тучи.",
            "Ты - самое изумительное, что я когда-либо видел в своей жизни.",
            "Твое очарование не просто внешнее - оно исходит изнутри и освещает все вокруг.",
            "Каждая черта твоего лица - это произведение искусства.",
            "Твое изящество заставляет время останавливаться.",
            "Ты настолько дивна, что даже звезды завидуют твоему сиянию.",
            "Твоя улыбка - это самый изящный восход, который я когда-либо видел.",
            "Твоя привлекательность мотивирует поэтов и художников.",
            "Ты - воплощение совершенства и гармонии.",
            "Твои глаза отражают всю прелесть мира.",
            "Твое очарование не поддается описанию словами."
        ],
        personality: [
            "Твой характер - это редкое сочетание силы и нежности.",
            "Ты обладаешь неповторимой способностью делать людей счастливее.",
            "Твоя доброта согревает сердца всех, кто тебя окружает.",
            "Ты - человек, с которым хочется провести всю жизнь.",
            "Твоя искренность - это редкий дар в современном мире.",
            "Ты сочетаешь в себе грацию, интеллект и очарование - это редчайшая комбинация.",
            "Твоя самобытность - это искусство.",
            "Ты - неповторимая комбинация качеств, которая больше никогда не повторится.",
            "Твоя харизма притягивает людей, как магнит.",
            "Ты обладаешь редким даром - умением быть собой.",
            "Твой характер делает мир ярче и интереснее.",
            "Ты - тот человек, о котором мечтают все."
        ],
        intelligence: [
            "Твой интеллект - это сокровище, которое я ценю больше всего.",
            "Острота твоего разума и глубина суждений изумляют.",
            "Каждая беседа с тобой - это путешествие в мир интересных идей.",
            "Твоя мудрость выходит за рамки твоего возраста.",
            "Ты обладаешь редким даром - умением видеть суть вещей.",
            "Твои размышления всегда свежи и оригинальны.",
            "Ты умеешь находить решения там, где другие видят только проблемы.",
            "Твоя эрудиция и знания изумляют.",
            "Ты - источник мотивации для всех, кто тебя знает.",
            "Твой интеллект - это маяк в океане невежества.",
            "Ты обладаешь способностью видеть прелесть в простом.",
            "Твоя мудрость помогает другим находить свой путь."
        ],
        love: [
            "Ты заставляешь мое сердце биться чаще, просто находясь в той же комнате.",
            "Каждая минута, проведенная с тобой, становится моим любимым воспоминанием.",
            "Ты - самое изумительное, что когда-либо случалось со мной.",
            "Рядом с тобой я чувствую себя самым счастливым человеком на земле.",
            "Ты заставил меня поверить в то, что настоящая привязанность существует.",
            "Каждый момент с тобой - это подарок, который я бережно храню в своем сердце.",
            "Ты - тот человек, о котором я даже не мечтал, потому что не знал, что такое совершенство возможно.",
            "Твоя нежность делает меня лучше.",
            "Ты - мой самый большой стимул и причина, по которой я хочу становиться лучше каждый день.",
            "Когда я смотрю на тебя, я понимаю, что такое настоящее счастье.",
            "Ты - моя мечта, ставшая реальностью.",
            "Твоя симпатия - это самое ценное, что у меня есть."
        ],
        inspiration: [
            "Ты мотивируешь меня становиться лучше каждый день.",
            "Ты - мой источник мотивации и силы.",
            "Рядом с тобой я хочу быть лучшей версией себя.",
            "Ты показываешь мне, на что я способен.",
            "Твоя вера в меня дает мне крылья.",
            "Ты стимулируешь меня мечтать больше и достигать большего.",
            "Твоя поддержка - это то, что помогает мне идти вперед.",
            "Ты - мой маяк в темные времена.",
            "Твоя энергия заряжает меня и дает силы.",
            "Ты показываешь мне, что невозможное возможно.",
            "Твоя страсть к жизни побуждает меня жить полной жизнью.",
            "Ты - мой главный источник стимула."
        ],
        special: [
            "Ты - единственный человек, который может сделать мой день лучше одним своим присутствием.",
            "Ты - тот человек, ради которого стоит жить.",
            "Ты - самое редкое и драгоценное, что есть в моей жизни.",
            "Ты - человек, который изменил мою жизнь к лучшему.",
            "Ты - тот, кого я буду помнить всю свою жизнь.",
            "Ты - человек, который делает мир лучше просто своим существованием.",
            "Ты - тот, кто заслуживает всего самого лучшего в этом мире.",
            "Ты - человек, который доказал, что чудеса существуют.",
            "Ты - тот, кто делает каждый день исключительным.",
            "Ты - человек, который заслуживает всей вселенной.",
            "Ты - тот, кто делает невозможное возможным.",
            "Ты - человек, который заслуживает бесконечного счастья."
        ],
        moments: [
            "Ты превращаешь обычные моменты в волшебные воспоминания.",
            "Рядом с тобой время течет иначе - быстрее, когда ты рядом, и бесконечно медленно, когда тебя нет.",
            "Каждый момент с тобой - это маленькое приключение.",
            "Ты делаешь даже самые обычные дни особенными.",
            "Рядом с тобой каждый день становится праздником.",
            "Ты превращаешь серые дни в яркие воспоминания.",
            "С тобой даже самые простые моменты становятся незабываемыми.",
            "Ты делаешь каждый момент жизни ценным.",
            "Рядом с тобой время останавливается, и я хочу, чтобы это длилось вечно.",
            "Ты превращаешь обыденность в магию.",
            "С тобой каждый момент - это подарок судьбы.",
            "Ты делаешь жизнь интересной и полной смысла."
        ]
    };

    // Элементы интерфейса
    const searchInput = document.getElementById('complimentSearch');
    const searchClear = document.getElementById('complimentSearchClear');
    const filterBtns = document.querySelectorAll('.compliments-filters .filter-btn');
    const sliderTrack = document.getElementById('sliderTrack');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const currentSlideEl = document.getElementById('currentSlide');
    const totalSlidesEl = document.getElementById('totalSlides');
    const sliderIndicators = document.getElementById('sliderIndicators');
    const generateBtn = document.getElementById('generateComplimentBtn');
    const generateByCategoryBtn = document.getElementById('generateByCategoryBtn');
    const generatedCompliment = document.getElementById('generatedCompliment');
    const favoriteBtn = document.getElementById('favoriteComplimentBtn');
    const copyBtn = document.getElementById('copyComplimentBtn');
    const shareBtn = document.getElementById('shareComplimentBtn');
    const complimentsGrid = document.getElementById('complimentsGrid');
    const viewFavoritesBtn = document.getElementById('viewFavoritesBtn');
    const shuffleBtn = document.getElementById('shuffleBtn');
    
    // Статистика
    const totalComplimentsEl = document.getElementById('totalCompliments');
    const favoriteCountEl = document.getElementById('favoriteCount');
    const categoryCountEl = document.getElementById('categoryCount');

    // Состояние
    let allCompliments = [];
    let currentFilter = 'all';
    let currentSearch = '';
    let currentSlide = 0;
    let sliderCompliments = [];
    let favorites = JSON.parse(localStorage.getItem('complimentFavorites') || '[]');
    let showingFavorites = false;
    let currentGeneratedCompliment = '';

    // Инициализация всех комплиментов
    function initializeCompliments() {
        allCompliments = [];
        Object.keys(complimentsDatabase).forEach(category => {
            complimentsDatabase[category].forEach(text => {
                allCompliments.push({
                    text,
                    category,
                    id: allCompliments.length,
                    favorite: favorites.includes(allCompliments.length)
                });
            });
        });
        
        // Обновляем статистику
        if (totalComplimentsEl) totalComplimentsEl.textContent = allCompliments.length + '+';
        if (categoryCountEl) categoryCountEl.textContent = Object.keys(complimentsDatabase).length;
        updateFavoriteCount();
        
        // Инициализируем слайдер
        initializeSlider();
        
        // Инициализируем сетку
        renderComplimentsGrid();
    }

    // Инициализация слайдера
    function initializeSlider() {
        sliderCompliments = [...allCompliments].sort(() => Math.random() - 0.5).slice(0, 10);
        if (totalSlidesEl) totalSlidesEl.textContent = sliderCompliments.length;
        
        if (sliderTrack) {
            sliderTrack.innerHTML = '';
            sliderCompliments.forEach((compliment, index) => {
                const slide = document.createElement('div');
                slide.className = `slider-item ${index === 0 ? 'active' : ''}`;
                slide.innerHTML = `<p>${compliment.text}</p>`;
                sliderTrack.appendChild(slide);
            });
        }
        
        updateSliderIndicators();
        updateSliderCounter();
    }

    // Обновление индикаторов слайдера
    function updateSliderIndicators() {
        if (!sliderIndicators) return;
        sliderIndicators.innerHTML = '';
        sliderCompliments.forEach((_, index) => {
            const indicator = document.createElement('div');
            indicator.className = `slider-indicator ${index === currentSlide ? 'active' : ''}`;
            indicator.addEventListener('click', () => goToSlide(index));
            sliderIndicators.appendChild(indicator);
        });
    }

    // Обновление счетчика слайдера
    function updateSliderCounter() {
        if (currentSlideEl) currentSlideEl.textContent = currentSlide + 1;
    }

    // Переход к слайду
    function goToSlide(index) {
        if (index < 0 || index >= sliderCompliments.length) return;
        
        const slides = sliderTrack.querySelectorAll('.slider-item');
        slides[currentSlide].classList.remove('active');
        currentSlide = index;
        slides[currentSlide].classList.add('active');
        
        sliderTrack.style.transform = `translateX(-${currentSlide * 100}%)`;
        updateSliderIndicators();
        updateSliderCounter();
    }

    // Следующий слайд
    function nextSlide() {
        const next = (currentSlide + 1) % sliderCompliments.length;
        goToSlide(next);
    }

    // Предыдущий слайд
    function prevSlide() {
        const prev = (currentSlide - 1 + sliderCompliments.length) % sliderCompliments.length;
        goToSlide(prev);
    }

    // Автопрокрутка слайдера
    let slideInterval = setInterval(nextSlide, 5000);

    // Остановка автопрокрутки при наведении
    const sliderContainer = document.querySelector('.slider-container');
    if (sliderContainer) {
        sliderContainer.addEventListener('mouseenter', () => clearInterval(slideInterval));
        sliderContainer.addEventListener('mouseleave', () => {
            slideInterval = setInterval(nextSlide, 5000);
        });
    }

    // Генерация комплимента
    function generateCompliment(category = null) {
        let availableCompliments = category 
            ? complimentsDatabase[category] 
            : allCompliments.map(c => c.text);
        
        const randomIndex = Math.floor(Math.random() * availableCompliments.length);
        const compliment = availableCompliments[randomIndex];
        
        currentGeneratedCompliment = compliment;
        
        if (generatedCompliment) {
            generatedCompliment.style.opacity = '0';
            generatedCompliment.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                generatedCompliment.textContent = compliment;
                generatedCompliment.style.opacity = '1';
                generatedCompliment.style.transform = 'translateY(0)';
                
                // Анимация карточки
                const card = document.getElementById('generatedComplimentCard');
                if (card) {
                    card.style.transform = 'scale(1.05)';
                    setTimeout(() => {
                        card.style.transform = 'scale(1)';
                    }, 300);
                }
            }, 300);
        }
        
        updateFavoriteButton();
    }

    // Генерация по категории
    function generateByCategory() {
        const categories = Object.keys(complimentsDatabase);
        const randomCategory = categories[Math.floor(Math.random() * categories.length)];
        generateCompliment(randomCategory);
    }

    // Добавление в избранное
    function toggleFavorite(complimentId = null) {
        if (complimentId !== null) {
            // Для карточки в сетке
            const compliment = allCompliments.find(c => c.id === complimentId);
            if (compliment) {
                compliment.favorite = !compliment.favorite;
                if (compliment.favorite) {
                    if (!favorites.includes(complimentId)) {
                        favorites.push(complimentId);
                    }
                } else {
                    favorites = favorites.filter(id => id !== complimentId);
                }
                localStorage.setItem('complimentFavorites', JSON.stringify(favorites));
                updateFavoriteCount();
                renderComplimentsGrid();
            }
        } else {
            // Для сгенерированного комплимента
            const compliment = allCompliments.find(c => c.text === currentGeneratedCompliment);
            if (compliment) {
                toggleFavorite(compliment.id);
            }
        }
    }

    // Обновление кнопки избранного
    function updateFavoriteButton() {
        if (!favoriteBtn) return;
        const compliment = allCompliments.find(c => c.text === currentGeneratedCompliment);
        if (compliment && compliment.favorite) {
            favoriteBtn.classList.add('active');
            favoriteBtn.innerHTML = '<i class="fas fa-heart"></i>';
        } else {
            favoriteBtn.classList.remove('active');
            favoriteBtn.innerHTML = '<i class="far fa-heart"></i>';
        }
    }

    // Обновление счетчика избранного
    function updateFavoriteCount() {
        if (favoriteCountEl) favoriteCountEl.textContent = favorites.length;
    }

    // Копирование комплимента
    function copyCompliment() {
        if (!currentGeneratedCompliment) return;
        
        if (navigator.clipboard) {
            navigator.clipboard.writeText(currentGeneratedCompliment).then(() => {
                showNotification('Комплимент скопирован!');
                if (copyBtn) {
                    copyBtn.innerHTML = '<i class="fas fa-check"></i>';
                    setTimeout(() => {
                        copyBtn.innerHTML = '<i class="fas fa-copy"></i>';
                    }, 2000);
                }
            });
        } else {
            showNotification('Комплимент: ' + currentGeneratedCompliment);
        }
    }

    // Поделиться комплиментом
    function shareCompliment() {
        if (!currentGeneratedCompliment) return;
        
        const text = `💝 ${currentGeneratedCompliment}`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Комплимент для тебя',
                text: text
            }).catch(() => copyCompliment());
        } else {
            copyCompliment();
        }
    }

    // Показ уведомления
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => notification.classList.add('show'), 10);
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Фильтрация комплиментов
    function filterCompliments() {
        const filtered = allCompliments.filter(compliment => {
            const matchesFilter = currentFilter === 'all' || compliment.category === currentFilter;
            const matchesSearch = currentSearch === '' || 
                compliment.text.toLowerCase().includes(currentSearch.toLowerCase());
            const matchesFavorites = !showingFavorites || compliment.favorite;
            
            return matchesFilter && matchesSearch && matchesFavorites;
        });
        
        renderComplimentsGrid(filtered);
    }

    // Отрисовка сетки комплиментов
    function renderComplimentsGrid(compliments = null) {
        if (!complimentsGrid) return;
        
        const toRender = compliments || allCompliments;
        complimentsGrid.innerHTML = '';
        
        toRender.forEach(compliment => {
            const card = document.createElement('div');
            card.className = 'compliment-card';
            card.dataset.category = compliment.category;
            card.dataset.id = compliment.id;
            
            const categoryNames = {
                beauty: 'Красота',
                personality: 'Личность',
                intelligence: 'Ум',
                love: 'Любовь',
                inspiration: 'Вдохновение',
                special: 'Особенные',
                moments: 'Моменты'
            };
            
            card.innerHTML = `
                <div class="compliment-card-header">
                    <span class="compliment-category">${categoryNames[compliment.category] || compliment.category}</span>
                    <button class="compliment-favorite ${compliment.favorite ? 'active' : ''}" data-id="${compliment.id}">
                        <i class="${compliment.favorite ? 'fas' : 'far'} fa-heart"></i>
                    </button>
                </div>
                <p class="compliment-text">${compliment.text}</p>
                <div class="compliment-actions-small">
                    <button class="compliment-action-btn copy-card-btn" data-text="${compliment.text}">
                        <i class="fas fa-copy"></i> Копировать
                    </button>
                    <button class="compliment-action-btn share-card-btn" data-text="${compliment.text}">
                        <i class="fas fa-share-alt"></i> Поделиться
                    </button>
                </div>
            `;
            
            complimentsGrid.appendChild(card);
        });
        
        // Обработчики для карточек
        attachCardHandlers();
    }

    // Прикрепление обработчиков к карточкам
    function attachCardHandlers() {
        document.querySelectorAll('.compliment-favorite').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                toggleFavorite(id);
            });
        });
        
        document.querySelectorAll('.copy-card-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const text = btn.dataset.text;
                if (navigator.clipboard) {
                    navigator.clipboard.writeText(text);
                    showNotification('Скопировано!');
                }
            });
        });
        
        document.querySelectorAll('.share-card-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const text = btn.dataset.text;
                if (navigator.share) {
                    navigator.share({ text: `💝 ${text}` });
                } else {
                    copyCompliment();
                }
            });
        });
    }

    // Перемешивание комплиментов
    function shuffleCompliments() {
        allCompliments = [...allCompliments].sort(() => Math.random() - 0.5);
        renderComplimentsGrid();
        showNotification('Комплименты перемешаны!');
    }

    // Обработчики событий
    if (prevBtn) prevBtn.addEventListener('click', prevSlide);
    if (nextBtn) nextBtn.addEventListener('click', nextSlide);
    
    if (generateBtn) generateBtn.addEventListener('click', () => generateCompliment());
    if (generateByCategoryBtn) generateByCategoryBtn.addEventListener('click', generateByCategory);
    
    if (favoriteBtn) favoriteBtn.addEventListener('click', () => toggleFavorite());
    if (copyBtn) copyBtn.addEventListener('click', copyCompliment);
    if (shareBtn) shareBtn.addEventListener('click', shareCompliment);
    
    if (searchInput) {
        searchInput.addEventListener('input', () => {
            currentSearch = searchInput.value.trim();
            filterCompliments();
            if (searchClear) {
                searchClear.classList.toggle('visible', currentSearch !== '');
            }
        });
    }
    
    if (searchClear) {
        searchClear.addEventListener('click', () => {
            searchInput.value = '';
            currentSearch = '';
            filterCompliments();
            searchClear.classList.remove('visible');
        });
    }
    
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            currentFilter = btn.dataset.filter;
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            filterCompliments();
        });
    });
    
    if (viewFavoritesBtn) {
        viewFavoritesBtn.addEventListener('click', () => {
            showingFavorites = !showingFavorites;
            viewFavoritesBtn.classList.toggle('active', showingFavorites);
            filterCompliments();
        });
    }
    
    if (shuffleBtn) shuffleBtn.addEventListener('click', shuffleCompliments);
    
    // Инициализация
    initializeCompliments();
});

