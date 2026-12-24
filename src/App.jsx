import { useEffect, useState } from "react";
import { Link, NavLink, Route, Routes, useLocation, useNavigate } from "react-router-dom";
import {
  ArrowRight, CalendarDays, Camera, Check, Clock3,
  Menu, MessageCircle, Phone, Sparkles, Star, X
} from "lucide-react";

const photos = {
  leopard: "https://images.unsplash.com/photo-1456926631375-92c8ce872def?auto=format&fit=crop&w=1800&q=88",
  leopardClose: "https://images.unsplash.com/photo-1566489564594-f2163930c034?auto=format&fit=crop&w=1400&q=88",
  portrait: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=1400&q=88",
  beauty: "https://images.unsplash.com/photo-1487412947147-5cebf100ffe2?auto=format&fit=crop&w=1400&q=88",
  face: "https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?auto=format&fit=crop&w=1400&q=88",
  lashes: "https://images.unsplash.com/photo-1585652757141-8a5c20e7a6a2?auto=format&fit=crop&w=1400&q=88",
  nails: "https://images.unsplash.com/photo-1604654894610-df63bc536371?auto=format&fit=crop&w=1400&q=88",
  salon: "https://images.unsplash.com/photo-1526045612212-70caf35c14df?auto=format&fit=crop&w=1400&q=88",
  flower: "https://images.unsplash.com/photo-1497250681960-ef046c08a56e?auto=format&fit=crop&w=1400&q=88",
  model: "https://images.unsplash.com/photo-1519699047748-de8e457a634e?auto=format&fit=crop&w=1400&q=88",
};

const services = [
  { name: "Lash Extensions", category: "Eyes", price: "Price on consultation", duration: "1–2 hours", image: photos.lashes, description: "Custom, weightless lash mapping tailored to your natural features and desired impact." },
  { name: "Signature Facial", category: "Skin", price: "Price on consultation", duration: "60–75 min", image: photos.face, description: "A restorative facial ritual focused on hydration, radiance and a refined finish." },
  { name: "Luxury Mani", category: "Nails", price: "Price on consultation", duration: "60 min", image: photos.nails, description: "Meticulous shaping, detailed cuticle care and a glossy, polished finish." },
  { name: "Brow Sculpt", category: "Brows", price: "Price on consultation", duration: "45 min", image: photos.beauty, description: "Precision shaping and grooming designed to frame your face with quiet confidence." },
];

function ScrollToTop() {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pathname]);
  return null;
}

function Logo({ light = false }) {
  return (
    <Link className={`logo ${light ? "logo-light" : ""}`} to="/" aria-label="Rori's Baddie Lounge home">
      <span className="logo-mark">R</span>
      <span className="logo-copy"><strong>RORI'S</strong><small>BADDIE LOUNGE</small></span>
    </Link>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location.pathname]);
  return (
    <header className="header">
      <Logo light />
      <button className="menu-toggle" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        {open ? <X /> : <Menu />}
      </button>
      <nav className={open ? "nav open" : "nav"} aria-label="Primary navigation">
        <NavLink to="/services">Services</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <Link className="nav-book" to="/book">Book appointment <ArrowRight size={16} /></Link>
      </nav>
    </header>
  );
}

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-main">
        <div>
          <Logo />
          <p className="footer-tag">Look Good. Feel Good. Be a Baddie.</p>
        </div>
        <div className="footer-links">
          <div><small>Explore</small><Link to="/services">Services</Link><Link to="/about">Our story</Link><Link to="/contact">Contact</Link></div>
          <div><small>Visit</small><p>Location details<br />to be confirmed</p></div>
          <div><small>Connect</small><a href="#" aria-label="Instagram"><Camera size={17} /> Instagram</a><a href="#" aria-label="TikTok">TikTok</a></div>
        </div>
      </div>
      <div className="footer-bottom"><span>© {new Date().getFullYear()} Rori's Baddie Lounge</span><span>Luxury beauty, confidently yours.</span></div>
    </footer>
  );
}

