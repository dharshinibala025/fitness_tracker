function Hero() {
  try {
    return (
      <section className="bg-gradient-to-br from-emerald-50 to-cyan-50 py-20" data-name="hero" data-file="components/Hero.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold text-[var(--text-dark)] mb-6">
              Your Complete Health & Fitness Companion
            </h1>
            <p className="text-xl text-[var(--text-light)] mb-8 max-w-3xl mx-auto">
              Track your fitness journey with comprehensive tools for BMI calculation, workout planning, 
              nutrition tracking, meditation, sleep monitoring, and daily step goals.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href="bmi.html" className="btn-primary">
                Get Started
              </a>
              <a href="#features" className="btn-secondary">
                Explore Features
              </a>
            </div>
          </div>

          <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6">
            {[
              { icon: 'activity', label: 'Track Progress', color: 'emerald' },
              { icon: 'target', label: 'Set Goals', color: 'cyan' },
              { icon: 'zap', label: 'Stay Motivated', color: 'amber' },
              { icon: 'award', label: 'Achieve Results', color: 'purple' }
            ].map((item, idx) => (
              <div key={idx} className="text-center">
                <div className={`w-16 h-16 bg-${item.color}-100 rounded-full flex items-center justify-center mx-auto mb-3`}>
                  <div className={`icon-${item.icon} text-2xl text-${item.color}-600`}></div>
                </div>
                <p className="font-semibold text-[var(--text-dark)]">{item.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  } catch (error) {
    console.error('Hero component error:', error);
    return null;
  }
}