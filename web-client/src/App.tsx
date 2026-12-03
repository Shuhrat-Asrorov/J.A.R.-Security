import AboutUsSection from "@/sections/AboutUsSection";
import PartnersSection from "./sections/PartnersSection";
import ServicesSection from "./sections/ServicesSection";
import WhyUsSection from "./sections/WhyUsSection";
import CooperationSection from "./sections/CooperationSection";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";
import HomeSection from "./sections/HomeSection";
import Header from "./sections/Header";

const App = () => {
  return (
    <>
      <Header />
      <HomeSection />
      <AboutUsSection />
      <PartnersSection />
      <ServicesSection />
      <WhyUsSection />
      <CooperationSection />
      <Contact />
      <Footer />
    </>
  );
};

export default App;
