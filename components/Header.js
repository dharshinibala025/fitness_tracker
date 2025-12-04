function Header() {
  try {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

    const navItems = [
      { name: 'BMI Calculator', path: 'bmi.html' },
      { name: 'Workout Planner', path: 'workout.html' },
      { name: 'Water Tracker', path: 'water.html' },
      { name: 'Calorie Counter', path: 'calories.html' },
      { name: 'Meditation', path: 'meditation.html' },
      { name: 'Sleep Tracker', path: 'sleep.html' },
      { name: 'Step Counter', path: 'steps.html' }
    ];

    return (
      <header className="bg-white shadow-sm sticky top-0 z-50" data-name="header" data-file="components/Header.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <div className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-[var(--primary-color)] rounded-lg flex items-center justify-center">
                <div className="icon-heart-pulse text-xl text-white"></div>
              </div>
              <span className="text-2xl font-bold text-[var(--text-dark)]">FitLife</span>
            </div>

            <nav className="hidden md:flex space-x-6">
              {navItems.map((item, idx) => (
                <a key={idx} href={item.path} className="text-[var(--text-light)] hover:text-[var(--primary-color)] transition-colors">
                  {item.name}
                </a>
              ))}
            </nav>

            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2"
            >
              <div className={`icon-${isMobileMenuOpen ? 'x' : 'menu'} text-2xl text-[var(--text-dark)]`}></div>
            </button>
          </div>

          {isMobileMenuOpen && (
            <div className="md:hidden pb-4">
              {navItems.map((item, idx) => (
                <a key={idx} href={item.path} className="block py-2 text-[var(--text-light)] hover:text-[var(--primary-color)]">
                  {item.name}
                </a>
              ))}
            </div>
          )}
        </div>
      </header>
    );
  } catch (error) {
    console.error('Header component error:', error);
    return null;
  }
}