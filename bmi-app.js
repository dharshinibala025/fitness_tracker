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

function BMICalculator() {
  try {
    const [weight, setWeight] = React.useState('');
    const [height, setHeight] = React.useState('');
    const [bmi, setBmi] = React.useState(null);
    const [category, setCategory] = React.useState('');
    const [advice, setAdvice] = React.useState('');

    const calculateBMI = () => {
      if (!weight || !height) return;
      
      const heightInMeters = height / 100;
      const bmiValue = (weight / (heightInMeters * heightInMeters)).toFixed(1);
      setBmi(bmiValue);

      let cat = '';
      let adv = '';
      
      if (bmiValue < 18.5) {
        cat = 'Underweight';
        adv = 'Consider increasing caloric intake with nutrient-rich foods and consult a healthcare professional.';
      } else if (bmiValue < 25) {
        cat = 'Normal Weight';
        adv = 'Great! Maintain your healthy lifestyle with balanced nutrition and regular exercise.';
      } else if (bmiValue < 30) {
        cat = 'Overweight';
        adv = 'Focus on portion control, increase physical activity, and consider consulting a nutritionist.';
      } else {
        cat = 'Obese';
        adv = 'Consult a healthcare professional for personalized guidance on diet and exercise programs.';
      }
      
      setCategory(cat);
      setAdvice(adv);
    };

    return (
      <div className="min-h-screen bg-[var(--bg-light)]" data-name="bmi-calculator" data-file="bmi-app.js">
        <Header />
        
        <div className="max-w-4xl mx-auto px-4 py-12">
          <h1 className="text-4xl font-bold text-[var(--text-dark)] mb-8 text-center">BMI Calculator</h1>
          
          <div className="card max-w-2xl mx-auto">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Weight (kg)</label>
                <input
                  type="number"
                  value={weight}
                  onChange={(e) => setWeight(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
                  placeholder="Enter your weight"
                />
              </div>
              
              <div>
                <label className="block text-sm font-semibold text-[var(--text-dark)] mb-2">Height (cm)</label>
                <input
                  type="number"
                  value={height}
                  onChange={(e) => setHeight(e.target.value)}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-[var(--primary-color)] focus:border-transparent"
                  placeholder="Enter your height"
                />
              </div>
              
              <button onClick={calculateBMI} className="btn-primary w-full">
                Calculate BMI
              </button>
            </div>

            {bmi && (
              <div className="mt-8 p-6 bg-emerald-50 rounded-lg">
                <div className="text-center mb-4">
                  <div className="text-5xl font-bold text-[var(--primary-color)] mb-2">{bmi}</div>
                  <div className="text-xl font-semibold text-[var(--text-dark)]">{category}</div>
                </div>
                <div className="bg-white p-4 rounded-lg">
                  <p className="text-[var(--text-dark)]"><strong>Health Advice:</strong> {advice}</p>
                </div>
              </div>
            )}
          </div>
        </div>
        
        <Footer />
      </div>
    );
  } catch (error) {
    console.error('BMI Calculator error:', error);
    return null;
  }
}

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<ErrorBoundary><BMICalculator /></ErrorBoundary>);