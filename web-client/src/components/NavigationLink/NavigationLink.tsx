import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./NavigationLink.module.scss";
import ArrowHeadIcon from "@/assets/icons/ArrowHeadIcon";

interface NavigationLink {
  variantType?: "desktop" | "mobile";
  link: string;
  className?: string;
  children?: ReactNode;
  onClick?(): void;
}

const NavigationLink = ({
  variantType = "desktop",
  link = "#",
  className,
  children,
  onClick,
}: NavigationLink) => {
  return (
    <div className={(styles.navLink, styles[variantType], className)}>
      <a href={link} className={clsx(styles.text)} onClick={onClick}>
        {children}
      </a>
      {variantType === "desktop" ? <></> : <ArrowHeadIcon className={styles.icon} />}
    </div>
  );
};

export default NavigationLink;
