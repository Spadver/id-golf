import React, { useState, useEffect } from 'react';
import './App.css';
import './index.css';

// Импорт ассетов
import golfBall from './assets/golf-ball.png';
import logo from './assets/logo.png'; // Логотип для футера
import { trainers } from './trainersData';
import { news } from './newsData';
import { events } from './eventsData';
import { advantages } from './advantagesData'; 

function App() {
    // Состояния для модальных окон
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [isInfoOpen, setIsInfoOpen] = useState(false);
    const [isNewsModalOpen, setIsNewsModalOpen] = useState(false);
    
    // Активные данные для модалок
    const [activeTrainer, setActiveTrainer] = useState(null);
    const [activeNews, setActiveNews] = useState(null);
    const [formTitle, setFormTitle] = useState('Забронировать игру'); 

    // Состояния для слайд-шоу
    const [currentNewsIndex, setCurrentNewsIndex] = useState(0);
    const [currentEventIndex, setCurrentEventIndex] = useState(0);
    const [isVideoPlaying, setIsVideoPlaying] = useState(false); 

    // Эффект для автоматической смены слайдов
    useEffect(() => {
        if (isVideoPlaying) return;
        const timer = setInterval(() => {
            setCurrentNewsIndex((prev) => (prev + 1) % news.length);
            setCurrentEventIndex((prev) => (prev + 1) % events.length);
        }, 5000); 
        return () => clearInterval(timer);
    }, [isVideoPlaying]);

    // Обработчики
    const openTrainerInfo = (trainer) => {
        setActiveTrainer(trainer);
        setIsInfoOpen(true);
    };

    const openNewsDetail = (item) => {
        setActiveNews(item);
        setIsNewsModalOpen(true);
    };

    const handleBookTrainer = (trainerId) => {
        setFormTitle('Забронировать урок'); 
        setIsFormOpen(true);
        setIsInfoOpen(false);
    };

    const handleJoinEvent = () => {
        setFormTitle('Записаться на мероприятие'); 
        setIsFormOpen(true);
        setIsNewsModalOpen(false);
    };

    return (
        <div className="App">
            {/* === СЕКЦИЯ 1: HERO С ПАРАЛЛАКСОМ === */}
            <div className="hero">
                <div className="hero-overlay"></div>
                <div className="hero-content container">
                    <img src={golfBall} className="golf-ball" alt="Golf Ball" />
                    <h1>Крытый гольф-клуб в Лужниках</h1>
                    <p className="subtitle">Мы объединили легендарную локацию и технологии TrackMan 4, чтобы вы могли отрабатывать удары без поправки на погоду и пробки за МКАД</p>
                    <button 
                        className="trainer-btn" 
                        onClick={() => { setFormTitle('Забронировать игру'); setIsFormOpen(true); }}
                        style={{ marginTop: '45px', padding: '15px 45px', fontSize: '1.1rem', position: 'relative', zIndex: 2 }}
                    >
                        Забронировать игру
                    </button>
                </div>
            </div>

            {/* === СЕКЦИЯ: НАШИ ПРЕИМУЩЕСТВА === */}
            <section id="advantages" className="advantages container">
                <h2 className="section-title">Почему мы</h2>
                <div className="advantages-grid">
                    {advantages.map(adv => (
                        <div key={adv.id} className="advantage-card">
                            <img src={adv.icon} alt="" className="advantage-icon" />
                            <h3>{adv.title}</h3>
                            <p>{adv.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* === СЕКЦИЯ 2: НОВОСТИ === */}
            <section id="news" className="news-section container">
                <h2 className="section-title">Новости клуба</h2>
                <div className="slideshow-container">
                    <div className="slide active">
                        <div className="slide-media">
                            {news[currentNewsIndex].mediaType === 'video' ? (
                                <video 
                                    src={news[currentNewsIndex].source} 
                                    controls 
                                    onPlay={() => setIsVideoPlaying(true)} 
                                    onPause={() => setIsVideoPlaying(false)}
                                    onEnded={() => setIsVideoPlaying(false)}
                                />
                            ) : (
                                <img 
                                    src={news[currentNewsIndex].source} 
                                    alt="" 
                                    onClick={() => openNewsDetail(news[currentNewsIndex])}
                                    style={{ cursor: 'pointer' }}
                                />
                            )}
                        </div>
                        <div className="slide-content">
                            <span className="date">{news[currentNewsIndex].date}</span>
                            <h3 
                                onClick={() => openNewsDetail(news[currentNewsIndex])}
                                style={{ cursor: 'pointer' }}
                            >
                                {news[currentNewsIndex].title}
                            </h3>
                        </div>
                    </div>
                    <div className="dots">
                        {news.map((_, i) => (
                            <span 
                                key={`news-dot-${i}`} 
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

            {/* === СЕКЦИЯ 4: ПРОШЕДШИЕ МЕРОПРИЯТИЯ === */}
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
                                key={`event-dot-${i}`} 
                                className={`dot ${i === currentEventIndex ? 'active' : ''} ${isVideoPlaying ? 'paused' : ''}`} 
                                onClick={() => setCurrentEventIndex(i)}
                            ></span>
                        ))}
                    </div>
                </div>
            </section>

            {/* === ФУТЕР === */}
            <footer id="contacts" className="footer">
                <div className="container footer-grid">
                    <div className="footer-info">
                        <img src={logo} alt="In Door Golf Logo" className="footer-logo" />
                        <p className="footer-tagline">Гольф в самом сердце Лужников. Технологии TrackMan 4 и премиальный сервис 24/7.</p>
                        
                        <div className="contact-links">
                            <a href="tel:+79260926919" className="contact-item">
                                <span className="icon">📞</span> +7 (926) 092-69-19
                            </a>
                            <a href="mailto:info@indoorgolf.ru" className="contact-item">
                                <span className="icon">✉️</span> info@indoorgolf.ru
                            </a>
                            <a href="https://t.me/indoorgolf_msk" target="_blank" rel="noreferrer" className="contact-item">
                                <span className="icon">✈️</span> Написать в Telegram
                            </a>
                        </div>

                        <p className="footer-address">
                            📍 г. Москва, ул. Лужники, д.24 стр. 21<br/>
                            Дворец тенниса Лужники, блок С, 5 этаж
                        </p>
                    </div>

                    <div className="footer-map">
                        <iframe 
                            src="https://yandex.ru/map-widget/v1/?ll=37.553966%2C55.715507&z=17&mode=search&ol=geo&ouri=ymapsbm1%3A%2F%2Fgeo%2Fdata%2FCgg1MzAwNjU3MhI50KDQvtGB0YHQuNGPLCDQnNC-0YHQutCy0LAsINCb0YPQttC90LXRhtC60LDRjyDQvdCw0LHQtdGA0LXQttC90DRRjCwgMjTQodGC0YDRgNC-0LXQvdC40LUgMjEiCg2S8hhCFe9YX0I%3D" 
                            width="100%" 
                            height="380" 
                            frameBorder="0" 
                            allowFullScreen={true}
                            style={{ borderRadius: '20px', filter: 'invert(90%) hue-rotate(180deg) brightness(95%)' }}
                        ></iframe>
                    </div>
                </div>
                <div className="footer-bottom container">
                    <p>&copy; 2026 In Door Golf Moscow. Все права защищены.</p>
                </div>
            </footer>

            {/* МОДАЛЬНЫЕ ОКНА */}
            {isFormOpen && (
                <div className="modal-overlay" onClick={() => setIsFormOpen(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <button className="close-btn" onClick={() => setIsFormOpen(false)}>&times;</button>
                        <h2>{formTitle}</h2>
                        <form onSubmit={(e) => { e.preventDefault(); alert('Заявка отправлена!'); setIsFormOpen(false); }}>
                            <input type="text" placeholder="Ваше имя" required className="modal-input" />
                            <input type="tel" placeholder="Телефон" required className="modal-input" />
                            <button className="cta-button" type="submit" style={{width: '100%', marginTop: '10px'}}>Отправить</button>
                        </form>
                    </div>
                </div>
            )}

            {isNewsModalOpen && activeNews && (
                <div className="modal-overlay" onClick={() => setIsNewsModalOpen(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <button className="close-btn" onClick={() => setIsNewsModalOpen(false)}>&times;</button>
                        
                        <div className="modal-media-container">
                            {activeNews.mediaType === 'video' ? (
                                <video src={activeNews.source} controls />
                            ) : (
                                <img src={activeNews.source} alt="" />
                            )}
                        </div>
                        
                        <h2 style={{ marginTop: '10px', color: '#ff8c00' }}>{activeNews.title}</h2>
                        <div className="bio-text" style={{ textAlign: 'left', margin: '20px 0' }}>
                            <p>{activeNews.fullText}</p>
                        </div>
                        {activeNews.hasButton === 1 && (
                            <button className="cta-button" onClick={handleJoinEvent} style={{width: '100%'}}>
                                Принять участие
                            </button>
                        )}
                    </div>
                </div>
            )}

            {isInfoOpen && activeTrainer && (
                <div className="modal-overlay" onClick={() => setIsInfoOpen(false)}>
                    <div className="modal-content" onClick={e => e.stopPropagation()}>
                        <button className="close-btn" onClick={() => setIsInfoOpen(false)}>&times;</button>
                        <img src={activeTrainer.photo} alt="" className="large-trainer-photo" />
                        <h2>{activeTrainer.name}</h2>
                        <div className="bio-text" style={{ textAlign: 'left', margin: '20px 0', background: 'rgba(255,255,255,0.05)', padding: '15px', borderRadius: '10px' }}>
                            <p>{activeTrainer.bio}</p>
                        </div>
                        <button className="cta-button" onClick={() => handleBookTrainer(activeTrainer.id)} style={{width: '100%'}}>Записаться</button>
                    </div>
                </div>
            )}
        </div>
    );
}

export default App;