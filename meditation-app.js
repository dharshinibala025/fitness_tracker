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

function MeditationTimer() {
    try {
        const [duration, setDuration] = React.useState(300); // 5 minutes in seconds
        const [timeLeft, setTimeLeft] = React.useState(300);
        const [isActive, setIsActive] = React.useState(false);
        const [mode, setMode] = React.useState('Timer'); // Timer or Breathing

        React.useEffect(() => {
            let interval = null;
            if (isActive && timeLeft > 0) {
                interval = setInterval(() => {
                    setTimeLeft(timeLeft => timeLeft - 1);
                }, 1000);
            } else if (timeLeft === 0) {
                setIsActive(false);
            }
            return () => clearInterval(interval);
        }, [isActive, timeLeft]);

        const toggleTimer = () => {
            setIsActive(!isActive);
        };

        const resetTimer = () => {
            setIsActive(false);
            setTimeLeft(duration);
        };

        const handleDurationChange = (minutes) => {
            const seconds = minutes * 60;
            setDuration(seconds);
            setTimeLeft(seconds);
            setIsActive(false);
        };

        const formatTime = (seconds) => {
            const mins = Math.floor(seconds / 60);
            const secs = seconds % 60;
            return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
        };

        return (
            <div className="min-h-screen bg-[var(--bg-light)]" data-name="meditation-timer" data-file="meditation-app.js">
                <Header />

                <div className="max-w-4xl mx-auto px-4 py-12">
                    <h1 className="text-4xl font-bold text-[var(--text-dark)] mb-8 text-center">Meditation & Mindfulness</h1>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="card text-center flex flex-col justify-center items-center min-h-[400px]">
                            <div className="mb-8 relative">
                                {isActive && (
                                    <div className="absolute inset-0 bg-[var(--primary-color)] rounded-full opacity-20 animate-ping"></div>
                                )}
                                <div className={`w-64 h-64 rounded-full border-4 border-[var(--primary-color)] flex items-center justify-center bg-white relative z-10 transition-all duration-1000 ${isActive ? 'scale-110' : ''}`}>
                                    <div className="text-6xl font-bold text-[var(--text-dark)] font-mono">
                                        {formatTime(timeLeft)}
                                    </div>
                                </div>
                            </div>

                            <div className="flex space-x-4">
                                <button
                                    onClick={toggleTimer}
                                    className="w-16 h-16 rounded-full bg-[var(--primary-color)] text-white flex items-center justify-center hover:opacity-90 transition-opacity shadow-lg"
                                >
                                    {isActive ? <i data-lucide="pause" className="w-8 h-8"></i> : <i data-lucide="play" className="w-8 h-8 ml-1"></i>}
                                </button>
                                <button
                                    onClick={resetTimer}
                                    className="w-16 h-16 rounded-full bg-gray-200 text-gray-600 flex items-center justify-center hover:bg-gray-300 transition-colors"
                                >
                                    <i data-lucide="rotate-ccw" className="w-8 h-8"></i>
                                </button>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="card">
                                <h2 className="text-xl font-bold mb-4">Settings</h2>
                                <div className="space-y-4">
                                    <div>
                                        <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Duration</label>
                                        <div className="grid grid-cols-4 gap-2">
                                            {[5, 10, 15, 20].map((min) => (
                                                <button
                                                    key={min}
                                                    onClick={() => handleDurationChange(min)}
                                                    className={`py-2 rounded-lg font-medium transition-colors ${duration === min * 60
                                                            ? 'bg-[var(--primary-color)] text-white'
                                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                                        }`}
                                                >
                                                    {min}m
                                                </button>
                                            ))}
                                        </div>
                                    </div>

                                    <div>
                                        <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Technique</label>
                                        <div className="space-y-2">
                                            <button
                                                className="w-full p-3 text-left rounded-lg bg-emerald-50 border border-emerald-100 hover:bg-emerald-100 transition-colors flex items-center"
                                            >
                                                <i data-lucide="wind" className="w-5 h-5 text-[var(--primary-color)] mr-3"></i>
                                                <div>
                                                    <div className="font-semibold text-[var(--text-dark)]">Box Breathing</div>
                                                    <div className="text-xs text-gray-500">Inhale 4s, Hold 4s, Exhale 4s, Hold 4s</div>
                                                </div>
                                            </button>
                                            <button
                                                className="w-full p-3 text-left rounded-lg bg-gray-50 border border-gray-100 hover:bg-gray-100 transition-colors flex items-center"
                                            >
                                                <i data-lucide="moon" className="w-5 h-5 text-indigo-500 mr-3"></i>
                                                <div>
                                                    <div className="font-semibold text-[var(--text-dark)]">Sleep Relaxation</div>
                                                    <div className="text-xs text-gray-500">4-7-8 Breathing Technique</div>
                                                </div>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="card bg-gradient-to-br from-emerald-500 to-teal-600 text-white">
                                <h3 className="font-bold text-lg mb-2">Daily Quote</h3>
                                <p className="italic opacity-90">"Quiet the mind, and the soul will speak."</p>
                                <div className="mt-4 text-sm opacity-75">- Ma Jaya Sati Bhagavati</div>
                            </div>
                        </div>
                    </div>
                </div>

                <Footer />
            </div>
        );
    } catch (error) {
        console.error('Meditation Timer error:', error);
        return null;
    }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><MeditationTimer /></ErrorBoundary>);
