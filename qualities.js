// Премиальная интерактивная система качеств
document.addEventListener('DOMContentLoaded', function() {
    // База данных качеств
    const qualitiesData = {
        smile: {
            title: 'Твоя улыбка',
            description: 'Она освещает все вокруг, как самое яркое солнце в пасмурный день. Заставляя мир вокруг становиться лучше.',
            detailed: 'Твоя улыбка - это не просто движение губ. Это целая вселенная эмоций, которая способна растопить любое сердце. Когда ты улыбаешься, время останавливается, и весь мир становится ярче. Каждая линия твоих губ рассказывает историю радости, которую ты несешь в себе.',
            intensity: 100,
            connections: ['eyes', 'humor', 'grace'],
            moment: 'Первый момент, когда я увидел твою улыбку'
        },
        intelligence: {
            title: 'Твой интеллект',
            description: 'Острота твоего разума и глубина суждений изумляют. Каждая беседа с тобой - это путешествие в мир интересных идей.',
            detailed: 'Твой ум - это не просто набор знаний. Это способность видеть мир под необычным углом, находить связи там, где другие их не замечают. Каждое твое слово - это открытие. Ты умеешь мыслить нестандартно, видеть суть вещей и находить решения там, где другие видят только проблемы.',
            intensity: 95,
            connections: ['wisdom', 'creativity', 'curiosity'],
            moment: 'Первая глубокая беседа, которая показала мне твою мудрость'
        },
        soul: {
            title: 'Твоя душа',
            description: 'Доброта и теплота, которые ты даришь окружающим, делают мир лучше. Твоя душа - это редкий драгоценный камень.',
            detailed: 'Твоя душа - это источник света и тепла. Она способна согреть даже самое холодное сердце. Твоя доброта не знает границ, а твоя способность сопереживать делает тебя уникальной. В твоей душе живет красота, которая отражается во всем, что ты делаешь.',
            intensity: 100,
            connections: ['kindness', 'empathy', 'honesty'],
            moment: 'Момент, когда я почувствовал тепло твоей души'
        },
        uniqueness: {
            title: 'Твоя самобытность',
            description: 'Ты - неповторимая комбинация качеств, которая больше никогда не повторится. Твоя самобытность - это искусство.',
            detailed: 'Твоя уникальность - это не просто набор черт. Это целостная картина, которая создает неповторимую личность. Каждая твоя черта дополняет другую, создавая гармонию. Ты - произведение искусства, которое невозможно повторить.',
            intensity: 98,
            connections: ['creativity', 'grace', 'passion'],
            moment: 'Осознание того, что ты - единственная в своем роде'
        },
        eyes: {
            title: 'Твои глаза',
            description: 'В них отражается вся красота мира. Они говорят больше, чем слова, передавая эмоции, которые невозможно выразить.',
            detailed: 'Твои глаза - это окна в твою душу. В них можно увидеть целую вселенную чувств, мыслей и переживаний. Они способны рассказать историю без единого слова. Каждый взгляд - это новое открытие, новая глубина, которую хочется исследовать бесконечно.',
            intensity: 92,
            connections: ['smile', 'soul', 'empathy'],
            moment: 'Первый взгляд, который заставил мое сердце биться чаще'
        },
        voice: {
            title: 'Твой голос',
            description: 'Мелодия, которая успокаивает и вдохновляет одновременно. Каждое слово, произнесенное тобой, звучит как музыка.',
            detailed: 'Твой голос - это не просто звук. Это инструмент, который способен передать любую эмоцию, создать любую атмосферу. Он успокаивает в трудные моменты и вдохновляет в моменты радости. Каждая интонация несет в себе частицу твоей души.',
            intensity: 88,
            connections: ['soul', 'humor', 'grace'],
            moment: 'Первый раз, когда я услышал твой голос'
        },
        humor: {
            title: 'Твое чувство юмора',
            description: 'Способность находить смешное в обыденном и делиться этим с окружающими. Твой смех - это самая приятная музыка.',
            detailed: 'Твое чувство юмора - это дар, который делает жизнь ярче. Ты умеешь находить радость в мелочах и делиться ею с другими. Твой смех заразителен и способен поднять настроение кому угодно. С тобой даже самые обычные моменты становятся особенными.',
            intensity: 90,
            connections: ['smile', 'optimism', 'creativity'],
            moment: 'Первый раз, когда твой смех заставил меня улыбнуться'
        },
        kindness: {
            title: 'Твоя доброта',
            description: 'Безграничная способность заботиться о других, делать добро без ожидания чего-то взамен. Это редкое качество.',
            detailed: 'Твоя доброта - это не слабость, а сила. Она проявляется в мелочах и в больших поступках. Ты умеешь видеть боль других и помогать, не требуя ничего взамен. Это качество делает тебя особенным человеком.',
            intensity: 97,
            connections: ['soul', 'empathy', 'honesty'],
            moment: 'Момент, когда я увидел, как ты помогаешь другим'
        },
        strength: {
            title: 'Твоя сила',
            description: 'Внутренняя стойкость, которая помогает преодолевать любые трудности. Ты - пример того, как можно быть сильной и нежной одновременно.',
            detailed: 'Твоя сила - это не грубость или жесткость. Это способность оставаться собой в любых обстоятельствах, не терять веру и продолжать идти вперед, несмотря на препятствия. Ты показываешь, что сила и нежность могут сосуществовать.',
            intensity: 93,
            connections: ['wisdom', 'honesty', 'passion'],
            moment: 'Момент, когда я увидел твою внутреннюю силу'
        },
        creativity: {
            title: 'Твоя креативность',
            description: 'Способность видеть красоту в обычном, создавать что-то новое из ничего. Твой взгляд на мир уникален.',
            detailed: 'Твоя креативность проявляется во всем - в том, как ты мыслишь, как выражаешь себя, как решаешь задачи. Ты умеешь находить нестандартные решения и видеть возможности там, где другие видят препятствия.',
            intensity: 85,
            connections: ['intelligence', 'uniqueness', 'passion'],
            moment: 'Первый раз, когда я увидел результат твоего творчества'
        },
        empathy: {
            title: 'Твоя эмпатия',
            description: 'Способность понимать чувства других, ставить себя на их место. Это делает тебя особенным человеком.',
            detailed: 'Твоя эмпатия - это дар понимания. Ты умеешь чувствовать то, что чувствуют другие, и это помогает тебе быть настоящим другом и поддержкой для тех, кто в этом нуждается. Ты не просто слушаешь - ты понимаешь.',
            intensity: 94,
            connections: ['soul', 'kindness', 'eyes'],
            moment: 'Момент, когда я понял, насколько ты чувствительна к другим'
        },
        grace: {
            title: 'Твоя грация',
            description: 'Естественная элегантность в движениях, словах, поступках. Ты двигаешься по жизни с особой легкостью.',
            detailed: 'Твоя грация - это не что-то надуманное или выученное. Это естественная часть тебя, которая проявляется во всем - в том, как ты двигаешься, говоришь, реагируешь на события. Это делает тебя невероятно притягательной.',
            intensity: 91,
            connections: ['smile', 'uniqueness', 'voice'],
            moment: 'Первый раз, когда я заметил твою естественную элегантность'
        },
        wisdom: {
            title: 'Твоя мудрость',
            description: 'Глубокое понимание жизни, людей, ситуаций. Ты умеешь видеть суть вещей и давать мудрые советы.',
            detailed: 'Твоя мудрость - это не просто знания или опыт. Это способность видеть глубже, понимать связи между вещами, находить истину в сложных ситуациях. Твои слова часто оказываются именно тем, что нужно услышать.',
            intensity: 96,
            connections: ['intelligence', 'strength', 'empathy'],
            moment: 'Момент, когда твои слова открыли мне что-то важное'
        },
        passion: {
            title: 'Твоя страсть',
            description: 'Умение увлекаться, отдаваться полностью тому, что тебя интересует. Эта энергия заразительна.',
            detailed: 'Твоя страсть - это огонь, который горит внутри тебя. Когда ты чем-то увлечена, это видно во всем - в твоих глазах, в твоих словах, в твоих действиях. Эта энергия вдохновляет окружающих.',
            intensity: 89,
            connections: ['creativity', 'uniqueness', 'strength'],
            moment: 'Первый раз, когда я увидел, как ты увлечена чем-то'
        },
        honesty: {
            title: 'Твоя честность',
            description: 'Способность быть искренней, говорить правду, даже когда это сложно. Это качество вызывает уважение.',
            detailed: 'Твоя честность - это не грубость или бестактность. Это способность быть искренней с собой и с другими, говорить правду с уважением и тактом. Это делает тебя надежным человеком.',
            intensity: 92,
            connections: ['soul', 'kindness', 'strength'],
            moment: 'Момент, когда я оценил твою искренность'
        }
    };

    // Элементы DOM
    const qualitiesMap = document.getElementById('qualitiesMap');
    const qualityExpanded = document.getElementById('qualityExpanded');
    const expandedContent = document.getElementById('expandedContent');
    const expandedClose = document.getElementById('expandedClose');
    const qualitiesParticles = document.getElementById('qualitiesParticles');
    const qualityNodes = document.querySelectorAll('.quality-node');

    // Инициализация
    initParticles();
    setupEventListeners();
    animateNodes();

    function setupEventListeners() {
        qualityNodes.forEach(node => {
            node.addEventListener('click', function() {
                const qualityId = this.dataset.quality;
                showExpanded(qualityId);
            });

            node.addEventListener('mouseenter', function() {
                highlightConnections(this.dataset.quality);
            });

            node.addEventListener('mouseleave', function() {
                clearHighlights();
            });
        });

        expandedClose.addEventListener('click', closeExpanded);
        qualityExpanded.addEventListener('click', function(e) {
            if (e.target === qualityExpanded) {
                closeExpanded();
            }
        });
    }

    function showExpanded(qualityId) {
        const quality = qualitiesData[qualityId];
        if (!quality) return;

        expandedContent.innerHTML = `
            <div class="expanded-header">
                <div class="expanded-icon">
                    <i class="fas fa-${getIconForQuality(qualityId)}"></i>
                </div>
                <div class="expanded-title-group">
                    <h2 class="expanded-title">${quality.title}</h2>
                    <div class="expanded-intensity">
                        <div class="intensity-bar">
                            <div class="intensity-fill" style="width: ${quality.intensity}%"></div>
                        </div>
                        <span class="intensity-value">${quality.intensity}%</span>
                    </div>
                </div>
            </div>
            <div class="expanded-body">
                <p class="expanded-description">${quality.description}</p>
                <div class="expanded-detailed">
                    <h3 class="detailed-title">Подробнее</h3>
                    <p class="detailed-text">${quality.detailed}</p>
                </div>
                <div class="expanded-moment">
                    <i class="fas fa-clock"></i>
                    <span>${quality.moment}</span>
                </div>
                ${quality.connections.length > 0 ? `
                    <div class="expanded-connections">
                        <h3 class="connections-title">Связанные качества</h3>
                        <div class="connections-list">
                            ${quality.connections.map(connId => {
                                const conn = qualitiesData[connId];
                                return `
                                    <div class="connection-item" data-quality="${connId}">
                                        <i class="fas fa-${getIconForQuality(connId)}"></i>
                                        <span>${conn ? conn.title : connId}</span>
                                    </div>
                                `;
                            }).join('')}
                        </div>
                    </div>
                ` : ''}
            </div>
        `;

        // Обработчики для связанных качеств
        expandedContent.querySelectorAll('.connection-item').forEach(item => {
            item.addEventListener('click', function() {
                showExpanded(this.dataset.quality);
            });
        });

        qualityExpanded.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeExpanded() {
        qualityExpanded.classList.remove('active');
        document.body.style.overflow = '';
    }

    function highlightConnections(qualityId) {
        const quality = qualitiesData[qualityId];
        if (!quality || !quality.connections) return;

        qualityNodes.forEach(node => {
            if (quality.connections.includes(node.dataset.quality)) {
                node.classList.add('connected');
            }
        });
    }

    function clearHighlights() {
        qualityNodes.forEach(node => {
            node.classList.remove('connected');
        });
    }

    function getIconForQuality(qualityId) {
        const icons = {
            smile: 'smile-beam',
            intelligence: 'brain',
            soul: 'heart',
            uniqueness: 'star',
            eyes: 'eye',
            voice: 'microphone',
            humor: 'laugh',
            kindness: 'hands-helping',
            strength: 'shield-alt',
            creativity: 'palette',
            empathy: 'user-friends',
            grace: 'feather',
            wisdom: 'lightbulb',
            passion: 'fire',
            honesty: 'handshake'
        };
        return icons[qualityId] || 'star';
    }

    function initParticles() {
        const particleCount = 30;
        for (let i = 0; i < particleCount; i++) {
            const particle = document.createElement('div');
            particle.className = 'particle';
            particle.style.left = Math.random() * 100 + '%';
            particle.style.top = Math.random() * 100 + '%';
            particle.style.animationDelay = Math.random() * 5 + 's';
            particle.style.animationDuration = (Math.random() * 10 + 10) + 's';
            qualitiesParticles.appendChild(particle);
        }
    }

    function animateNodes() {
        qualityNodes.forEach((node, index) => {
            node.style.animationDelay = (index * 0.1) + 's';
        });
    }

    // Параллакс эффект при скролле
    let lastScrollY = 0;
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        const section = document.querySelector('.qualities-section');
        if (!section) return;

        const rect = section.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
            const parallaxOffset = (scrollY - lastScrollY) * 0.1;
            qualityNodes.forEach((node, index) => {
                const currentX = parseFloat(node.style.getPropertyValue('--x')) || 0;
                const currentY = parseFloat(node.style.getPropertyValue('--y')) || 0;
                const offset = Math.sin(index) * parallaxOffset;
                node.style.transform = `translate(${offset}px, ${offset * 0.5}px)`;
            });
        }
        lastScrollY = scrollY;
    });
});

