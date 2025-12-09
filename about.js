// Премиальный интерактивный раздел "О самой избранной"
document.addEventListener('DOMContentLoaded', function() {
    // Счетчик времени вместе
    function initTimeCounter() {
        // Дата знакомства: 25 октября 2025 года в 14:20
        const startDate = new Date('2025-10-25T14:20:00');
        
        function updateTimeCounter() {
            const now = new Date();
            const diff = now - startDate;
            
            // Проверяем, что дата еще не наступила (для тестирования)
            if (diff < 0) {
                // Если дата в будущем, показываем обратный отсчет или 0
                const daysEl = document.getElementById('daysCount');
                const hoursEl = document.getElementById('hoursCount');
                const minutesEl = document.getElementById('minutesCount');
                
                if (daysEl) daysEl.textContent = '0';
                if (hoursEl) hoursEl.textContent = '0';
                if (minutesEl) minutesEl.textContent = '0';
                return;
            }
            
            const days = Math.floor(diff / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            
            const daysEl = document.getElementById('daysCount');
            const hoursEl = document.getElementById('hoursCount');
            const minutesEl = document.getElementById('minutesCount');
            
            if (daysEl) {
                const oldValue = parseInt(daysEl.textContent) || 0;
                daysEl.textContent = days;
                if (oldValue !== days) {
                    daysEl.style.transform = 'scale(1.1)';
                    setTimeout(() => daysEl.style.transform = 'scale(1)', 200);
                }
            }
            if (hoursEl) {
                const oldValue = parseInt(hoursEl.textContent) || 0;
                hoursEl.textContent = hours;
                if (oldValue !== hours) {
                    hoursEl.style.transform = 'scale(1.1)';
                    setTimeout(() => hoursEl.style.transform = 'scale(1)', 200);
                }
            }
            if (minutesEl) {
                const oldValue = parseInt(minutesEl.textContent) || 0;
                minutesEl.textContent = minutes;
                if (oldValue !== minutes) {
                    minutesEl.style.transform = 'scale(1.1)';
                    setTimeout(() => minutesEl.style.transform = 'scale(1)', 200);
                }
            }
        }
        
        updateTimeCounter();
        // Обновление каждую минуту
        setInterval(updateTimeCounter, 60000);
        // Также обновляем каждую секунду для более плавного обновления минут
        setInterval(updateTimeCounter, 1000);
    }

    // Анимация счетчиков статистики
    function animateStats() {
        const stats = document.querySelectorAll('.stat-number[data-target]');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !entry.target.classList.contains('animated')) {
                    const target = parseInt(entry.target.dataset.target);
                    const suffix = entry.target.nextElementSibling?.textContent || '';
                    animateValue(entry.target, 0, target, 2000, suffix);
                    entry.target.classList.add('animated');
                }
            });
        }, { threshold: 0.5 });
        
        stats.forEach(stat => observer.observe(stat));
    }

    function animateValue(element, start, end, duration, suffix = '') {
        let startTimestamp = null;
        const step = (timestamp) => {
            if (!startTimestamp) startTimestamp = timestamp;
            const progress = Math.min((timestamp - startTimestamp) / duration, 1);
            const current = Math.floor(progress * (end - start) + start);
            element.textContent = current;
            if (progress < 1) {
                window.requestAnimationFrame(step);
            }
        };
        window.requestAnimationFrame(step);
    }

    // Интерактивные факты
    function initFacts() {
        const factCards = document.querySelectorAll('.fact-card');
        
        factCards.forEach(card => {
            card.addEventListener('mouseenter', function() {
                this.style.transform = 'translateY(-10px) scale(1.02)';
                const reveal = this.querySelector('.fact-reveal');
                if (reveal) {
                    reveal.style.opacity = '1';
                    reveal.style.transform = 'translateX(5px)';
                }
            });
            
            card.addEventListener('mouseleave', function() {
                this.style.transform = 'translateY(0) scale(1)';
                const reveal = this.querySelector('.fact-reveal');
                if (reveal) {
                    reveal.style.opacity = '0';
                    reveal.style.transform = 'translateX(0)';
                }
            });
            
            card.addEventListener('click', function() {
                this.classList.toggle('expanded');
                const description = this.querySelector('.fact-description');
                if (description) {
                    description.style.maxHeight = this.classList.contains('expanded') 
                        ? description.scrollHeight + 'px' 
                        : '60px';
                }
            });
        });
    }

    // Timeline анимация
    function initTimeline() {
        const timelineItems = document.querySelectorAll('.timeline-item');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateX(0)';
                    }, index * 200);
                }
            });
        }, { threshold: 0.3 });
        
        timelineItems.forEach(item => {
            item.style.opacity = '0';
            item.style.transform = 'translateX(-30px)';
            item.style.transition = 'all 0.6s ease-out';
            observer.observe(item);
        });
    }

    // Карусель цитат
    function initQuotesCarousel() {
        const slides = document.querySelectorAll('.quote-slide');
        const indicators = document.getElementById('quotesIndicators');
        const prevBtn = document.getElementById('prevQuote');
        const nextBtn = document.getElementById('nextQuote');
        
        if (!slides.length || !indicators) return;
        
        let currentSlide = 0;
        
        // Создаем индикаторы
        slides.forEach((_, index) => {
            const indicator = document.createElement('div');
            indicator.className = `quote-indicator ${index === 0 ? 'active' : ''}`;
            indicator.addEventListener('click', () => goToSlide(index));
            indicators.appendChild(indicator);
        });
        
        function goToSlide(index) {
            slides[currentSlide].classList.remove('active');
            indicators.children[currentSlide].classList.remove('active');
            
            currentSlide = index;
            
            slides[currentSlide].classList.add('active');
            indicators.children[currentSlide].classList.add('active');
        }
        
        function nextSlide() {
            const next = (currentSlide + 1) % slides.length;
            goToSlide(next);
        }
        
        function prevSlide() {
            const prev = (currentSlide - 1 + slides.length) % slides.length;
            goToSlide(prev);
        }
        
        if (nextBtn) nextBtn.addEventListener('click', nextSlide);
        if (prevBtn) prevBtn.addEventListener('click', prevSlide);
        
        // Автопрокрутка
        let autoSlide = setInterval(nextSlide, 5000);
        
        const carousel = document.getElementById('quotesCarousel');
        if (carousel) {
            carousel.addEventListener('mouseenter', () => clearInterval(autoSlide));
            carousel.addEventListener('mouseleave', () => {
                autoSlide = setInterval(nextSlide, 5000);
            });
        }
    }

    // Параллакс эффект для секции
    function initParallax() {
        const aboutSection = document.querySelector('.about-section');
        if (!aboutSection) return;
        
        window.addEventListener('scroll', () => {
            const scrolled = window.pageYOffset;
            const sectionTop = aboutSection.offsetTop;
            const sectionHeight = aboutSection.offsetHeight;
            const windowHeight = window.innerHeight;
            
            if (scrolled + windowHeight > sectionTop && scrolled < sectionTop + sectionHeight) {
                const parallaxValue = (scrolled - sectionTop) * 0.3;
                const imagePlaceholder = aboutSection.querySelector('.image-placeholder');
                if (imagePlaceholder) {
                    imagePlaceholder.style.transform = `translateY(${parallaxValue}px)`;
                }
            }
        });
    }

    // Reveal анимация для текста
    function initTextReveal() {
        const textElements = document.querySelectorAll('.about-text p, .about-intro');
        
        const observer = new IntersectionObserver((entries) => {
            entries.forEach((entry, index) => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.style.opacity = '1';
                        entry.target.style.transform = 'translateY(0)';
                    }, index * 200);
                }
            });
        }, { threshold: 0.3 });
        
        textElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'all 0.8s ease-out';
            observer.observe(el);
        });
    }

    // Инициализация всех функций
    initTimeCounter();
    animateStats();
    initFacts();
    initTimeline();
    initQuotesCarousel();
    initParallax();
    initTextReveal();
});

