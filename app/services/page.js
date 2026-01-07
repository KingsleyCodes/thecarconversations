import Navbar from '../components/Navbar';
import ServiceHero from '../components/ServiceHero';
import ServiceDetail from '../components/ServiceDetail';
import ServiceComparison from '../components/ServiceComparison';
import ServiceFAQs from '../components/ServiceFAQs';
import ServiceCTA from '../components/ServiceCTA';
import Footer from '../components/Footer';

export const metadata = {
  title: 'EV Charger Installation Services | TCC NG',
  description: 'Professional EV charger installation services for homes, businesses, and commercial properties across Nigeria.',
};

export default function ServicesPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <ServiceHero />
      <ServiceDetail />
      <ServiceComparison />
      <ServiceFAQs />
      <ServiceCTA />
      <Footer />
    </main>
  );
}