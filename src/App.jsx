import { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import './App.css';

function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('mobiles');

  // Static data
  const products = {
    mobiles: [
      { id: 1, name: 'iPhone', price: '29,999', desc: 'Latest iPhone with advanced features.', logo: "/images/iPhone.png" },
      { id: 2, name: 'Samsung', price: '9,999', desc: 'Powerful Android smartphone.' , logo: "/images/samsung.png"},
      { id: 3, name: 'Vivo', price: '9,999', desc: 'Pure Android experience.', logo: "/images/vivo.png" },
      { id: 4, name: 'Oppo', price: '9,999', desc: 'Fast charging and performance.' , logo: "/images/oppo.png"},
      { id: 5, name: 'Realme', price: '9,999', desc: 'Fast charging and performance.', logo: "/images/realme.png" },
      { id: 6, name: 'Redmi', price: '6,999', desc: 'Fast charging and performance.', logo: "/images/redmi.png" },
      { id: 7, name: 'POCO', price: '6,999', desc: 'Fast charging and performance.', logo: "/images/poco.png" },
      { id: 8, name: 'IQOO', price: '9,999', desc: 'Fast charging and performance.', logo: "/images/iqoo.png" },
      { id: 9, name: 'Motorola', price: '6,999', desc: 'Fast charging and performance.', logo: "/images/motorola.png" },
      { id: 10, name: 'Infinix', price: '9,999', desc: 'Fast charging and performance.', logo: "images/infinix.png" },
    ],
    tvs: [
      { id: 5, name: 'Samsung 75" 4K TV', price: '89,999', desc: 'Crystal clear 4K display.',logo: "/images/samsung_75.jpg" },
      { id: 6, name: 'TCL 75" QLED 4k TV', price: '59,999', desc: 'Vivid colors and smart features.', logo: "/images/tcl_75.jpg" },
      { id: 7, name: 'OnePlus 43" 4K TV', price: '13,999', desc: 'Stunning OLED picture quality.', logo: "/images/oneplus_75.jpg" },
      { id: 8, name: 'Redmi 43" UHD TV', price: '12,999', desc: 'Affordable UHD entertainment.', logo: "/images/redmi_43.jpg" },
      
    ],
    accessories: [
      { id: 9, name: 'Buds', price: '499', desc: 'Wireless earbuds with noise cancellation.', logo: "/images/buds.jpg" },
      { id: 10, name: 'Neckband', price: '299', desc: 'Fast wireless neckband.', logo: "/images/neckband.jpg" },
      { id: 11, name: 'Power Bank', price: '799', desc: 'Powerful battery backup.', logo: "/images/powerbank.jpg" },
      { id: 12, name: 'Charger & Cable', price: '199', desc: 'Charger and cable set.', logo: "/images/charger.jpg" },
    ],
  };

  const galleryImages = [
    '🏪', '📱', '🔧', '👥', '📺', '🎧', '💻', '📞', '🛍️', '📸', '🎉', '⭐',
  ];

  // Shop contact and location data
  const SHOP_DATA = {
    address: "Shop No. 4, Vishwa Complex, Near ICICI Bank, Opposite to Police Station, Main Road, Omerga, Maharashtra 413606",
    phone1: "+91 9373112120",
    phone2: "+91 7030508090",
    phone3: "+91 7796565090",
    whatsapp: "+91 9373112120",
    mapsUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3798.004371971557!2d76.62015017494578!3d17.83842998312771!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcf5b3eaa3ca337%3A0x3b2b1706084a2236!2sTulsi%20Mobiles%20Omerga!5e0!3m2!1sen!2sin!4v1769002871828!5m2!1sen!2sin",
    directionsUrl: "https://www.google.com/maps/dir//Tulsi+Mobiles+Omerga,+Mumbai+Highway+Rd,+Omerga,+Maharashtra+413606/@17.83843,76.6201502,17z/data=!3m1!4b1!4m9!4m8!1m0!1m5!1m1!1s0x3bcf5b3eaa3ca337:0x3b2b1706084a2236!2m2!1d76.6227251!2d17.83843!3e9?entry=ttu&g_ep=EgoyMDIyMDExMy4wIKXMDSoASAFQAw%E=I",
    mapSearchUrl: "https://maps.app.goo.gl/QfWQydp46hYww4Yc9"
  };

  const Navbar = () => (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo" onClick={() => setIsMenuOpen(false)}>Tulsi Mobile</Link>
        <div className={`nav-links ${isMenuOpen ? 'open' : ''}`}>
          <Link to="/" onClick={() => setIsMenuOpen(false)}>Home</Link>
          <Link to="/products" onClick={() => setIsMenuOpen(false)}>Products</Link>
          <Link to="/gallery" onClick={() => setIsMenuOpen(false)}>Gallery</Link>
          <Link to="/contact" onClick={() => setIsMenuOpen(false)}>Contact</Link>
        </div>
        <a href={SHOP_DATA.mapSearchUrl} target="_blank" rel="noopener noreferrer" className="location-button" title="Get Directions">
          Google Map
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
          </svg>
        </a>
        <a href={`tel:${SHOP_DATA.phone1}`} className="cta-button">Call Now</a>
        <div className={`hamburger ${isMenuOpen ? 'open' : ''}`} onClick={() => setIsMenuOpen(!isMenuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </div>
      </div>
    </nav>
  );

  const Footer = () => (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h3>Tulsi Mobile</h3>
            <p>Your trusted partner for mobile sales, repairs, and accessories. Quality service guaranteed.</p>
          </div>
          <div className="footer-section">
            <h3>Quick Links</h3>
            <Link to="/">Home</Link>
            <Link to="/products">Products</Link>
            <Link to="/gallery">Gallery</Link>
            <Link to="/contact">Contact</Link>
          </div>
          <div className="footer-section">
            <h3>Contact Details</h3>
            <p><strong>Phone:</strong></p>
            <p>+91 9373112120</p>
            <p>+91 7030508090</p>
            <p>+91 7796565090</p>
            <p><strong>WhatsApp:</strong> +91 9373112120</p>
            <p><strong>Email:</strong> info@tulsimobile.com</p>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; 2026 Tulsi Mobile. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );

  const Home = () => (
    <div className="page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Expert Mobile Sales & Repair Services</h1>
          <p>Discover the latest smartphones, get professional repairs, and find premium accessories. Trusted by thousands for genuine products and exceptional service.</p>
          <div className="hero-buttons">
            <Link to="/products" className="primary-btn">Explore Products</Link>
            <Link to="/contact" className="secondary-btn">Contact Us</Link>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section id="services" className="services">
        <div className="container">
          <h2>Our Services</h2>
          <div className="services-grid">
            <div className="service-card">
              <div className="service-icon">📱</div>
              <h3>Mobile Sales</h3>
              <p>Wide selection of latest smartphones from top brands like Apple, Samsung, and more at competitive prices.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🔧</div>
              <h3>Mobile Repair</h3>
              <p>Expert technicians provide fast and reliable repair services for screens, batteries, software, and hardware issues.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🔄</div>
              <h3>Phone Exchange</h3>
              <p>Trade in your old device for the latest models with the best exchange rates and instant evaluation.</p>
            </div>
            <div className="service-card">
              <div className="service-icon">🎧</div>
              <h3>Accessories</h3>
              <p>Premium accessories including cases, screen protectors, chargers, headphones, and wireless gadgets.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Tulsi Mobile */}
      <section id="why-choose" className="why-choose">
        <div className="container">
          <h2>Why Choose Tulsi Mobile</h2>
          <div className="features-grid">
            <div className="feature">
              <div className="icon">🛠️</div>
              <h3>Expert Experience</h3>
              <p>Over 15 years of experience in mobile technology and customer service.</p>
            </div>
            <div className="feature">
              <div className="icon">✅</div>
              <h3>Genuine Products</h3>
              <p>All products are 100% authentic with warranty and quality assurance.</p>
            </div>
            <div className="feature">
              <div className="icon">⚡</div>
              <h3>Fast Service</h3>
              <p>Quick turnaround times for repairs and same-day service available.</p>
            </div>
            <div className="feature">
              <div className="icon">💰</div>
              <h3>Competitive Pricing</h3>
              <p>Best prices in the market with transparent pricing and no hidden fees.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Statistics Section */}
      <section className="stats">
        <div className="container">
          <div className="stats-grid">
            <div className="stat-card">
              <h3>15+</h3>
              <p>Years of Experience</p>
            </div>
            <div className="stat-card">
              <h3>5000+</h3>
              <p>Happy Customers</p>
            </div>
            <div className="stat-card">
              <h3>1000+</h3>
              <p>Devices Repaired</p>
            </div>
            <div className="stat-card">
              <h3>99%</h3>
              <p>Customer Satisfaction</p>
            </div>
          </div>
        </div>
      </section>

      {/* Strong Call-To-Action Section */}
      <section className="cta-section">
        <div className="container">
          <h2>Ready to Upgrade Your Mobile Experience?</h2>
          <p>Contact Tulsi Mobile today for expert advice, unbeatable prices, and exceptional service. Your satisfaction is our priority!</p>
          <div className="cta-buttons">
            <a href={`https://wa.me/${SHOP_DATA.whatsapp}?text=Hello,%20I%20need%20help%20with%20mobile%20services`} target="_blank" rel="noopener noreferrer" className="whatsapp-btn">WhatsApp Us</a>
            <a href={`tel:${SHOP_DATA.phone1}`} className="call-btn">Call Now</a>
          </div>
        </div>
      </section>
    </div>
  );

  const Products = () => (
    <div className="page products-page">
      <div className="container">
        <div className="page-header">
          <h1>Our Products</h1>
          <p>Explore our wide range of mobiles, TVs, and accessories. All products come with warranty and quality guarantee.</p>
        </div>
        <div className="tabs">
          <button className={activeTab === 'mobiles' ? 'active' : ''} onClick={() => setActiveTab('mobiles')}>Mobiles</button>
          <button className={activeTab === 'tvs' ? 'active' : ''} onClick={() => setActiveTab('tvs')}>TVs</button>
          <button className={activeTab === 'accessories' ? 'active' : ''} onClick={() => setActiveTab('accessories')}>Accessories</button>
        </div>
        <div className="products-grid">
          {products[activeTab].map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img src={product.logo} alt={product.name} />
              </div>
              <div className="product-details">
                <div className="product-name">{product.name}</div>
                <div className="product-price">{product.price}</div>
                <a href={`https://wa.me/${SHOP_DATA.whatsapp}?text=Interested%20in%20${product.name}`} className="buy-btn">Buy Now</a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const Gallery = () => (
    <div className="page gallery-page">
      <div className="container">
        <div className="page-header">
          <h1>Gallery</h1>
          <p>Take a look at our shop, customer experiences, and past promotions.</p>
        </div>
        <div className="gallery-grid">
          {galleryImages.map((img, index) => (
            <div key={index} className="gallery-item">
              <div className="gallery-image">{img}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );

  const Contact = () => (
    <div className="page contact-page">
      <div className="container">
        <div className="page-header">
          <h1>Contact Us</h1>
          <p>Get in touch with us for all your mobile needs.</p>
        </div>
        <div className="contact-layout">
          <div className="contact-details">
            <div className="contact-info">
              <div className="info-item">
                <h3>📍 Address</h3>
                <p>{SHOP_DATA.address}</p>
              </div>
              <div className="info-item">
                <h3>📞 Phone</h3>
                <p>{SHOP_DATA.phone1}<br />{SHOP_DATA.phone2}<br />{SHOP_DATA.phone3}</p>
              </div>
              <div className="info-item">
                <h3>🕒 Business Hours</h3>
                <p>Monday - Sunday <br /> 10:00 AM - 8:00 PM</p>
              </div>
            </div>
            <div className="cta-buttons">
              <a href={`https://wa.me/${SHOP_DATA.whatsapp}?text=Hello,%20I%20need%20help%20with%20mobile%20services`} target="_blank" rel="noopener noreferrer" className="whatsapp-btn">WhatsApp Us</a>
              <a href={`tel:${SHOP_DATA.phone1}`} className="call-btn">Call Now</a>
              <a href={SHOP_DATA.directionsUrl} target="_blank" rel="noopener noreferrer" className="directions-btn">Get Directions</a>
            </div>
          </div>
          <div className="map-container">
            {/* Google Maps Embed - Shows Tulsi Mobile location */}
            <iframe
              src={SHOP_DATA.mapsUrl}
              width="100%"
              height="400"
              style={{ border: 0 }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Tulsi Mobile Location on Google Maps"
            ></iframe>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <Router>
      <div className="app">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/products" element={<Products />} />
          <Route path="/gallery" element={<Gallery />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
