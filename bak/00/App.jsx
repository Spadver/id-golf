import React, { useState, useEffect } from 'react';
import './index.css';

import golfBall from './assets/golf-ball.png';
import logo from './assets/logo.png'; 
import { trainers } from './trainersData';
import { news } from './newsData';
import { events } from './eventsData';
import { advantages } from './advantagesData'; 

function App() {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isInfoOpen, setIsInfoOpen] = useState(false);
    const [isNewsModalOpen, setIsNewsModalOpen] = useState(false);
    const [activeTrainer, setActiveTrainer] = useState(null);
    const [activeNews, setActiveNews] = useState(null);
    const [formTitle, setFormTitle] = useState('Забронировать игру'); 
    
    const [currentNewsIndex, setCurrentNewsIndex] = useState(0);
    const [currentEventIndex, setCurrentEventIndex] = useState(0);
    const [isVideoPlaying, setIsVideoPlaying] = useState(false); 

    const scrollToSection = (id) => {
        const element = document.getElementById(id);
        if (element) { element.scrollIntoView({ behavior: 'smooth' }); }
    };

    useEffect(() => {
        if (isVideoPlaying) return;
        const timer = setInterval(() => {
            setCurrentNewsIndex((prev) => (prev + 1) % news.length);
            setCurrentEventIndex((prev) => (prev + 1) % events.length);
        }, 5000); 
        return () => clearInterval(timer);
    }, [isVideoPlaying]);

    const openTrainerInfo = (trainer) => { setActiveTrainer(trainer); setIsInfoOpen(true); };
    const openNewsDetail = (item) => { setActiveNews(item); setIsNewsModalOpen(true); };
    const handleBookTrainer = (trainerId) => { setFormTitle('Забронировать урок'); setIsFormOpen(true); setIsInfoOpen(false); };
    const handleJoinEvent = () => { setFormTitle('Записаться на мероприятие'); setIsFormOpen(true); setIsNewsModalOpen(false); };

    return (
        <div className="App">
            <div className="navbar-wrapper">
                <nav className="navbar-island">
                    <span className="nav-link" onClick={() => scrollToSection('advantages')}>О клубе</span>
                    <span className="nav-link" onClick={() => scrollToSection('news')}>Новости</span>
                    <span className="nav-link" onClick={() => scrollToSection('trainers')}>Тренеры</span>
                    <span className="nav-link" onClick={() => scrollToSection('contacts')}>Контакты</span>
                    <button className="nav-btn-small" onClick={() => { setFormTitle('Забронировать игру'); setIsFormOpen(true); }}>Играть</button>
                </nav>
            </div>

            <div className="hero" id="hero">
                <div className="hero-overlay"></div>
                <div className="hero-content container">
                    <img src={golfBall} className="golf-ball" alt="Golf Ball" />
                    <h1>Крытый гольф-клуб в Лужниках</h1>
                    <p className="subtitle">Мы объединили технологии TrackMan 4 и премиальный сервис.</p>
                    <button className="cta-button" onClick={() => { setFormTitle('Забронировать игру'); setIsFormOpen(true); }} style={{ marginTop: '50px' }}>Забронировать игру</button>
                </div>
            </div>

            <section id="advantages" className="advantages container">
                <h2 className="section-title">Почему мы</h2>
                <div className="advantages-grid">
                    {advantages.map(adv => (
                        <div key={adv.id} className="advantage-card">
                            <div className="advantage-icon-wrapper"><img src={adv.icon} alt="" className="advantage-icon" /></div>
                            <h3>{adv.title}</h3>
                            <p>{adv.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            <section id="news" className="news-section container">
                <h2 className="section-title">Новости клуба</h2>
                <div className="slideshow-container">
                    <div className="slide-media">
                        {news[currentNewsIndex].mediaType === 'video' ? 
                            <video src={news[currentNewsIndex].source} controls onPlay={() => setIsVideoPlaying(true)} onPause={() => setIsVideoPlaying(false)} onEnded={() => setIsVideoPlaying(false)} /> : 
                            <img src={news[currentNewsIndex].source} alt="" onClick={() => openNewsDetail(news[currentNewsIndex])} style={{ cursor: 'pointer' }} />
                        }
                    </div>
                </div>
                <div className="slide-info-bar">
                    <span className="slide-date">{news[currentNewsIndex].date}</span>
                    <h3 className="slide-title" onClick={() => openNewsDetail(news[currentNewsIndex])}>{news[currentNewsIndex].title}</h3>
                </div>
                <div className="dots">{news.map((_, i) => ( <span key={`news-dot-${i}`} className={`dot ${i === currentNewsIndex ? 'active' : ''}`} onClick={() => setCurrentNewsIndex(i)}></span> ))}</div>
            </section>

            <section id="trainers" className="trainers container">
                <h2 className="section-title">Наши тренеры</h2>
                <div className="trainers-grid">
                    {trainers.map(t => (
                        <div key={t.id} className="trainer-card">
                            <img src={t.photo} alt={t.name} className="trainer-photo" />
                            <h3 onClick={() => openTrainerInfo(t)} className="trainer-name-link">{t.name}</h3>
                            <p className="trainer-rank">{t.rank}</p>
                            <p style={{ color: '#ff8c00', fontWeight: 'bold', margin: '10px 0' }}>{t.price} ₽ / час</p>
                            <button className="trainer-btn" onClick={() => handleBookTrainer(t.id)}>Записаться</button>
                        </div>
                    ))}
                </div>
            </section>

            <section id="events" className="events-section container">
                <h2 className="section-title">Прошедшие мероприятия</h2>
                <div className="slideshow-container">
                    <div className="slide-media">
                        {events[currentEventIndex].mediaType === 'video' ? <video src={events[currentEventIndex].source} controls /> : <img src={events[currentEventIndex].source} alt="" />}
                    </div>
                </div>
                <div className="slide-info-bar">
                    <h3>{events[currentEventIndex].title}</h3>
                    <p style={{fontSize: '0.9rem', marginTop: '5px'}}>{events[currentEventIndex].description}</p>
                </div>
                <div className="dots">{events.map((_, i) => ( <span key={`event-dot-${i}`} className={`dot ${i === currentEventIndex ? 'active' : ''}`} onClick={() => setCurrentEventIndex(i)}></span> ))}</div>
            </section>

            <footer id="contacts" className="footer">
                <div className="container footer-flex">
                    <div className="footer-info">
                        <img src={logo} alt="Logo" className="footer-logo" />
                        <div className="contact-links">
                            <a href="tel:+79260926919" className="contact-item"><span>📞</span> +7 (926) 092-69-19</a>
                            <a href="mailto:info@indoorgolf.ru" className="contact-item"><span>✉️</span> info@indoorgolf.ru</a>
                            {/* Информационный канал */}
                            <a href="https://t.me/indoorgolf_msk" target="_blank" rel="noreferrer" className="contact-item"><span>✈️</span> Telegram Канал</a>
                            {/* Для связи */}
                            <a href="https://t.me/your_username" target="_blank" rel="noreferrer" className="contact-item"><span>💬</span> Связаться в Telegram</a>
                        </div>
                        <div className="footer-address">
                            📍 г. Москва, ул. Лужники, д.24 стр. 21, блок С, 5 этаж
                        </div>
                    </div>
                    <div className="footer-map-container">
                        <iframe src="https://yandex.ru/map-widget/v1/?ll=37.553900%2C55.717100&z=15&text=Дворец%20тенниса%20Лужники" frameBorder="0" className="yandex-map"></iframe>
                    </div>
                </div>
            </footer>

            {isFormOpen && (
                <div className="modal-overlay" onClick={() => setIsFormOpen(false)}>
                    <div className="modal-content modal-small" onClick={e => e.stopPropagation()}>
                        <button className="close-btn" onClick={() => setIsFormOpen(false)}>&times;</button>
                        <h2>{formTitle}</h2>
                        <form onSubmit={(e) => { e.preventDefault(); alert('Заявка отправлена!'); setIsFormOpen(false); }}>
                            <input type="text" placeholder="Ваше имя" required className="modal-input" />
                            <input type="tel" placeholder="Телефон" required className="modal-input" />
                            <button className="cta-button" type="submit" style={{ width: '100%', marginTop: '10px' }}>Записаться</button>
                        </form>
                    </div>
                </div>
            )}

            {isNewsModalOpen && activeNews && (
                <div className="modal-overlay" onClick={() => setIsNewsModalOpen(false)}>
                    <div className="modal-content modal-large" onClick={e => e.stopPropagation()}>
                        <button className="close-btn" onClick={() => setIsNewsModalOpen(false)}>&times;</button>
                        <div className="modal-media-container">{activeNews.mediaType === 'video' ? <video src={activeNews.source} controls /> : <img src={activeNews.source} alt="" />}</div>
                        <span style={{color: '#ff8c00', fontSize: '1rem', fontWeight: '700'}}>{activeNews.date}</span>
                        <h2 style={{marginTop: '10px'}}>{activeNews.title}</h2>
                        <p style={{ textAlign: 'left', margin: '20px 0' }}>{activeNews.fullText}</p>
                        {activeNews.hasButton === 1 && <button className="cta-button" onClick={handleJoinEvent}>Принять участие</button>}
                    </div>
                </div>
            )}

            {isInfoOpen && activeTrainer && (
                <div className="modal-overlay" onClick={() => setIsInfoOpen(false)}>
                    <div className="modal-content modal-large" onClick={e => e.stopPropagation()}>
                        <button className="close-btn" onClick={() => setIsInfoOpen(false)}>&times;</button>
                        <img src={activeTrainer.photo} alt="" style={{ width: '180px', height: '180px', borderRadius: '50%', border: '3px solid #ff8c00', objectFit: 'cover', margin: '0 auto 20px' }} />
                        <h2>{activeTrainer.name}</h2>
                        <p style={{ textAlign: 'left', margin: '20px 0' }}>{activeTrainer.bio}</p>
                        <button className="cta-button" onClick={() => handleBookTrainer(activeTrainer.id)}>Записаться</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;