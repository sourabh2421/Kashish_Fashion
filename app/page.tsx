import Hero from '@/components/home/Hero';
import CategoryTiles from '@/components/home/CategoryTiles';
import LiveSaleBanner from '@/components/home/LiveSaleBanner';
import NewArrivals from '@/components/home/NewArrivals';
import AboutUs from '@/components/home/AboutUs';
import NewsletterSignup from '@/components/home/NewsletterSignup';

export default function HomePage() {
  return (
    <>
      <Hero />
      <CategoryTiles />
      <LiveSaleBanner />
      <NewArrivals />
      <AboutUs />
      <NewsletterSignup />
    </>
  );
}
