
import WelcomeSection from '../components/dashboard/WelcomeSection';
import OverviewCards from '../components/dashboard/OverviewCards';
import FarmingServices from '../components/dashboard/FarmingServices';

function Dashboard() {
  return (
    <div className="dashboard-content">
      <WelcomeSection />
      <OverviewCards />
      <FarmingServices />
    </div>
  );
}

export default Dashboard;
