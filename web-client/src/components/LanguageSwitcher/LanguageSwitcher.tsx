import clsx from "clsx";
import { useTranslation } from "react-i18next";
import Button from "@/components/Button";
import styles from "./LanguageSwitcher.module.scss";
import Text from "@/components/Text";

interface ILanguageSwitcher {
  className?: string;
}

const LanguageSwitcher = ({ className }: ILanguageSwitcher) => {
  const { t, i18n } = useTranslation();
  return (
    <div className={clsx(className, styles.languageSwitcher)}>
      <Button
        className={styles.button}
        variantType="text"
        onClick={() => i18n.changeLanguage("ru")}
      >
        <Text>{t("navigation.languages.ru")}</Text>
      </Button>
      <Button
        className={styles.button}
        variantType="text"
        onClick={() => i18n.changeLanguage("uz")}
      >
        <Text>{t("navigation.languages.uz")}</Text>
      </Button>
      <Button
        className={styles.button}
        variantType="text"
        onClick={() => i18n.changeLanguage("en")}
      >
        <Text>{t("navigation.languages.en")}</Text>
      </Button>
    </div>
  );
};

export default LanguageSwitcher;
