import styles from "./Header.module.scss";
import { useTranslation } from "react-i18next";
import Text from "@/components/Text";
import JARLogoIcon from "@/assets/icons/logos/JARLogo";
import NavigationLink from "@/components/NavigationLink";
import LanguageSwitcher from "@/components/LanguageSwitcher";

const NAVIGATION_LINKS = [
  { id: "home", link: "#home" },
  { id: "about", link: "#about" },
  { id: "partners", link: "#partners" },
  { id: "services", link: "#services" },
  { id: "whyUs", link: "#why-us" },
  { id: "portfolio", link: "#portfolio" },
] as const;

const Header = () => {
  const { t } = useTranslation();

  return (
    <header className={styles.header}>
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

        <LanguageSwitcher className={styles.switcher} />
      </div>
    </header>
  );
};

export default Header;
