// Премиальный калькулятор чувств с расширенным функционалом
document.addEventListener('DOMContentLoaded', function() {
    // Конфигурация всех параметров
    const parameters = [
        { id: 'value1', display: 'value1Display', category: 'emotions', icon: 'brain', label: 'Как часто я думаю о тебе' },
        { id: 'value2', display: 'value2Display', category: 'emotions', icon: 'smile', label: 'Сила моей радости рядом с тобой' },
        { id: 'value3', display: 'value3Display', category: 'emotions', icon: 'heartbeat', label: 'Глубина моих чувств' },
        { id: 'value4', display: 'value4Display', category: 'admiration', icon: 'gem', label: 'Насколько ты особенная' },
        { id: 'value5', display: 'value5Display', category: 'admiration', icon: 'lightbulb', label: 'Сила моего восхищения' },
        { id: 'value6', display: 'value6Display', category: 'admiration', icon: 'crown', label: 'Твоя значимость в моей жизни' },
        { id: 'value7', display: 'value7Display', category: 'interaction', icon: 'hand-holding-heart', label: 'Ценность наших моментов' },
        { id: 'value8', display: 'value8Display', category: 'interaction', icon: 'magic', label: 'Магия твоего присутствия' },
        { id: 'value9', display: 'value9Display', category: 'interaction', icon: 'infinity', label: 'Желание быть рядом' },
        { id: 'value10', display: 'value10Display', category: 'inspiration', icon: 'rocket', label: 'Ты вдохновляешь меня' },
        { id: 'value11', display: 'value11Display', category: 'inspiration', icon: 'seedling', label: 'Желание становиться лучше' },
        { id: 'value12', display: 'value12Display', category: 'inspiration', icon: 'sun', label: 'Свет, который ты даришь' }
    ];

    const categories = {
        emotions: { badge: 'emotionsBadge', name: 'Эмоции' },
        admiration: { badge: 'admirationBadge', name: 'Восхищение' },
        interaction: { badge: 'interactionBadge', name: 'Взаимодействие' },
        inspiration: { badge: 'inspirationBadge', name: 'Вдохновение' }
    };

    // Элементы интерфейса
    const result = document.getElementById('result');
    const averageValue = document.getElementById('averageValue');
    const maxValue = document.getElementById('maxValue');
    const activeCount = document.getElementById('activeCount');
    
    // Кнопки действий
    const resetBtn = document.getElementById('resetBtn');
    const saveBtn = document.getElementById('saveBtn');
    const shareBtn = document.getElementById('shareBtn');

    // Инициализация слайдеров
    const sliders = parameters.map(param => {
        const input = document.getElementById(param.id);
        const display = document.getElementById(param.display);
        
        if (!input || !display) return null;
        
        return {
            input,
            display,
            category: param.category,
            label: param.label,
            fill: null
        };
    }).filter(Boolean);

    // Создаем визуальные полоски прогресса
    sliders.forEach((slider, index) => {
        if (!slider.input) return;
        
        const wrapper = document.createElement('div');
        wrapper.className = 'range-wrapper';
        
        const track = document.createElement('div');
        track.className = 'range-track';
        
        const fill = document.createElement('div');
        fill.className = 'range-fill';
        fill.id = `rangeFill${index + 1}`;
        
        wrapper.appendChild(track);
        wrapper.appendChild(fill);
        
        slider.fill = fill;
        
        const parent = slider.input.parentNode;
        parent.insertBefore(wrapper, slider.input);
        wrapper.appendChild(slider.input);
        
        updateRangeFill(slider.input, fill);
    });

    // Функция обновления визуальной полоски
    function updateRangeFill(input, fillElement) {
        const value = parseInt(input.value);
        const min = parseInt(input.min) || 0;
        const max = parseInt(input.max) || 100;
        const percentage = ((value - min) / (max - min)) * 100;
        fillElement.style.width = percentage + '%';
    }

    // Получение всех значений
    function getAllValues() {
        return sliders.map(slider => parseInt(slider.input.value) || 0);
    }

    // Вычисление статистики
    function calculateStats() {
        const values = getAllValues();
        const sum = values.reduce((a, b) => a + b, 0);
        const average = Math.round(sum / values.length);
        const max = Math.max(...values);
        const active = values.filter(v => v > 0).length;
        
        return { average, max, active, total: values.length };
    }

    // Обновление категорий
    function updateCategories() {
        Object.keys(categories).forEach(categoryKey => {
            const categorySliders = sliders.filter(s => s.category === categoryKey);
            const categoryValues = categorySliders.map(s => parseInt(s.input.value) || 0);
            const categoryAverage = Math.round(categoryValues.reduce((a, b) => a + b, 0) / categoryValues.length);
            
            const badge = document.getElementById(categories[categoryKey].badge);
            if (badge) {
                badge.textContent = categoryAverage + '%';
                badge.style.opacity = categoryAverage > 0 ? '1' : '0.5';
            }
        });
    }

    // Обновление калькулятора
    function updateCalculator() {
        sliders.forEach((slider) => {
            if (slider.display && slider.input) {
                slider.display.textContent = slider.input.value;
            }
            if (slider.fill && slider.input) {
                updateRangeFill(slider.input, slider.fill);
            }
        });

        // Всегда показываем 100%
        if (result) {
            result.textContent = '100';
        }

        // Обновляем статистику
        const stats = calculateStats();
        if (averageValue) averageValue.textContent = stats.average;
        if (maxValue) maxValue.textContent = stats.max;
        if (activeCount) activeCount.textContent = stats.active + '/' + stats.total;

        // Обновляем категории
        updateCategories();

        // Подсвечиваем результат
        highlightResult();
    }

    // Подсветка результата с улучшенной анимацией
    function highlightResult() {
        if (!result) return;
        
        result.style.transform = 'scale(1.15)';
        result.style.filter = 'brightness(1.3)';
        
        setTimeout(() => {
            result.style.transform = 'scale(1)';
            result.style.filter = 'brightness(1)';
        }, 400);
    }

    // Плавное следование за мышкой
    let isDragging = false;
    let activeSlider = null;
    let animationFrame = null;

    function handleMouseDown(e, slider) {
        isDragging = true;
        activeSlider = slider;
        if (slider.input) {
            slider.input.style.cursor = 'grabbing';
        }
        e.preventDefault();
        handleMouseMove(e, slider);
    }

    function handleMouseMove(e, slider) {
        if (!isDragging || !activeSlider || activeSlider !== slider || !slider.input) return;
        
        if (animationFrame) {
            cancelAnimationFrame(animationFrame);
        }
        
        animationFrame = requestAnimationFrame(() => {
            const rect = slider.input.getBoundingClientRect();
            const x = (e.clientX || e.pageX) - rect.left;
            const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
            
            const min = parseInt(slider.input.min) || 0;
            const max = parseInt(slider.input.max) || 100;
            const value = Math.round((percentage / 100) * (max - min) + min);
            
            slider.input.value = value;
            updateCalculator();
        });
    }

    function handleMouseUp() {
        if (isDragging && activeSlider && activeSlider.input) {
            activeSlider.input.style.cursor = 'grab';
        }
        isDragging = false;
        activeSlider = null;
        if (animationFrame) {
            cancelAnimationFrame(animationFrame);
            animationFrame = null;
        }
    }

    // Добавляем обработчики для каждого ползунка
    sliders.forEach((slider) => {
        slider.input.addEventListener('mousedown', (e) => handleMouseDown(e, slider));
        slider.input.addEventListener('input', updateCalculator);
        
        slider.input.addEventListener('touchstart', (e) => {
            e.preventDefault();
            handleMouseDown(e.touches[0], slider);
        });
        
        slider.input.addEventListener('touchmove', (e) => {
            e.preventDefault();
            handleMouseMove(e.touches[0], slider);
        });
        
        slider.input.addEventListener('touchend', handleMouseUp);
    });

    // Глобальные обработчики
    document.addEventListener('mousemove', (e) => {
        if (isDragging && activeSlider) {
            handleMouseMove(e, activeSlider);
        }
    });
    
    document.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseUp);

    // Функция сброса
    function resetCalculator() {
        sliders.forEach(slider => {
            slider.input.value = 25;
        });
        updateCalculator();
        
        // Анимация сброса
        if (result) {
            result.style.transform = 'rotate(360deg)';
            setTimeout(() => {
                result.style.transform = 'rotate(0deg)';
            }, 600);
        }
    }

    // Функция сохранения
    function saveCalculator() {
        const data = {
            values: sliders.map(s => ({
                id: s.input.id,
                value: parseInt(s.input.value)
            })),
            stats: calculateStats(),
            timestamp: new Date().toISOString()
        };
        
        localStorage.setItem('calculatorData', JSON.stringify(data));
        
        // Визуальная обратная связь
        if (saveBtn) {
            const originalHTML = saveBtn.innerHTML;
            saveBtn.innerHTML = '<i class="fas fa-check"></i> <span>Сохранено!</span>';
            saveBtn.style.background = 'linear-gradient(135deg, #4caf50, #45a049)';
            
            setTimeout(() => {
                saveBtn.innerHTML = originalHTML;
                saveBtn.style.background = '';
            }, 2000);
        }
    }

    // Функция загрузки
    function loadCalculator() {
        const saved = localStorage.getItem('calculatorData');
        if (saved) {
            try {
                const data = JSON.parse(saved);
                data.values.forEach(item => {
                    const slider = sliders.find(s => s.input.id === item.id);
                    if (slider) {
                        slider.input.value = item.value;
                    }
                });
                updateCalculator();
            } catch (e) {
                console.error('Ошибка загрузки данных:', e);
            }
        }
    }

    // Функция поделиться
    function shareCalculator() {
        const stats = calculateStats();
        const text = `Мои чувства: ${stats.average}% среднее, ${stats.max}% максимум. Все параметры настроены! ❤️`;
        
        if (navigator.share) {
            navigator.share({
                title: 'Калькулятор моих чувств',
                text: text
            }).catch(() => {
                copyToClipboard(text);
            });
        } else {
            copyToClipboard(text);
        }
    }

    // Копирование в буфер обмена
    function copyToClipboard(text) {
        if (navigator.clipboard) {
            navigator.clipboard.writeText(text).then(() => {
                showNotification('Скопировано в буфер обмена!');
            });
        } else {
            showNotification('Текст готов для копирования: ' + text);
        }
    }

    // Показ уведомления
    function showNotification(message) {
        const notification = document.createElement('div');
        notification.className = 'notification';
        notification.textContent = message;
        document.body.appendChild(notification);
        
        setTimeout(() => {
            notification.classList.add('show');
        }, 10);
        
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Обработчики кнопок
    if (resetBtn) {
        resetBtn.addEventListener('click', resetCalculator);
    }
    
    if (saveBtn) {
        saveBtn.addEventListener('click', saveCalculator);
    }
    
    if (shareBtn) {
        shareBtn.addEventListener('click', shareCalculator);
    }

    // Загрузка сохраненных данных при загрузке страницы
    loadCalculator();

    // Инициализация калькулятора
    updateCalculator();

    // Автосохранение каждые 30 секунд
    setInterval(() => {
        if (isDragging) return;
        saveCalculator();
    }, 30000);
});
