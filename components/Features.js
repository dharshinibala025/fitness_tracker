function Features() {
  try {
    const features = [
      {
        icon: 'calculator',
        title: 'BMI Calculator',
        description: 'Calculate your Body Mass Index and get personalized health advice based on your results.',
        path: 'bmi.html',
        color: 'emerald'
      },
      {
        icon: 'dumbbell',
        title: 'Workout Planner',
        description: 'Create and track custom exercise routines tailored to your fitness goals.',
        path: 'workout.html',
        color: 'blue'
      },
      {
        icon: 'droplet',
        title: 'Water Intake Tracker',
        description: 'Monitor your daily hydration goals and stay properly hydrated throughout the day.',
        path: 'water.html',
        color: 'cyan'
      },
      {
        icon: 'utensils',
        title: 'Calorie Counter',
        description: 'Track your daily caloric intake and maintain a balanced nutritional diet.',
        path: 'calories.html',
        color: 'orange'
      },
      {
        icon: 'sparkles',
        title: 'Meditation Timer',
        description: 'Practice guided meditation with ambient sounds for relaxation and mindfulness.',
        path: 'meditation.html',
        color: 'purple'
      },
      {
        icon: 'moon',
        title: 'Sleep Tracker',
        description: 'Log your sleep patterns and quality to improve your rest and recovery.',
        path: 'sleep.html',
        color: 'indigo'
      },
      {
        icon: 'footprints',
        title: 'Step Counter Dashboard',
        description: 'Visualize your daily step goals and track your walking activity progress.',
        path: 'steps.html',
        color: 'pink'
      }
    ];

    return (
      <section id="features" className="py-20" data-name="features" data-file="components/Features.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-[var(--text-dark)] mb-4">
              Complete Fitness Tools
            </h2>
            <p className="text-xl text-[var(--text-light)]">
              Everything you need to track and improve your health
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, idx) => (
              <a href={feature.path} key={idx} className="feature-card">
                <div className={`w-14 h-14 bg-${feature.color}-100 rounded-lg flex items-center justify-center mb-4`}>
                  <div className={`icon-${feature.icon} text-2xl text-${feature.color}-600`}></div>
                </div>
                <h3 className="text-xl font-bold text-[var(--text-dark)] mb-2">
                  {feature.title}
                </h3>
                <p className="text-[var(--text-light)]">
                  {feature.description}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Features component error:', error);
    return null;
  }
}