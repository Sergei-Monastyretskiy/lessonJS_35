import React, { useState } from 'react';
import { toast, Bounce, Slide, Zoom, Flip } from 'react-toastify';
import {
    FaInfoCircle, FaCheckCircle, FaExclamationTriangle, FaTimesCircle,
    FaBell, FaGift, FaRocket, FaHeart, FaStar, FaCoffee
} from 'react-icons/fa';

/**
 * Компонент для демонстрації React Toastify
 * Показує різні типи сповіщень та їх налаштування
 */
const ToastifyDemo = () => {
    const [position, setPosition] = useState('top-right');
    const [autoClose, setAutoClose] = useState(3000);
    const [theme, setTheme] = useState('light');
    const [transition, setTransition] = useState('bounce');

    const transitions = {
        bounce: Bounce,
        slide: Slide,
        zoom: Zoom,
        flip: Flip
    };

    const showSuccessToast = () => {
        toast.success('✅ Операція виконана успішно!', {
            position,
            autoClose,
            theme,
            transition: transitions[transition],
        });
    };

    const showErrorToast = () => {
        toast.error('❌ Виникла помилка! Спробуйте ще раз.', {
            position,
            autoClose,
            theme,
            transition: transitions[transition],
        });
    };

    const showWarningToast = () => {
        toast.warning('⚠️ Увага! Це важлива інформація.', {
            position,
            autoClose,
            theme,
            transition: transitions[transition],
        });
    };

    const showInfoToast = () => {
        toast.info('ℹ️ Інформаційне повідомлення для користувача.', {
            position,
            autoClose,
            theme,
            transition: transitions[transition],
        });
    };

    const showCustomToast = () => {
        toast(
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FaRocket size={24} color="#f59e0b" />
                <div>
                    <strong>🚀 Кастомне сповіщення!</strong>
                    <p style={{ margin: '5px 0 0 0', fontSize: '14px' }}>
                        Ви можете створювати повністю власні сповіщення з React компонентами!
                    </p>
                </div>
            </div>,
            {
                position,
                autoClose,
                theme,
                transition: transitions[transition],
            }
        );
    };

    const showPromiseToast = () => {
        const myPromise = new Promise((resolve, reject) => {
            setTimeout(() => {
                Math.random() > 0.5 ? resolve() : reject();
            }, 3000);
        });

        toast.promise(
            myPromise,
            {
                pending: '⏳ Обробка запиту...',
                success: '✅ Запит виконано успішно!',
                error: '❌ Помилка при виконанні запиту'
            },
            {
                position,
                theme,
                transition: transitions[transition],
            }
        );
    };

    const showProgressToast = () => {
        toast.info('⏱️ Процес з прогрес-баром', {
            position,
            autoClose: 5000,
            theme,
            transition: transitions[transition],
            hideProgressBar: false,
        });
    };

    const showPersistentToast = () => {
        toast.info('📌 Це сповіщення не зникне автоматично', {
            position,
            autoClose: false,
            theme,
            transition: transitions[transition],
            closeButton: true,
        });
    };

    const showWithIcon = () => {
        toast.success(
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <FaHeart size={20} color="#ef4444" />
                <span>Дякуємо за вашу підтримку!</span>
            </div>,
            {
                position,
                autoClose,
                theme,
                transition: transitions[transition],
                icon: false,
            }
        );
    };

    const showMultipleToasts = () => {
        toast.success('📧 Перше повідомлення', { position, theme });
        setTimeout(() => {
            toast.info('📧 Друге повідомлення', { position, theme });
        }, 300);
        setTimeout(() => {
            toast.warning('📧 Третє повідомлення', { position, theme });
        }, 600);
    };

    const showOnClick = () => {
        const customId = 'custom-toast-id';

        toast.info(
            <div>
                <p>Натисніть на мене!</p>
                <button
                    onClick={() => {
                        toast.dismiss(customId);
                        toast.success('👆 Ви натиснули на toast!', { position, theme });
                    }}
                    style={{
                        marginTop: '10px',
                        padding: '5px 10px',
                        background: '#3b82f6',
                        color: 'white',
                        border: 'none',
                        borderRadius: '4px',
                        cursor: 'pointer'
                    }}
                >
                    Натисни мене
                </button>
            </div>,
            {
                toastId: customId,
                position,
                autoClose: false,
                theme,
                transition: transitions[transition],
            }
        );
    };

    const clearAllToasts = () => {
        toast.dismiss();
        toast.info('🧹 Всі сповіщення очищено', {
            position: 'bottom-center',
            autoClose: 2000,
        });
    };

    return (
        <div className="demo-section">
            <h2>🔔 Демонстрація React Toastify</h2>

            <div className="info-box">
                <p>
                    <strong>React Toastify</strong> - потужна бібліотека для створення красивих сповіщень (toast notifications).
                    Підтримує різні типи, позиції, анімації та повністю налаштовується.
                </p>
            </div>

            <div className="toast-controls">
                <div className="control-section">
                    <h3>⚙️ Налаштування</h3>

                    <div className="control-group">
                        <label>
                            Позиція:
                            <select value={position} onChange={(e) => setPosition(e.target.value)}>
                                <option value="top-left">Зверху зліва</option>
                                <option value="top-center">Зверху по центру</option>
                                <option value="top-right">Зверху справа</option>
                                <option value="bottom-left">Знизу зліва</option>
                                <option value="bottom-center">Знизу по центру</option>
                                <option value="bottom-right">Знизу справа</option>
                            </select>
                        </label>
                    </div>

                    <div className="control-group">
                        <label>
                            Тривалість: <strong>{autoClose}мс</strong>
                            <input
                                type="range"
                                min="1000"
                                max="10000"
                                step="500"
                                value={autoClose}
                                onChange={(e) => setAutoClose(Number(e.target.value))}
                            />
                        </label>
                    </div>

                    <div className="control-group">
                        <label>
                            Тема:
                            <select value={theme} onChange={(e) => setTheme(e.target.value)}>
                                <option value="light">Світла</option>
                                <option value="dark">Темна</option>
                                <option value="colored">Кольорова</option>
                            </select>
                        </label>
                    </div>

                    <div className="control-group">
                        <label>
                            Анімація:
                            <select value={transition} onChange={(e) => setTransition(e.target.value)}>
                                <option value="bounce">Bounce</option>
                                <option value="slide">Slide</option>
                                <option value="zoom">Zoom</option>
                                <option value="flip">Flip</option>
                            </select>
                        </label>
                    </div>
                </div>

                <div className="toast-types">
                    <h3>📋 Типи сповіщень</h3>
                    <div className="button-grid">
                        <button onClick={showSuccessToast} className="toast-btn success">
                            <FaCheckCircle /> Успіх
                        </button>
                        <button onClick={showErrorToast} className="toast-btn error">
                            <FaTimesCircle /> Помилка
                        </button>
                        <button onClick={showWarningToast} className="toast-btn warning">
                            <FaExclamationTriangle /> Попередження
                        </button>
                        <button onClick={showInfoToast} className="toast-btn info">
                            <FaInfoCircle /> Інформація
                        </button>
                    </div>
                </div>

                <div className="toast-advanced">
                    <h3>🎨 Спеціальні варіанти</h3>
                    <div className="button-grid">
                        <button onClick={showCustomToast} className="toast-btn custom">
                            <FaRocket /> Кастомний
                        </button>
                        <button onClick={showPromiseToast} className="toast-btn promise">
                            ⏳ Promise Toast
                        </button>
                        <button onClick={showProgressToast} className="toast-btn progress">
                            📊 З прогресом
                        </button>
                        <button onClick={showPersistentToast} className="toast-btn persistent">
                            📌 Постійний
                        </button>
                        <button onClick={showWithIcon} className="toast-btn icon">
                            <FaHeart /> З іконкою
                        </button>
                        <button onClick={showMultipleToasts} className="toast-btn multiple">
                            📧 Множинні
                        </button>
                        <button onClick={showOnClick} className="toast-btn interactive">
                            👆 Інтерактивний
                        </button>
                        <button onClick={clearAllToasts} className="toast-btn clear">
                            🧹 Очистити всі
                        </button>
                    </div>
                </div>
            </div>

            <div className="explanation-box">
                <h4>💡 Переваги React Toastify:</h4>
                <ul>
                    <li>✅ Легка в використанні та налаштуванні</li>
                    <li>✅ Підтримка різних типів сповіщень</li>
                    <li>✅ Гнучкі позиції та анімації</li>
                    <li>✅ Promise-based сповіщення для асинхронних операцій</li>
                    <li>✅ Можливість створення кастомних сповіщень</li>
                    <li>✅ Підтримка темної теми</li>
                    <li>✅ Прогрес-бари та автоматичне закриття</li>
                </ul>

                <h4>🎯 Практичне використання:</h4>
                <ul>
                    <li>📝 Підтвердження дій користувача</li>
                    <li>⚠️ Попередження про помилки</li>
                    <li>✅ Успішні операції (збереження, відправка)</li>
                    <li>ℹ️ Інформаційні повідомлення</li>
                    <li>⏳ Відстеження асинхронних операцій</li>
                </ul>
            </div>
        </div>
    );
};

export default ToastifyDemo;
