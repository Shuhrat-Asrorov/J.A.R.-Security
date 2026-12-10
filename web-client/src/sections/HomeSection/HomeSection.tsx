import clsx from "clsx";
import styles from "./HomeSection.module.scss";
import { useTranslation } from "react-i18next";
import Text from "@/components/Text";
import Button from "@/components/Button";
import NavigationLink from "@/components/NavigationLink";
import ArrowIcon from "@/assets/icons/ArrowIcon";
import ShieldCheckIcon from "@/assets/icons/ShieldCheckIcon";
import WrenchIcon from "@/assets/icons/WalletIcon";
import HeadsetIcon from "@/assets/icons/HeadsetIcon";
import MapPinIcon from "@/assets/icons/MapPinIcon";

const ADVANTAGES_DATA = [
  {
    id: "reliableEquipment",
    Icon: ShieldCheckIcon,
  },
  {
    id: "professionalInstallation",
    Icon: WrenchIcon,
  },
  {
    id: "technicalSupport",
    Icon: HeadsetIcon,
  },
  {
    id: "fastVisit",
    Icon: MapPinIcon,
  },
];

const HomeSection = () => {
  const { t } = useTranslation();

  return (
    <section className={styles.homeSection} id="home">
      <span className={styles.homeBackground} />

      <div className={clsx(styles.homeContent, "container")}>
        <div className={styles.homeText}>
          <Text stick size="p-24" fontFamily="primary" as="h2">
            {t("hero.eyebrow")}
          </Text>

          <Text size="p-36" fontFamily="primary" weight="bold" as="h1">
            {t("hero.title")}
          </Text>

          <Text size="p-20" as="h3">
            {t("hero.description")}
          </Text>
        </div>

        <div className={styles.homeButtons}>
          <NavigationLink link="#contact">
            <Button className={styles.homeBtn}>
              <Text size="p-24" weight="bold">
                {t("hero.actions.request")}
              </Text>
              <ArrowIcon className={styles.buttonIcon} />
            </Button>
          </NavigationLink>

          <NavigationLink link="#about">
            <Button variantType="secondary" className={styles.homeBtn}>
              <Text size="p-24" weight="bold">
                {t("hero.actions.learnMore")}
              </Text>
            </Button>
          </NavigationLink>
        </div>

        <div className={styles.homeAdvantages}>
          {ADVANTAGES_DATA.map(({ id, Icon }) => (
            <div key={id} className={styles.advantagesItem}>
              <Icon className={styles.advantagesIcon} />
              <Text size="p-20" className={styles.advantagesText}>
                {t(`advantages.${id}`)}
              </Text>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HomeSection;
