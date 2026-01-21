import React, { useState, useMemo } from 'react';
import { toast } from 'react-toastify';
import {
    FaHome, FaUser, FaCog, FaHeart, FaStar, FaShoppingCart,
    FaBell, FaEnvelope, FaSearch, FaCamera, FaMusic, FaVideo,
    FaBookmark, FaDownload, FaUpload, FaTrash, FaEdit, FaPlus,
    FaMinus, FaCheck, FaTimes, FaArrowRight, FaArrowLeft,
    FaThumbsUp, FaThumbsDown, FaShare, FaComment, FaGithub,
    FaTwitter, FaFacebook, FaInstagram, FaLinkedin, FaYoutube
} from 'react-icons/fa';
import {
    MdDashboard, MdNotifications, MdSettings, MdFavorite,
    MdShoppingCart, MdEmail, MdPhone, MdLocationOn
} from 'react-icons/md';
import {
    AiFillRocket, AiFillFire, AiFillThunderbolt, AiFillStar
} from 'react-icons/ai';
import {
    BiHappyBeaming, BiCool, BiAngry, BiSad
} from 'react-icons/bi';

/**
 * Компонент для демонстрації React Icons
 * Показує різні іконки та їх використання
 */
const IconsShowcase = () => {
    const [selectedCategory, setSelectedCategory] = useState('actions');
    const [iconSize, setIconSize] = useState(32);
    const [iconColor, setIconColor] = useState('#3b82f6');
    const [favorites, setFavorites] = useState([]);

    const iconCategories = useMemo(() => ({
        actions: {
            title: '⚡ Дії',
            icons: [
                { icon: <FaPlus />, name: 'Додати', id: 'plus' },
                { icon: <FaMinus />, name: 'Видалити', id: 'minus' },
                { icon: <FaEdit />, name: 'Редагувати', id: 'edit' },
                { icon: <FaTrash />, name: 'Кошик', id: 'trash' },
                { icon: <FaCheck />, name: 'Підтвердити', id: 'check' },
                { icon: <FaTimes />, name: 'Скасувати', id: 'times' },
                { icon: <FaDownload />, name: 'Завантажити', id: 'download' },
                { icon: <FaUpload />, name: 'Вивантажити', id: 'upload' }
            ]
        },
        navigation: {
            title: '🧭 Навігація',
            icons: [
                { icon: <FaHome />, name: 'Головна', id: 'home' },
                { icon: <FaUser />, name: 'Профіль', id: 'user' },
                { icon: <FaCog />, name: 'Налаштування', id: 'settings' },
                { icon: <MdDashboard />, name: 'Панель', id: 'dashboard' },
                { icon: <FaArrowRight />, name: 'Вперед', id: 'arrow-right' },
                { icon: <FaArrowLeft />, name: 'Назад', id: 'arrow-left' },
                { icon: <FaSearch />, name: 'Пошук', id: 'search' }
            ]
        },
        social: {
            title: '📱 Соціальні мережі',
            icons: [
                { icon: <FaGithub />, name: 'GitHub', id: 'github' },
                { icon: <FaTwitter />, name: 'Twitter', id: 'twitter' },
                { icon: <FaFacebook />, name: 'Facebook', id: 'facebook' },
                { icon: <FaInstagram />, name: 'Instagram', id: 'instagram' },
                { icon: <FaLinkedin />, name: 'LinkedIn', id: 'linkedin' },
                { icon: <FaYoutube />, name: 'YouTube', id: 'youtube' }
            ]
        },
        communication: {
            title: '💬 Комунікація',
            icons: [
                { icon: <FaEnvelope />, name: 'Пошта', id: 'envelope' },
                { icon: <MdEmail />, name: 'Email', id: 'email' },
                { icon: <FaBell />, name: 'Сповіщення', id: 'bell' },
                { icon: <MdNotifications />, name: 'Нотифікації', id: 'notifications' },
                { icon: <FaComment />, name: 'Коментар', id: 'comment' },
                { icon: <FaShare />, name: 'Поділитись', id: 'share' },
                { icon: <MdPhone />, name: 'Телефон', id: 'phone' }
            ]
        },
        media: {
            title: '🎬 Медіа',
            icons: [
                { icon: <FaCamera />, name: 'Камера', id: 'camera' },
                { icon: <FaMusic />, name: 'Музика', id: 'music' },
                { icon: <FaVideo />, name: 'Відео', id: 'video' },
                { icon: <FaBookmark />, name: 'Закладка', id: 'bookmark' }
            ]
        },
        reactions: {
            title: '👍 Реакції',
            icons: [
                { icon: <FaHeart />, name: 'Серце', id: 'heart' },
                { icon: <FaStar />, name: 'Зірка', id: 'star' },
                { icon: <FaThumbsUp />, name: 'Подобається', id: 'thumbs-up' },
                { icon: <FaThumbsDown />, name: 'Не подобається', id: 'thumbs-down' },
                { icon: <BiHappyBeaming />, name: 'Щасливий', id: 'happy' },
                { icon: <BiCool />, name: 'Крутий', id: 'cool' },
                { icon: <BiAngry />, name: 'Злий', id: 'angry' },
                { icon: <BiSad />, name: 'Сумний', id: 'sad' }
            ]
        },
        special: {
            title: '✨ Спеціальні',
            icons: [
                { icon: <AiFillRocket />, name: 'Ракета', id: 'rocket' },
                { icon: <AiFillFire />, name: 'Вогонь', id: 'fire' },
                { icon: <AiFillThunderbolt />, name: 'Блискавка', id: 'thunderbolt' },
                { icon: <AiFillStar />, name: 'Зірка', id: 'star-filled' }
            ]
        }
    }), []);

    const handleIconClick = (iconName, iconId) => {
        toast.success(`🎨 Ви обрали: ${iconName}`, {
            position: 'bottom-right',
            autoClose: 2000,
        });
    };

    const toggleFavorite = (iconId) => {
        setFavorites(prev => {
            if (prev.includes(iconId)) {
                toast.info('💔 Видалено з улюблених', {
                    position: 'bottom-left',
                    autoClose: 1500,
                });
                return prev.filter(id => id !== iconId);
            } else {
                toast.success('❤️ Додано до улюблених!', {
                    position: 'bottom-left',
                    autoClose: 1500,
                });
                return [...prev, iconId];
            }
        });
    };

    return (
        <div className="demo-section">
            <h2>🎨 Демонстрація React Icons</h2>

            <div className="info-box">
                <p>
                    <strong>React Icons</strong> надає доступ до популярних наборів іконок:
                    Font Awesome (Fa), Material Design (Md), Ant Design (Ai), Bootstrap Icons (Bi) та багато інших.
                </p>
            </div>

            <div className="icon-controls">
                <div className="control-group">
                    <label>
                        Розмір: <strong>{iconSize}px</strong>
                        <input
                            type="range"
                            min="16"
                            max="64"
                            value={iconSize}
                            onChange={(e) => setIconSize(Number(e.target.value))}
                        />
                    </label>
                </div>

                <div className="control-group">
                    <label>
                        Колір:
                        <input
                            type="color"
                            value={iconColor}
                            onChange={(e) => setIconColor(e.target.value)}
                        />
                    </label>
                </div>
            </div>

            <div className="category-tabs">
                {Object.entries(iconCategories).map(([key, category]) => (
                    <button
                        key={key}
                        className={`tab ${selectedCategory === key ? 'active' : ''}`}
                        onClick={() => setSelectedCategory(key)}
                    >
                        {category.title}
                    </button>
                ))}
            </div>

            <div className="icons-grid">
                {iconCategories[selectedCategory].icons.map((item) => (
                    <div
                        key={item.id}
                        className={`icon-card ${favorites.includes(item.id) ? 'favorite' : ''}`}
                        onClick={() => handleIconClick(item.name, item.id)}
                    >
                        <div
                            className="icon-display"
                            style={{ fontSize: iconSize, color: iconColor }}
                        >
                            {item.icon}
                        </div>
                        <p className="icon-name">{item.name}</p>
                        <button
                            className="favorite-btn"
                            onClick={(e) => {
                                e.stopPropagation();
                                toggleFavorite(item.id);
                            }}
                        >
                            {favorites.includes(item.id) ? <FaHeart /> : <FaHeart style={{ opacity: 0.3 }} />}
                        </button>
                    </div>
                ))}
            </div>

            {favorites.length > 0 && (
                <div className="favorites-section">
                    <h3>❤️ Улюблені іконки ({favorites.length})</h3>
                    <div className="favorites-list">
                        {favorites.map(favId => {
                            const allIcons = Object.values(iconCategories).flatMap(cat => cat.icons);
                            const icon = allIcons.find(i => i.id === favId);
                            return icon ? (
                                <div key={favId} className="favorite-item">
                                    <span style={{ fontSize: 24, color: iconColor }}>{icon.icon}</span>
                                    <span>{icon.name}</span>
                                </div>
                            ) : null;
                        })}
                    </div>
                </div>
            )}

            <div className="explanation-box">
                <h4>💡 Переваги React Icons:</h4>
                <ul>
                    <li>✅ Велика колекція іконок з різних наборів</li>
                    <li>✅ Легке налаштування розміру і кольору</li>
                    <li>✅ Оптимізовано для React</li>
                    <li>✅ Tree-shaking для мінімального розміру бандла</li>
                    <li>✅ Використовуються як звичайні React компоненти</li>
                </ul>
            </div>
        </div>
    );
};

export default IconsShowcase;
