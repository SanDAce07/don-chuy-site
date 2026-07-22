import type { Metadata } from "next";
import {
  FinalCta,
  MenuHighlights,
  PageHero,
  PopularDishGallery,
  QuesoFeature,
  RestaurantJsonLd,
  SiteHeader,
} from "../components";

export const metadata: Metadata = {
  title: "Popular Dishes | Don Chuy Mexican Grill",
  description:
    "See popular Don Chuy dishes in West Monroe, including white queso, Happy Plate, street tacos, and mesquite grilled chicken quesadilla.",
};

export default function FavoritesPage() {
  return (
    <main>
      <RestaurantJsonLd />
      <SiteHeader current="favorites" />
      <PageHero
        eyebrow="Popular dishes"
        title="Start with the plates that bring the table in."
        copy="White queso, the Happy Plate, street tacos, and a chicken quesadilla with a crisp edge. This is the short list before the full DoorDash menu."
        variant="favorites"
      />
      <PopularDishGallery />
      <QuesoFeature />
      <MenuHighlights />
      <FinalCta title="See something you like? Send it to DoorDash." />
    </main>
  );
}
