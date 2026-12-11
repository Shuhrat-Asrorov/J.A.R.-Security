import { useEffect, useState } from "react";
import clsx from "clsx";
import styles from "./Header.module.scss";
import { useTranslation } from "react-i18next";

import Text from "@/components/Text";
import JARLogoIcon from "@/assets/icons/logos/JARLogo";
import NavigationLink from "@/components/NavigationLink";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import BurgerButton from "@/components/BurgerButton";
import MobileMenu from "@/sections/MobileMenu";

const NAVIGATION_LINKS = [
  { id: "home", link: "#home" },
  { id: "about", link: "#about" },
  { id: "partners", link: "#partners" },
  { id: "services", link: "#services" },
  { id: "whyUs", link: "#whyUs" },
  { id: "portfolio", link: "#portfolio" },
] as const;

const Header = () => {
  const { t } = useTranslation();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
  };

  const closeMenu = () => {
    setIsMenuOpen(false);
  };

  useEffect(() => {
    const mediaQuery = window.matchMedia("(min-width: 811px)");

    const handleResize = (event: MediaQueryListEvent) => {
      if (event.matches) {
        setIsMenuOpen(false);
      }
    };

    mediaQuery.addEventListener("change", handleResize);

    return () => {
      mediaQuery.removeEventListener("change", handleResize);
    };
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isMenuOpen]);

  return (
    <header className={clsx(styles.header, isMenuOpen && styles.headerOpen)}>
      <div className={styles.headerContent}>
        <NavigationLink
          link="#home"
          className={styles.logoLink}
          aria-label="J.A.R. Security — Home"
        >
          <JARLogoIcon className={styles.logo} />
        </NavigationLink>

        <nav className={styles.navigation} aria-label="Main navigation">
          {NAVIGATION_LINKS.map(({ id, link }) => (
            <NavigationLink key={id} link={link} className={styles.navLink}>
              <Text size="p-16">{t(`navigation.${id}`)}</Text>
            </NavigationLink>
          ))}
        </nav>

        <div className={styles.mobile}>
          {!isMenuOpen && <LanguageSwitcher className={styles.switcher} />}

          <div className={styles.burgerButton}>
            <BurgerButton
              isOpen={isMenuOpen}
              onClick={toggleMenu}
              className={styles.burgerButton}
            />
          </div>
        </div>
      </div>

      <MobileMenu isOpen={isMenuOpen} onClose={closeMenu} />
    </header>
  );
};

export default Header;
