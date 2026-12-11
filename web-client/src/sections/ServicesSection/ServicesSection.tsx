import clsx from "clsx";
import { useTranslation } from "react-i18next";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import styles from "./ServicesSection.module.scss";
import Text from "@/components/Text";
import Card from "@/components/Card";
import CctvIcon from "@/assets/icons/CctvIcon";
import FlameIcon from "@/assets/icons/FlameIcon";
import ScanIcon from "@/assets/icons/ScanIcon";
import PhoneCallIcon from "@/assets/icons/PhoneCallIcon";
import CircleParkingIcon from "@/assets/icons/CircleParkingIcon";
import type { ComponentType, SVGProps } from "react";

type ServiceItem = {
  id: string;
  Icon: ComponentType<SVGProps<SVGSVGElement>>;
};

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

  const renderServiceCard = ({ id, Icon }: ServiceItem) => (
    <Card variantType="small" className={styles.serviceCard}>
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
  );

  return (
    <section className={clsx(styles.servicesSection, "section")} id="services">
      <span className="background" />

      <div className="container">
        <div className={styles.servicesHeader}>
          <Text stick fontFamily="primary" size="p-24">
            {t("services.eyebrow")}
          </Text>

          <Text fontFamily="primary" size="p-36" weight="bold">
            {t("services.title")}
          </Text>
        </div>

        <div className={styles.servicesList}>
          {servicesData.map((service) => (
            <div key={service.id} className={styles.desktopSlide}>
              {renderServiceCard(service)}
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
            {servicesData.map((service) => (
              <SwiperSlide key={service.id}>{renderServiceCard(service)}</SwiperSlide>
            ))}
          </Swiper>
          <span className={clsx(styles.sliderOverlay, styles.leftOverlay)} />
          <span className={clsx(styles.sliderOverlay, styles.rightOverlay)} />
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;
