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

function SleepTracker() {
    try {
        const [sleepDuration, setSleepDuration] = React.useState(7.5);
        const [quality, setQuality] = React.useState(4);
        const [history, setHistory] = React.useState([
            { day: 'Mon', hours: 7.2, quality: 4 },
            { day: 'Tue', hours: 6.5, quality: 3 },
            { day: 'Wed', hours: 8.0, quality: 5 },
            { day: 'Thu', hours: 7.5, quality: 4 },
            { day: 'Fri', hours: 6.0, quality: 2 },
        ]);

        const addEntry = () => {
            const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
            const today = days[new Date().getDay()];

            const newEntry = {
                day: today,
                hours: parseFloat(sleepDuration),
                quality: quality
            };

            setHistory([...history.slice(1), newEntry]);
            alert('Sleep entry added!');
        };

        const averageSleep = (history.reduce((acc, curr) => acc + curr.hours, 0) / history.length).toFixed(1);

        return (
            <div className="min-h-screen bg-[var(--bg-light)]" data-name="sleep-tracker" data-file="sleep-app.js">
                <Header />

                <div className="max-w-4xl mx-auto px-4 py-12">
                    <h1 className="text-4xl font-bold text-[var(--text-dark)] mb-8 text-center">Sleep Tracker</h1>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="card">
                            <h2 className="text-xl font-bold mb-6">Log Last Night's Sleep</h2>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">
                                        Duration: <span className="text-indigo-600 font-bold">{sleepDuration} hours</span>
                                    </label>
                                    <input
                                        type="range"
                                        min="0"
                                        max="12"
                                        step="0.5"
                                        value={sleepDuration}
                                        onChange={(e) => setSleepDuration(e.target.value)}
                                        className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-600"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Quality</label>
                                    <div className="flex space-x-2">
                                        {[1, 2, 3, 4, 5].map((star) => (
                                            <button
                                                key={star}
                                                onClick={() => setQuality(star)}
                                                className={`p-2 rounded-full transition-colors ${quality >= star ? 'text-yellow-400' : 'text-gray-300'}`}
                                            >
                                                <i data-lucide="star" className="w-8 h-8 fill-current"></i>
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <button onClick={addEntry} className="btn-primary w-full flex items-center justify-center">
                                    <i data-lucide="moon" className="w-5 h-5 mr-2"></i>
                                    Log Sleep
                                </button>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="card bg-indigo-600 text-white">
                                <div className="flex justify-between items-start">
                                    <div>
                                        <p className="opacity-80 text-sm">Weekly Average</p>
                                        <h3 className="text-4xl font-bold mt-1">{averageSleep}h</h3>
                                    </div>
                                    <div className="p-3 bg-white/20 rounded-lg">
                                        <i data-lucide="bar-chart-2" className="w-6 h-6 text-white"></i>
                                    </div>
                                </div>
                                <div className="mt-4 text-sm opacity-80">
                                    Recommended: 7-9 hours
                                </div>
                            </div>

                            <div className="card">
                                <h3 className="font-bold mb-4">Recent History</h3>
                                <div className="space-y-3">
                                    {history.map((entry, index) => (
                                        <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                            <span className="font-medium text-gray-600 w-12">{entry.day}</span>
                                            <div className="flex-1 mx-4 h-2 bg-gray-200 rounded-full overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full ${entry.hours >= 7 ? 'bg-emerald-500' : 'bg-orange-400'}`}
                                                    style={{ width: `${(entry.hours / 12) * 100}%` }}
                                                ></div>
                                            </div>
                                            <span className="font-bold text-[var(--text-dark)]">{entry.hours}h</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <Footer />
            </div>
        );
    } catch (error) {
        console.error('Sleep Tracker error:', error);
        return null;
    }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><SleepTracker /></ErrorBoundary>);
