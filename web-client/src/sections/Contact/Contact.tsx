import clsx from "clsx";
import styles from "./Contact.module.scss";
import { useTranslation } from "react-i18next";
import Text from "@/components/Text";
import Button from "@/components/Button";

import MessageCircleQuestion from "@/assets/icons/MessageCircleQuestionIcon";
import Arrow from "@/assets/icons/ArrowIcon";
import PhoneIcon from "@/assets/icons/PhoneIcon";

import { MAIL, PHONE_NUMBER } from "@/constants/contacts";

const Contact = () => {
  const { t } = useTranslation();

  const phoneLink = `tel:${PHONE_NUMBER.replace(/\s/g, "")}`;
  const mailLink = `mailto:${MAIL}`;

  return (
    <section className={clsx(styles.contactSection)}>
      <div className="container">
        <div className={styles.contactBlock}>
          <div className={styles.contactInfo}>
            <div className={styles.iconWrapper}>
              <MessageCircleQuestion className={styles.questionIcon} />
            </div>

            <div className={styles.textWrapper}>
              <Text fontFamily="primary" size="xl" weight="bold">
                {t("contact.title")}
              </Text>

              <Text size="lg" className={styles.description}>
                {t("contact.description")}
              </Text>
            </div>
          </div>

          <div className={styles.contactActions}>
            <Button
              variantType="white"
              className={styles.contactButton}
              onClick={() => (window.location.href = mailLink)}
            >
              <Text size="lg">{t("contact.writeToUs")}</Text>
              <Arrow className={styles.arrowIcon} />
            </Button>

            <a href={phoneLink} className={styles.phoneLink}>
              <PhoneIcon className={styles.phoneIcon} />
              <Text size="lg">{PHONE_NUMBER}</Text>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