function EditorialButton({ to = "/book", children = "Book appointment", className = "" }) {
  return <Link className={`editorial-button ${className}`} to={to}><span>{children}</span><ArrowRight size={18} /></Link>;
}

function SectionTitle({ eyebrow, title, inverted = false }) {
  return <div className={`section-title ${inverted ? "inverted" : ""}`}><span>{eyebrow}</span><h2>{title}</h2></div>;
}

function Home() {
  return (
    <main>
      <section className="hero">
        <img src={photos.leopard} alt="Leopard portrait representing Rori's Baddie Lounge" />
        <div className="hero-shade" />
        <div className="hero-copy">
          <p className="eyebrow">RORI'S BADDIE LOUNGE</p>
          <h1>Own your<br /><em>beauty.</em></h1>
          <p className="hero-tagline">Look Good. Feel Good. Be a Baddie.</p>
          <EditorialButton />
        </div>
        <div className="hero-rail"><span>01</span><i /><span>Beauty with confidence</span></div>
      </section>

      <section className="intro section-pad">
        <div className="intro-art">
          <img src={photos.portrait} alt="Beauty portrait" />
          <div className="hibiscus" aria-hidden="true"><span /><span /><span /><span /><span /><i /></div>
        </div>
        <div className="intro-copy">
          <SectionTitle eyebrow="The lounge" title="Where beauty becomes a state of mind." />
          <p>Rori's is a destination for polished beauty and unapologetic confidence. Every detail is considered, every treatment personal, and every appointment designed to leave you feeling completely yourself—only elevated.</p>
          <Link className="text-link" to="/about">Discover our story <ArrowRight size={16} /></Link>
        </div>
      </section>

      <section className="featured">
        <div className="featured-head section-pad">
          <SectionTitle eyebrow="Beauty, considered" title="Signature treatments" inverted />
          <EditorialButton to="/services" className="button-cream">View all services</EditorialButton>
        </div>
        <div className="service-editorial">
          {services.slice(0, 4).map((service, index) => (
            <Link className={`feature-item item-${index + 1}`} to="/services" key={service.name}>
              <img src={service.image} alt={service.name} />
              <div><span>0{index + 1}</span><h3>{service.name}</h3><ArrowRight /></div>
            </Link>
          ))}
        </div>
      </section>

      <section className="why section-pad">
        <SectionTitle eyebrow="The Rori standard" title="More than a beauty appointment." />
        <div className="why-grid">
          <article><span>01</span><h3>Personal, always</h3><p>Thoughtful consultations and treatments shaped around your features, lifestyle and confidence.</p></article>
          <article><span>02</span><h3>Beautifully detailed</h3><p>Precision, premium products and considered artistry in every finishing touch.</p></article>
          <article><span>03</span><h3>Your moment</h3><p>A warm, elevated experience where you can pause, reset and leave feeling luminous.</p></article>
          <article><span>04</span><h3>Self-love first</h3><p>A calm, luxurious space to celebrate your beauty and feel completely yourself.</p></article>
        </div>
      </section>

      <section className="testimonial">
        <img src={photos.leopardClose} alt="Leopard" />
        <div className="testimonial-overlay" />
        <div className="testimonial-copy">
          <div className="stars">{[1,2,3,4,5].map(i => <Star key={i} size={14} fill="currentColor" />)}</div>
          <blockquote>“Beauty that feels like confidence.”</blockquote>
          <p>Client testimonials will appear here once verified.</p>
        </div>
      </section>

      <section className="instagram section-pad">
        <div className="instagram-head"><SectionTitle eyebrow="Follow the lounge" title="@rorisbaddielounge" /><a href="#" className="text-link">Instagram <ArrowRight size={16} /></a></div>
        <div className="insta-grid">
          {[photos.beauty, photos.nails, photos.leopard, photos.face, photos.model].map((src, i) => (
            <a href="#" key={src} aria-label={`View Instagram post ${i + 1}`}><img src={src} alt="" /><span><Camera /></span></a>
          ))}
        </div>
      </section>

      <section className="final-cta">
        <div><p>Ready when you are</p><h2>Your glow is<br /><em>waiting.</em></h2></div>
        <EditorialButton className="button-cream" />
      </section>
    </main>
  );
}

