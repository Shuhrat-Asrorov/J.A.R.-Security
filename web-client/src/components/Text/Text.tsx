import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./Text.module.scss";

interface IText {
  as?: "h1" | "h2" | "h3" | "p" | "nav" | "span";
  size?: "p-36" | "p-24" | "p-20" | "p-16" | "p-14";
  fontFamily?: "primary" | "secondary";
  weight?: "normal" | "bold";
  stick?: boolean;
  className?: string;
  children: ReactNode;
}

const Text = ({
  as: Tag = "p",
  size = "p-16",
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
