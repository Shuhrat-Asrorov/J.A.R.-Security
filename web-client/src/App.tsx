import styles from "./App.module.scss";
import clsx from "clsx";
import { useTranslation } from "react-i18next";
import AboutUsSection from "@/sections/AboutUsSection";
import PartnersSection from "./sections/PartnersSection";
import ServicesSection from "./sections/ServicesSection";
import WhyUsSection from "./sections/WhyUsSection";
import CooperationSection from "./sections/CooperationSection";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

const App = () => {
  const { t } = useTranslation();
  return (
    <>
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
