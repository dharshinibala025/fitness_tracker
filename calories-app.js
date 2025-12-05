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

function CalorieCounter() {
    try {
        const [goal, setGoal] = React.useState(2000);
        const [meals, setMeals] = React.useState([]);
        const [foodName, setFoodName] = React.useState('');
        const [calories, setCalories] = React.useState('');
        const [mealType, setMealType] = React.useState('Breakfast');

        const addFood = () => {
            if (!foodName || !calories) return;

            const newMeal = {
                id: Date.now(),
                name: foodName,
                calories: parseInt(calories),
                type: mealType,
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };

            setMeals([newMeal, ...meals]);
            setFoodName('');
            setCalories('');
        };

        const deleteMeal = (id) => {
            setMeals(meals.filter(meal => meal.id !== id));
        };

        const totalCalories = meals.reduce((sum, meal) => sum + meal.calories, 0);
        const remaining = goal - totalCalories;
        const percentage = Math.min(Math.round((totalCalories / goal) * 100), 100);

        return (
            <div className="min-h-screen bg-[var(--bg-light)]" data-name="calorie-counter" data-file="calories-app.js">
                <Header />

                <div className="max-w-4xl mx-auto px-4 py-12">
                    <h1 className="text-4xl font-bold text-[var(--text-dark)] mb-8 text-center">Calorie Counter</h1>

                    <div className="grid md:grid-cols-2 gap-8">
                        <div className="card">
                            <h2 className="text-xl font-bold mb-6">Add Food</h2>

                            <div className="space-y-4">
                                <div>
                                    <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Meal Type</label>
                                    <select
                                        value={mealType}
                                        onChange={(e) => setMealType(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--accent-color)] focus:border-transparent"
                                    >
                                        <option>Breakfast</option>
                                        <option>Lunch</option>
                                        <option>Dinner</option>
                                        <option>Snack</option>
                                    </select>
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Food Name</label>
                                    <input
                                        type="text"
                                        value={foodName}
                                        onChange={(e) => setFoodName(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--accent-color)] focus:border-transparent"
                                        placeholder="e.g., Oatmeal, Chicken Salad"
                                    />
                                </div>

                                <div>
                                    <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Calories</label>
                                    <input
                                        type="number"
                                        value={calories}
                                        onChange={(e) => setCalories(e.target.value)}
                                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--accent-color)] focus:border-transparent"
                                        placeholder="e.g., 350"
                                    />
                                </div>

                                <button onClick={addFood} className="btn-primary w-full">
                                    Add Entry
                                </button>
                            </div>
                        </div>

                        <div className="space-y-6">
                            <div className="card">
                                <div className="flex justify-between items-center mb-4">
                                    <h2 className="text-xl font-bold">Daily Summary</h2>
                                    <div className="flex items-center space-x-2">
                                        <span className="text-sm text-gray-500">Goal:</span>
                                        <input
                                            type="number"
                                            value={goal}
                                            onChange={(e) => setGoal(Number(e.target.value))}
                                            className="w-20 px-2 py-1 border rounded text-right"
                                        />
                                    </div>
                                </div>

                                <div className="mb-4">
                                    <div className="flex justify-between text-sm mb-1">
                                        <span className="font-semibold">{totalCalories} consumed</span>
                                        <span className="text-gray-500">{remaining} remaining</span>
                                    </div>
                                    <div className="w-full bg-gray-200 rounded-full h-2.5">
                                        <div
                                            className="bg-[var(--accent-color)] h-2.5 rounded-full transition-all duration-500"
                                            style={{ width: `${percentage}%` }}
                                        ></div>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-4 text-center">
                                    <div className="p-3 bg-orange-50 rounded-lg">
                                        <div className="text-2xl font-bold text-[var(--accent-color)]">{totalCalories}</div>
                                        <div className="text-xs text-gray-500">Calories In</div>
                                    </div>
                                    <div className="p-3 bg-gray-50 rounded-lg">
                                        <div className="text-2xl font-bold text-gray-700">{meals.length}</div>
                                        <div className="text-xs text-gray-500">Meals Logged</div>
                                    </div>
                                </div>
                            </div>

                            <div className="card max-h-[400px] overflow-y-auto">
                                <h3 className="font-bold mb-4">Today's Log</h3>
                                {meals.length > 0 ? (
                                    <ul className="space-y-3">
                                        {meals.map((meal) => (
                                            <li key={meal.id} className="flex justify-between items-center p-3 bg-gray-50 rounded-lg group">
                                                <div>
                                                    <div className="font-medium text-[var(--text-dark)]">{meal.name}</div>
                                                    <div className="text-xs text-gray-500">{meal.type} • {meal.time}</div>
                                                </div>
                                                <div className="flex items-center">
                                                    <span className="font-bold text-[var(--accent-color)] mr-3">{meal.calories}</span>
                                                    <button
                                                        onClick={() => deleteMeal(meal.id)}
                                                        className="text-gray-300 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                                                    >
                                                        <i data-lucide="trash-2" className="w-4 h-4"></i>
                                                    </button>
                                                </div>
                                            </li>
                                        ))}
                                    </ul>
                                ) : (
                                    <div className="text-center text-gray-400 py-8">
                                        <i data-lucide="utensils" className="w-12 h-12 mx-auto mb-2 opacity-20"></i>
                                        <p>No meals added yet</p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>

                <Footer />
            </div>
        );
    } catch (error) {
        console.error('Calorie Counter error:', error);
        return null;
    }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><CalorieCounter /></ErrorBoundary>);