function Services() {
  const [category, setCategory] = useState("All");
  const categories = ["All", ...new Set(services.map(s => s.category))];
  const visible = category === "All" ? services : services.filter(s => s.category === category);
  return (
    <main>
      <section className="page-hero services-hero">
        <img src={photos.leopard} alt="Leopard in the wild" />
        <div className="page-hero-shade" />
        <div><p className="eyebrow">The treatment menu</p><h1>Beauty,<br /><em>artfully delivered.</em></h1></div>
      </section>
      <section className="services-list section-pad">
        <div className="filter-row" role="group" aria-label="Filter services">
          {categories.map(item => <button className={category === item ? "active" : ""} onClick={() => setCategory(item)} key={item}>{item}</button>)}
        </div>
        {visible.map((service, i) => (
          <article className="service-row" key={service.name}>
            <div className="service-number">0{i + 1}</div>
            <img src={service.image} alt={service.name} />
            <div className="service-info"><p>{service.category}</p><h2>{service.name}</h2><div className="service-meta"><span><Clock3 size={16} /> {service.duration}</span><span>{service.price}</span></div><p className="description">{service.description}</p></div>
            <Link className="circle-button" to="/book" aria-label={`Book ${service.name}`}><ArrowRight /></Link>
          </article>
        ))}
      </section>
      <section className="service-note"><Sparkles /><p>Have a specific look in mind? Choose a consultation appointment so we can create a plan just for you.</p><Link to="/contact">Speak with us <ArrowRight size={16} /></Link></section>
    </main>
  );
}

function About() {
  return (
    <main>
      <section className="about-hero">
        <div className="about-image"><img src={photos.model} alt="Editorial beauty portrait" /><span className="image-caption">Confidence, elevated</span></div>
        <div className="about-copy"><p className="eyebrow">Our story</p><h1>Softness is<br />not <em>small.</em></h1><p>Rori's Baddie Lounge was created around one belief: beauty should make you feel more like yourself, never less.</p></div>
        <img className="about-leopard" src={photos.leopard} alt="Leopard brand motif" />
      </section>
      <section className="manifesto section-pad">
        <SectionTitle eyebrow="Our philosophy" title="Beauty with presence." />
        <div><p>We blend intimate, attentive care with high standards and a bold point of view. The result is beauty that feels luxurious, lasting and completely individual.</p><p>Every detail—from the welcome to the finishing touch—is part of a self-care experience made to restore, express and celebrate you.</p></div>
      </section>
      <section className="values">
        {["Confidence", "Care", "Craft", "Character"].map((value, i) => <article key={value}><span>0{i+1}</span><h2>{value}</h2></article>)}
      </section>
    </main>
  );
}

