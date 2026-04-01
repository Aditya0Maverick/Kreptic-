import { useEffect, useState } from 'react';
import doctorData from './data/doctor.json';
import '../styles/doctor.css';

export default function App() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // WhatsApp link generator
  const getWhatsAppLink = () => {
    const message = encodeURIComponent(`Hi Dr. ${doctorData.hero.name.split(' ')[1]}, I would like to book a consultation for aesthetic procedures.`);
    return `https://wa.me/${doctorData.contact.whatsapp}?text=${message}`;
  };

  useEffect(() => {
    // Smooth scroll animation on scroll
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);

      // Animate elements on scroll
      const elements = document.querySelectorAll('.animate-on-scroll');
      elements.forEach((element) => {
        const elementTop = element.getBoundingClientRect().top;
        const windowHeight = window.innerHeight;
        if (elementTop < windowHeight - 100) {
          element.classList.add('visible');
        }
      });
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Thank you for your interest! This is a demo form. In a real website, this would send your information to the doctor\'s office.');
  };

  return (
    <div className="doctor-website">
      {/* Google Fonts */}
      <link rel="preconnect" href="https://fonts.googleapis.com" />
      <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      <link
        href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=Inter:wght@400;500;600;700&display=swap"
        rel="stylesheet"
      />

      {/* Navbar */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-container">
          <a href="#hero" className="navbar-logo" onClick={(e) => handleNavClick(e, '#hero')}>
            {doctorData.hero.name.split(' ')[1]}
          </a>
          <ul className={`navbar-menu ${isMobileMenuOpen ? 'active' : ''}`}>
            <li>
              <a href="#about" className="navbar-link" onClick={(e) => handleNavClick(e, '#about')}>
                About
              </a>
            </li>
            <li>
              <a href="#services" className="navbar-link" onClick={(e) => handleNavClick(e, '#services')}>
                Services
              </a>
            </li>
            <li>
              <a href="#gallery" className="navbar-link" onClick={(e) => handleNavClick(e, '#gallery')}>
                Gallery
              </a>
            </li>
            <li>
              <a href="#testimonials" className="navbar-link" onClick={(e) => handleNavClick(e, '#testimonials')}>
                Testimonials
              </a>
            </li>
            <li>
              <a 
                href={getWhatsAppLink()} 
                className="navbar-cta"
                target="_blank"
                rel="noopener noreferrer"
              >
                Book Consultation
              </a>
            </li>
          </ul>
          <button className="navbar-toggle" onClick={toggleMobileMenu}>
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section id="hero" className="hero">
        <div className="hero-container">
          <div className="hero-content">
            <p className="hero-subtitle">{doctorData.hero.subtitle}</p>
            <h1 className="hero-title">{doctorData.hero.name}</h1>
            <p className="hero-tagline">{doctorData.hero.tagline}</p>
            <p className="hero-description">{doctorData.hero.description}</p>
            <a 
              href={getWhatsAppLink()} 
              className="hero-cta"
              target="_blank"
              rel="noopener noreferrer"
            >
              {doctorData.hero.ctaText}
            </a>
          </div>
          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1659353885824-1199aeeebfc6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb25maWRlbnQlMjBkb2N0b3IlMjBtZWRpY2FsJTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3NDUzMDc2M3ww&ixlib=rb-4.1.0&q=80&w=1080"
              alt={doctorData.hero.name}
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="section about">
        <div className="section-container">
          <div className="about-content animate-on-scroll">
            <div className="about-image">
              <img
                src="https://images.unsplash.com/photo-1743051883392-0070ca946873?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBtZWRpY2FsJTIwb2ZmaWNlJTIwaW50ZXJpb3IlMjBsdXh1cnl8ZW58MXx8fHwxNzc0NTMwNzU2fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Medical Office"
              />
            </div>
            <div className="about-text">
              <h2>{doctorData.about.title}</h2>
              <p className="about-bio">{doctorData.about.bio}</p>
              <div className="about-highlights">
                {doctorData.about.highlights.map((highlight, index) => (
                  <div key={index} className="highlight-item">
                    <span className="highlight-icon">✓</span>
                    <span className="highlight-text">{highlight}</span>
                  </div>
                ))}
              </div>
              <div className="about-certifications">
                <h3>Board Certifications</h3>
                <ul className="certifications-list">
                  {doctorData.about.certifications.map((cert, index) => (
                    <li key={index}>{cert}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="section services">
        <div className="section-container">
          <div className="section-header animate-on-scroll">
            <p className="section-subtitle">Expertise</p>
            <h2 className="section-title">Our Services</h2>
            <p className="section-description">
              Comprehensive aesthetic solutions tailored to your unique goals and desires
            </p>
          </div>
          <div className="services-grid">
            {doctorData.services.map((service) => (
              <div key={service.id} className="service-card animate-on-scroll">
                <span className="service-icon">{service.icon}</span>
                <h3>{service.title}</h3>
                <p>{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section id="gallery" className="section gallery">
        <div className="section-container">
          <div className="section-header animate-on-scroll">
            <p className="section-subtitle">{doctorData.gallery.subtitle}</p>
            <h2 className="section-title">{doctorData.gallery.title}</h2>
            <p className="section-description">
              Witness the transformative power of expert surgical artistry
            </p>
          </div>
          <div className="gallery-grid">
            <div className="gallery-item animate-on-scroll">
              <img
                src="https://images.unsplash.com/photo-1622399591207-269e63936861?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3NtZXRpYyUyMHN1cmdlcnklMjByZXN1bHQlMjBiZWZvcmV8ZW58MXx8fHwxNzc0NTMwNzU5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Before After"
              />
              <div className="gallery-overlay">
                <span>Before & After</span>
              </div>
            </div>
            <div className="gallery-item animate-on-scroll">
              <img
                src="https://images.unsplash.com/photo-1567607643225-64179bdb3326?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGZhY2UlMjBwcm9maWxlJTIwYmVhdXR5fGVufDF8fHx8MTc3NDUzMDc1OXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Patient Result"
              />
              <div className="gallery-overlay">
                <span>Natural Beauty</span>
              </div>
            </div>
            <div className="gallery-item animate-on-scroll">
              <img
                src="https://images.unsplash.com/photo-1770235622504-3851a96ac6ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlbGVnYW50JTIwd29tYW4lMjBwb3J0cmFpdCUyMGNvbmZpZGVudHxlbnwxfHx8fDE3NzQ1MzA3NTl8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Confident Result"
              />
              <div className="gallery-overlay">
                <span>Enhanced Confidence</span>
              </div>
            </div>
            <div className="gallery-item animate-on-scroll">
              <img
                src="https://images.unsplash.com/photo-1613381741586-dd07826edc19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJlYXV0eSUyMHBvcnRyYWl0JTIwbmF0dXJhbHxlbnwxfHx8fDE3NzQ1MzA3NjN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Beautiful Result"
              />
              <div className="gallery-overlay">
                <span>Radiant Beauty</span>
              </div>
            </div>
            <div className="gallery-item animate-on-scroll">
              <img
                src="https://images.unsplash.com/photo-1645927790904-b307b37e276a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiZWF1dGlmdWwlMjB3b21hbiUyMGZhY2UlMjBjbG9zZXVwfGVufDF8fHx8MTc3NDUzMDc2M3ww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Facial Enhancement"
              />
              <div className="gallery-overlay">
                <span>Facial Harmony</span>
              </div>
            </div>
            <div className="gallery-item animate-on-scroll">
              <img
                src="https://images.unsplash.com/photo-1622399591207-269e63936861?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb3NtZXRpYyUyMHN1cmdlcnklMjByZXN1bHQlMjBiZWZvcmV8ZW58MXx8fHwxNzc0NTMwNzU5fDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Transformation"
              />
              <div className="gallery-overlay">
                <span>Life-Changing</span>
              </div>
            </div>
            <div className="gallery-item animate-on-scroll">
              <img
                src="https://images.unsplash.com/photo-1567607643225-64179bdb3326?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGZhY2UlMjBwcm9maWxlJTIwYmVhdXR5fGVufDF8fHx8MTc3NDUzMDc1OXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Profile View"
              />
              <div className="gallery-overlay">
                <span>Perfect Profile</span>
              </div>
            </div>
            <div className="gallery-item animate-on-scroll">
              <img
                src="https://images.unsplash.com/photo-1613381741586-dd07826edc19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3b21hbiUyMGJlYXV0eSUyMHBvcnRyYWl0JTIwbmF0dXJhbHxlbnwxfHx8fDE3NzQ1MzA3NjN8MA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Natural Look"
              />
              <div className="gallery-overlay">
                <span>Timeless Elegance</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section id="testimonials" className="section testimonials">
        <div className="section-container">
          <div className="section-header animate-on-scroll">
            <p className="section-subtitle">Patient Reviews</p>
            <h2 className="section-title">What Our Patients Say</h2>
            <p className="section-description">
              Real stories from real patients who trusted us with their transformation
            </p>
          </div>
          <div className="testimonials-grid">
            {doctorData.testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card animate-on-scroll">
                <div className="testimonial-rating">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <span key={i} className="star">★</span>
                  ))}
                </div>
                <p className="testimonial-text">"{testimonial.text}"</p>
                <div className="testimonial-author">
                  <span className="testimonial-name">{testimonial.name}</span>
                  <span className="testimonial-procedure">{testimonial.procedure}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Contact Section */}
      <section id="contact" className="section contact">
        <div className="section-container">
          <div className="section-header animate-on-scroll">
            <p className="section-subtitle">Get In Touch</p>
            <h2 className="section-title">{doctorData.contact.title}</h2>
            <p className="section-description">{doctorData.contact.subtitle}</p>
          </div>
          <div className="contact-content" style={{ gridTemplateColumns: '1fr', maxWidth: '600px', margin: '0 auto' }}>
            <div className="contact-info animate-on-scroll">
              <h3>Contact Information</h3>
              <p>We look forward to meeting you and discussing how we can help you achieve your aesthetic goals.</p>
              <div className="contact-details">
                <div className="contact-item">
                  <span className="contact-icon">📞</span>
                  <div className="contact-item-content">
                    <h4>Phone</h4>
                    <p>{doctorData.contact.phone}</p>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">✉️</span>
                  <div className="contact-item-content">
                    <h4>Email</h4>
                    <p>{doctorData.contact.email}</p>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📍</span>
                  <div className="contact-item-content">
                    <h4>Address</h4>
                    <p>{doctorData.contact.address}</p>
                  </div>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">🕐</span>
                  <div className="contact-item-content">
                    <h4>Hours</h4>
                    <p>{doctorData.contact.hours}</p>
                  </div>
                </div>
              </div>
              <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                <a 
                  href={getWhatsAppLink()} 
                  className="hero-cta"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{ display: 'inline-block' }}
                >
                  Book Consultation via WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-content">
          <div className="footer-logo">{doctorData.hero.name}</div>
          <p>{doctorData.hero.subtitle}</p>
          <p>© 2026 {doctorData.hero.name}. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}