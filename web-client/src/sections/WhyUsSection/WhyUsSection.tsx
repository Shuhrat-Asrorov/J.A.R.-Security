import clsx from "clsx";
import styles from "./WhyUsSection.module.scss";
import { useTranslation } from "react-i18next";
import Text from "@/components/Text";

import SlidersHorizontalIcon from "@/assets/icons/SlidersHorizontalIcon";
import UsersRoundIcon from "@/assets/icons/UsersRoundIcon";
import BadgeCheckIcon from "@/assets/icons/BadgeCheckIcon";
import TimerIcon from "@/assets/icons/TimerIcon";
import WalletIcon from "@/assets/icons/WalletIcon";
import HeadsetIcon from "@/assets/icons/HeadsetIcon";

const WhyUsSection = () => {
  const { t } = useTranslation();
  const benefitsData = [
    {
      id: "individualSolutions",
      Icon: SlidersHorizontalIcon,
    },
    {
      id: "fastService",
      Icon: UsersRoundIcon,
    },
    {
      id: "qualifiedSpecialists",
      Icon: BadgeCheckIcon,
    },
    {
      id: "flexiblePrices",
      Icon: TimerIcon,
    },
    {
      id: "guarantee",
      Icon: WalletIcon,
    },
    {
      id: "support",
      Icon: HeadsetIcon,
    },
  ];

  return (
    <section className={clsx(styles.whyUsSection, "section")} id="whyUs">
      <div className={clsx("container")}>
        <div className={styles.whyUs}>
          <div className={styles.whyUsText}>
            <Text stick fontFamily="primary" size="p-24">
              {t("whyUs.eyebrow")}
            </Text>
            <Text fontFamily="primary" size="p-36" weight="bold">
              {t("whyUs.title")}
            </Text>
            <Text size="p-24">{t("whyUs.description")}</Text>
          </div>

          <div className={styles.whyUsBenefits}>
            {benefitsData.map(({ id, Icon }) => (
              <div key={id} className={styles.whyUsBenefitItem}>
                <Icon className={styles.whyUsIcon} />
                <Text>{t(`whyUs.benefits.${id}`)}</Text>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhyUsSection;
