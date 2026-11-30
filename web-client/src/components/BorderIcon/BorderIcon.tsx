import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./BorderIcon.module.scss";

interface IBorderIcon {
  variantType?: "square" | "circle";
  className?: string;
  children?: ReactNode;
}

const BorderIcon = ({ variantType = "square", className, children }: IBorderIcon) => {
  return (
    <>
      <div className={clsx(styles.borderIcon, styles[variantType], className)}>{children}</div>
    </>
  );
};

export default BorderIcon;
