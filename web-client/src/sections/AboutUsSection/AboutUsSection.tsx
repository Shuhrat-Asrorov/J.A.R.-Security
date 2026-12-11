import clsx from "clsx";
import styles from "./AboutUsSection.module.scss";
import { useTranslation } from "react-i18next";
import Text from "@/components/Text";
import aboutImage from "@/assets/image/about-security-office.jpg";
import ClipboardCheckIcon from "@/assets/icons/ClipboardCheckIcon";
import AwardIcon from "@/assets/icons/AwardIcon";
import UserCheckIcon from "@/assets/icons/UserCheckIcon";
import BorderIcon from "@/components/BorderIcon";

const AboutUsSection = () => {
  const { t } = useTranslation();

  const advantagesData = [
    {
      id: "experience",
      Icon: AwardIcon,
    },
    {
      id: "individualApproach",
      Icon: UserCheckIcon,
    },
    {
      id: "guarantee",
      Icon: ClipboardCheckIcon,
    },
  ];

  return (
    <section className={clsx(styles.aboutSection, "section")} id="about">
      <span className={clsx("background")} />

      <div className={clsx("container")}>
        <div className={styles.about}>
          <div className={styles.aboutImg}>
            <img
              src={aboutImage}
              alt="Security monitoring office"
              className={styles.aboutImgItem}
            />
          </div>

          <div className={styles.aboutContent}>
            <div className={styles.aboutText}>
              <Text stick fontFamily="primary" size="p-24">
                {t("about.eyebrow")}
              </Text>
              <Text fontFamily="primary" size="p-36" as="h2" weight="bold">
                {t("about.title")}
              </Text>
              <Text size="p-24" as="h3">
                {t("about.description")}
              </Text>
            </div>

            <div className={styles.aboutAdvantages}>
              {advantagesData.map(({ id, Icon }) => (
                <div key={id} className={styles.aboutAdvantagesItem}>
                  <BorderIcon className={styles.aboutAdvantagesIconBorder}>
                    <Icon className={styles.aboutAdvantagesIcon} />
                  </BorderIcon>
                  <Text size="p-14">{t(`about.benefits.${id}`)}</Text>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutUsSection;
