import Navbar from '../components/Navbar';
import ContactHero from '../components/ContactHero';
import ContactMethods from '../components/ContactMethods';
import ContactForm from '../components/ContactForm';
import OfficeLocations from '../components/OfficeLocations';
import ContactFAQs from '../components/ContactFAQs';
import ContactCTA from '../components/ContactCTA';
import Footer from '../components/Footer';

export const metadata = {
  title: 'Contact TCC NG | Get in Touch | EV Charger Installation',
  description: 'Contact Nigeria\'s leading EV charger installation company. Get quotes, schedule consultations, or reach our support team for all your EV charging needs.',
};

export default function ContactPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <ContactHero />
      <ContactMethods />
      <ContactForm />
      <OfficeLocations />
      <ContactFAQs />
      <ContactCTA />
      <Footer />
    </main>
  );
}