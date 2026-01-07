import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import InstallationProcess from './components/InstallationProcess';
import FeaturedProducts from './components/FeaturedProducts';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navbar />
      <Hero />
      <Services />
      <InstallationProcess />
      <FeaturedProducts />
      <Testimonials />
      
      {/* CTA Section */}
      <section className="py-16 md:py-24 bg-gradient-to-r from-emerald-600 to-green-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mb-6">
            Ready to Power Your Electric Journey?
          </h2>
          <p className="text-xl text-emerald-100 mb-8 max-w-2xl mx-auto">
            Get a free consultation and quote for your EV charger installation. No commitment required.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button className="bg-white text-emerald-700 px-8 py-4 rounded-xl font-bold text-lg hover:bg-emerald-50 hover:scale-105 transition-all duration-300 shadow-2xl">
              Book Free Site Survey
            </button>
            <button className="bg-transparent border-2 border-white text-white px-8 py-4 rounded-xl font-bold text-lg hover:bg-white/10 transition-all duration-300">
              Call Us: +234 812 345 6789
            </button>
          </div>
        </div>
      </section>
      
      <Footer />
    </main>
  );
}