import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./Card.module.scss";

interface ICard {
  variantType?: "big" | "small" | "glass";
  className?: string;
  children?: ReactNode;
}

const Card = ({ variantType = "big", className, children }: ICard) => {
  return (
    <>
      <div className={clsx(styles.card, styles[variantType], className)}>{children}</div>
    </>
  );
};

export default Card;
