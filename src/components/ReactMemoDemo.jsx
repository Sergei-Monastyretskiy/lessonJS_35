import React, { useState, useMemo } from 'react';

/**
 * Компонент картки продукту БЕЗ React.memo
 */
const ProductCardWithoutMemo = ({ product, onAddToCart }) => {
    const renderCount = useMemo(() => ({ count: 0 }), []);
    renderCount.count++;

    console.log(`🔴 Рендер ProductCardWithoutMemo "${product.name}": ${renderCount.count} раз`);

    return (
        <div className="product-card">
            <div className="product-image">{product.emoji}</div>
            <h4>{product.name}</h4>
            <p className="price">{product.price} грн</p>
            <p className="category">{product.category}</p>
            <button onClick={() => onAddToCart(product)} className="cart-button">
                В кошик
            </button>
            <span className="render-badge red">{renderCount.count} рендерів</span>
        </div>
    );
};

/**
 * Компонент картки продукту З React.memo
 */
const ProductCardWithMemo = ({ product, onAddToCart }) => {
    const renderCount = useMemo(() => ({ count: 0 }), []);
    renderCount.count++;

    console.log(`🟢 Рендер ProductCardWithMemo "${product.name}": ${renderCount.count} раз`);

    return (
        <div className="product-card">
            <div className="product-image">{product.emoji}</div>
            <h4>{product.name}</h4>
            <p className="price">{product.price} грн</p>
            <p className="category">{product.category}</p>
            <button onClick={() => onAddToCart(product)} className="cart-button">
                В кошик
            </button>
            <span className="render-badge green">{renderCount.count} рендерів</span>
        </div>
    );
};

// Обгортаємо в React.memo
const ProductCardOptimized = React.memo(ProductCardWithMemo);

/**
 * Компонент інформації про кошик БЕЗ React.memo
 */
const CartInfoWithoutMemo = ({ itemCount, total }) => {
    const renderCount = useMemo(() => ({ count: 0 }), []);
    renderCount.count++;

    console.log(`🔴 Рендер CartInfoWithoutMemo: ${renderCount.count} раз`);

    return (
        <div className="cart-info red-border">
            <h4>🛒 Кошик (БЕЗ memo)</h4>
            <p>Товарів: {itemCount}</p>
            <p>Сума: {total} грн</p>
            <span className="render-badge red">{renderCount.count} рендерів</span>
        </div>
    );
};

/**
 * Компонент інформації про кошик З React.memo
 */
const CartInfoWithMemo = ({ itemCount, total }) => {
    const renderCount = useMemo(() => ({ count: 0 }), []);
    renderCount.count++;

    console.log(`🟢 Рендер CartInfoWithMemo: ${renderCount.count} раз`);

    return (
        <div className="cart-info green-border">
            <h4>🛒 Кошик (З memo)</h4>
            <p>Товарів: {itemCount}</p>
            <p>Сума: {total} грн</p>
            <span className="render-badge green">{renderCount.count} рендерів</span>
        </div>
    );
};

const CartInfoOptimized = React.memo(CartInfoWithMemo);

/**
 * Компонент для демонстрації React.memo
 */
const ReactMemoDemo = () => {
    const [cart, setCart] = useState([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [counter, setCounter] = useState(0);

    // Лічильник рендерів батьківського компонента
    const renderCount = useMemo(() => ({ count: 0 }), []);
    renderCount.count++;

    // Статичний список продуктів
    const products = useMemo(() => [
        { id: 1, name: 'Ноутбук', price: 25000, category: 'Електроніка', emoji: '💻' },
        { id: 2, name: 'Смартфон', price: 15000, category: 'Електроніка', emoji: '📱' },
        { id: 3, name: 'Навушники', price: 3000, category: 'Електроніка', emoji: '🎧' },
        { id: 4, name: 'Футболка', price: 500, category: 'Одяг', emoji: '👕' },
        { id: 5, name: 'Джинси', price: 1200, category: 'Одяг', emoji: '👖' },
        { id: 6, name: 'Кросівки', price: 2500, category: 'Одяг', emoji: '👟' },
    ], []);

    // Додавання товару в кошик
    const addToCart = (product) => {
        setCart([...cart, { ...product, cartId: Date.now() }]);
    };

    // Обчислення статистики кошика
    const cartStats = useMemo(() => {
        const total = cart.reduce((sum, item) => sum + item.price, 0);
        return {
            itemCount: cart.length,
            total
        };
    }, [cart]);

    return (
        <div className="demo-section">
            <h2>3️⃣ Демонстрація React.memo</h2>
            <div className="info-box">
                <p><strong>React.memo</strong> - це компонент вищого порядку (HOC), який мемоізує компонент.</p>
                <p>Мемоізований компонент рендериться тільки якщо змінились його пропси.</p>
                <p>📊 Рендерів батьківського компонента: <strong>{renderCount.count}</strong></p>
            </div>

            <div className="controls">
                <button onClick={() => setCounter(counter + 1)} className="counter-button">
                    Змінити лічильник (не впливає на продукти): {counter}
                </button>
                <p className="hint">
                    ℹ️ При натисканні цієї кнопки батьківський компонент рендериться, але продукти З memo не рендеряться!
                </p>
            </div>

            <div className="cart-comparison">
                <CartInfoWithoutMemo
                    itemCount={cartStats.itemCount}
                    total={cartStats.total}
                />
                <CartInfoOptimized
                    itemCount={cartStats.itemCount}
                    total={cartStats.total}
                />
            </div>

            <div className="products-comparison">
                <div className="products-section">
                    <h3>❌ Продукти БЕЗ React.memo</h3>
                    <p className="hint">Рендеряться при кожному рендері батьківського компонента</p>
                    <div className="products-grid">
                        {products.slice(0, 3).map(product => (
                            <ProductCardWithoutMemo
                                key={product.id}
                                product={product}
                                onAddToCart={addToCart}
                            />
                        ))}
                    </div>
                </div>

                <div className="products-section">
                    <h3>✅ Продукти З React.memo</h3>
                    <p className="hint">Рендеряться тільки при зміні пропсів</p>
                    <div className="products-grid">
                        {products.slice(3, 6).map(product => (
                            <ProductCardOptimized
                                key={product.id}
                                product={product}
                                onAddToCart={addToCart}
                            />
                        ))}
                    </div>
                </div>
            </div>

            <div className="cart-items">
                <h3>📦 Товари в кошику ({cart.length})</h3>
                {cart.length === 0 ? (
                    <p className="empty-message">Кошик порожній</p>
                ) : (
                    <div className="cart-list">
                        {cart.map(item => (
                            <div key={item.cartId} className="cart-item">
                                <span>{item.emoji} {item.name}</span>
                                <span>{item.price} грн</span>
                            </div>
                        ))}
                    </div>
                )}
            </div>

            <div className="info-box warning">
                <h4>🔍 Як перевірити ефект React.memo:</h4>
                <ol>
                    <li>Відкрийте консоль браузера (F12)</li>
                    <li>Натисніть кнопку "Змінити лічильник"</li>
                    <li>В консолі побачите:
                        <ul>
                            <li>🔴 Продукти БЕЗ memo рендеряться (показують червоні повідомлення)</li>
                            <li>🟢 Продукти З memo НЕ рендеряться (немає зелених повідомлень)</li>
                        </ul>
                    </li>
                    <li>Додайте товар в кошик - тепер рендеряться обидві інформації про кошик</li>
                    <li>Але продукти З memo все ще не рендеряться, бо їх пропси не змінились!</li>
                </ol>
            </div>
        </div>
    );
};

export default ReactMemoDemo;
