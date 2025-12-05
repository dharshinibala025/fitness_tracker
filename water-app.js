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

function WaterTracker() {
    try {
        const [goal, setGoal] = React.useState(2500);
        const [intake, setIntake] = React.useState(0);
        const [history, setHistory] = React.useState([]);

        const addWater = (amount) => {
            const newIntake = Math.min(intake + amount, 5000); // Max 5L for safety UI
            setIntake(newIntake);

            const now = new Date();
            setHistory(prev => [{
                amount,
                time: now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                id: Date.now()
            }, ...prev].slice(0, 10)); // Keep last 10 entries
        };

        const resetDay = () => {
            setIntake(0);
            setHistory([]);
        };

        const percentage = Math.min(Math.round((intake / goal) * 100), 100);

        return (
            <div className="min-h-screen bg-[var(--bg-light)]" data-name="water-tracker" data-file="water-app.js">
                <Header />

                <div className="max-w-4xl mx-auto px-4 py-12">
                    <h1 className="text-4xl font-bold text-[var(--text-dark)] mb-8 text-center">Hydration Tracker</h1>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="card text-center">
                            <h2 className="text-xl font-bold mb-6">Daily Progress</h2>

                            <div className="relative w-48 h-48 mx-auto mb-6 flex items-center justify-center">
                                <div className="absolute inset-0 rounded-full border-8 border-gray-100"></div>
                                <div
                                    className="absolute inset-0 rounded-full border-8 border-[var(--secondary-color)] transition-all duration-1000 ease-out"
                                    style={{
                                        clipPath: `inset(${100 - percentage}% 0 0 0)`
                                    }}
                                ></div>
                                <div className="z-10">
                                    <div className="text-4xl font-bold text-[var(--secondary-color)]">{percentage}%</div>
                                    <div className="text-sm text-gray-500">{intake} / {goal} ml</div>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-4 mb-6">
                                <button onClick={() => addWater(250)} className="p-4 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors flex flex-col items-center">
                                    <i data-lucide="glass-water" className="w-6 h-6 mb-2"></i>
                                    <span className="text-sm font-semibold">+250ml</span>
                                </button>
                                <button onClick={() => addWater(500)} className="p-4 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors flex flex-col items-center">
                                    <i data-lucide="flask-conical" className="w-6 h-6 mb-2"></i>
                                    <span className="text-sm font-semibold">+500ml</span>
                                </button>
                                <button onClick={() => addWater(750)} className="p-4 rounded-xl bg-blue-50 hover:bg-blue-100 text-blue-600 transition-colors flex flex-col items-center">
                                    <i data-lucide="milk" className="w-6 h-6 mb-2"></i>
                                    <span className="text-sm font-semibold">+750ml</span>
                                </button>
                            </div>

                            <button onClick={resetDay} className="text-sm text-gray-400 hover:text-red-500 transition-colors">
                                Reset Daily Progress
                            </button>
                        </div>

                        <div className="card">
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-xl font-bold">Recent Intake</h2>
                                <div className="flex items-center space-x-2">
                                    <span className="text-sm text-gray-500">Goal:</span>
                                    <input
                                        type="number"
                                        value={goal}
                                        onChange={(e) => setGoal(Number(e.target.value))}
                                        className="w-20 px-2 py-1 border rounded text-right"
                                    />
                                    <span className="text-sm text-gray-500">ml</span>
                                </div>
                            </div>

                            {history.length > 0 ? (
                                <ul className="space-y-3">
                                    {history.map((entry) => (
                                        <li key={entry.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg animate-fade-in">
                                            <div className="flex items-center">
                                                <div className="w-2 h-2 bg-[var(--secondary-color)] rounded-full mr-3"></div>
                                                <span className="font-medium text-[var(--text-dark)]">{entry.amount}ml</span>
                                            </div>
                                            <span className="text-sm text-gray-400">{entry.time}</span>
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-gray-400 py-12">
                                    <i data-lucide="droplets" className="w-16 h-16 mb-4 opacity-20"></i>
                                    <p>No water logged yet today</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <Footer />
            </div>
        );
    } catch (error) {
        console.error('Water Tracker error:', error);
        return null;
    }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><WaterTracker /></ErrorBoundary>);
