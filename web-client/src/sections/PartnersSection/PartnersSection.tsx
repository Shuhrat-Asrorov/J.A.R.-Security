import clsx from "clsx";
import styles from "./PartnersSection.module.scss";
import { useTranslation } from "react-i18next";
import Text from "@/components/Text";
import Card from "@/components/Card";

import hikvisionProducts from "@/assets/image/hikvision-equipment.png";
import dahuaProducts from "@/assets/image/dahua-equipment.png";
import HikvisionLogoIcon from "@/assets/icons/logos/HikvisionLogo";
import DahuaLogoIcon from "@/assets/icons/logos/DahuaLogo";

const PartnersSection = () => {
  const { t } = useTranslation();

  return (
    <section className={clsx(styles.partnersSection, "section")} id="partners">
      <div className={clsx("container")}>
        <div className={styles.partners}>
          <div className={styles.partnersText}>
            <Text stick fontFamily="primary" size="p-24">
              {t("partners.eyebrow")}
            </Text>

            <Text fontFamily="primary" weight="bold" size="p-36" as="h2">
              {t("partners.title")}
            </Text>

            <Text size="p-24" as="h3">
              {t("partners.description")}
            </Text>
          </div>

          <div className={styles.partnersList}>
            <Card variantType="small" className={styles.partnersCard}>
              <div className={styles.partnersCardContent}>
                <div className={styles.partnersCardText}>
                  <HikvisionLogoIcon className={styles.partnersCardLogo} />

                  <div className={styles.partnersCardAdvantages}>
                    <Text>{t("partners.hikvision.features.imageQuality")}</Text>
                    <Text>{t("partners.hikvision.features.wideRange")}</Text>
                    <Text>{t("partners.hikvision.features.reliability")}</Text>
                  </div>
                </div>

                <img
                  src={hikvisionProducts}
                  alt={t("partners.hikvision.imageAlt")}
                  className={styles.partnersCardImage}
                />
              </div>
            </Card>

            <Card variantType="small" className={styles.partnersCard}>
              <div className={styles.partnersCardContent}>
                <div className={styles.partnersCardText}>
                  <DahuaLogoIcon className={styles.partnersCardLogo} />

                  <div className={styles.partnersCardAdvantages}>
                    <Text>{t("partners.dahua.features.innovation")}</Text>
                    <Text>{t("partners.dahua.features.flexibleSolutions")}</Text>
                    <Text>{t("partners.dahua.features.value")}</Text>
                  </div>
                </div>

                <img
                  src={dahuaProducts}
                  alt={t("partners.dahua.imageAlt")}
                  className={styles.partnersCardImage}
                />
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnersSection;
