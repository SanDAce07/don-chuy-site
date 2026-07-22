const doordashUrl =
  "https://www.doordash.com/store/don-chuy-west-monroe-west-monroe-32540067/50871346/";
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

const fullMenu = [
  {
    category: "Appetizers",
    note: "Dips and shareables for the table.",
    items: [
      ["Cheese Dip", "$4.99+"],
      ["Cheese Dip with Ground Beef", "$5.99"],
      ["Cheese Dip with Spinach", "$5.99"],
      ["Bean Dip", "$4.99"],
      ["Guacamole Mexicano", "$5.99"],
      ["Chorizo Cheese Dip", "$6.50"],
      ["Seafood Cheese Dip", "$7.99"],
    ],
  },
  {
    category: "Nachos",
    note: "Loaded plates with queso, beans, and protein options.",
    items: [
      ["Mountain Nachos", "$12.99"],
      ["Nachos Al Carbon", "$14.99"],
      ["Appetizer Sampler", "$18.99"],
    ],
  },
  {
    category: "Quesadillas",
    note: "Grilled flour tortillas with cheese and favorite fillings.",
    items: [
      ["Ground Beef Quesadilla", "$12.99"],
      ["Chorizo Quesadilla", "$13.99"],
      ["Brisket Quesadilla", "$14.99"],
      ["Mesquite Grilled Chicken Quesadilla", "$14.99"],
      ["Pork Carnitas Quesadilla", "$14.99"],
      ["Spinach Quesadilla", "$14.99"],
      ["Chicken and Spinach Quesadilla", "$16.99"],
      ["Skirt Steak Fajitas Quesadilla", "$17.99"],
      ["Shrimp Quesadilla", "$17.99"],
    ],
  },
  {
    category: "Salads",
    note: "Fresh greens with house dressing options.",
    items: [
      ["Taco Salad", "$14.99"],
      ["Mesquite Shrimp Salad", "$18.99"],
      ["Mesquite Salmon Salad", "$19.99"],
    ],
  },
  {
    category: "Soups",
    note: "Comfort bowls from the kitchen.",
    items: [
      ["Mexico City Tortilla Soup", "$10.99"],
      ["Black Bean Soup", "$10.99"],
    ],
  },
  {
    category: "Chef's Selection",
    note: "Don Chuy dinner plates, seafood, ribs, and house combinations.",
    items: [
      ["Chile Colorado", "$17.99"],
      ["Coctel De Camaron", "$18.99"],
      ["El Mexicano", "$18.99"],
      ["Texas Combo", "$18.99"],
      ["Chile Relleno", "$19.99"],
      ["Pollo Poblano", "$20.99"],
      ["Steak Picado", "$20.99"],
      ["Chori Pollo", "$21.99"],
      ["Happy Plate", "$15.99"],
      ["Happy Plate Trio", "$21.99"],
      ["Mamacita's Chicken", "$21.99"],
      ["Mexican Pechuga", "$21.99"],
      ["Mesquite Grilled Salmon", "$25.99"],
      ["Mesquite Grilled Tuna", "$25.99"],
      ["Baby Back Ribs", "$27.99"],
    ],
  },
  {
    category: "Mesquite Grilled Fajitas",
    note: "Served with tortillas, fajita vegetables, rice, beans, and classic sides.",
    items: [
      ["Sizzling Chicken Fajita", "$21.99"],
      ["Toro Tapado", "$21.99"],
      ["Sizzling Skirt Steak Fajita", "$24.99"],
      ["Mesquite Grilled Chicken and Skirt Steak", "$25.99"],
      ["Mesquite Chicken and Shrimp Fajita", "$26.99"],
      ["Sizzling Mesquite Shrimp Brochettes", "$26.99"],
      ["Ribs and Brochettes Combo", "$27.99"],
      ["Skirt Steak and Shrimp Fajita", "$27.99"],
      ["Sizzling Camarones", "$28.99"],
      ["The Trio", "$30.99"],
      ["Fajita Steak Tampiquena", "$32.99"],
      ["The Classic Molcajete", "$43.99"],
      ["Parrilla Mexicana", "$43.99"],
      ["Toro Pinto", "$18.99"],
      ["Vegetable Fajita", "$19.99"],
    ],
  },
  {
    category: "Enchiladas",
    note: "Classic plates with rice and beans.",
    items: [
      ["Cheese and Onion Enchiladas", "$15.99"],
      ["Combination Enchiladas", "$16.99"],
      ["Enchiladas Supremas", "$16.99"],
      ["Enchiladas Suizas", "$16.99"],
      ["Blue Enchiladas", "$17.99"],
      ["Don Chuy Enchiladas", "$17.99"],
    ],
  },
  {
    category: "Burritos",
    note: "Smothered, grilled, and fried burrito plates.",
    items: [
      ["Burrito Grande", "$14.99"],
      ["Pollo Fundido Burrito", "$14.99"],
      ["Burrito Supremo", "$15.99"],
      ["Grilled Chicken Burrito", "$16.99"],
      ["Ground Beef Burrito", "$16.99"],
      ["Pork Carnitas Burrito", "$16.99"],
      ["Roasted Brisket Burrito", "$16.99"],
      ["Grilled Shrimp Burrito", "$18.99"],
      ["Skirt Steak Burrito", "$18.99"],
    ],
  },
  {
    category: "Tacos",
    note: "Street-style, crispy, seafood, and dinner taco plates.",
    items: [
      ["Single Puff Crispy Taco", "$13.99"],
      ["Taco Dinner", "$15.00"],
      ["Street Tacos", "$15.99"],
      ["Baja Seafood Tacos", "$18.99"],
    ],
  },
  {
    category: "Chimichangas and Tamales",
    note: "Crisp, sauced, and served with rice and beans.",
    items: [
      ["Hot Tamales Dinner", "$14.99"],
      ["Chimichangas Dinner", "$16.99"],
    ],
  },
  {
    category: "Desserts",
    note: "Sweet finishes for the table.",
    items: [
      ["Sopapilla", "$5.75"],
      ["2 Scoops of Ice Cream", "$6.25"],
      ["Fried Ice Cream", "$7.99"],
      ["Mexican Churros", "$7.99"],
      ["Mexican Flan", "$7.99"],
    ],
  },
  {
    category: "Lunch Platillos Combinados",
    note: "Lunch combinations served with rice and beans.",
    items: [
      ["Combo 1 Lunch", "$10.99"],
      ["Combo 2 Lunch", "$11.99"],
    ],
  },
  {
    category: "Lunch Menu",
    note: "Lunch portions and weekday-friendly favorites.",
    items: [
      ["Single Puff Crispy Taco Lunch", "$10.99"],
      ["Street Tacos Lunch", "$11.25"],
      ["Mexican Pechuga Lunch", "$11.99"],
      ["Pollo Poblano Lunch", "$11.99"],
      ["Taco Salad Lunch", "$11.99"],
      ["Chori Pollo Lunch", "$12.99"],
      ["Happy Plate Lunch", "$12.99"],
      ["Lunch Fajitas", "$12.99"],
      ["Burrito Supremo Lunch", "$13.99"],
      ["Chimichanga Lunch", "$13.99"],
      ["Toro Pinto Lunch", "$17.99"],
    ],
  },
];

