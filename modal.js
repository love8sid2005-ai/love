// Основной JavaScript файл
document.addEventListener('DOMContentLoaded', function() {
    // Премиальная навигация
    const navbar = document.getElementById('navbar');
    const navToggle = document.getElementById('navToggle');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Эффект при скролле
    let lastScrollY = 0;
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        if (scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
        
        // Определение активной секции
        updateActiveSection();
        lastScrollY = scrollY;
    });
    
    // Определение активной секции
    function updateActiveSection() {
        const sections = document.querySelectorAll('section[id]');
        const scrollPos = window.scrollY + 150;
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');
            
            if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('data-section') === sectionId) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }
    
    // Мобильное меню
    if (navToggle && navMenu) {
        navToggle.addEventListener('click', function() {
            this.classList.toggle('active');
            navMenu.classList.toggle('active');
            document.body.style.overflow = navMenu.classList.contains('active') ? 'hidden' : '';
        });
        
        // Закрытие меню при клике на ссылку
        navLinks.forEach(link => {
            link.addEventListener('click', function() {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.style.overflow = '';
            });
        });
        
        // Закрытие меню при клике вне его
        document.addEventListener('click', function(e) {
            if (!navMenu.contains(e.target) && !navToggle.contains(e.target)) {
                navMenu.classList.remove('active');
                navToggle.classList.remove('active');
                document.body.style.overflow = '';
            }
        });
    }
    
    // Плавная прокрутка для ссылок навигации
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Учитываем высоту фиксированной навигации
                const navHeight = document.querySelector('.navbar').offsetHeight;
                const targetPosition = targetElement.offsetTop - navHeight;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Секретное послание
    const revealSecretBtn = document.getElementById('revealSecretBtn');
    const secretText = document.getElementById('secretText');
    
    const secretMessages = [
        "Ты - мое самое большое вдохновение и причина, по которой я хочу становиться лучше каждый день.",
        "Когда я смотрю на тебя, я понимаю, что такое настоящее счастье.",
        "Ты заставил меня поверить в то, что любовь с первого взгляда существует.",
        "Каждый момент с тобой - это подарок, который я бережно храню в своем сердце.",
        "Ты - тот человек, о котором я даже не мечтал, потому что не знал, что такое совершенство возможно."
    ];
    
    if (revealSecretBtn && secretText) {
        let secretRevealed = false;
        
        revealSecretBtn.addEventListener('click', function() {
            if (!secretRevealed) {
                const randomIndex = Math.floor(Math.random() * secretMessages.length);
                secretText.textContent = secretMessages[randomIndex];
                secretText.style.color = '#FFFFFF';
                secretText.style.fontStyle = 'normal';
                secretRevealed = true;
                this.textContent = 'Обновить послание';
                
                // Анимация
                secretText.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    secretText.style.transform = 'scale(1)';
                }, 300);
            } else {
                // Если уже открыто, меняем на другое сообщение
                const currentMessage = secretText.textContent;
                let newMessage;
                
                do {
                    const randomIndex = Math.floor(Math.random() * secretMessages.length);
                    newMessage = secretMessages[randomIndex];
                } while (newMessage === currentMessage && secretMessages.length > 1);
                
                secretText.textContent = newMessage;
                
                // Анимация
                secretText.style.transform = 'scale(1.05)';
                setTimeout(() => {
                    secretText.style.transform = 'scale(1)';
                }, 300);
            }
        });
    }
    
    
    // Модальные окна
    const imageModal = document.getElementById('imageModal');
    const messageModal = document.getElementById('messageModal');
    const openMessageBtn = document.getElementById('openMessageBtn');
    const footerMessageBtn = document.getElementById('footerMessageBtn');
    const closeModalBtns = document.querySelectorAll('.close-modal');
    const modalMessageText = document.getElementById('modalMessageText');
    
    const messages = [
        "Ты - самое прекрасное, что когда-либо случалось со мной. Каждый день рядом с тобой - это подарок.",
        "Твоя улыбка способна осветить даже самый темный день. Ты - мой источник света и вдохновения.",
        "Рядом с тобой я чувствую себя самым счастливым человеком на земле. Спасибо, что ты есть в моей жизни.",
        "Ты заставил меня поверить в то, что настоящая любовь существует. Ты - моя мечта, ставшая реальностью.",
        "Каждый момент с тобой - это воспоминание, которое я буду хранить вечно. Ты - мое самое большое сокровище."
    ];
    
    function openModal(modal) {
        if (modal) {
            modal.classList.add('active');
            document.body.style.overflow = 'hidden';
        }
    }
    
    function closeModal(modal) {
        if (modal) {
            modal.classList.remove('active');
            document.body.style.overflow = '';
        }
    }
    
    // Открытие модального окна с посланием
    if (openMessageBtn && messageModal) {
        openMessageBtn.addEventListener('click', function() {
            const randomMessage = messages[Math.floor(Math.random() * messages.length)];
            if (modalMessageText) {
                modalMessageText.textContent = randomMessage;
            }
            openModal(messageModal);
        });
    }
    
    // Открытие модального окна из футера
    if (footerMessageBtn && messageModal) {
        footerMessageBtn.addEventListener('click', function() {
            const randomMessage = messages[Math.floor(Math.random() * messages.length)];
            if (modalMessageText) {
                modalMessageText.textContent = randomMessage;
            }
            openModal(messageModal);
        });
    }
    
    // Закрытие модальных окон
    closeModalBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const modal = this.closest('.modal');
            closeModal(modal);
        });
    });
    
    // Закрытие при клике вне модального окна
    [imageModal, messageModal].forEach(modal => {
        if (modal) {
            modal.addEventListener('click', function(e) {
                if (e.target === this) {
                    closeModal(this);
                }
            });
        }
    });
    
    // Закрытие по клавише Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeModal(imageModal);
            closeModal(messageModal);
        }
    });
    
    // Открытие изображений в модальном окне (для галереи)
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('click', function() {
            const img = this.querySelector('img');
            if (img && imageModal) {
                const modalImage = document.getElementById('modalImage');
                if (modalImage) {
                    modalImage.src = img.src;
                    modalImage.alt = img.alt;
                    openModal(imageModal);
                }
            }
        });
    });
    
    // Эффекты футера
    const footerHearts = document.getElementById('footerHearts');
    const footerStars = document.getElementById('footerStars');
    
    if (footerHearts || footerStars) {
        const footerObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    // Анимация статистики
                    if (footerHearts) {
                        animateValue(footerHearts, 0, Infinity, 2000, '∞');
                    }
                    if (footerStars) {
                        animateValue(footerStars, 0, 100, 2000, '%');
                    }
                    footerObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        
        const footer = document.querySelector('.footer');
        if (footer) {
            footerObserver.observe(footer);
        }
    }
    
    function animateValue(element, start, end, duration, suffix = '') {
        const startTime = performance.now();
        const isInfinity = end === Infinity;
        
        function update(currentTime) {
            const elapsed = currentTime - startTime;
            const progress = Math.min(elapsed / duration, 1);
            
            if (isInfinity) {
                element.textContent = '∞';
            } else {
                const current = start + (end - start) * progress;
                element.textContent = Math.floor(current) + suffix;
            }
            
            if (progress < 1) {
                requestAnimationFrame(update);
            }
        }
        
        requestAnimationFrame(update);
    }
    
    // Анимация при прокрутке
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Наблюдаем за секциями
    document.querySelectorAll('.section').forEach(section => {
        observer.observe(section);
    });
    
    // Добавляем анимацию для карточек при прокрутке
    const cardObserver = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, {
        threshold: 0.1
    });
    
    document.querySelectorAll('.quality-card, .comparison-item, .gallery-item').forEach(card => {
        cardObserver.observe(card);
    });
    
    // Инициализация анимации для уже видимых элементов
    setTimeout(() => {
        document.querySelectorAll('.section:not(:first-of-type)').forEach(section => {
            if (section.getBoundingClientRect().top < window.innerHeight * 0.8) {
                section.classList.add('animate-in');
            }
        });
    }, 500);
});