function Booking() {
  const [selectedService, setSelectedService] = useState("");
  const [selectedDate, setSelectedDate] = useState("");
  const [selectedTime, setSelectedTime] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const navigate = useNavigate();
  const dates = ["Dec 28", "Dec 29", "Dec 30", "Dec 31", "Jan 02"];
  const times = ["9:30 AM", "11:00 AM", "12:30 PM", "2:00 PM", "4:30 PM", "6:00 PM"];

  if (confirmed) return (
    <main className="booking-page">
      <section className="booking-confirm">
        <div className="confirm-mark"><Check /></div>
        <p className="eyebrow">Booking request received</p>
        <h1>You’re on<br />the <em>list.</em></h1>
        <p>This is a booking request. The lounge should confirm availability, final price and appointment details with you directly.</p>
        <button className="editorial-button" onClick={() => navigate("/")}><span>Return home</span><ArrowRight /></button>
      </section>
    </main>
  );

  return (
    <main className="booking-page">
      <section className="booking-heading"><p className="eyebrow">Reserve your moment</p><h1>Book an<br /><em>appointment</em></h1></section>
      <form className="booking-layout" onSubmit={(event) => { event.preventDefault(); setConfirmed(true); }}>
        <div className="booking-form">
          <fieldset><legend><span>01</span> Choose a service</legend><div className="choice-grid">
            {services.map(service => <button type="button" className={selectedService === service.name ? "selected" : ""} onClick={() => setSelectedService(service.name)} key={service.name}><span>{service.name}</span><small>{service.duration}</small>{selectedService === service.name && <Check size={16} />}</button>)}
          </div></fieldset>
          <fieldset><legend><span>02</span> Choose a date</legend><div className="date-grid">
            {dates.map(date => <button type="button" className={selectedDate === date ? "selected" : ""} onClick={() => setSelectedDate(date)} key={date}><small>{date.slice(-2) === "28" ? "MON" : "DAY"}</small><strong>{date.split(" ")[1]}</strong></button>)}
          </div></fieldset>
          <fieldset><legend><span>03</span> Choose a time</legend><div className="time-grid">
            {times.map(time => <button type="button" className={selectedTime === time ? "selected" : ""} onClick={() => setSelectedTime(time)} key={time}>{time}</button>)}
          </div></fieldset>
          <fieldset><legend><span>04</span> Your details</legend><div className="customer-grid">
            <label>Full name<input required name="name" placeholder="Your name" /></label>
            <label>Phone number<input required name="phone" type="tel" placeholder="+1 000 000 0000" /></label>
            <label className="wide">Email address<input required name="email" type="email" placeholder="you@example.com" /></label>
            <label className="wide">Notes<textarea name="notes" placeholder="Anything you'd like us to know?" /></label>
          </div></fieldset>
        </div>
        <aside className="booking-summary">
          <p>Your booking summary</p>
          <div><span>Service</span><strong>{selectedService || "Not selected"}</strong></div>
          <div><span>Date</span><strong>{selectedDate || "Not selected"}</strong></div>
          <div><span>Time</span><strong>{selectedTime || "Not selected"}</strong></div>
          <hr />
          <small>Pricing and availability are confirmed by the lounge.</small>
          <button className="summary-button" type="submit" disabled={!selectedService || !selectedDate || !selectedTime}>Request appointment <ArrowRight size={17} /></button>
        </aside>
      </form>
    </main>
  );
}

function Contact() {
  return (
    <main>
      <section className="contact-hero">
        <div><p className="eyebrow">Get in touch</p><h1>Let’s talk<br /><em>beauty.</em></h1></div>
        <img src={photos.beauty} alt="Beauty portrait" />
      </section>
      <section className="contact-content section-pad">
        <div className="contact-info">
          <SectionTitle eyebrow="Visit or contact" title="The lounge is here for you." />
          <div className="contact-list">
            <div><Phone /><p><small>Call or WhatsApp</small><strong>Number to be confirmed</strong></p></div>
            <div><MessageCircle /><p><small>Social</small><strong>@rorisbaddielounge</strong></p></div>
            <div><CalendarDays /><p><small>Hours</small><strong>Schedule to be confirmed</strong></p></div>
          </div>
          <div className="map-placeholder"><span>Location map</span><small>Business address and embedded map will appear once confirmed</small></div>
        </div>
        <form className="contact-form" onSubmit={(event) => event.preventDefault()}>
          <label>Name<input required placeholder="Your name" /></label>
          <label>Email<input required type="email" placeholder="you@example.com" /></label>
          <label>How can we help?<textarea required placeholder="Tell us what you're looking for" /></label>
          <button className="editorial-button" type="submit"><span>Send message</span><ArrowRight /></button>
        </form>
      </section>
    </main>
  );
}

export default function App() {
  return (
    <>
      <ScrollToTop />
      <Header />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/services" element={<Services />} />
        <Route path="/about" element={<About />} />
        <Route path="/book" element={<Booking />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
      <Footer />
    </>
  );
}
