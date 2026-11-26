import Script from "next/script";
import { SKYLAWN_PHOTO } from "./skylawn-photo";

export default function Page() {
  return (
    <>
<header id="siteHeader">
      <div className="wrap nav">
        <a className="brand" href="#top" aria-label="Foundry Codeworks — home">
          <span className="brand-mark">F/</span>
          <span>Foundry Codeworks<small>Web · Software · Burlington ON</small></span>
        </a>
        <div className="header-actions">
          <ul className="nav-links" id="navLinks">
            <li><a href="#services">Services</a></li>
            <li><a href="#work">Work</a></li>
            <li><a href="#process">Process</a></li>
            <li><a href="#about">About</a></li>
            <li className="mobile-contact"><a href="#contact">Contact Us</a></li>
          </ul>
          <a className="btn small header-cta" href="#contact">Contact Us</a>
          <button className="menu-btn" id="menuBtn" aria-expanded="false" aria-controls="navLinks" aria-label="Menu">
            <span></span><span></span><span></span>
          </button>
        </div>
      </div>
    </header>

    <main id="top">
      
      <section className="hero">
        <div className="wrap hero-inner">
          <p className="hero-status rv"><span className="dot"></span> Web &amp; software studio — websites from $399</p>
          <h1 className="rv rv-d1">We build the software your business <span className="stroke">actually</span> <span className="hl">runs on.</span></h1>
          <p className="hero-sub rv rv-d2">Foundry Codeworks designs and codes websites and custom software for growing businesses — <strong>built in-house by a developer, not resold from a template shop.</strong> You talk to the person who writes your code, from first call to launch day.</p>
          <div className="hero-ctas rv rv-d3">
            <a className="btn" href="#contact">Start a project →</a>
            <a className="btn ghost" href="#work">See the work</a>
          </div>
          <div className="hero-meta rv rv-d3">
            <span>Based in <b>Burlington, Ontario</b></span>
            <span>Working with <b>clients anywhere</b></span>
            <span>Solo studio — <b>one developer, start to finish</b></span>
          </div>
        </div>
      </section>

      
      <section className="stats" aria-label="Studio numbers">
        <div className="wrap stats-grid">
          <div className="stat rv"><div className="num">4<em>+</em></div><div className="cap">Products live and running in production right now</div></div>
          <div className="stat rv rv-d1"><div className="num">50<em>+</em></div><div className="cap">Data stories published on Viszlyn, our own platform</div></div>
          <div className="stat rv rv-d2"><div className="num"><em>$</em>399</div><div className="cap">Starting price for a professional business website</div></div>
          <div className="stat rv rv-d3"><div className="num">100<em>%</em></div><div className="cap">Designed &amp; coded in-house — nothing outsourced, nothing resold</div></div>
        </div>
      </section>

      
      <div className="marquee" aria-hidden="true">
        <div className="marquee-track" id="marqueeTrack">
          <span>React</span><span>Node.js</span><span>TypeScript</span><span>PHP</span><span>SQL</span><span>WordPress</span><span>Google Cloud</span>
        </div>
      </div>

      
      <section className="section" id="services">
        <div className="wrap">
          <div className="section-head rv">
            <span className="label">What we do</span>
            <h2>Three ways we help you ship</h2>
            <p>One developer, start to finish. No account managers, no hand-offs, no template resold as “custom.” Pick the lane that fits — most clients start with one and stay for the rest.</p>
          </div>
          <div className="svc-list">
            <a className="svc rv" href="#contact">
              <span className="no">/01</span>
              <span>
                <h3>Websites</h3>
                <p>Marketing sites, landing pages and storefronts that load fast, read well on mobile, and turn visitors into calls, bookings and orders.</p>
                <span className="tags"><span className="tag">Marketing sites</span><span className="tag">Landing pages</span><span className="tag">Storefronts</span><span className="tag">SEO-ready</span></span>
              </span>
              <span className="price"><span className="from">From</span><span className="amt">$399</span></span>
            </a>
            <a className="svc rv" href="#contact">
              <span className="no">/02</span>
              <span>
                <h3>Custom software</h3>
                <p>Internal tools, billing systems and SaaS platforms built around how your business actually works — the kind of software you can’t buy off a shelf.</p>
                <span className="tags"><span className="tag">SaaS platforms</span><span className="tag">Billing systems</span><span className="tag">Internal tools</span><span className="tag">Dashboards</span></span>
              </span>
              <span className="arrow" aria-hidden="true">→</span>
            </a>
            <a className="svc rv" href="#contact">
              <span className="no">/03</span>
              <span>
                <h3>Maintenance &amp; support</h3>
                <p>Bug fixes, new features and ongoing upkeep after launch, so what we built keeps working — and keeps improving — as your business grows.</p>
                <span className="tags"><span className="tag">Bug fixes</span><span className="tag">New features</span><span className="tag">Updates &amp; backups</span><span className="tag">Monitoring</span></span>
              </span>
              <span className="arrow" aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>

      
      <section className="section" id="work">
        <div className="wrap">
          <div className="section-head rv">
            <span className="label">Selected work</span>
            <h2>Real products. Shipped, running, in daily use.</h2>
            <p>Everything below is live software and client work we designed, built and still maintain — including our newest client site.</p>
          </div>

          
          <article className="work-item rv">
            <div className="work-media">
              <div className="photo-frame">
                <img src={SKYLAWN_PHOTO} alt="Finished two-tier retaining wall built by Skylawn Landscape Contractors in Burlington — the client website Foundry Codeworks designed and built" loading="lazy" />
              </div>
            </div>
            <div className="work-copy">
              <p className="kind">Client website · Burlington, ON <span className="client-badge">Newest client project</span></p>
              <h3>Skylawn Landscape Contractors</h3>
              <p>A marketing website for a Burlington landscaping company with 45 years in business. Built around their real job photos — retaining walls, levelling and stonework — with their full service list and a quote-request flow that turns visitors into calls.</p>
              <div className="tags"><span className="tag">Website design</span><span className="tag">Build</span><span className="tag">Local business</span><span className="tag">Photo-led</span></div>
              <div className="work-fact"><span className="big">45 yrs</span><span className="small">of landscaping work behind the business this site now sells</span></div>
            </div>
          </article>

          
          <article className="work-item flip rv">
            <div className="work-media">
              <div className="browser">
                <div className="browser-bar"><i></i><i></i><i></i><span className="url">mealhq.ca</span></div>
                <div className="shot"><img src="/work/mealhq-graphic.svg" alt="Clean graphic illustration of the MealHQ dashboard — deliveries, subscriptions, payments and delivery routes in one place" loading="lazy" /></div>
              </div>
            </div>
            <div className="work-copy">
              <p className="kind">SaaS platform <span className="live-badge">Live</span></p>
              <h3><a href="https://mealhq.ca" target="_blank" rel="noopener">MealHQ</a></h3>
              <p>A SaaS platform for Canadian tiffin delivery businesses — vendor management, subscriptions, customers, routes and payments in one place, so owners run the whole operation from a single dashboard.</p>
              <div className="tags"><span className="tag">React</span><span className="tag">Node.js</span><span className="tag">SQL</span><span className="tag">Subscriptions</span></div>
              <div className="work-fact"><span className="big">Live</span><span className="small">with multiple vendors running their businesses on it today</span></div>
              <a className="visit" href="https://mealhq.ca" target="_blank" rel="noopener">Visit mealhq.ca ↗</a>
            </div>
          </article>

          
          <article className="work-item rv">
            <div className="work-media">
              <div className="browser">
                <div className="browser-bar"><i></i><i></i><i></i><span className="url">viszlyn.io</span></div>
                <div className="shot"><img src="/work/viszlyn.webp" alt="Viszlyn article page ranking the countries with the most lakes, with a chart-driven layout" loading="lazy" /></div>
              </div>
            </div>
            <div className="work-copy">
              <p className="kind">Data publishing platform <span className="live-badge">Live</span></p>
              <h3><a href="https://viszlyn.io" target="_blank" rel="noopener">Viszlyn</a></h3>
              <p>A data-visualization site publishing ranked, chart-driven articles on money, companies and global stats. Built from scratch for full design control — a custom article engine, serious SEO, and a semi-automated publishing pipeline.</p>
              <div className="tags"><span className="tag">Custom article engine</span><span className="tag">SEO</span><span className="tag">Data viz</span><span className="tag">Publishing pipeline</span></div>
              <div className="work-fact"><span className="big">50+</span><span className="small">articles published and ranking on the custom engine</span></div>
              <a className="visit" href="https://viszlyn.io" target="_blank" rel="noopener">Visit viszlyn.io ↗</a>
            </div>
          </article>

          
          <article className="work-item flip rv">
            <div className="work-media">
              <div className="browser">
                <div className="browser-bar"><i></i><i></i><i></i><span className="url">Custom billing app — wholesale produce</span></div>
                <div className="shot tall"><img src="/work/billing-graphic.svg" alt="Clean graphic illustration of custom billing software — an invoice with items, weights, rates and totals, plus daily summaries, customer accounts and offline-first working" loading="lazy" /></div>
              </div>
            </div>
            <div className="work-copy">
              <p className="kind">Custom billing software <span className="live-badge">In daily use</span></p>
              <h3>Custom Billing Software</h3>
              <p>A custom billing application built for a wholesale produce business — day-to-day invoicing, customer accounts and daily summaries, designed around how the business actually runs. It handles weight-based pricing, deductions and running balances entirely on a phone, with every bill ready to print or share in seconds. Offline-first, and in daily use.</p>
              <div className="tags"><span className="tag">Custom software</span><span className="tag">Billing</span><span className="tag">Offline-first</span></div>
              <div className="work-fact"><span className="big">Daily</span><span className="small">use by the business — real invoices issued every single day</span></div>
            </div>
          </article>
        </div>
      </section>

      
      <section className="section" id="process">
        <div className="wrap">
          <div className="section-head rv">
            <span className="label">How it works</span>
            <h2>From first call to launch, without the runaround</h2>
            <p>You always know what’s happening, what it costs, and who to ask — because there’s exactly one person to ask.</p>
          </div>
          <div className="steps">
            <div className="step rv"><div className="no">01</div><h3>Talk it through</h3><p>A short call or message exchange about what your business needs. No jargon, no pressure — you’ll know quickly if we’re a fit.</p></div>
            <div className="step rv rv-d1"><div className="no">02</div><h3>Scope &amp; fixed quote</h3><p>You get a clear scope and a fixed price before any work starts. Websites start at $399; bigger builds are quoted per project.</p></div>
            <div className="step rv rv-d2"><div className="no">03</div><h3>Build, with check-ins</h3><p>Design and code happen in-house, with progress you can actually look at — not a big reveal after weeks of silence.</p></div>
            <div className="step rv rv-d3"><div className="no">04</div><h3>Launch &amp; look after it</h3><p>We launch together, then stay on for fixes, features and upkeep — so the site keeps earning its keep as you grow.</p></div>
          </div>
        </div>
      </section>

      
      <section className="section" id="about">
        <div className="wrap about-grid">
          <div className="rv">
            <span className="label">About the studio</span>
            <h2>Built by a developer,<br />not a reseller.</h2>
            <p>Foundry Codeworks is a one-developer studio in Burlington, Ontario, run by <strong>Vedang Khamar</strong> — a Computer Engineering graduate with a Post-Degree Certificate in Web Development and years of hands-on experience building real projects for real businesses and customers.</p>
            <p>Every project is <strong>designed and coded in-house by Vedang personally</strong>. MealHQ, Viszlyn, the custom billing software and the Skylawn site above aren’t portfolio decoration — they’re products and client sites he built, shipped and still maintains.</p>
            <p>That’s the whole pitch: when you hire Foundry Codeworks, <strong>the person on the call is the person writing your code.</strong></p>
            <div className="stack-block">
              <span className="label">The stack</span>
              <div className="stack-chips">
                <span className="tag">React</span><span className="tag">Node.js</span><span className="tag">TypeScript</span><span className="tag">JavaScript</span><span className="tag">PHP</span><span className="tag">SQL</span><span className="tag">WordPress</span><span className="tag">Google Cloud (GCP)</span>
              </div>
            </div>
          </div>
          <div className="quote-card rv rv-d1">
            <div className="who">
              <span className="avatar" aria-hidden="true">VK</span>
              <span><span className="name">Vedang Khamar</span><br /><span className="role">FOUNDER &amp; DEVELOPER — BURLINGTON, ON</span></span>
            </div>
            <blockquote>Most small businesses don’t need a bigger agency. They need one developer who understands the business, builds the thing properly, and answers when they call. That’s the studio this is.</blockquote>
            <ul className="cred-list">
              <li>Computer Engineering degree + Post-Degree Certificate in Web Development</li>
              <li>Years of experience building and shipping projects customers use every day</li>
              <li>Four products and client sites live in production</li>
              <li>Based in Burlington — working with clients anywhere</li>
            </ul>
          </div>
        </div>
      </section>

      
      <section className="section" id="contact">
        <div className="wrap contact-grid">
          <div className="contact-copy rv">
            <span className="label">Start a project</span>
            <h2>Tell us what you’re building</h2>
            <p>Two minutes, three fields. Describe the project in your own words — a rough idea is fine — and you’ll hear back from the developer who’d actually build it.</p>
            <ul className="contact-points">
              <li><span className="ic">@</span><span><b>Email the studio</b><span><a href="mailto:hello@foundrycodeworks.com">hello@foundrycodeworks.com</a> — the direct line, answered by Vedang personally.</span></span></li>
              <li><span className="ic">↗</span><span><b>Prefer social?</b><span>Message the studio on Instagram — <a href="https://www.instagram.com/foundrycodeworks" target="_blank" rel="noopener">@foundrycodeworks</a></span></span></li>
              <li><span className="ic">$</span><span><b>Websites from $399</b><span>Fixed quote before work starts. No hourly surprises.</span></span></li>
              <li><span className="ic">⌖</span><span><b>Burlington, Ontario</b><span>Local to Halton &amp; the GTA — remote for everyone else.</span></span></li>
            </ul>
          </div>
          <div className="rv rv-d1">
            <form className="project" id="projectForm" noValidate>
              <div className="form-row">
                <div className="field" id="fName">
                  <label htmlFor="inName">Your name <i>*</i></label>
                  <input id="inName" name="name" type="text" autoComplete="name" placeholder="Jane Smith" />
                  <p className="err">Please add your name so we know who we’re talking to.</p>
                </div>
                <div className="field" id="fEmail">
                  <label htmlFor="inEmail">Email <i>*</i></label>
                  <input id="inEmail" name="email" type="email" autoComplete="email" placeholder="jane@yourbusiness.ca" />
                  <p className="err">That email doesn’t look complete — mind checking it?</p>
                </div>
              </div>
              <div className="field">
                <label htmlFor="inType">What do you need?</label>
                <select id="inType" name="type">
                  <option>A new website</option>
                  <option>A website redesign</option>
                  <option>Custom software / internal tool</option>
                  <option>Maintenance &amp; support for an existing site</option>
                  <option>Not sure yet — let’s talk</option>
                </select>
              </div>
              <div className="field" id="fMsg">
                <label htmlFor="inMsg">About the project <i>*</i></label>
                <textarea id="inMsg" name="message" placeholder="We run a landscaping company in Oakville and need a website that shows our work and brings in quote requests…"></textarea>
                <p className="err">A sentence or two about the project helps us reply with something useful.</p>
              </div>
              <button className="btn" type="submit">Send project brief →</button>
              <p className="form-note">Replies come from Vedang personally — the same person who’d build your project.</p>
            </form>
            <div className="form-done" id="formDone" role="status">
              <div className="tick">✓</div>
              <h3>Your brief is ready</h3>
              <p>Here’s your project brief, written up and ready to send. Email it to <a href="mailto:hello@foundrycodeworks.com" style={{ color: "var(--accent)", fontWeight: 600, textDecoration: "none" }}>hello@foundrycodeworks.com</a>, copy it into an Instagram DM to <strong>@foundrycodeworks</strong>, and it lands directly with the developer.</p>
              <div className="brief-box" id="briefBox"></div>
              <div className="done-actions">
                <a className="btn" id="mailBrief" href="mailto:hello@foundrycodeworks.com">Send by email →</a>
                <button className="btn ghost" type="button" id="copyBrief">Copy brief</button>
                <button className="btn ghost" type="button" id="editBrief">Edit details</button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>

    
    <footer>
      <div className="wrap">
        <div className="foot-grid">
          <div className="foot-brand">
            <a className="brand" href="#top"><span className="brand-mark">F/</span><span>Foundry Codeworks<small>Web · Software · Burlington ON</small></span></a>
            <p>Websites and custom software for growing businesses — designed and coded in-house by a developer, not resold from a template shop.</p>
          </div>
          <div className="foot-links">
            <div>
              <h4>Studio</h4>
              <ul>
                <li><a href="#services">Services</a></li>
                <li><a href="#work">Work</a></li>
                <li><a href="#process">Process</a></li>
                <li><a href="#about">About</a></li>
                <li><a href="#contact">Contact Us</a></li>
              </ul>
            </div>
            <div>
              <h4>Live work</h4>
              <ul>
                <li><a href="https://mealhq.ca" target="_blank" rel="noopener">MealHQ ↗</a></li>
                <li><a href="https://viszlyn.io" target="_blank" rel="noopener">Viszlyn ↗</a></li>
                <li><a href="https://www.instagram.com/foundrycodeworks" target="_blank" rel="noopener">Instagram ↗</a></li>
              </ul>
            </div>
          </div>
        </div>
        <div className="foot-base">
          <span>© <span id="year">2026</span> Foundry Codeworks · Burlington, Ontario, Canada</span>
          <span>Built by a developer, not a reseller.</span>
        </div>
      </div>
    </footer>
      <Script src="/site.js" strategy="afterInteractive" />
    </>
  );
}
