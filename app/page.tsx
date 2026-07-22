const doordashUrl =
  "https://www.doordash.com/store/don-chuy-west-monroe-32540067/";
const directionsUrl =
  "https://www.google.com/maps/search/?api=1&query=Don%20Chuy%20Mexican%20Grill%20125%20Constitution%20Dr%20West%20Monroe%20LA%2071292";

const favorites = [
  {
    name: "Cheese Dip",
    price: "$4.99+",
    tag: "Most ordered",
    description: "Warm queso for the table, ready for chips, fajitas, and everything in between.",
  },
  {
    name: "Mesquite Grilled Chicken Quesadilla",
    price: "$14.99",
    tag: "DoorDash favorite",
    description: "Grilled chicken with melted jack and cheddar, finished with cool classic sides.",
  },
  {
    name: "Happy Plate",
    price: "$15.99",
    tag: "House comfort",
    description: "Your choice of meat over Mexican rice with a generous pour of cheese sauce.",
  },
  {
    name: "Street Tacos",
    price: "$15.99",
    tag: "House favorite",
    description: "Three corn tortilla tacos with onions, cilantro, hot sauce, rice, and beans.",
  },
  {
    name: "Happy Plate Trio",
    price: "$21.99",
    tag: "Steak, chicken, shrimp",
    description: "A bigger plate built around shrimp, grilled chicken, skirt steak, rice, and queso.",
  },
  {
    name: "Appetizer Sampler",
    price: "$18.99",
    tag: "Shareable",
    description: "A spread of mini chimichangas, flautas, quesadilla bites, fajita nachos, and queso.",
  },
];

const grillItems = [
  {
    name: "The Trio Fajitas",
    price: "$30.99",
    detail: "Mesquite grilled shrimp, skirt steak, and chicken with tortillas and fajita fixings.",
  },
  {
    name: "The Classic Molcajete",
    price: "$43.99",
    detail: "A volcanic-rock feast with chicken, steak, carnitas, shrimp, nopales, and grilled onions.",
  },
  {
    name: "Toro Pinto",
    price: "$18.99",
    detail: "A 35-day aged skirt steak plate with rice, beans, lettuce, and guacamole.",
  },
  {
    name: "Mamacita's Chicken",
    price: "$21.99",
    detail: "Mesquite grilled chicken breast with garlic butter sauce, rice, and vegetables.",
  },
];

const hours = [
  ["Monday", "11:00 AM - 9:30 PM"],
  ["Tuesday", "11:00 AM - 9:30 PM"],
  ["Wednesday", "11:00 AM - 9:30 PM"],
  ["Thursday", "11:00 AM - 9:30 PM"],
  ["Friday", "11:00 AM - 10:00 PM"],
  ["Saturday", "11:00 AM - 10:00 PM"],
  ["Sunday", "11:00 AM - 9:30 PM"],
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: "Don Chuy Mexican Grill West Monroe",
  servesCuisine: "Mexican",
  priceRange: "$$",
  telephone: "+1-318-855-3990",
  address: {
    "@type": "PostalAddress",
    streetAddress: "125 Constitution Dr",
    addressLocality: "West Monroe",
    addressRegion: "LA",
    postalCode: "71292",
    addressCountry: "US",
  },
  url: "https://orderdonchuymexicangrillwestmonroe.com/",
  sameAs: [doordashUrl],
  acceptsReservations: false,
};

