import React, { useState, useRef } from 'react';
import { useIdleTimer } from 'react-idle-timer';
import { toast } from 'react-toastify';
import { FaClock, FaUserClock, FaCheckCircle, FaTimesCircle } from 'react-icons/fa';

/**
 * Компонент для демонстрації React Idle Timer
 * Відстежує активність користувача та показує повідомлення при неактивності
 */
const IdleTimerDemo = () => {
    const [isIdle, setIsIdle] = useState(false);
    const [remaining, setRemaining] = useState(0);
    const [elapsed, setElapsed] = useState(0);
    const [lastActive, setLastActive] = useState(new Date());
    const [events, setEvents] = useState([]);
    const intervalRef = useRef(null);

    const onIdle = () => {
        setIsIdle(true);
        toast.warning('⏰ Ви неактивні! Зареєстровано період бездіяльності.', {
            position: 'top-center',
            autoClose: 5000,
        });
        addEvent('Користувач став неактивним');
    };

    const onActive = () => {
        setIsIdle(false);
        toast.info('✅ Ви знову активні!', {
            position: 'top-center',
            autoClose: 3000,
        });
        addEvent('Користувач став активним');
        setLastActive(new Date());
    };

    const onAction = () => {
        setLastActive(new Date());
    };

    const addEvent = (description) => {
        const newEvent = {
            id: Date.now(),
            time: new Date().toLocaleTimeString('uk-UA'),
            description
        };
        setEvents(prev => [newEvent, ...prev].slice(0, 10));
    };

    const { getRemainingTime, getElapsedTime, reset, pause, resume, isPrompted } = useIdleTimer({
        onIdle,
        onActive,
        onAction,
        timeout: 10000, // 10 секунд неактивності
        promptBeforeIdle: 3000, // попередження за 3 секунди
        throttle: 500
    });

    // Оновлення таймерів кожні 100мс
    React.useEffect(() => {
        intervalRef.current = setInterval(() => {
            setRemaining(Math.ceil(getRemainingTime() / 1000));
            setElapsed(Math.ceil(getElapsedTime() / 1000));
        }, 100);

        return () => {
            clearInterval(intervalRef.current);
        };
    }, [getRemainingTime, getElapsedTime]);

    const handleReset = () => {
        reset();
        toast.success('🔄 Таймер скинуто!', {
            position: 'bottom-right',
            autoClose: 2000,
        });
        addEvent('Таймер скинуто вручну');
    };

    const handleTestIdle = () => {
        toast.info('🧪 Симуляція неактивності...', {
            position: 'bottom-right',
            autoClose: 2000,
        });
        setIsIdle(true);
        addEvent('Симуляція неактивності');
    };

    return (
        <div className="demo-section">
            <h2>⏱️ Демонстрація React Idle Timer</h2>

            <div className="info-box">
                <p>
                    <strong>React Idle Timer</strong> відстежує активність користувача на сторінці.
                    Корисно для:
                </p>
                <ul>
                    <li>🔐 Автоматичний вихід з системи при неактивності</li>
                    <li>💾 Збереження даних при простої</li>
                    <li>📊 Аналітика часу активності користувача</li>
                    <li>⚡ Оптимізація ресурсів при неактивності</li>
                </ul>
            </div>

            <div className="idle-status-card">
                <div className={`status-indicator ${isIdle ? 'idle' : 'active'}`}>
                    {isIdle ? (
                        <>
                            <FaTimesCircle size={48} />
                            <h3>Неактивний</h3>
                        </>
                    ) : (
                        <>
                            <FaCheckCircle size={48} />
                            <h3>Активний</h3>
                        </>
                    )}
                </div>

                <div className="timer-stats">
                    <div className="stat-item">
                        <FaClock size={24} />
                        <div>
                            <p className="stat-label">До неактивності:</p>
                            <p className="stat-value">{remaining} сек</p>
                        </div>
                    </div>

                    <div className="stat-item">
                        <FaUserClock size={24} />
                        <div>
                            <p className="stat-label">Час з початку:</p>
                            <p className="stat-value">{elapsed} сек</p>
                        </div>
                    </div>

                    <div className="stat-item">
                        <FaClock size={24} />
                        <div>
                            <p className="stat-label">Остання активність:</p>
                            <p className="stat-value">{lastActive.toLocaleTimeString('uk-UA')}</p>
                        </div>
                    </div>
                </div>

                {isPrompted() && (
                    <div className="warning-banner">
                        ⚠️ Попередження: Незабаром ви будете позначені як неактивний!
                    </div>
                )}
            </div>

            <div className="controls">
                <button onClick={handleReset} className="action-button">
                    🔄 Скинути таймер
                </button>
                <button onClick={pause} className="action-button">
                    ⏸️ Призупинити
                </button>
                <button onClick={resume} className="action-button">
                    ▶️ Продовжити
                </button>
                <button onClick={handleTestIdle} className="action-button warning">
                    🧪 Тест неактивності
                </button>
            </div>

            <div className="events-log">
                <h3>📝 Журнал подій:</h3>
                {events.length === 0 ? (
                    <p className="no-events">Поки що немає подій...</p>
                ) : (
                    <ul>
                        {events.map(event => (
                            <li key={event.id}>
                                <span className="event-time">{event.time}</span>
                                <span className="event-description">{event.description}</span>
                            </li>
                        ))}
                    </ul>
                )}
            </div>

            <div className="explanation-box">
                <h4>💡 Як це працює:</h4>
                <p>
                    Таймер встановлений на <strong>10 секунд</strong> неактивності.
                    Попередження з'являється за <strong>3 секунди</strong> до неактивності.
                </p>
                <p>
                    <strong>Спробуйте:</strong> Не рухайте мишкою і не натискайте клавіші протягом 10 секунд,
                    щоб побачити, як спрацює таймер неактивності.
                </p>
            </div>
        </div>
    );
};

export default IdleTimerDemo;
