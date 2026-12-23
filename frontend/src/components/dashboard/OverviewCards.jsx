
import {
  CloudSun,
  Sprout,
  TrendingUp,
  BellRing,
} from 'lucide-react';

const overviewItems = [
  {
    title: 'Weather',
    value: 'Not available yet',
    description: 'Connect your location for updates',
    icon: CloudSun,
    color: 'green',
  },
  {
    title: 'My Crops',
    value: 'No crops added',
    description: 'Add your crops to get guidance',
    icon: Sprout,
    color: 'gold',
  },
  {
    title: 'Mandi Prices',
    value: 'Not available yet',
    description: 'Check nearby market prices',
    icon: TrendingUp,
    color: 'blue',
  },
  {
    title: 'Farm Alerts',
    value: 'No new alerts',
    description: 'Important farming updates appear here',
    icon: BellRing,
    color: 'orange',
  },
];

function OverviewCards() {
  return (
    <section className="overview-section">
      <div className="dashboard-section-title">
        <h2>Your Farm Overview</h2>
        <p>A quick look at your farming information.</p>
      </div>

      <div className="overview-grid">
        {overviewItems.map((item) => {
          const Icon = item.icon;

          return (
            <article className="overview-card" key={item.title}>
              <div className={`overview-icon ${item.color}`}>
                <Icon size={23} />
              </div>

              <h3>{item.title}</h3>
              <p className="overview-value">{item.value}</p>
              <p className="overview-description">
                {item.description}
              </p>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default OverviewCards;
