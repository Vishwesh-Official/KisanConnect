
import '../App.css'

const features = [
  {
    title: 'Crop Planning',
    description: 'Plan crops according to your soil, season and location.',
    image: 'https://images.unsplash.com/photo-1499529112087-3cb3b73cec95?w=900&q=85',
    alt: 'Agricultural crops growing in a field',
  },
  {
    title: 'Weather Updates',
    description: 'Access weather forecasts and important farming alerts.',
    image: 'https://images.unsplash.com/photo-1534088568595-a066f410bcda?w=900&q=85',
    alt: 'Clouds and changing weather',
  },
  {
    title: 'Crop Health',
    description: 'Identify possible crop problems and understand plant health.',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=900&q=85',
    alt: 'Healthy green plants',
  },
  {
    title: 'AI Farming Assistant',
    description: 'Get helpful agricultural information in simple language.',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=900&q=85',
    alt: 'Farmland and agricultural work',
  },
  {
    title: 'Equipment Rental',
    description: 'Find tractors and other equipment for your farm.',
    image: 'https://images.unsplash.com/photo-1530267981375-f0de937f5f13?w=900&q=85',
    alt: 'Agricultural machinery',
  },
  {
    title: 'Mandi Prices',
    description: 'Explore crop prices and compare agricultural markets.',
    image: 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&q=85',
    alt: 'Agricultural fields',
  },
  {
    title: 'Government Schemes',
    description: 'Discover government support and farmer welfare schemes.',
    image: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?w=900&q=85',
    alt: 'Beautiful agricultural landscape',
  },
  {
    title: 'Sell Your Produce',
    description: 'Explore opportunities to connect with buyers.',
    image: 'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=900&q=85',
    alt: 'Harvested agricultural produce',
  },
]

function Home() {
  return (
    <>
      <nav className="navbar">
        <a className="brand" href="#home" aria-label="KisanConnect home">
          <div className="brand-icon">
            <svg viewBox="0 0 48 48" fill="none" aria-hidden="true">
              <path
                d="M24 39V19"
                stroke="currentColor"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M23 28C13 28 9 21 10 13C19 13 26 18 23 28Z"
                fill="currentColor"
              />
              <path
                d="M25 21C25 11 32 7 40 8C40 17 34 24 25 21Z"
                fill="currentColor"
              />
              <path
                d="M24 39C20 34 16 33 12 33"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
          <span className="brand-name">KisanConnect</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#features">Features</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </div>

        <button className="login-btn" type="button">
          Login
        </button>
      </nav>

      <main>
        <section className="hero" id="home">
          <div className="hero-content">
            <p className="tagline">
              SMART FARMING. BETTER DECISIONS.
            </p>

            <h1>
              Empowering Farmers,
              <span>Growing a Better Future.</span>
            </h1>

            <p className="hero-description">
              Your all-in-one farming companion for crop planning,
              weather updates, expert guidance, equipment, market
              prices and everything agriculture.
            </p>

            <div className="hero-buttons">
              <button className="primary-btn" type="button">
                Get Started
              </button>

              <a className="secondary-btn" href="#features">
                Explore Features
              </a>
            </div>
          </div>
        </section>

        <section className="features" id="features">
          <div className="section-heading">
            <p className="tagline">YOUR FARM. ONE PLATFORM.</p>
            <h2>Everything Your Farm Needs</h2>
            <p>
              Smart tools and useful services to support every
              stage of your farming journey.
            </p>
          </div>

          <div className="feature-grid">
            {features.map((feature) => (
              <article className="feature-card" key={feature.title}>
                <div className="feature-image-wrapper">
                  <img
                    src={feature.image}
                    alt={feature.alt}
                    className="feature-image"
                    loading="lazy"
                  />
                </div>

                <div className="feature-info">
                  <h3>{feature.title}</h3>
                  <p>{feature.description}</p>
                  <a href="#contact" className="feature-link">
                    Explore service
                    <span aria-hidden="true">→</span>
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="about" id="about">
          <div className="about-content">
            <p className="tagline">ABOUT KISANCONNECT</p>
            <h2>One Platform. Every Farming Need.</h2>
            <p>
              KisanConnect aims to bring farming information,
              technology, resources and services together in
              one accessible platform for farmers.
            </p>
          </div>
        </section>
      </main>

      <footer id="contact">
        <div className="footer-brand">KisanConnect</div>
        <p>Smart Farming. Better Decisions. Stronger Farmers.</p>
        <p className="copyright">
          © 2026 KisanConnect. All rights reserved.
        </p>
      </footer>
    </>
  )
}

export default Home;