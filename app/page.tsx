'use client';
import { motion } from 'framer-motion';
import Header from '../components/Header';
import Footer from '../components/Footer';

// Motion Presets
const fadeUp = {
  initial: { opacity: 0, y: 50 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } },
  viewport: { once: true, margin: "-100px" }
};

export default function Home() {
  return (
    <div className="site-wrapper" id="header">
      <Header />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero__bg">
          <img 
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&w=2000&q=80" 
            alt="Premium Restaurant Dining Background" 
            className="hero__bg-img"
          />
          <div className="hero__overlay"></div>
        </div>

        <div className="hero__container">
          <motion.div 
            className="hero__badge"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          >
            <span className="hero__badge-dot"></span>
            30+ Years of Culinary Mastery
          </motion.div>

          <motion.h1 
            className="hero__title"
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            Authentic Thai Cuisine <br />
            <i>& Exceptional Sushi</i>
          </motion.h1>

          <motion.p 
            className="hero__subtitle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ duration: 1, delay: 0.4 }}
          >
            A multi-generational dining experience nestled within Chicago's energetic South Loop neighborhood. Highly curated ingredients. Meticulous traditional preparation.
          </motion.p>

          <motion.div 
            className="hero__actions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
          >
            <a href="#menu" className="btn btn--primary">ORDER ONLINE</a>
            <a href="#location" className="btn btn--secondary">RESERVE A TABLE</a>
          </motion.div>
        </div>

        <div className="hero__info-strip">
          <div className="hero__info-container">
            <div className="hero__info-item">
              <span className="hero__info-label">FIND US</span>
              <span className="hero__info-val">600 S Dearborn St, Chicago</span>
            </div>
            <div className="hero__info-item">
              <span className="hero__info-label">RESERVATIONS</span>
              <span className="hero__info-val">(312) 639-3179</span>
            </div>
            <div className="hero__info-item">
              <span className="hero__info-label">OPEN HOURS</span>
              <span className="hero__info-val">Mon - Sun: 11:30 AM - 10:00 PM</span>
            </div>
          </div>
        </div>
      </section>

      {/* A Taste of Amarit Section */}
      <section className="taste" id="taste">
        <div className="container">
          <div className="taste__grid">
            <motion.div className="taste__content" {...fadeUp}>
              <span className="section-eyebrow">Visual Gallery</span>
              <h2 className="section-title">A Symphony For <br />The Senses</h2>
              <p className="section-desc">
                Every plating honors ancestral cooking guidelines, visually expressing complex traditional flavor balanced naturally across colors, shapes, textures, and heights.
              </p>
            </motion.div>

            <motion.div className="taste__mosaic" variants={staggerContainer} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
              <motion.div className="taste__photo taste__photo--main" variants={fadeUp}>
                <img src="https://images.unsplash.com/photo-1559314809-0d155014e29e?auto=format&fit=crop&w=1000&q=80" alt="Exquisite Thai Culinary Dish" />
              </motion.div>
              <motion.div className="taste__photo taste__photo--sub1" variants={fadeUp}>
                <img src="https://images.unsplash.com/photo-1611143669185-af224c5e3252?auto=format&fit=crop&w=600&q=80" alt="Master Omakase Sushi" />
              </motion.div>
              <motion.div className="taste__photo taste__photo--sub2" variants={fadeUp}>
                <img src="https://images.unsplash.com/photo-1569562211093-4ed0d0758f12?auto=format&fit=crop&w=600&q=80" alt="Traditional Thai Curry Plating" />
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Our Story Section */}
      <section className="story" id="story">
        <div className="story__bg-parallax"></div>
        <div className="container">
          <div className="story__card-wrapper">
            <motion.div className="story__image" {...fadeUp}>
              <img src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=1000&q=80" alt="Chef Preparing Culinary Masterpiece" />
            </motion.div>
            
            <motion.div className="story__content" {...fadeUp}>
              <span className="section-eyebrow text-gold">Our Legacy</span>
              <h2 className="section-title text-cream">From Gold Coast <br />to South Loop</h2>
              <p className="story__text">
                For over three historic decades, the Amarit brand family has served as a central fixture of Chicago's fine-dining restaurant timeline. Starting on the luxury strips of the Gold Coast before cementing our timeless presence in the South Loop, our absolute dedication to immaculate hospitality guidelines remains unchanged.
              </p>
              <p className="story__text">
                We synthesize premium import herbs native to regional fields in Thailand alongside premium fish markets across local coastlines to bring you unparalleled culinary luxury.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* From Our Kitchen Section */}
      <section className="menu-overview" id="menu">
        <div className="container">
          <div className="menu-overview__top">
            <div>
              <span className="section-eyebrow">From Our Kitchen</span>
              <h2 className="section-title">The Three Pillars</h2>
            </div>
            <p className="section-desc">
              Explore structural balance crafted beautifully through our focused master kitchen sections.
            </p>
          </div>

          <motion.div className="menu-overview__grid" variants={staggerContainer} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
            <motion.div className="menu-card" variants={fadeUp}>
              <div className="menu-card__img-container">
                <img src="https://images.unsplash.com/photo-1626804475315-9644b37a2fe4?auto=format&fit=crop&w=800&q=80" alt="Authentic Pad Thai and curries" />
              </div>
              <div className="menu-card__content">
                <h3 className="menu-card__title">Thai Classics</h3>
                <p className="menu-card__description">Time-honored noodles, fiery fragrant house curries, and brilliant stir-fries singing with real lemongrass, lime, and kaffir.</p>
              </div>
            </motion.div>

            <motion.div className="menu-card" variants={fadeUp}>
              <div className="menu-card__img-container">
                <img src="https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=800&q=80" alt="Premium Nigiri Sushi Art" />
              </div>
              <div className="menu-card__content">
                <h3 className="menu-card__title">Fresh Sushi & Sashimi</h3>
                <p className="menu-card__description">Pristine master cuts of hand-selected bluefin, rich sake sake, and elaborate luxury signature rolls styled meticulously daily.</p>
              </div>
            </motion.div>

            <motion.div className="menu-card" variants={fadeUp}>
              <div className="menu-card__img-container">
                <img src="https://images.unsplash.com/photo-1541014741259-df549fa3335d?auto=format&fit=crop&w=800&q=80" alt="Artisanal Dim Sum and Starters" />
              </div>
              <div className="menu-card__content">
                <h3 className="menu-card__title">Appetizers & Small Plates</h3>
                <p className="menu-card__description">Hand-crafted dim sum structures, golden crisped delicacies, and bright target elements designed to wake the palate beautifully.</p>
              </div>
            </motion.div>
          </motion.div>

          <div className="menu-overview__center-action">
            <a href="https://order.online" target="_blank" rel="noopener noreferrer" className="btn btn--primary btn--lg">EXPLORE THE COMPLETE FULL MENU</a>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="reviews" id="reviews">
        <div className="container">
          <div className="reviews__top">
            <span className="section-eyebrow">Verified Acclaim</span>
            <h2 className="section-title">What Chicago Says About Us</h2>
          </div>

          <motion.div className="reviews__grid" variants={staggerContainer} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
            <motion.div className="review-card" variants={fadeUp}>
              <div className="review-card__stars">★★★★★</div>
              <p className="review-card__quote">"Amarit has held our family dinner slot for a solid decade. The Tom Yum broth remains incredibly layered, and the sushi freshness levels match high-tier coastal spot profiles perfectly."</p>
              <div className="review-card__meta">
                <span className="review-card__author">Michael K.</span>
                <span className="review-card__source">Google Local Guide</span>
              </div>
            </motion.div>

            <motion.div className="review-card" variants={fadeUp}>
              <div className="review-card__stars">★★★★★</div>
              <p className="review-card__quote">"An absolute absolute standard inside South Loop. Fast operations, magnificent interior elegance, and an incredibly friendly hosting team. The crispy duck basil is an unparalleled work of genius."</p>
              <div className="review-card__meta">
                <span className="review-card__author">Elena R.</span>
                <span className="review-card__source">Yelp Elite</span>
              </div>
            </motion.div>

            <motion.div className="review-card" variants={fadeUp}>
              <div className="review-card__stars">★★★★★</div>
              <p className="review-card__quote">"Their online ordering architecture functions seamlessly, delivering beautifully separated sushi roll elements completely temperature-locked. Amarit defines standard premium delivery execution."</p>
              <div className="review-card__meta">
                <span className="review-card__author">David S.</span>
                <span className="review-card__source">OpenTable Diner</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Catering Section */}
      <section className="catering" id="catering">
        <div className="catering__bg">
          <img src="https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?auto=format&fit=crop&w=1600&q=80" alt="Luxury Banquet Layout Catering" />
          <div className="catering__overlay"></div>
        </div>
        <div className="container">
          <div className="catering__box">
            <motion.div {...fadeUp}>
              <span className="section-eyebrow text-gold">Elite Experiences</span>
              <h2 className="section-title text-cream">Catering & Private Gala Gatherings</h2>
              <p className="catering__desc">
                Elevate corporate high-rise boards, wedding events, or elite personal galas with specialized, customizable culinary journeys tailored specifically by our head culinary directors.
              </p>
              <div className="catering__actions">
                <a href="mailto:events@amarit.com" className="btn btn--primary">DOWNLOAD CATERING PACKAGE</a>
                <a href="#location" className="btn btn--secondary">ENQUIRE ONLINE</a>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Location Section */}
      <section className="location" id="location">
        <div className="container">
          <div className="location__layout">
            <motion.div className="location__map" {...fadeUp}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2970.94165509923!2d-87.63124542340321!3d41.8747444651341!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x880e2cbfa35fc20f%3A0x7d025b3992a7e78e!2s600%20S%20Dearborn%20St%2C%20Chicago%2C%20IL%2060605!5e0!3m2!1sen!2sus!4v1700000000000!5m2!1sen!2sus" 
                width="100%" 
                height="100%" 
                style={{ border: 0 }} 
                allowFullScreen="" 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Amarit Location Map"
              ></iframe>
            </motion.div>

            <motion.div className="location__details" {...fadeUp}>
              <span className="section-eyebrow">Visit Us</span>
              <h2 className="section-title">In The Historic South Loop</h2>
              
              <div className="location__block">
                <h4 className="location__subheading">Our Coordinates</h4>
                <p className="location__text">600 S Dearborn St, Chicago, IL 60605</p>
              </div>

              <div className="location__block">
                <h4 className="location__subheading">Operating Timelines</h4>
                <div className="location__hours-row"><span>Monday - Thursday</span><span>11:30 AM - 9:30 PM</span></div>
                <div className="location__hours-row"><span>Friday - Saturday</span><span>11:30 AM - 10:30 PM</span></div>
                <div className="location__hours-row"><span>Sunday</span><span>12:00 PM - 9:30 PM</span></div>
              </div>

              <div className="location__block">
                <h4 className="location__subheading">Direct Hotline</h4>
                <p className="location__text text-gold" style={{ fontSize: '24px', fontWeight: '600' }}>(312) 639-3179</p>
              </div>

              <a href="https://maps.google.com" target="_blank" rel="noopener noreferrer" className="btn btn--secondary btn--block">GET DRIVING DIRECTIONS</a>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Instagram Grid Section */}
      <section className="instagram-section" id="instagram">
        <div className="container">
          <div className="instagram-section__top">
            <h2 className="section-title">Follow the Visual Chronicle</h2>
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="instagram-section__handle">@amaritchicago</a>
          </div>
          
          <motion.div className="instagram-section__grid" variants={staggerContainer} initial="initial" whileInView="whileInView" viewport={{ once: true }}>
            <motion.div className="instagram-section__cell" variants={fadeUp}>
              <img src="https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?auto=format&fit=crop&w=500&q=80" alt="Instagram Post Culinary" />
            </motion.div>
            <motion.div className="instagram-section__cell" variants={fadeUp}>
              <img src="https://images.unsplash.com/photo-1582450871972-ab5ca641643d?auto=format&fit=crop&w=500&q=80" alt="Instagram Post Sushi Rolls" />
            </motion.div>
            <motion.div className="instagram-section__cell" variants={fadeUp}>
              <img src="https://images.unsplash.com/photo-1534422298391-e4f8c172dddb?auto=format&fit=crop&w=500&q=80" alt="Instagram Post Dim Sum Platter" />
            </motion.div>
            <motion.div className="instagram-section__cell" variants={fadeUp}>
              <img src="https://images.unsplash.com/photo-1553621042-f6e147245754?auto=format&fit=crop&w=500&q=80" alt="Instagram Post Master Sushi Chef" />
            </motion.div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
}