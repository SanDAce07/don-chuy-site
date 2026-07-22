import type { Metadata } from "next";
import {
  FinalCta,
  OrderBand,
  PageHero,
  RestaurantJsonLd,
  SiteHeader,
  VisitSection,
} from "../components";

export const metadata: Metadata = {
  title: "Visit | Don Chuy Mexican Grill West Monroe",
  description:
    "Find Don Chuy Mexican Grill at 125 Constitution Dr in West Monroe, Louisiana, with hours, phone, directions, and online ordering.",
};

export default function VisitPage() {
  return (
    <main>
      <RestaurantJsonLd />
      <SiteHeader current="visit" />
      <PageHero
        eyebrow="Visit Don Chuy"
        title="West Monroe, Louisiana"
        copy="Find the restaurant, check the hours, call the team, or order online through DoorDash for pickup and delivery."
        variant="visit"
      />
      <OrderBand />
      <VisitSection />
      <FinalCta title="Order ahead for pickup or delivery." />
    </main>
  );
}
