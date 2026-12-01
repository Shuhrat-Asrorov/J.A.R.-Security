import clsx from "clsx";
import styles from "./Footer.module.scss";
import { useTranslation } from "react-i18next";
import Text from "@/components/Text";
import MailIcon from "@/assets/icons/MailIcon";
import PhoneIcon from "@/assets/icons/PhoneIcon";
import MapPinnnedIcon from "@/assets/icons/MapPinnedIcon";
import InstagramColorIcon from "@/assets/icons/InstagramColorIcon";
import YouTubeColorIcon from "@/assets/icons/YouTubeColorIcon";
import TelegramColorIcon from "@/assets/icons/TelegramColorIcon";
import JARLogoIcon from "@/assets/icons/logos/JARLogo";

import { INSTAGRAM, MAIL, PHONE_NUMBER, TELEGRAM, ADDRESS, YOUTUBE } from "@/constants/contacts";

const Footer = () => {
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
      text: addressText,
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

  return (
    <footer className={styles.footer}>
      <div className={clsx("container")}>
        <div className={styles.footerInner}>
          <div className={styles.logoWrapper}>
            <JARLogoIcon className={styles.logo} />
          </div>

          <div className={styles.footerLinks}>
            <div className={styles.contacts}>
              {contactsData.map(({ id, href, Icon, text, target, rel }) => (
                <a
                  key={id}
                  href={href}
                  target={target || "_self"}
                  rel={rel}
                  className={styles.contactItem}
                >
                  <Icon className={styles.icon} />
                  <Text size="p-24">{text}</Text>
                </a>
              ))}
            </div>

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
                  <Icon className={styles.socialIcon} />
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
