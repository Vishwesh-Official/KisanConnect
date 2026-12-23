
import { MapPin, Sprout } from 'lucide-react';

function WelcomeSection() {
  return (
    <section className="welcome-section">
      <div className="welcome-content">
        <p className="welcome-label">FARMER DASHBOARD</p>

        <h1>Welcome to KisanConnect</h1>

        <p className="welcome-description">
          Your farming journey starts here. Get useful updates,
          manage your crops and make better farming decisions.
        </p>

        <div className="welcome-location">
          <MapPin size={17} />
          <span>Set your farming location</span>
        </div>
      </div>

      <div className="welcome-illustration">
        <Sprout size={75} strokeWidth={1.3} />
      </div>
    </section>
  );
}

export default WelcomeSection;
