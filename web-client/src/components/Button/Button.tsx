import clsx from "clsx";
import type { ReactNode } from "react";
import styles from "./Button.module.scss";

interface IButton {
  type?: "button" | "submit" | "reset";
  variantType?: "primary" | "secondary" | "white" | "text";
  className?: string;
  children?: ReactNode;
  onClick?(): void;
  ariaLabel?: string;
  ariaExpanded?: boolean;
  ariaControls?: string;
}

const Button = ({
  type = "button",
  variantType = "primary",
  className,
  children,
  onClick,
  ariaLabel,
  ariaExpanded,
  ariaControls,
}: IButton) => {
  return (
    <>
      <button
        type={type}
        className={clsx(styles.button, styles[variantType], className)}
        onClick={onClick}
        aria-label={ariaLabel}
        aria-expanded={ariaExpanded}
        aria-controls={ariaControls}
      >
        {children}
      </button>
    </>
  );
};

export default Button;
