import clsx from "clsx";
import styles from "./ServicesSection.module.scss";
import { useTranslation } from "react-i18next";
import Text from "@/components/Text";
import Card from "@/components/Card";
import CctvIcon from "@/assets/icons/CctvIcon";
import FlameIcon from "@/assets/icons/FlameIcon";
import ScanIcon from "@/assets/icons/ScanIcon";
import PhoneCallIcon from "@/assets/icons/PhoneCallIcon";
import CircleParkingIcon from "@/assets/icons/CircleParkingIcon";

const ServicesSection = () => {
  const { t } = useTranslation();

  const servicesData = [
    {
      id: "videoSurveillance",
      Icon: CctvIcon,
    },
    {
      id: "fireDetection",
      Icon: FlameIcon,
    },
    {
      id: "accessControl",
      Icon: ScanIcon,
    },
    {
      id: "ipTelephony",
      Icon: PhoneCallIcon,
    },
    {
      id: "parkingManagement",
      Icon: CircleParkingIcon,
    },
  ];

  return (
    <section className={clsx(styles.servicesSection, "section")} id="services">
      <span className={clsx("background")} />
      <div className={clsx("container")}>
        <div className={styles.servicesHeader}>
          <Text stick fontFamily="primary" size="p-24">
            {t("services.eyebrow")}
          </Text>
          <Text fontFamily="primary" size="p-36" weight="bold">
            {t("services.title")}
          </Text>
        </div>

        <div className={styles.servicesList}>
          {servicesData.map(({ id, Icon }) => (
            <Card key={id} variantType="small" className={styles.serviceCard}>
              <Card variantType="glass" className={styles.iconCard}>
                <Icon className={styles.icon} />
              </Card>

              <div className={styles.serviceText}>
                <Text weight="bold" className={styles.serviceTitle}>
                  {t(`services.items.${id}.title`)}
                </Text>
                <Text size="p-14" className={styles.serviceDescription}>
                  {t(`services.items.${id}.description`)}
                </Text>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
