import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./Text.module.scss";

interface IText {
  as?: "h1" | "h2" | "p" | "nav" | "span";
  size?: "xl" | "lg" | "md" | "sm";
  fontFamily?: "primary" | "secondary";
  weight?: "normal" | "bold";
  stick?: boolean;
  className?: string;
  children: ReactNode;
}

const Text = ({
  as: Tag = "p",
  size = "md",
  fontFamily = "secondary",
  weight = "normal",
  stick = false,
  className = "",
  children,
}: IText) => {
  return (
    <Tag
      className={clsx(
        styles.text,
        styles[size],
        styles[fontFamily],
        styles[weight],
        stick && styles.stick,
        className,
      )}
    >
      {children}
    </Tag>
  );
};

export default Text;
