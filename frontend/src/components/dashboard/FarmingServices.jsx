
import {
  Sprout,
  CloudSun,
  MessageCircle,
  ScanSearch,
  Store,
  Landmark,
  Tractor,
  BookOpen,
  ArrowRight,
} from 'lucide-react';

import { Link } from 'react-router-dom';

const services = [
  {
    title: 'Crop Advisor',
    description: 'Find suitable crops and get farming guidance.',
    icon: Sprout,
    path: '/crops',
    color: 'green',
  },
  {
    title: 'Weather Updates',
    description: 'Understand weather conditions and forecasts.',
    icon: CloudSun,
    path: '/weather',
    color: 'blue',
  },
  {
    title: 'AI Farming Assistant',
    description: 'Ask farming questions in your language.',
    icon: MessageCircle,
    path: '/assistant',
    color: 'purple',
  },
  {
    title: 'Disease Detection',
    description: 'Get crop health insights from leaf images.',
    icon: ScanSearch,
    path: '/disease',
    color: 'orange',
  },
  {
    title: 'Mandi Prices',
    description: 'Explore agricultural market prices.',
    icon: Store,
    path: '/mandi',
    color: 'gold',
  },
  {
    title: 'Government Schemes',
    description: 'Discover agricultural support programmes.',
    icon: Landmark,
    path: '/schemes',
    color: 'blue',
  },
  {
    title: 'Equipment Rental',
    description: 'Explore available farming machinery.',
    icon: Tractor,
    path: '/equipment',
    color: 'green',
  },
  {
    title: 'Crop Guides',
    description: 'Learn about sowing, irrigation and crop care.',
    icon: BookOpen,
    path: '/crop-guides',
    color: 'gold',
  },
];

function FarmingServices() {
  return (
    <section className="farming-services">
      <div className="dashboard-section-title">
        <h2>Farming Services</h2>
        <p>Everything you need to support your farming activities.</p>
      </div>

      <div className="services-grid">
        {services.map((service) => {
          const Icon = service.icon;

          return (
            <Link
              to={service.path}
              className="service-card"
              key={service.title}
            >
              <div className={`service-icon ${service.color}`}>
                <Icon size={25} />
              </div>

              <h3>{service.title}</h3>
              <p>{service.description}</p>

              <span className="service-link">
                Explore <ArrowRight size={15} />
              </span>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

export default FarmingServices;
