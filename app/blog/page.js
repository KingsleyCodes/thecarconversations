import Navbar from '../components/Navbar';
import BlogHero from '../components/BlogHero';
import BlogCategories from '../components/BlogCategories';
import FeaturedPosts from '../components/FeaturedPosts';
import RecentPosts from '../components/RecentPosts';
import PopularPosts from '../components/PopularPosts';
import Newsletter from '../components/Newsletter';
import Footer from '../components/Footer';

export const metadata = {
  title: 'EV Charging Blog | Insights & Tips | TCC NG',
  description: 'Expert insights, installation tips, industry news, and EV charging guides from Nigeria\'s leading EV charger installation company.',
};

export default function BlogPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <BlogHero />
      <BlogCategories />
      <FeaturedPosts />
      <RecentPosts />
      <PopularPosts />
      <Newsletter />
      <Footer />
    </main>
  );
}