const menuId = (category: string) =>
  `menu-${category
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")}`;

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
          <a href="#full-menu">Full Menu</a>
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

      <section
        className="full-menu-section"
        id="full-menu"
        aria-labelledby="full-menu-title"
      >
        <div className="full-menu-intro">
          <div>
            <p className="eyebrow">Complete DoorDash menu</p>
            <h2 id="full-menu-title">Browse the full Don Chuy menu.</h2>
          </div>
          <p>
            Item names and listed prices are mirrored from the DoorDash-powered
            ordering menu. Use DoorDash for live availability, modifiers,
            current prices, taxes, fees, and checkout.
          </p>
        </div>
        <div className="category-nav" aria-label="Menu categories">
          {fullMenu.map((section) => (
            <a href={`#${menuId(section.category)}`} key={section.category}>
              {section.category}
            </a>
          ))}
        </div>
        <div className="full-menu-list">
          {fullMenu.map((section) => (
            <section
              className="menu-category"
              id={menuId(section.category)}
              key={section.category}
              aria-labelledby={`${menuId(section.category)}-title`}
            >
              <div className="category-heading">
                <div>
                  <h3 id={`${menuId(section.category)}-title`}>
                    {section.category}
                  </h3>
                  <p>{section.note}</p>
                </div>
                <span>{section.items.length} items</span>
              </div>
              <div className="menu-item-list">
                {section.items.map(([name, price]) => (
                  <article className="full-menu-item" key={name}>
                    <h4>{name}</h4>
                    <strong>{price}</strong>
                  </article>
                ))}
              </div>
            </section>
          ))}
        </div>
        <div className="menu-order-strip">
          <p>
            Ready to customize proteins, sides, sizes, and add-ons? DoorDash has
            the live options.
          </p>
          <a className="button button-dark" href={doordashUrl}>
            Order Full Menu on DoorDash
          </a>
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
