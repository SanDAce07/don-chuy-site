import {
  FinalCta,
  HomeChoiceSection,
  HomeHero,
  IntroSection,
  OrderBand,
  QuesoFeature,
  RestaurantJsonLd,
  SiteHeader,
} from "./components";

export default function Home() {
  return (
    <main>
      <RestaurantJsonLd />
      <SiteHeader current="home" />
      <HomeHero />
      <OrderBand />
      <HomeChoiceSection />
      <IntroSection />
      <QuesoFeature />
      <FinalCta title="Pick your plate, then let DoorDash handle the details." />
    </main>
  );
}
