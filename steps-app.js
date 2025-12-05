class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error('ErrorBoundary caught an error:', error, errorInfo.componentStack);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-screen flex items-center justify-center bg-gray-50">
                    <div className="text-center">
                        <h1 className="text-2xl font-bold text-gray-900 mb-4">Something went wrong</h1>
                        <button onClick={() => window.location.reload()} className="btn-primary">Reload Page</button>
                    </div>
                </div>
            );
        }
        return this.props.children;
    }
}

function StepsTracker() {
    try {
        const [goal, setGoal] = React.useState(10000);
        const [steps, setSteps] = React.useState(0);
        const [history, setHistory] = React.useState([]);

        // Load data from localStorage on mount
        React.useEffect(() => {
            const savedSteps = localStorage.getItem('fitlife_steps');
            const savedGoal = localStorage.getItem('fitlife_steps_goal');
            const savedHistory = localStorage.getItem('fitlife_steps_history');
            const savedDate = localStorage.getItem('fitlife_steps_date');

            const today = new Date().toDateString();

            if (savedDate === today) {
                if (savedSteps) setSteps(parseInt(savedSteps));
                if (savedGoal) setGoal(parseInt(savedGoal));
                if (savedHistory) setHistory(JSON.parse(savedHistory));
            } else {
                // Reset if it's a new day
                localStorage.setItem('fitlife_steps_date', today);
                localStorage.removeItem('fitlife_steps');
                localStorage.removeItem('fitlife_steps_history');
            }
        }, []);

        // Save data to localStorage whenever it changes
        React.useEffect(() => {
            localStorage.setItem('fitlife_steps', steps);
            localStorage.setItem('fitlife_steps_goal', goal);
            localStorage.setItem('fitlife_steps_history', JSON.stringify(history));
        }, [steps, goal, history]);

        const addSteps = (amount) => {
            const newSteps = steps + amount;
            setSteps(newSteps);

            const now = new Date();
            setHistory(prev => [{
                amount,
                time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                id: Date.now()
            }, ...prev].slice(0, 20)); // Keep last 20 entries
        };

        const resetDay = () => {
            setSteps(0);
            setHistory([]);
        };

        const percentage = Math.min(Math.round((steps / goal) * 100), 100);

        return (
            <div className="min-h-screen bg-[var(--bg-light)]" data-name="steps-tracker" data-file="steps-app.js">
                <Header />

                <div className="max-w-4xl mx-auto px-4 py-12">
                    <h1 className="text-4xl font-bold text-[var(--text-dark)] mb-8 text-center">Steps Tracker</h1>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="card text-center">
                            <h2 className="text-xl font-bold mb-6">Daily Progress</h2>

                            <div className="relative w-48 h-48 mx-auto mb-6 flex items-center justify-center">
                                <div className="absolute inset-0 rounded-full border-8 border-gray-100"></div>
                                <div
                                    className="absolute inset-0 rounded-full border-8 border-[var(--step-color)] transition-all duration-1000 ease-out"
                                    style={{
                                        clipPath: `inset(${100 - percentage}% 0 0 0)`
                                    }}
                                ></div>
                                <div className="z-10">
                                    <div className="text-4xl font-bold text-[var(--step-color)]">{percentage}%</div>
                                    <div className="text-sm text-gray-500">{steps.toLocaleString()} / {goal.toLocaleString()} steps</div>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4 mb-6">
                                <button onClick={() => addSteps(100)} className="p-4 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-600 transition-colors flex flex-col items-center">
                                    <i data-lucide="footprints" className="w-6 h-6 mb-2"></i>
                                    <span className="text-sm font-semibold">+100</span>
                                </button>
                                <button onClick={() => addSteps(500)} className="p-4 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-600 transition-colors flex flex-col items-center">
                                    <i data-lucide="person-standing" className="w-6 h-6 mb-2"></i>
                                    <span className="text-sm font-semibold">+500</span>
                                </button>
                                <button onClick={() => addSteps(1000)} className="p-4 rounded-xl bg-pink-50 hover:bg-pink-100 text-pink-600 transition-colors flex flex-col items-center">
                                    <i data-lucide="activity" className="w-6 h-6 mb-2"></i>
                                    <span className="text-sm font-semibold">+1000</span>
                                </button>
                            </div>

                            <button onClick={resetDay} className="text-sm text-gray-400 hover:text-red-500 transition-colors">
                                Reset Daily Progress
                            </button>
                        </div>

                        <div className="card">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold">Recent Activity</h2>
                                <div className="flex items-center space-x-2">
                                    <span className="text-sm text-gray-500">Goal:</span>
                                    <input
                                        type="number"
                                        value={goal}
                                        onChange={(e) => setGoal(Number(e.target.value))}
                                        className="w-24 px-2 py-1 border rounded text-right"
                                    />
                                    <span className="text-sm text-gray-500">steps</span>
                                </div>
                            </div>

                            {history.length > 0 ? (
                                <ul className="space-y-3 max-h-[400px] overflow-y-auto">
                                    {history.map((entry) => (
                                        <li key={entry.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg animate-fade-in">
                                            <div className="flex items-center">
                                                <div className="w-2 h-2 bg-[var(--step-color)] rounded-full mr-3"></div>
                                                <span className="font-medium text-[var(--text-dark)]">+{entry.amount} steps</span>
                                            </div>
                                            <span className="text-sm text-gray-400">{entry.time}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-gray-400 py-12">
                                    <i data-lucide="footprints" className="w-16 h-16 mb-4 opacity-20"></i>
                                    <p>No steps logged yet today</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <Footer />
            </div>
        );
    } catch (error) {
        console.error('Steps Tracker error:', error);
        return null;
    }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><StepsTracker /></ErrorBoundary>);
