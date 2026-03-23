// ============ HSW — SHARED COMPONENTS ============
// Inject header and footer into every page

const HSW_NAV = `
<div class="top-bar">
  <div class="container">
    <span>✦ Fulfil Your Dreams — HSW 5G Embroidery Machines</span>
    <div class="top-bar-right">
      <a href="product-registration.html">Product Registration</a>
      <a href="#">USP</a>
      <a href="#">Support</a>
      <a href="login.html">Login</a>
      <a href="login.html">Register</a>
    </div>
  </div>
</div>
<header class="site-header">
  <div class="header-inner">
    <a href="index.html" class="logo">
      <span class="logo-icon">HSW</span>
      <span class="logo-info">
        <span class="logo-brand">HSW Embroidery</span>
        <span class="logo-tagline">HSW 5G · EMBROIDERY MACHINES</span>
        <span class="logo-location">Surat, Gujarat · Since 2013</span>
      </span>
    </a>
    <nav class="main-nav" id="mainNav">
      <a href="index.html" class="nav-link">Home</a>
      <div class="has-dropdown">
        <a href="about.html" class="nav-link">About Us ▾</a>
        <div class="dropdown">
          <a href="about.html">Company Profile</a>
          <a href="team.html">Our Team</a>
        </div>
      </div>
      <div class="has-dropdown">
        <a href="products.html" class="nav-link">Products ▾</a>
        <div class="dropdown">
          <a href="product-1216.html">HSW 5G 1216</a>
          <a href="product-1632.html">HSW 5G 1632</a>
          <a href="product-2032.html">HSW 5G 2032</a>
          <a href="product-2048.html">HSW 5G 2048</a>
          <a href="product-2848.html">HSW 5G 2848</a>
          <a href="product-3248.html">HSW 5G 3248</a>
        </div>
      </div>
      <div class="has-dropdown">
        <a href="testimonials.html" class="nav-link">Happy Customers ▾</a>
        <div class="dropdown">
          <a href="testimonials.html">Testimonials</a>
          <a href="tutorials.html">Tutorials</a>
        </div>
      </div>
      <a href="dealer.html" class="nav-link">Become a Dealer</a>
      <a href="store-locator.html" class="nav-link">Store Locator</a>
      <div class="has-dropdown">
        <a href="#" class="nav-link">Highlights ▾</a>
        <div class="dropdown">
          <a href="news.html">Press Release</a>
          <a href="blog.html">Blog</a>
        </div>
      </div>
      <a href="contact.html" class="btn-primary" style="font-size:0.82rem;">Get in Touch</a>
    </nav>
    <div class="menu-toggle" id="menuToggle">
      <span></span><span></span><span></span>
    </div>
  </div>
</header>
`;

const HSW_FOOTER = `
<footer class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="footer-brand">
        <div style="display:flex;align-items:center;gap:0.75rem;margin-bottom:0.5rem;">
          <span style="width:44px;height:44px;min-width:44px;border-radius:10px;background:linear-gradient(135deg,#9B5B8C,#7B4F9E,#B05070);display:flex;align-items:center;justify-content:center;font-family:'Playfair Display',serif;font-size:0.85rem;font-weight:700;color:#fff;box-shadow:0 4px 14px rgba(123,79,158,0.35);">HSW</span>
          <span style="display:flex;flex-direction:column;gap:1px;">
            <span style="font-family:'Playfair Display',serif;font-size:1.1rem;font-weight:700;color:#fff;letter-spacing:-0.3px;">HSW Embroidery</span>
            <span style="font-size:0.6rem;font-weight:700;letter-spacing:1.2px;text-transform:uppercase;color:#E8A0B0;">HSW 5G · EMBROIDERY MACHINES</span>
          </span>
        </div>
        <p>High Seas Worldwide Pvt. Ltd. — India's trusted single-head computerised embroidery machine company. Fulfilling dreams since 2013.</p>
        <div class="footer-contact">
          <p><strong>📍</strong> Plot No. A1-A2, Ichhapore Textile, Sayan Textile Park, Adajan-Hazira Road, Surat 394510, Gujarat, India.</p>
          <p><strong>📞</strong> +91 9898235259 &nbsp;|&nbsp; 7240040023</p>
          <p><strong>📞</strong> Toll Free: 18008893355</p>
          <p><strong>✉️</strong> inquiry@hswindia.com</p>
          <p><strong>🌍</strong> Dubai: +971507309783</p>
        </div>
        <div class="social-links">
          <a href="#" class="social-link" title="Facebook">f</a>
          <a href="#" class="social-link" title="YouTube">▶</a>
          <a href="#" class="social-link" title="Instagram">◉</a>
        </div>
      </div>
      <div class="footer-col">
        <h4>Company</h4>
        <ul>
          <li><a href="index.html">Home</a></li>
          <li><a href="about.html">About Us</a></li>
          <li><a href="#">USP</a></li>
          <li><a href="products.html">Products</a></li>
          <li><a href="contact.html">Contact</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Solutions</h4>
        <ul>
          <li><a href="#">Terms &amp; Conditions</a></li>
          <li><a href="#">Privacy Policy</a></li>
          <li><a href="#">Refund &amp; Return Policy</a></li>
          <li><a href="#">Shipping &amp; Delivery</a></li>
          <li><a href="#">MarketPlace Declaration</a></li>
        </ul>
      </div>
      <div class="footer-col">
        <h4>Newsletter</h4>
        <p style="font-size:0.85rem;color:rgba(255,255,255,0.45);">Stay updated with our latest machines and offers.</p>
        <form class="newsletter-form" onsubmit="return false;">
          <input type="email" placeholder="Email Address">
          <button type="submit">→</button>
        </form>
        <div style="margin-top:1.5rem;">
          <p style="font-size:0.75rem;letter-spacing:2px;text-transform:uppercase;color:rgba(255,255,255,0.4);margin-bottom:0.75rem;">Our Products</p>
          <div style="display:flex;flex-wrap:wrap;gap:0.4rem;">
            ${['1216','1632','2032','2048','2848','3248'].map(m=>`<a href="product-${m}.html" style="background:rgba(255,255,255,0.07);color:rgba(255,255,255,0.6);font-size:0.72rem;padding:3px 8px;border-radius:6px;border:1px solid rgba(255,255,255,0.1);">HSW 5G ${m}</a>`).join('')}
          </div>
        </div>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2025 High Seas Worldwide Pvt. Ltd. All rights reserved.</span>
      <div class="footer-bottom-links">
        <a href="#">Privacy Policy</a>
        <a href="#">Terms of Use</a>
        <a href="#">Sitemap</a>
      </div>
    </div>
  </div>
</footer>
<a href="https://wa.me/919898235259" class="whatsapp-float" target="_blank" title="Chat on WhatsApp">
  <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
</a>
<button class="scroll-top" id="scrollTop" title="Back to top">↑</button>
`;

// Inject into page
document.addEventListener('DOMContentLoaded', () => {
  // Insert nav before body content
  const navWrap = document.createElement('div');
  navWrap.innerHTML = HSW_NAV;
  document.body.insertBefore(navWrap, document.body.firstChild);

  // Append footer
  document.body.insertAdjacentHTML('beforeend', HSW_FOOTER);

  // Re-run main init after injection
  if (typeof initHSW === 'function') initHSW();
});