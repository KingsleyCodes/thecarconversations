import Navbar from '../components/Navbar';
import AboutHero from '../components/AboutHero';
import OurStory from '../components/OurStory';
import OurMission from '../components/OurMission';
import OurValues from '../components/OurValues';
import OurTeam from '../components/OurTeam';
import OurJourney from '../components/OurJourney';
import AboutCTA from '../components/AboutCTA';
import Footer from '../components/Footer';

export const metadata = {
  title: 'About TCC NG | Leading EV Charger Installer in Nigeria',
  description: 'Learn about TCC NG - Nigeria\'s premier EV charger installation company. Our mission, values, team, and journey in revolutionizing electric mobility.',
};

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <AboutHero />
      <OurStory />
      <OurMission />
      <OurValues />
      <OurTeam />
      <OurJourney />
      <AboutCTA />
      <Footer />
    </main>
  );
}