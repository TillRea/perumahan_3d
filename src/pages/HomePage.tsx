import HeroSection from '../components/sections/HeroSection';
import VirtualTourSection from '../components/sections/VirtualTourSection';
import HouseTypesSection from '../components/sections/HouseTypesSection';
import SitePlanSection from '../components/sections/SitePlanSection';
import KPRCalculatorSection from '../components/sections/KPRCalculatorSection';
import AdvantagesSection from '../components/sections/AdvantagesSection';
import GallerySection from '../components/sections/GallerySection';
import LocationSection from '../components/sections/LocationSection';
import ContactSection from '../components/sections/ContactSection';

const HomePage = () => {
  return (
    <>
      <HeroSection />
      <VirtualTourSection />
      <HouseTypesSection />
      <SitePlanSection />
      <KPRCalculatorSection />
      <AdvantagesSection />
      <GallerySection />
      <LocationSection />
      <ContactSection />
    </>
  );
};

export default HomePage;
