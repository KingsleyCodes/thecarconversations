import Navbar from '../components/Navbar';
import ProductHero from '../components/ProductHero';
import ProductCategories from '../components/ProductCategories';
import ProductListing from '../components/ProductListing';
import ProductComparison from '../components/ProductComparison';
import ProductFAQs from '../components/ProductFAQs';
import ProductCTA from '../components/ProductCTA';
import Footer from '../components/Footer';

export const metadata = {
  title: 'EV Chargers & Products | TCC NG',
  description: 'Browse our range of high-quality EV chargers, accessories, and smart charging solutions for homes and businesses in Nigeria.',
};

export default function ProductsPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <ProductHero />
      <ProductCategories />
      <ProductListing />
      <ProductComparison />
      <ProductFAQs />
      <ProductCTA />
      <Footer />
    </main>
  );
}