import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CRMFeature from './components/CRMFeature';
import CustomSolutions from './components/CustomSolutions';
import MottoCard from './components/MottoCard';
import ContactSection from './components/ContactSection';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

function App() {
  const scrollToContact = () => {
    const contactElem = document.getElementById('contacto');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <Navbar onContactClick={scrollToContact} />
      <main style={{ flex: 1 }}>
        <Hero onContactClick={scrollToContact} />
        <CRMFeature />
        <CustomSolutions />
        <MottoCard />
        <ContactSection />
      </main>
      <Footer />
      <WhatsAppButton />
    </>
  );
}

export default App;
