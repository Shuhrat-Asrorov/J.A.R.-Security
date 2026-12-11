import clsx from "clsx";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import styles from "./CooperationSection.module.scss";
import Text from "@/components/Text";
import Card from "@/components/Card";
import HikvisionLogo from "@/assets/icons/logos/HikvisionLogo";
import DahuaLogo from "@/assets/icons/logos/DahuaLogo";
import EzvizLogo from "@/assets/icons/logos/EzvizLogo";
import HiWatchLogo from "@/assets/icons/logos/HiWatchLogo";
import RubezhLogo from "@/assets/icons/logos/RubezhLogo";
import type { ComponentType, SVGProps } from "react";

type PartnerItem = {
  id: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

const CooperationSection = () => {
  const { t } = useTranslation();

  const partnersLogos: PartnerItem[] = [
    { id: "hikvision", Icon: HikvisionLogo },
    { id: "dahua", Icon: DahuaLogo },
    { id: "ezviz", Icon: EzvizLogo },
    { id: "hiwatch", Icon: HiWatchLogo },
    { id: "rubezh", Icon: RubezhLogo },
  ];

  const renderPartnerCard = ({ Icon }: PartnerItem) => (
    <Card variantType="glass" className={styles.cooperationCard}>
      <Icon className={styles.cooperationLogo} />
    </Card>
  );

  return (
    <section className={clsx(styles.cooperationSection, "section")}>
      <div className="container">
        <div className={styles.cooperationHeader}>
          <Text fontFamily="primary" size="p-36" weight="bold">
            {t("cooperation.title")}
          </Text>

          <Text size="p-24" className={styles.cooperationDescription}>
            {t("cooperation.description")}
          </Text>
        </div>

        <div className={styles.cooperationList}>
          {partnersLogos.map((partner) => (
            <div key={partner.id} className={styles.desktopSlide}>
              {renderPartnerCard(partner)}
            </div>
          ))}
        </div>

        <div className={styles.mobileSlider}>
          <Swiper
            slidesPerView={2}
            centeredSlides={true}
            initialSlide={1}
            spaceBetween={16}
            loop={true}
            speed={500}
            grabCursor={true}
            allowTouchMove={true}
          >
            {partnersLogos.map((partner) => (
              <SwiperSlide key={partner.id}>{renderPartnerCard(partner)}</SwiperSlide>
            ))}
          </Swiper>

          <span className={clsx(styles.sliderOverlay, styles.leftOverlay)} />
          <span className={clsx(styles.sliderOverlay, styles.rightOverlay)} />
        </div>
      </div>
    </section>
  );
};

export default CooperationSection;
