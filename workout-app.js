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

function WorkoutPlanner() {
    try {
        const [level, setLevel] = React.useState('beginner');
        const [goal, setGoal] = React.useState('weight-loss');
        const [plan, setPlan] = React.useState(null);

        const generatePlan = () => {
            const plans = {
                beginner: {
                    'weight-loss': [
                        '20 mins Brisk Walking',
                        '3x10 Bodyweight Squats',
                        '3x10 Knee Push-ups',
                        '3x15 sec Plank',
                        '15 mins Stretching'
                    ],
                    'muscle-gain': [
                        '3x8 Dumbbell Goblet Squats',
                        '3x8 Dumbbell Overhead Press',
                        '3x8 Dumbbell Rows',
                        '3x10 Glute Bridges',
                        '3x10 Crunches'
                    ],
                    'endurance': [
                        '15 mins Jogging',
                        '3x15 Jumping Jacks',
                        '3x10 Lunges',
                        '3x10 Step-ups',
                        '10 mins Cool-down Walk'
                    ]
                },
                intermediate: {
                    'weight-loss': [
                        '30 mins HIIT Cardio',
                        '4x12 Jump Squats',
                        '4x12 Push-ups',
                        '4x30 sec Plank',
                        '4x15 Mountain Climbers'
                    ],
                    'muscle-gain': [
                        '4x10 Barbell Squats',
                        '4x10 Bench Press',
                        '4x10 Bent-over Rows',
                        '3x12 Bicep Curls',
                        '3x12 Tricep Dips'
                    ],
                    'endurance': [
                        '30 mins Running',
                        '4x20 Burpees',
                        '4x20 Box Jumps',
                        '4x50 Jump Rope',
                        '15 mins Yoga'
                    ]
                },
                advanced: {
                    'weight-loss': [
                        '45 mins HIIT + Strength Circuit',
                        '5x15 Burpee Box Jumps',
                        '5x15 Kettlebell Swings',
                        '5x1 min Plank Variations',
                        '5x20 Battle Ropes'
                    ],
                    'muscle-gain': [
                        '5x5 Heavy Squats',
                        '5x5 Deadlifts',
                        '5x5 Overhead Press',
                        '4x12 Pull-ups',
                        '4x12 Dips (Weighted)'
                    ],
                    'endurance': [
                        '60 mins Long Run',
                        '5x30 Jumping Lunges',
                        '5x20 Pistol Squats',
                        '5x100 Jump Rope',
                        '20 mins Mobility Work'
                    ]
                }
            };

            setPlan(plans[level][goal]);
        };

        return (
            <div className="min-h-screen bg-[var(--bg-light)]" data-name="workout-planner" data-file="workout-app.js">
                <Header />

                <div className="max-w-4xl mx-auto px-4 py-12">
                    <h1 className="text-4xl font-bold text-[var(--text-dark)] mb-8 text-center">Workout Planner</h1>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="card">
                            <h2 className="text-xl font-bold mb-6">Customize Your Plan</h2>

                            <div className="space-y-6">
                                <div>
                                    <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Fitness Level</label>
                                    <select
                                        value={level}
                                        onChange={(e) => setLevel(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
                                    >
                                        <option value="beginner">Beginner</option>
                                        <option value="intermediate">Intermediate</option>
                                        <option value="advanced">Advanced</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Primary Goal</label>
                                    <select
                                        value={goal}
                                        onChange={(e) => setGoal(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
                                    >
                                        <option value="weight-loss">Weight Loss</option>
                                        <option value="muscle-gain">Muscle Gain</option>
                                        <option value="endurance">Endurance</option>
                                    </select>
                                </div>

                                <button onClick={generatePlan} className="btn-primary w-full">
                                    Generate Plan
                                </button>
                            </div>
                        </div>

                        <div className="card">
                            <h2 className="text-xl font-bold mb-6">Your Workout Plan</h2>
                            {plan ? (
                                <div className="space-y-4">
                                    <div className="p-4 bg-emerald-50 rounded-lg border border-emerald-100">
                                        <p className="font-semibold text-[var(--primary-color)]">
                                            {level.charAt(0).toUpperCase() + level.slice(1)} • {goal.split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' ')}
                                        </p>
                                    </div>
                                    <ul className="space-y-3">
                                        {plan.map((exercise, index) => (
                                            <li key={index} className="flex items-center p-3 bg-gray-50 rounded-lg">
                                                <span className="w-8 h-8 flex items-center justify-center bg-[var(--primary-color)] text-white rounded-full font-bold mr-3 text-sm">
                                                    {index + 1}
                                                </span>
                                                <span className="text-[var(--text-dark)]">{exercise}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ) : (
                                <div className="h-full flex flex-col items-center justify-center text-gray-400 py-12">
                                    <div className="icon-dumbbell text-6xl mb-4 opacity-20"></div>
                                    <p>Select your preferences and click generate to see your plan</p>
                                </div>
                            )}
                        </div>
                    </div>
                </div>

                <Footer />
            </div>
        );
    } catch (error) {
        console.error('Workout Planner error:', error);
        return null;
    }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><WorkoutPlanner /></ErrorBoundary>);
