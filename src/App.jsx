import { useState } from 'react';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import UseMemoDemo from './components/UseMemoDemo';
import UseCallbackDemo from './components/UseCallbackDemo';
import ReactMemoDemo from './components/ReactMemoDemo';
import IconsShowcase from './components/IconsShowcase';
import ToastifyDemo from './components/ToastifyDemo';
import IdleTimerDemo from './components/IdleTimerDemo';
import './App.css';

function App() {
    const [activeTab, setActiveTab] = useState('useMemo');

    return (
        <div className="app">
            <header className="app-header">
                <h1>🚀 React Hooks & Libraries Демонстрація</h1>
                <p className="subtitle">
                    Практичні приклади використання React Hooks, Icons, Toastify та Idle Timer
                </p>
            </header>

            <nav className="tabs">
                <button
                    className={`tab ${activeTab === 'useMemo' ? 'active' : ''}`}
                    onClick={() => setActiveTab('useMemo')}
                >
                    useMemo
                </button>
                <button
                    className={`tab ${activeTab === 'useCallback' ? 'active' : ''}`}
                    onClick={() => setActiveTab('useCallback')}
                >
                    useCallback
                </button>
                <button
                    className={`tab ${activeTab === 'reactMemo' ? 'active' : ''}`}
                    onClick={() => setActiveTab('reactMemo')}
                >
                    React.memo
                </button>
                <button
                    className={`tab ${activeTab === 'icons' ? 'active' : ''}`}
                    onClick={() => setActiveTab('icons')}
                >
                    🎨 Icons
                </button>
                <button
                    className={`tab ${activeTab === 'toastify' ? 'active' : ''}`}
                    onClick={() => setActiveTab('toastify')}
                >
                    🔔 Toastify
                </button>
                <button
                    className={`tab ${activeTab === 'idleTimer' ? 'active' : ''}`}
                    onClick={() => setActiveTab('idleTimer')}
                >
                    ⏱️ Idle Timer
                </button>
            </nav>

            <main className="app-content">
                {activeTab === 'useMemo' && <UseMemoDemo />}
                {activeTab === 'useCallback' && <UseCallbackDemo />}
                {activeTab === 'reactMemo' && <ReactMemoDemo />}
                {activeTab === 'icons' && <IconsShowcase />}
                {activeTab === 'toastify' && <ToastifyDemo />}
                {activeTab === 'idleTimer' && <IdleTimerDemo />}
            </main>

            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={false}
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnFocusLoss
                draggable
                pauseOnHover
            />

            <footer className="app-footer">
                <div className="footer-content">
                    <h3>📚 Короткий довідник:</h3>
                    <div className="reference-grid">
                        <div className="reference-item">
                            <h4>useMemo</h4>
                            <p>Мемоізує <strong>результат обчислення</strong>. Використовуйте для важких операцій.</p>
                            <code>const value = useMemo(() =&gt; compute(), [deps]);</code>
                        </div>
                        <div className="reference-item">
                            <h4>useCallback</h4>
                            <p>Мемоізує <strong>саму функцію</strong>. Використовуйте для колбеків у дочірніх компонентах.</p>
                            <code>const fn = useCallback(() =&gt; {'{...}'}, [deps]);</code>
                        </div>
                        <div className="reference-item">
                            <h4>React.memo</h4>
                            <p>Мемоізує <strong>компонент</strong>. Рендериться тільки при зміні пропсів.</p>
                            <code>const Comp = React.memo(MyComponent);</code>
                        </div>
                        <div className="reference-item">
                            <h4>React Icons</h4>
                            <p>Велика колекція іконок з популярних наборів у вигляді React компонентів.</p>
                            <code>import {'{'}FaHome{'}'} from 'react-icons/fa';</code>
                        </div>
                        <div className="reference-item">
                            <h4>React Toastify</h4>
                            <p>Красиві та налаштовувані сповіщення для вашого додатку.</p>
                            <code>toast.success('Успіх!');</code>
                        </div>
                        <div className="reference-item">
                            <h4>React Idle Timer</h4>
                            <p>Відстеження активності користувача та виконання дій при неактивності.</p>
                            <code>useIdleTimer({'{'}onIdle, timeout{'}'});</code>
                        </div>
                    </div>

                    <div className="tips">
                        <h4>💡 Корисні поради:</h4>
                        <ul>
                            <li>Не використовуйте мемоізацію скрізь - вона має свою ціну</li>
                            <li>Мемоізуйте тільки важкі обчислення або компоненти, що рендеряться часто</li>
                            <li>useCallback корисний тільки разом з React.memo або useEffect</li>
                            <li>React Icons оптимізовано з tree-shaking - імпортуйте лише потрібні іконки</li>
                            <li>Toastify чудово підходить для user feedback в реальних додатках</li>
                            <li>Idle Timer корисний для автовиходу та збереження ресурсів</li>
                            <li>Відкривайте DevTools для профілювання продуктивності</li>
                        </ul>
                    </div>
                </div>
            </footer>
        </div>
    );
}

export default App;
