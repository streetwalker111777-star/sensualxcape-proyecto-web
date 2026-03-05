import { Hero } from "@/components/ui/Hero";
import { Benefits } from "@/components/ui/Benefits";
import { NavigationCards } from "@/components/ui/NavigationCards";
import { MarketplaceGrid } from "@/components/ui/MarketplaceGrid";

export default function Home() {
  return (
    <>
      <Hero />
      <Benefits />
      <NavigationCards />
      <MarketplaceGrid />
    </>
  );
}