export default function Home() {
  return (
    <main>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <header className="site-header" aria-label="Main navigation">
        <a className="brand-link" href="#top" aria-label="Don Chuy home">
          <span className="brand-mark">DC</span>
          <span>
            <strong>Don Chuy</strong>
            <small>West Monroe</small>
          </span>
        </a>
        <nav>
          <a href="#menu">Menu</a>
          <a href="#visit">Visit</a>
          <a className="nav-order" href={doordashUrl}>
            Order
          </a>
        </nav>
      </header>

      <section className="hero" id="top" aria-label="Don Chuy Mexican Grill">
        <div className="hero-overlay" />
        <div className="hero-content">
          <p className="eyebrow">125 Constitution Dr, West Monroe, LA</p>
          <h1>Don Chuy Mexican Grill</h1>
          <p className="hero-copy">
            Mesquite-grilled fajitas, queso for the table, generous platters,
            and West Monroe Mexican favorites ready for dine-in, pickup, or
            delivery.
          </p>
          <div className="hero-actions" aria-label="Primary actions">
            <a className="button button-primary" href={doordashUrl}>
              Order on DoorDash
            </a>
            <a className="button button-secondary" href="tel:+13188553990">
              Call 318-855-3990
            </a>
          </div>
        </div>
      </section>

      <section className="order-band" aria-label="Quick restaurant details">
        <div>
          <span>Today</span>
          <strong>Full menu on DoorDash starts at 11:00 AM</strong>
        </div>
        <div>
          <span>Delivery and pickup</span>
          <strong>Order online through DoorDash</strong>
        </div>
        <a className="band-link" href={directionsUrl}>
          Get Directions
        </a>
      </section>

      <section className="intro-section">
        <div className="section-heading">
          <p className="eyebrow">Local Mexican grill</p>
          <h2>Built for family dinners, quick lunches, and big fajita cravings.</h2>
        </div>
        <div className="intro-copy">
          <p>
            Don Chuy West Monroe serves a broad Mexican and Tex-Mex menu with
            fan-favorite queso, street tacos, enchiladas, burritos, salads,
            soups, chimichangas, tamales, desserts, and mesquite-grilled
            fajitas.
          </p>
          <p>
            Prices and availability can shift by delivery address. The live
            DoorDash ordering page has the current menu, fees, pickup options,
            and checkout.
          </p>
        </div>
      </section>

      <section className="menu-section" id="menu" aria-labelledby="menu-title">
        <div className="section-heading">
          <p className="eyebrow">DoorDash-referenced highlights</p>
          <h2 id="menu-title">Most-ordered favorites</h2>
        </div>
        <div className="menu-grid">
          {favorites.map((item) => (
            <article className="menu-card" key={item.name}>
              <div className="menu-card-top">
                <span>{item.tag}</span>
                <strong>{item.price}</strong>
              </div>
              <h3>{item.name}</h3>
              <p>{item.description}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="feature-section" aria-labelledby="grill-title">
        <div className="feature-copy">
          <p className="eyebrow">From the mesquite grill</p>
          <h2 id="grill-title">Sizzling plates with room for everyone.</h2>
          <p>
            The fajita side of the menu leans big: grilled onions and peppers,
            tortillas, rice, beans, pico de gallo, guacamole, and sour cream.
            These are the plates to order when the table wants the sound and
            aroma of a hot skillet.
          </p>
          <a className="button button-dark" href={doordashUrl}>
            See Full DoorDash Menu
          </a>
        </div>
        <div className="grill-list" aria-label="Mesquite grill highlights">
          {grillItems.map((item) => (
            <article key={item.name}>
              <div>
                <h3>{item.name}</h3>
                <p>{item.detail}</p>
              </div>
              <strong>{item.price}</strong>
            </article>
          ))}
        </div>
      </section>

      <section className="dessert-band" aria-label="Desserts and extras">
        <div>
          <p className="eyebrow">Finish sweet</p>
          <h2>Churros, sopapillas, flan, and fried ice cream.</h2>
        </div>
        <a className="button button-secondary light" href={doordashUrl}>
          Add Dessert on DoorDash
        </a>
      </section>

      <section className="visit-section" id="visit" aria-labelledby="visit-title">
        <div className="visit-copy">
          <p className="eyebrow">Visit Don Chuy</p>
          <h2 id="visit-title">West Monroe, Louisiana</h2>
          <address>
            125 Constitution Dr
            <br />
            West Monroe, LA 71292
          </address>
          <div className="visit-actions">
            <a className="button button-primary" href={directionsUrl}>
              Directions
            </a>
            <a className="button button-secondary" href="tel:+13188553990">
              Call Restaurant
            </a>
          </div>
        </div>
        <div className="hours-panel">
          <div className="hours-title">
            <span>Opening hours</span>
            <strong>318-855-3990</strong>
          </div>
          <dl>
            {hours.map(([day, time]) => (
              <div key={day}>
                <dt>{day}</dt>
                <dd>{time}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="final-cta" aria-label="Order online">
        <p className="eyebrow">Delivery, pickup, and group orders</p>
        <h2>Ready for Don Chuy?</h2>
        <a className="button button-primary" href={doordashUrl}>
          Order on DoorDash
        </a>
      </section>
    </main>
  );
}
