import React, { useState, useEffect } from 'react';
import './App.css';
import './index.css';

import golfBall from './assets/golf-ball.png';
import { trainers } from './trainersData';
import { news } from './newsData';
import { events } from './eventsData';

function App() {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isInfoOpen, setIsInfoOpen] = useState(false);
    const [selectedService, setSelectedService] = useState('');
    const [activeTrainer, setActiveTrainer] = useState(null);

    const [currentNewsIndex, setCurrentNewsIndex] = useState(0);
    const [currentEventIndex, setCurrentEventIndex] = useState(0);
    const [isVideoPlaying, setIsVideoPlaying] = useState(false); 

    useEffect(() => {
        if (isVideoPlaying) return;
        const timer = setInterval(() => {
            setCurrentNewsIndex((prev) => (prev + 1) % 5);
            setCurrentEventIndex((prev) => (prev + 1) % 5);
        }, 5000); 
        return () => clearInterval(timer);
    }, [isVideoPlaying]);

    const openTrainerInfo = (trainer) => {
        setActiveTrainer(trainer);
        setIsInfoOpen(true);
    };

    const handleBookTrainer = (trainerId) => {
        const trainer = trainers.find(t => t.id === trainerId);
        setSelectedService('coach');
        setActiveTrainer(trainer);
        setIsFormOpen(true);
    };

    return (
        <div className="App">
            
            {/* === СЕКЦИЯ 1: HERO (ИСПРАВЛЕНО ЦЕНТРИРОВАНИЕ) === */}
            <div className="hero">
                <div className="hero-content">
                    <img src={golfBall} className="golf-ball" alt="Golf Ball" />
                    <h1>In Door Golf Moscow</h1>
                    <p className="subtitle">Premium Indoor Golf Experience</p>
                    <button 
                        className="cta-button" 
                        onClick={() => { console.log('Booking open'); setIsFormOpen(true); }}
                        style={{ position: 'relative', zIndex: 10 }}
                    >
                        Забронировать игру
                    </button>
                </div>
            </div>

            {/* === СЕКЦИЯ 2: НОВОСТИ === */}
            <section className="news-section container">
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
                   {/* Пример для Новостей (в Мероприятиях сделайте аналогично) */}
<div className="dots">
    {news.slice(0, 5).map((_, i) => (
        <span 
            key={`${i}-${currentNewsIndex}`} // Уникальный ключ перезапускает анимацию
            className={`dot ${i === currentNewsIndex ? 'active' : ''} ${isVideoPlaying ? 'paused' : ''}`} 
            onClick={() => setCurrentNewsIndex(i)}
        ></span>
    ))}
</div>
                </div>
            </section>

            {/* === СЕКЦИЯ 3: ТРЕНЕРЫ (ИСПРАВЛЕНЫ КНОПКИ) === */}
            <section className="trainers container">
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
                            <button 
                                className="trainer-btn" 
                                onClick={() => handleBookTrainer(t.id)}
                                style={{ position: 'relative', zIndex: 5 }}
                            >
                                Записаться
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            {/* === СЕКЦИЯ 4: МЕРОПРИЯТИЯ === */}
            <section className="events-section container">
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
                   {/* Пример для Новостей (в Мероприятиях сделайте аналогично) */}
<div className="dots">
    {events.map((_, i) => (
        <span 
            key={`event-${i}-${currentEventIndex}`} // Используем ключ событий
            className={`dot ${i === currentEventIndex ? 'active' : ''} ${isVideoPlaying ? 'paused' : ''}`} 
            onClick={() => setCurrentEventIndex(i)} // Меняем индекс мероприятий
        ></span>
    ))}
</div>
                </div>
            </section>

            {/* === СЕКЦИЯ 5: О КЛУБЕ === */}
            <section className="about container">
                <h2 className="section-title">О клубе</h2>
                <p style={{textAlign: 'center'}}>Современный симулятор и лучшие тренеры Москвы.</p>
            </section>

            {/* === МОДАЛЬНОЕ ОКНО ЗАКАЗА (ДОБАВЛЕНО) === */}
            {isFormOpen && (
                <div className="modal-overlay" onClick={() => setIsFormOpen(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <button className="close-btn" onClick={() => setIsFormOpen(false)}>&times;</button>
                        <h2>Забронировать время</h2>
                        <form onSubmit={(e) => { e.preventDefault(); alert('Заявка отправлена!'); setIsFormOpen(false); }}>
                            <input type="text" placeholder="Ваше имя" required style={{display: 'block', width: '100%', margin: '10px 0', padding: '10px'}} />
                            <input type="tel" placeholder="Телефон" required style={{display: 'block', width: '100%', margin: '10px 0', padding: '10px'}} />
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
                        <div className="bio-text"><p>{activeTrainer.bio}</p></div>
                        <button className="cta-button" onClick={() => handleBookTrainer(activeTrainer.id)}>Записаться</button>
                    </div>
                </div>
            )}
        </div>
    );
}
export default App;