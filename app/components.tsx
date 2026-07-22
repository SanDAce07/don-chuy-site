/* eslint-disable @next/next/no-img-element */
import Link from "next/link";
import {
  directionsUrl,
  doordashUrl,
  favorites,
  fullMenu,
  grillItems,
  hours,
  jsonLd,
  menuId,
  phoneDisplay,
  phoneHref,
  popularDishes,
} from "./restaurant-data";

type CurrentPage = "home" | "favorites" | "menu" | "visit";

const navItems: Array<{ href: string; label: string; key: CurrentPage }> = [
  { href: "/favorites", label: "Favorites", key: "favorites" },
  { href: "/menu", label: "Menu", key: "menu" },
  { href: "/visit", label: "Visit", key: "visit" },
];

const homeChoices = [
  {
    href: "/favorites",
    internal: true,
    eyebrow: "Popular Dishes",
    title: "See what looks good first.",
    copy: "White queso, Happy Plate, street tacos, and the crispy-edged quesadilla in photo form.",
    cta: "View Favorites",
  },
  {
    href: "/menu",
    internal: true,
    eyebrow: "Full Menu",
    title: "Browse every section.",
    copy: "Appetizers, fajitas, enchiladas, burritos, tacos, lunch plates, and desserts.",
    cta: "Open Menu",
  },
  {
    href: "/visit",
    internal: true,
    eyebrow: "Visit",
    title: "Find hours and directions.",
    copy: "Get the address, phone number, weekly hours, and map link for the West Monroe location.",
    cta: "Plan Visit",
  },
  {
    href: doordashUrl,
    internal: false,
    eyebrow: "Order Online",
    title: "Go straight to DoorDash.",
    copy: "Use the live ordering page for current pricing, modifiers, pickup, delivery, and checkout.",
    cta: "Order Now",
  },
];

export function RestaurantJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}

export function SiteHeader({ current = "home" }: { current?: CurrentPage }) {
  return (
    <header className="site-header" aria-label="Main navigation">
      <Link className="brand-link" href="/" aria-label="Don Chuy home">
        <span className="brand-mark">DC</span>
        <span>
          <strong>Don Chuy</strong>
          <small>West Monroe</small>
        </span>
      </Link>
      <nav>
        {navItems.map((item) => (
          <Link
            className={current === item.key ? "is-active" : undefined}
            href={item.href}
            key={item.href}
          >
            {item.label}
          </Link>
        ))}
        <a className="nav-order" href={doordashUrl}>
          Order
        </a>
      </nav>
    </header>
  );
}

export function HomeHero() {
  return (
    <section className="hero" id="top" aria-label="Don Chuy Mexican Grill">
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="eyebrow">125 Constitution Dr, West Monroe, LA</p>
        <h1>Don Chuy Mexican Grill</h1>
        <p className="hero-copy">
          Big-skillet energy, white queso worth sharing, and West Monroe Mexican
          favorites with enough personality to make a regular Tuesday feel like
          dinner plans.
        </p>
        <div className="hero-actions" aria-label="Primary actions">
          <a className="button button-primary" href={doordashUrl}>
            Order on DoorDash
          </a>
          <Link className="button button-secondary" href="/menu">
            View Menu
          </Link>
          <a className="button button-secondary" href={phoneHref}>
            Call {phoneDisplay}
          </a>
        </div>
      </div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  copy,
  variant,
}: {
  eyebrow: string;
  title: string;
  copy: string;
  variant: "favorites" | "menu" | "visit";
}) {
  return (
    <section className={`page-hero page-hero-${variant}`} aria-label={title}>
      <div className="hero-overlay" />
      <div className="hero-content">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="hero-copy">{copy}</p>
        <div className="hero-actions" aria-label="Page actions">
          <a className="button button-primary" href={doordashUrl}>
            Order on DoorDash
          </a>
          <Link className="button button-secondary" href="/menu">
            Full Menu
          </Link>
        </div>
      </div>
    </section>
  );
}

export function OrderBand() {
  return (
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
  );
}

export function HomeChoiceSection() {
  return (
    <section className="choice-section" aria-labelledby="choice-title">
      <div className="choice-intro">
        <p className="eyebrow">Pick your craving</p>
        <h2 id="choice-title">Choose what you want to see.</h2>
        <p>
          The home page stays quick on purpose. Jump to photos, the full menu,
          visit details, or the live DoorDash ordering page.
        </p>
      </div>
      <div className="choice-grid">
        {homeChoices.map((choice, index) => {
          const content = (
            <>
              <span className="choice-number">
                {String(index + 1).padStart(2, "0")}
              </span>
              <span className="choice-eyebrow">{choice.eyebrow}</span>
              <h3>{choice.title}</h3>
              <p>{choice.copy}</p>
              <strong>{choice.cta}</strong>
            </>
          );

          return choice.internal ? (
            <Link className="choice-card" href={choice.href} key={choice.href}>
              {content}
            </Link>
          ) : (
            <a className="choice-card" href={choice.href} key={choice.href}>
              {content}
            </a>
          );
        })}
      </div>
    </section>
  );
}

