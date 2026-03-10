import React, { useState, useEffect } from 'react';
import './App.css';
import './index.css';

import golfBall from './assets/golf-ball.png';
import heroBg from './assets/hero-bg.jpg'; // Ваше фоновое фото
import { trainers } from './trainersData';
import { news } from './newsData';
import { events } from './eventsData';

function App() {
    // 1. СОСТОЯНИЯ (STATES)
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isInfoOpen, setIsInfoOpen] = useState(false);
    const [activeTrainer, setActiveTrainer] = useState(null);
    const [selectedService, setSelectedService] = useState('');

    const [scrolled, setScrolled] = useState(false);
    const [currentNewsIndex, setCurrentNewsIndex] = useState(0);
    const [currentEventIndex, setCurrentEventIndex] = useState(0);
    const [isVideoPlaying, setIsVideoPlaying] = useState(false); 

    // 2. ЭФФЕКТЫ (EFFECTS)

    // Фикс: Всегда открывать страницу сверху при обновлении
   useEffect(() => {
    // 1. Пытаемся отключить системное восстановление скролла браузером
    if ('scrollRestoration' in window.history) {
        window.history.scrollRestoration = 'manual';
    }

    // 2. Мгновенная прокрутка вверх
    window.scrollTo(0, 0);

    // 3. Резервный вариант: небольшая задержка, чтобы сработать после полной отрисовки
    const timeout = setTimeout(() => {
        window.scrollTo({
            top: 0,
            left: 0,
            behavior: 'instant' // Используем instant, чтобы не было видно рывка
        });
    }, 100);

    return () => clearTimeout(timeout);
}, []);

    // Эффект для изменения стиля навбара при скролле
    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Эффект автоматической смены слайдов
    useEffect(() => {
        if (isVideoPlaying) return;
        const timer = setInterval(() => {
            setCurrentNewsIndex((prev) => (prev + 1) % news.length);
            setCurrentEventIndex((prev) => (prev + 1) % events.length);
        }, 5000); 
        return () => clearInterval(timer);
    }, [isVideoPlaying]);

    // 3. ОБРАБОТЧИКИ (HANDLERS)
    const openTrainerInfo = (trainer) => {
        setActiveTrainer(trainer);
        setIsInfoOpen(true);
    };

    const handleBookTrainer = (trainerId) => {
        const trainer = trainers.find(t => t.id === trainerId);
        setSelectedService('coach');
        setActiveTrainer(trainer);
        setIsFormOpen(true);
        setIsInfoOpen(false);
    };

    return (
        <div className="App">
            
            {/* === НАВБАР: FLOATING ISLAND === */}
            <nav className={`navbar-island ${scrolled ? 'scrolled' : ''}`}>
                <div className="nav-container">
                    <div className="nav-logo">
                        <span className="logo-icon">◎</span>
                        <span className="logo-text">IN DOOR GOLF</span>
                    </div>
                    
                    <ul className="nav-links">
                        <li><a href="#news">Новости</a></li>
                        <li><a href="#trainers">Тренеры</a></li>
                        <li><a href="#events">События</a></li>
                        <li><a href="#about">О клубе</a></li>
                    </ul>

                    <button className="nav-cta" onClick={() => setIsFormOpen(true)}>
                        Book Session
                    </button>
                </div>
            </nav>

            {/* === СЕКЦИЯ 1: HERO С ФОНОМ И ПАРАЛЛАКСОМ === */}
            <div className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
                <div className="hero-overlay"></div>
                <div className="hero-content">
                    <img src={golfBall} className="golf-ball" alt="Golf Ball" />
                    <h1>In Door Golf Moscow</h1>
                    <p className="subtitle">Premium Indoor Golf Experience</p>
                    <button className="cta-button" onClick={() => setIsFormOpen(true)}>
                        Забронировать игру
                    </button>
                </div>
            </div>

            {/* === СЕКЦИЯ 2: НОВОСТИ === */}
            <section id="news" className="news-section container">
                <h2 className="section-title">Новости клуба</h2>
                <div className="slideshow-container">
                    <div className="slide active">
                        <div className="slide-media">
                            <img src={news[currentNewsIndex].image} alt="" />
                        </div>
                        <div className="slide-content">
                            <span className="date">{news[currentNewsIndex].date}</span>
                            <h3>{news[currentNewsIndex].title}</h3>
                            <p>{news[currentNewsIndex].text}</p>
                        </div>
                    </div>
                    <div className="dots">
                        {news.map((_, i) => (
                            <span 
                                key={`news-${i}-${currentNewsIndex}`} 
                                className={`dot ${i === currentNewsIndex ? 'active' : ''} ${isVideoPlaying ? 'paused' : ''}`} 
                                onClick={() => setCurrentNewsIndex(i)}
                            ></span>
                        ))}
                    </div>
                </div>
            </section>

            {/* === СЕКЦИЯ 3: ТРЕНЕРЫ === */}
            <section id="trainers" className="trainers container">
                <h2 className="section-title">Наши тренеры</h2>
                <div className="trainers-grid">
                    {trainers.map(t => (
                        <div key={t.id} className="trainer-card">
                            <img src={t.photo} alt={t.name} className="trainer-photo" />
                            <h3 onClick={() => openTrainerInfo(t)} className="trainer-name-link">
                                {t.name}
                            </h3>
                            <p className="rank">{t.rank}</p>
                            <p className="price-tag">{t.price} ₽ / час</p>
                            <button className="trainer-btn" onClick={() => handleBookTrainer(t.id)}>
                                Записаться
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* === СЕКЦИЯ 4: МЕРОПРИЯТИЯ === */}
            <section id="events" className="events-section container">
                <h2 className="section-title">Прошедшие мероприятия</h2>
                <div className="slideshow-container">
                    <div className="slide active">
                        <div className="slide-media">
                            {events[currentEventIndex].mediaType === 'video' ? (
                                <video 
                                    src={events[currentEventIndex].source} 
                                    controls 
                                    onPlay={() => setIsVideoPlaying(true)} 
                                    onPause={() => setIsVideoPlaying(false)}
                                    onEnded={() => setIsVideoPlaying(false)}
                                />
                            ) : (
                                <img src={events[currentEventIndex].source} alt="" />
                            )}
                        </div>
                        <div className="slide-content">
                            <h3>{events[currentEventIndex].title}</h3>
                            <p>{events[currentEventIndex].description}</p>
                        </div>
                    </div>
                    <div className="dots">
                        {events.map((_, i) => (
                            <span 
                                key={`event-${i}-${currentEventIndex}`} 
                                className={`dot ${i === currentEventIndex ? 'active' : ''} ${isVideoPlaying ? 'paused' : ''}`} 
                                onClick={() => setCurrentEventIndex(i)}
                            ></span>
                        ))}
                    </div>
                </div>
            </section>

            {/* === СЕКЦИЯ 5: О КЛУБЕ === */}
            <section id="about" className="about container">
                <h2 className="section-title">О клубе</h2>
                <p style={{ textAlign: 'center' }}>Современный симулятор и лучшие тренеры Москвы.</p>
            </section>

            {/* === МОДАЛЬНОЕ ОКНО БРОНИРОВАНИЯ === */}
            {isFormOpen && (
                <div className="modal-overlay" onClick={() => setIsFormOpen(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <button className="close-btn" onClick={() => setIsFormOpen(false)}>&times;</button>
                        <h2>Забронировать время</h2>
                        <form onSubmit={(e) => { e.preventDefault(); alert('Заявка отправлена!'); setIsFormOpen(false); }}>
                            <input type="text" placeholder="Ваше имя" required style={{display: 'block', width: '100%', margin: '15px 0', padding: '10px'}} />
                            <input type="tel" placeholder="Телефон" required style={{display: 'block', width: '100%', margin: '15px 0', padding: '10px'}} />
                            <button className="cta-button" type="submit">Отправить</button>
                        </form>
                    </div>
                </div>
            )}

            {/* === МОДАЛЬНОЕ ОКНО ТРЕНЕРА === */}
            {isInfoOpen && activeTrainer && (
                <div className="modal-overlay" onClick={() => setIsInfoOpen(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <button className="close-btn" onClick={() => setIsInfoOpen(false)}>&times;</button>
                        <img src={activeTrainer.photo} alt="" className="large-trainer-photo" />
                        <h2>{activeTrainer.name}</h2>
                        <div className="bio-text" style={{textAlign: 'left', margin: '20px 0', background: 'rgba(255,255,255,0.05)', padding: '15px', borderRadius: '10px'}}>
                            <p>{activeTrainer.bio}</p>
                        </div>
                        <button className="cta-button" onClick={() => handleBookTrainer(activeTrainer.id)}>Записаться</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;