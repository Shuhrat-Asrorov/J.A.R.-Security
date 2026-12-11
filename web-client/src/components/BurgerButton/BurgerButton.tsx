import clsx from "clsx";
import Button from "@/components/Button";
import styles from "./BurgerButton.module.scss";

interface IBurgerButton {
  className?: string;
  isOpen?: boolean;
  onClick?(): void;
}

const BurgerButton = ({ className, isOpen, onClick }: IBurgerButton) => {
  return (
    <Button
      variantType="text"
      className={clsx(styles.burgerButton, className, {
        [styles.active]: isOpen,
      })}
      onClick={onClick}
      aria-label={isOpen ? "Close menu" : "Open menu"}
      aria-expanded={isOpen}
      aria-controls="mobile-menu"
    >
      <span className={styles.stick} />
      <span className={styles.stick} />
      <span className={styles.stick} />
    </Button>
  );
};

export default BurgerButton;
