import type { Metadata } from "next";
import {
  DessertBand,
  FinalCta,
  FullMenuBrowser,
  GrillFeature,
  PageHero,
  RestaurantJsonLd,
  SiteHeader,
} from "../components";

export const metadata: Metadata = {
  title: "Menu | Don Chuy Mexican Grill West Monroe",
  description:
    "Browse the DoorDash-referenced Don Chuy Mexican Grill menu for West Monroe, including appetizers, fajitas, enchiladas, tacos, burritos, lunch, and desserts.",
};

export default function MenuPage() {
  return (
    <main>
      <RestaurantJsonLd />
      <SiteHeader current="menu" />
      <PageHero
        eyebrow="Full DoorDash-referenced menu"
        title="Everything from white queso to sizzling fajitas."
        copy="Browse the full Don Chuy menu by section, then use DoorDash for current availability, modifiers, pickup, delivery, and checkout."
        variant="menu"
      />
      <FullMenuBrowser />
      <GrillFeature />
      <DessertBand />
      <FinalCta title="Ready to customize your order?" />
    </main>
  );
}
