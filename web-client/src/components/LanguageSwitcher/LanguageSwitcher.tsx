import clsx from "clsx";
import { useTranslation } from "react-i18next";
import styles from "./LanguageSwitcher.module.scss";
import Button from "@/components/Button";
import Text from "@/components/Text";

interface ILanguageSwitcher {
  className?: string;
}

const LanguageSwitcher = ({ className }: ILanguageSwitcher) => {
  const { t, i18n } = useTranslation();

  const currentLanguage = i18n.resolvedLanguage ?? i18n.language;

  const changeLanguage = (language: "ru" | "uz" | "en") => {
    i18n.changeLanguage(language);
  };

  return (
    <div className={clsx(className, styles.languageSwitcher)}>
      {(["ru", "uz", "en"] as const).map((language) => (
        <Button
          key={language}
          className={clsx(
            styles.button,
            styles[language],
            currentLanguage === language && styles.active,
          )}
          variantType="text"
          onClick={() => changeLanguage(language)}
          aria-pressed={currentLanguage === language}
        >
          <Text size="p-20">{t(`navigation.languages.${language}`)}</Text>
        </Button>
      ))}
    </div>
  );
};

export default LanguageSwitcher;
