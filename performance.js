// Оптимизации производительности для мобильных устройств
document.addEventListener('DOMContentLoaded', function() {
    // Определение типа устройства
    const isMobile = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent);
    const isTouch = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
    
    // Оптимизация для мобильных устройств
    if (isMobile || isTouch) {
        // Отключение дорогих эффектов на слабых устройствах
        disableExpensiveEffects();
        
        // Оптимизация анимаций
        optimizeAnimations();
        
        // Улучшение touch-событий
        optimizeTouchEvents();
        
        // Lazy loading для изображений
        initLazyLoading();
        
        // Оптимизация скролла
        optimizeScroll();
    }
    
    // Оптимизация для всех устройств
    optimizeImages();
    debounceScrollEvents();
    optimizeResizeEvents();
});

// Отключение дорогих эффектов
function disableExpensiveEffects() {
    // Уменьшение blur эффектов
    const style = document.createElement('style');
    style.textContent = `
        @media (max-width: 768px) {
            .navbar,
            .footer,
            .quality-card,
            .comparison-item {
                backdrop-filter: blur(5px) !important;
                -webkit-backdrop-filter: blur(5px) !important;
            }
        }
    `;
    document.head.appendChild(style);
    
    // Уменьшение количества частиц
    const particles = document.querySelectorAll('.particle');
    if (particles.length > 15) {
        particles.forEach((particle, index) => {
            if (index > 15) {
                particle.style.display = 'none';
            }
        });
    }
}

// Оптимизация анимаций
function optimizeAnimations() {
    // Использование will-change только для видимых элементов
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.willChange = 'transform, opacity';
            } else {
                entry.target.style.willChange = 'auto';
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.quality-card, .comparison-item, .compliment-card').forEach(el => {
        observer.observe(el);
    });
}

// Улучшение touch-событий
function optimizeTouchEvents() {
    // Предотвращение двойного тапа для zoom
    let lastTouchEnd = 0;
    document.addEventListener('touchend', function(event) {
        const now = Date.now();
        if (now - lastTouchEnd <= 300) {
            event.preventDefault();
        }
        lastTouchEnd = now;
    }, false);
    
    // Улучшение touch-событий для слайдеров
    const rangeInputs = document.querySelectorAll('input[type="range"]');
    rangeInputs.forEach(input => {
        input.addEventListener('touchstart', function() {
            this.style.touchAction = 'pan-x';
        });
    });
}

// Lazy loading для изображений
function initLazyLoading() {
    if ('loading' in HTMLImageElement.prototype) {
        // Нативная поддержка lazy loading
        const images = document.querySelectorAll('img[data-src]');
        images.forEach(img => {
            img.src = img.dataset.src;
            img.removeAttribute('data-src');
        });
    } else {
        // Полифилл для старых браузеров
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.add('loaded');
                    observer.unobserve(img);
                }
            });
        });
        
        document.querySelectorAll('img[data-src]').forEach(img => {
            imageObserver.observe(img);
        });
    }
}

// Оптимизация изображений
function optimizeImages() {
    const images = document.querySelectorAll('img');
    images.forEach(img => {
        // Добавление loading="lazy" если его нет
        if (!img.hasAttribute('loading')) {
            img.setAttribute('loading', 'lazy');
        }
        
        // Оптимизация размеров для Retina дисплеев
        if (window.devicePixelRatio > 1) {
            img.style.imageRendering = 'crisp-edges';
        }
    });
}

// Оптимизация скролла
function optimizeScroll() {
    let ticking = false;
    
    function updateOnScroll() {
        // Обновление активной секции
        updateActiveSection();
        ticking = false;
    }
    
    window.addEventListener('scroll', function() {
        if (!ticking) {
            window.requestAnimationFrame(updateOnScroll);
            ticking = true;
        }
    }, { passive: true });
}

// Debounce для scroll событий
function debounceScrollEvents() {
    let scrollTimeout;
    const scrollHandlers = [];
    
    window.addEventListener('scroll', function() {
        if (scrollTimeout) {
            clearTimeout(scrollTimeout);
        }
        
        scrollTimeout = setTimeout(() => {
            scrollHandlers.forEach(handler => handler());
        }, 100);
    }, { passive: true });
}

// Оптимизация resize событий
function optimizeResizeEvents() {
    let resizeTimeout;
    
    window.addEventListener('resize', function() {
        if (resizeTimeout) {
            clearTimeout(resizeTimeout);
        }
        
        resizeTimeout = setTimeout(() => {
            // Пересчет размеров элементов при необходимости
            const map = document.querySelector('.qualities-map');
            if (map) {
                // Пересчет позиций узлов если нужно
            }
        }, 250);
    }, { passive: true });
}

// Оптимизация Intersection Observer
function optimizeIntersectionObserver() {
    const observerOptions = {
        rootMargin: '50px',
        threshold: 0.01
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
                // Отключаем наблюдение после анимации
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);
    
    // Наблюдаем только за элементами, которые еще не анимированы
    document.querySelectorAll('.section:not(.animate-in)').forEach(section => {
        observer.observe(section);
    });
}

// Оптимизация для слабых устройств
function detectLowEndDevice() {
    // Простая проверка на слабое устройство
    const hardwareConcurrency = navigator.hardwareConcurrency || 2;
    const deviceMemory = navigator.deviceMemory || 4;
    
    if (hardwareConcurrency <= 2 || deviceMemory <= 2) {
        // Дополнительные оптимизации для слабых устройств
        document.body.classList.add('low-end-device');
        
        // Отключение сложных анимаций
        const style = document.createElement('style');
        style.textContent = `
            .low-end-device * {
                animation-duration: 0.3s !important;
                transition-duration: 0.2s !important;
            }
            
            .low-end-device .particle {
                display: none;
            }
        `;
        document.head.appendChild(style);
    }
}

// Инициализация всех оптимизаций
document.addEventListener('DOMContentLoaded', function() {
    optimizeIntersectionObserver();
    detectLowEndDevice();
});

// Предзагрузка критических ресурсов
function preloadCriticalResources() {
    // Предзагрузка шрифтов
    const fontLink = document.createElement('link');
    fontLink.rel = 'preload';
    fontLink.as = 'font';
    fontLink.type = 'font/woff2';
    fontLink.crossOrigin = 'anonymous';
    document.head.appendChild(fontLink);
}

// Оптимизация для PWA (если используется)
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Регистрация service worker для кэширования
        // navigator.serviceWorker.register('/sw.js');
    });
}

// Оптимизация памяти
function optimizeMemory() {
    // Очистка неиспользуемых элементов
    setInterval(() => {
        // Удаление невидимых элементов из DOM если нужно
        const hiddenElements = document.querySelectorAll('[style*="display: none"]');
        if (hiddenElements.length > 100) {
            // Очистка старых скрытых элементов
        }
    }, 60000); // Каждую минуту
}

// Экспорт функций для использования в других скриптах
window.performanceOptimizations = {
    optimizeScroll,
    optimizeImages,
    initLazyLoading
};

