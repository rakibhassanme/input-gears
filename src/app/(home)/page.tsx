import { getStoreAppearance } from "@/modules/admin/actions";
import HeroSection from "@/modules/home/components/hero";
import BrandTicker from "@/modules/home/components/brand-ticker";
import FeaturedProducts from "@/modules/home/components/featured-products";
import CategoryShowcase from "@/modules/home/components/category-showcase";
import StoreHighlights from "@/modules/home/components/store-highlights";

export const revalidate = 60;
export default async function Home() {
  const { slides } = await getStoreAppearance();
  return (
    <>
      <HeroSection slides={slides} />
      <BrandTicker />
      <FeaturedProducts />
      <CategoryShowcase
        title="Featured Keyboards"
        subtitle="Custom mechanical & rapid-trigger keyboards built for precision"
        categorySlug="keyboards"
        bgVariant="muted"
      />
      <CategoryShowcase
        title="Featured Mice"
        subtitle="Ultralight wireless and esports-grade gaming mice"
        categorySlug="mice"
        bgVariant="white"
      />
      <StoreHighlights />
    </>
  );
}
