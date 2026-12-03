import clsx from "clsx";
import styles from "./CooperationSection.module.scss";
import { useTranslation } from "react-i18next";
import Text from "@/components/Text";
import Card from "@/components/Card";

import HikvisionLogo from "@/assets/icons/logos/HikvisionLogo";
import DahuaLogo from "@/assets/icons/logos/DahuaLogo";
import EzvizLogo from "@/assets/icons/logos/EzvizLogo";
import TplinkLogo from "@/assets/icons/logos/TpLinkLogo";
import HiWatchLogo from "@/assets/icons/logos/HiWatchLogo";
import RubezhLogo from "@/assets/icons/logos/RubezhLogo";

const CooperationSection = () => {
  const { t } = useTranslation();

  const partnersLogos = [
    { id: "hikvision", Icon: HikvisionLogo },
    { id: "dahua", Icon: DahuaLogo },
    { id: "ezviz", Icon: EzvizLogo },
    { id: "tplink", Icon: TplinkLogo },
    { id: "hiwatch", Icon: HiWatchLogo },
    { id: "rubezh", Icon: RubezhLogo },
  ];

  return (
    <section className={clsx(styles.cooperationSection, "section")}>
      <div className={clsx("container")}>
        <div className={styles.cooperationHeader}>
          <Text fontFamily="primary" size="p-36" weight="bold">
            {t("cooperation.title")}
          </Text>
          <Text size="p-24" className={styles.cooperationDescription}>
            {t("cooperation.description")}
          </Text>
        </div>

        <div className={styles.cooperationList}>
          {partnersLogos.map(({ id, Icon }) => (
            <Card key={id} variantType="glass" className={styles.cooperationCard}>
              <Icon className={styles.cooperationLogo} />
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CooperationSection;
