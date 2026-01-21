import React, { useState, useCallback, useMemo } from 'react';

/**
 * Дочірній компонент БЕЗ React.memo
 * Рендериться при кожному рендері батьківського компонента
 */
const ButtonWithoutMemo = ({ onClick, label }) => {
    const renderCount = useMemo(() => ({ count: 0 }), []);
    renderCount.count++;

    console.log(`🔴 Рендер ButtonWithoutMemo "${label}": ${renderCount.count} раз`);

    return (
        <div className="button-demo">
            <button onClick={onClick} className="demo-button">
                {label}
            </button>
            <span className="render-badge red">{renderCount.count} рендерів</span>
        </div>
    );
};

/**
 * Дочірній компонент З React.memo
 * Рендериться тільки при зміні пропсів
 */
const ButtonWithMemo = ({ onClick, label }) => {
    const renderCount = useMemo(() => ({ count: 0 }), []);
    renderCount.count++;

    console.log(`🟢 Рендер ButtonWithMemo "${label}": ${renderCount.count} раз`);

    return (
        <div className="button-demo">
            <button onClick={onClick} className="demo-button">
                {label}
            </button>
            <span className="render-badge green">{renderCount.count} рендерів</span>
        </div>
    );
};

// Обгортаємо компонент в React.memo для мемоізації
const ButtonWithMemoOptimized = React.memo(ButtonWithMemo);

/**
 * Компонент для демонстрації useCallback
 */
const UseCallbackDemo = () => {
    const [count, setCount] = useState(0);
    const [todos, setTodos] = useState([]);
    const [input, setInput] = useState('');

    // Лічильник рендерів батьківського компонента
    const renderCount = useMemo(() => ({ count: 0 }), []);
    renderCount.count++;

    // Функція БЕЗ useCallback - створюється нова при кожному рендері
    const handleIncrementWithoutCallback = () => {
        console.log('🔴 handleIncrementWithoutCallback викликана');
        setCount(c => c + 1);
    };

    // Функція З useCallback - мемоізується
    const handleIncrementWithCallback = useCallback(() => {
        console.log('🟢 handleIncrementWithCallback викликана');
        setCount(c => c + 1);
    }, []); // Пустий масив залежностей - функція створюється тільки один раз

    // Функція для додавання todo БЕЗ useCallback
    const addTodoWithoutCallback = () => {
        if (input.trim()) {
            setTodos([...todos, { id: Date.now(), text: input, completed: false }]);
            setInput('');
        }
    };

    // Функція для додавання todo З useCallback
    const addTodoWithCallback = useCallback(() => {
        if (input.trim()) {
            setTodos(prevTodos => [...prevTodos, { id: Date.now(), text: input, completed: false }]);
            setInput('');
        }
    }, [input]); // Перестворюється тільки при зміні input

    // Функція для перемикання статусу todo З useCallback
    const toggleTodo = useCallback((id) => {
        setTodos(prevTodos =>
            prevTodos.map(todo =>
                todo.id === id ? { ...todo, completed: !todo.completed } : todo
            )
        );
    }, []); // Не залежить від зовнішніх змінних

    // Функція для видалення todo З useCallback
    const deleteTodo = useCallback((id) => {
        setTodos(prevTodos => prevTodos.filter(todo => todo.id !== id));
    }, []);

    return (
        <div className="demo-section">
            <h2>2️⃣ Демонстрація useCallback</h2>
            <div className="info-box">
                <p><strong>useCallback</strong> мемоізує саму функцію (колбек), а не результат її виконання.</p>
                <p>Це запобігає непотрібним ререндерам дочірніх компонентів, які отримують цю функцію як пропс.</p>
                <p>📊 Рендерів батьківського компонента: <strong>{renderCount.count}</strong></p>
            </div>

            <div className="comparison">
                <div className="comparison-column">
                    <h3>❌ БЕЗ useCallback</h3>
                    <p className="hint">
                        Функція створюється заново при кожному рендері батьківського компонента.
                        Дочірній компонент БЕЗ React.memo рендериться кожен раз.
                    </p>
                    <ButtonWithoutMemo
                        onClick={handleIncrementWithoutCallback}
                        label={`Лічильник: ${count}`}
                    />
                </div>

                <div className="comparison-column">
                    <h3>✅ З useCallback + React.memo</h3>
                    <p className="hint">
                        Функція мемоізується. Дочірній компонент З React.memo рендериться тільки при зміні count.
                    </p>
                    <ButtonWithMemoOptimized
                        onClick={handleIncrementWithCallback}
                        label={`Лічильник: ${count}`}
                    />
                </div>
            </div>

            <div className="todo-section">
                <h3>📝 Todo List (з useCallback)</h3>
                <div className="todo-controls">
                    <input
                        type="text"
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && addTodoWithCallback()}
                        placeholder="Додайте нову задачу..."
                        className="todo-input"
                    />
                    <button onClick={addTodoWithCallback} className="add-button">
                        Додати
                    </button>
                </div>

                <div className="todos-list">
                    {todos.map(todo => (
                        <TodoItem
                            key={todo.id}
                            todo={todo}
                            onToggle={toggleTodo}
                            onDelete={deleteTodo}
                        />
                    ))}
                </div>

                {todos.length === 0 && (
                    <p className="empty-message">Список порожній. Додайте першу задачу!</p>
                )}
            </div>

            <div className="info-box warning">
                <h4>🔍 Як перевірити ефект useCallback:</h4>
                <ol>
                    <li>Відкрийте консоль браузера (F12)</li>
                    <li>Натисніть на будь-яку кнопку лічильника</li>
                    <li>Зверніть увагу: кнопка БЕЗ мемоізації рендериться при кожній зміні count</li>
                    <li>Кнопка З мемоізацією рендериться тільки коли змінюється label (count)</li>
                    <li>Додайте кілька todo - вони використовують мемоізовані колбеки</li>
                </ol>
            </div>
        </div>
    );
};

/**
 * Компонент Todo Item з React.memo
 */
const TodoItem = React.memo(({ todo, onToggle, onDelete }) => {
    const renderCount = useMemo(() => ({ count: 0 }), []);
    renderCount.count++;

    console.log(`🟢 Рендер TodoItem "${todo.text}": ${renderCount.count} раз`);

    return (
        <div className={`todo-item ${todo.completed ? 'completed' : ''}`}>
            <input
                type="checkbox"
                checked={todo.completed}
                onChange={() => onToggle(todo.id)}
            />
            <span className="todo-text">{todo.text}</span>
            <button
                onClick={() => onDelete(todo.id)}
                className="delete-button"
            >
                ✕
            </button>
            <span className="render-badge green">{renderCount.count}</span>
        </div>
    );
});

TodoItem.displayName = 'TodoItem';

export default UseCallbackDemo;
