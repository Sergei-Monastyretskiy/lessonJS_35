import { useState, useMemo } from 'react';

/**
 * Компонент для демонстрації useMemo
 * Показує різницю між мемоізованими та немемоізованими обчисленнями
 */
const UseMemoDemo = () => {
    const [count, setCount] = useState(0);
    const [items, setItems] = useState([]);
    const [filter, setFilter] = useState('');

    // Лічильник рендерів компонента
    const renderCount = useMemo(() => {
        const renders = { count: 0 };
        return renders;
    }, []);
    renderCount.count++;

    // Додавання нового товару
    const addItem = () => {
        const newItem = {
            id: Date.now(),
            name: `Товар ${items.length + 1}`,
            price: Math.floor(Math.random() * 1000) + 100,
            category: ['Електроніка', 'Одяг', 'Їжа', 'Книги'][Math.floor(Math.random() * 4)]
        };
        setItems([...items, newItem]);
    };

    // Складне обчислення (симуляція важкої операції)
    // БЕЗ мемоізації - виконується при кожному рендері
    const expensiveCalculationWithoutMemo = () => {
        console.log('🔴 Виконується дороге обчислення БЕЗ мемоізації...');
        let result = 0;
        for (let i = 0; i < 100000000; i++) {
            result += i;
        }
        return result;
    };

    // З мемоізацією - виконується тільки при зміні залежностей
    const expensiveCalculationWithMemo = useMemo(() => {
        console.log('🟢 Виконується дороге обчислення З мемоізацією...');
        let result = 0;
        for (let i = 0; i < 100000000; i++) {
            result += i;
        }
        return result;
    }, [count]); // Перераховується тільки при зміні count

    // Фільтрація та сортування списку З мемоізацією
    const filteredAndSortedItems = useMemo(() => {
        console.log('🟢 Фільтрація та сортування З useMemo');
        return items
            .filter(item =>
                item.name.toLowerCase().includes(filter.toLowerCase()) ||
                item.category.toLowerCase().includes(filter.toLowerCase())
            )
            .sort((a, b) => b.price - a.price);
    }, [items, filter]); // Перераховується тільки при зміні items або filter

    // Фільтрація БЕЗ мемоізації (для порівняння)
    const filteredItemsWithoutMemo = () => {
        console.log('🔴 Фільтрація та сортування БЕЗ useMemo');
        return items
            .filter(item =>
                item.name.toLowerCase().includes(filter.toLowerCase()) ||
                item.category.toLowerCase().includes(filter.toLowerCase())
            )
            .sort((a, b) => b.price - a.price);
    };

    // Статистика З мемоізацією
    const statistics = useMemo(() => {
        console.log('🟢 Обчислення статистики З useMemo');
        const total = filteredAndSortedItems.reduce((sum, item) => sum + item.price, 0);
        const avg = filteredAndSortedItems.length > 0
            ? total / filteredAndSortedItems.length
            : 0;

        return {
            total,
            average: avg.toFixed(2),
            count: filteredAndSortedItems.length
        };
    }, [filteredAndSortedItems]);

    return (
        <div className="demo-section">
            <h2>1️⃣ Демонстрація useMemo</h2>
            <div className="info-box">
                <p><strong>useMemo</strong> мемоізує результат обчислення і повторно обчислює його тільки при зміні залежностей.</p>
                <p>📊 Рендерів компонента: <strong>{renderCount.count}</strong></p>
            </div>

            <div className="controls">
                <div>
                    <h3>Тестування продуктивності:</h3>
                    <button onClick={() => setCount(count + 1)}>
                        Збільшити лічильник (count: {count})
                    </button>
                    <p className="hint">
                        ℹ️ Відкрийте консоль браузера. При натисканні цієї кнопки мемоізоване обчислення
                        виконується, а немемоізоване - ні (воно виконується тільки при виклику функції).
                    </p>
                </div>

                <div>
                    <h3>Управління списком товарів:</h3>
                    <button onClick={addItem}>Додати товар</button>
                    <input
                        type="text"
                        placeholder="Фільтр (назва або категорія)"
                        value={filter}
                        onChange={(e) => setFilter(e.target.value)}
                        className="filter-input"
                    />
                    <p className="hint">
                        ℹ️ Фільтрація з useMemo виконується тільки при зміні списку або фільтра.
                        Перевірте консоль!
                    </p>
                </div>
            </div>

            <div className="results">
                <div className="result-card">
                    <h4>📈 Статистика (з useMemo)</h4>
                    <p>Кількість товарів: {statistics.count}</p>
                    <p>Загальна вартість: {statistics.total} грн</p>
                    <p>Середня ціна: {statistics.average} грн</p>
                </div>

                <div className="result-card">
                    <h4>📦 Відфільтровані товари ({filteredAndSortedItems.length})</h4>
                    <div className="items-list">
                        {filteredAndSortedItems.map(item => (
                            <div key={item.id} className="item">
                                <span className="item-name">{item.name}</span>
                                <span className="item-category">{item.category}</span>
                                <span className="item-price">{item.price} грн</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            <div className="info-box warning">
                <h4>🔍 Як перевірити ефект мемоізації:</h4>
                <ol>
                    <li>Відкрийте консоль браузера (F12)</li>
                    <li>Додайте кілька товарів</li>
                    <li>Натисніть "Збільшити лічильник" - побачите тільки зелене повідомлення про мемоізоване обчислення</li>
                    <li>Змініть фільтр - побачите зелені повідомлення про фільтрацію та статистику</li>
                    <li>Натисніть "Збільшити лічильник" знову - фільтрація не виконається (вона мемоізована!)</li>
                </ol>
            </div>
        </div>
    );
};

export default UseMemoDemo;
