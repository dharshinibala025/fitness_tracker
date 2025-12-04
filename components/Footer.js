function Footer() {
  try {
    return (
      <footer className="bg-gray-900 text-white py-12" data-name="footer" data-file="components/Footer.js">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-10 h-10 bg-[var(--primary-color)] rounded-lg flex items-center justify-center">
                  <div className="icon-heart-pulse text-xl text-white"></div>
                </div>
                <span className="text-2xl font-bold">FitLife</span>
              </div>
              <p className="text-gray-400">
                Your complete health and fitness companion for a better lifestyle.
              </p>
            </div>

            <div>
              <h3 className="font-bold mb-4">Quick Links</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="bmi.html" className="hover:text-[var(--primary-color)]">BMI Calculator</a></li>
                <li><a href="workout.html" className="hover:text-[var(--primary-color)]">Workout Planner</a></li>
                <li><a href="calories.html" className="hover:text-[var(--primary-color)]">Calorie Counter</a></li>
              </ul>
            </div>

            <div>
              <h3 className="font-bold mb-4">More Tools</h3>
              <ul className="space-y-2 text-gray-400">
                <li><a href="meditation.html" className="hover:text-[var(--primary-color)]">Meditation Timer</a></li>
                <li><a href="sleep.html" className="hover:text-[var(--primary-color)]">Sleep Tracker</a></li>
                <li><a href="steps.html" className="hover:text-[var(--primary-color)]">Step Counter</a></li>
              </ul>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-gray-400">
            <p>&copy; 2025 FitLife. All rights reserved.</p>
          </div>
        </div>
      </footer>
    );
  } catch (error) {
    console.error('Footer component error:', error);
    return null;
  }
}