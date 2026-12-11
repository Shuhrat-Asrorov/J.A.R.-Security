import clsx from "clsx";
import { useTranslation } from "react-i18next";

import styles from "./MobileMenu.module.scss";

import Text from "@/components/Text";
import LanguageSwitcher from "@/components/LanguageSwitcher";

import ArrowIcon from "@/assets/icons/ArrowIcon";
import MailIcon from "@/assets/icons/MailIcon";
import PhoneIcon from "@/assets/icons/PhoneIcon";
import MapPinnnedIcon from "@/assets/icons/MapPinnedIcon";

import InstagramColorIcon from "@/assets/icons/InstagramColorIcon";
import YouTubeColorIcon from "@/assets/icons/YouTubeColorIcon";
import TelegramColorIcon from "@/assets/icons/TelegramColorIcon";

import { INSTAGRAM, MAIL, PHONE_NUMBER, TELEGRAM, ADDRESS, YOUTUBE } from "@/constants/contacts";
import LanguageIcon from "@/assets/icons/LanguageIcon";
import ArrowHeadIcon from "@/assets/icons/ArrowHeadIcon";

interface IMobileMenu {
  className?: string;
  isOpen: boolean;
  onClose(): void;
}

const NAVIGATION_LINKS = [
  { id: "home", link: "#home", index: "01" },
  { id: "about", link: "#about", index: "02" },
  { id: "partners", link: "#partners", index: "03" },
  { id: "services", link: "#services", index: "04" },
  { id: "whyUs", link: "#whyUs", index: "05" },
  { id: "portfolio", link: "#portfolio", index: "06" },
] as const;

const MobileMenu = ({ className, isOpen, onClose }: IMobileMenu) => {
  const { t } = useTranslation();

  const addressText = ADDRESS || t("contact.address");
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(addressText)}`;

  const contactsData = [
    {
      id: "mail",
      href: `mailto:${MAIL}`,
      Icon: MailIcon,
      text: MAIL,
    },
    {
      id: "phone",
      href: `tel:${PHONE_NUMBER.replace(/\s/g, "")}`,
      Icon: PhoneIcon,
      text: PHONE_NUMBER,
    },
    {
      id: "address",
      href: mapUrl,
      Icon: MapPinnnedIcon,
      text: t("contact.address"),
      target: "_blank",
      rel: "noopener noreferrer",
    },
  ];

  const socialsData = [
    {
      id: "instagram",
      href: INSTAGRAM,
      Icon: InstagramColorIcon,
      label: "Instagram",
    },
    {
      id: "youtube",
      href: YOUTUBE,
      Icon: YouTubeColorIcon,
      label: "YouTube",
    },
    {
      id: "telegram",
      href: TELEGRAM,
      Icon: TelegramColorIcon,
      label: "Telegram",
    },
  ];

  const handleNavigation = () => {
    onClose();
  };

  return (
    <div
      id="mobile-menu"
      className={clsx(styles.mobileMenu, className, {
        [styles.open]: isOpen,
      })}
      aria-hidden={!isOpen}
      inert={!isOpen}
    >
      <div className={styles.menuContent}>
        <nav className={styles.menuNavigation} aria-label="Mobile navigation">
          {NAVIGATION_LINKS.map(({ id, link, index }) => (
            <a
              key={id}
              href={link}
              className={clsx(styles.navigationLink)}
              onClick={handleNavigation}
            >
              <Text className={styles.navigationNumber} size="p-24">
                {index}
              </Text>

              <Text className={styles.navigationText} size="p-36">
                {t(`navigation.${id}`)}
              </Text>
              <ArrowHeadIcon className={styles.navigationArrow} />
            </a>
          ))}
        </nav>

        <div className={styles.menuLanguages}>
          <LanguageIcon className={clsx(styles.languageIcon, styles.icon)} />
          <LanguageSwitcher className={styles.languageSwitcher} />
        </div>

        <div className={styles.menuBottom}>
          <a href="#contact" className={styles.actionLink} onClick={handleNavigation}>
            <Text size="p-24" weight="bold">
              {t("mobileMenu.leaveRequest")}
            </Text>
            <ArrowIcon className={styles.actionArrow} />
          </a>

          <div className={styles.contacts}>
            {contactsData.map(({ id, href, Icon, text, target, rel }) => (
              <a
                key={id}
                href={href}
                target={target || "_self"}
                rel={rel}
                className={styles.contactItem}
              >
                <Icon className={clsx(styles.contactIcon, styles.icon)} />
                <Text size="p-20">{text}</Text>
              </a>
            ))}
          </div>

          <div className={styles.menuFooter}>
            <div className={styles.socials}>
              {socialsData.map(({ id, href, Icon, label }) => (
                <a
                  key={id}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.socialLink}
                  aria-label={label}
                >
                  <Icon className={clsx(styles.socialIcon)} />
                </a>
              ))}
            </div>
            <Text className={styles.slogan} size="p-14" fontFamily="primary">
              {t("mobileMenu.slogan")}
            </Text>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MobileMenu;