export function IntroSection() {
  return (
    <section className="intro-section">
      <div className="section-heading">
        <p className="eyebrow">Local Mexican grill</p>
        <h2>Built for family dinners, quick lunches, and big fajita cravings.</h2>
      </div>
      <div className="intro-copy">
        <p>
          Don Chuy West Monroe serves a broad Mexican and Tex-Mex menu with
          white queso, street tacos, enchiladas, burritos, salads, soups,
          chimichangas, tamales, desserts, and mesquite-grilled fajitas.
        </p>
        <p>
          Prices and availability can shift by delivery address. The live
          DoorDash ordering page has the current menu, fees, pickup options, and
          checkout.
        </p>
      </div>
    </section>
  );
}

export function QuesoFeature() {
  const queso = popularDishes[0];

  return (
    <section className="queso-feature" aria-labelledby="queso-title">
      <img src={queso.image} alt={queso.alt} width="1536" height="1024" />
      <div>
        <p className="eyebrow">White queso, correctly noted</p>
        <h2 id="queso-title">Creamy, warm, and built for the table.</h2>
        <p>
          The queso here is creamy white queso. It belongs next to chips,
          nachos, fajitas, and any order that needs one more good reason to
          linger.
        </p>
        <Link className="button button-dark" href="/favorites">
          See Popular Dishes
        </Link>
      </div>
    </section>
  );
}

export function PopularDishGallery() {
  return (
    <section
      className="dish-gallery-section"
      id="favorites"
      aria-labelledby="favorites-title"
    >
      <div className="dish-gallery-intro">
        <div>
          <p className="eyebrow">Popular plates</p>
          <h2 id="favorites-title">A few favorites with main-character energy.</h2>
        </div>
        <p>
          The menu is big, but these are the kinds of orders that make the table
          go quiet for a minute.
        </p>
      </div>
      <div className="dish-gallery-grid">
        {popularDishes.map((dish) => (
          <article className="dish-card" key={dish.name}>
            <img src={dish.image} alt={dish.alt} width="1536" height="1024" />
            <div className="dish-card-copy">
              <div className="dish-card-top">
                <span>{dish.kicker}</span>
                <strong>{dish.price}</strong>
              </div>
              <h3>{dish.name}</h3>
              <p>{dish.copy}</p>
              <a href={doordashUrl}>Order this favorite</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export function MenuHighlights() {
  return (
    <section className="menu-section" id="menu" aria-labelledby="menu-title">
      <div className="section-heading">
        <p className="eyebrow">DoorDash-referenced highlights</p>
        <h2 id="menu-title">The regulars know where to start.</h2>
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
  );
}

export function FullMenuBrowser() {
  return (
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
          ordering menu. Use DoorDash for live availability, modifiers, current
          prices, taxes, fees, and checkout.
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
                <h3 id={`${menuId(section.category)}-title`}>{section.category}</h3>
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
  );
}

export function GrillFeature() {
  return (
    <section className="feature-section" aria-labelledby="grill-title">
      <div className="feature-copy">
        <p className="eyebrow">From the mesquite grill</p>
        <h2 id="grill-title">Sizzling plates with room for everyone.</h2>
        <p>
          The fajita side of the menu leans big: grilled onions and peppers,
          tortillas, rice, beans, pico de gallo, guacamole, and sour cream.
          These are the plates to order when the table wants the sound and aroma
          of a hot skillet.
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
  );
}

export function DessertBand() {
  return (
    <section className="dessert-band" aria-label="Desserts and extras">
      <div>
        <p className="eyebrow">Finish sweet</p>
        <h2>Churros, sopapillas, flan, and fried ice cream.</h2>
      </div>
      <a className="button button-secondary light" href={doordashUrl}>
        Add Dessert on DoorDash
      </a>
    </section>
  );
}

export function VisitSection() {
  return (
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
          <a className="button button-secondary" href={phoneHref}>
            Call Restaurant
          </a>
        </div>
      </div>
      <div className="hours-panel">
        <div className="hours-title">
          <span>Opening hours</span>
          <strong>{phoneDisplay}</strong>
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
  );
}

export function FinalCta({
  eyebrow = "Delivery, pickup, and group orders",
  title = "Ready for Don Chuy?",
}: {
  eyebrow?: string;
  title?: string;
}) {
  return (
    <section className="final-cta" aria-label="Order online">
      <p className="eyebrow">{eyebrow}</p>
      <h2>{title}</h2>
      <a className="button button-primary" href={doordashUrl}>
        Order on DoorDash
      </a>
    </section>
  );
}
