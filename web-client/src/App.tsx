import styles from "./App.module.scss";
import clsx from "clsx";
import { useTranslation } from "react-i18next";
import Text from "./components/Text";

const App = () => {
  const { t } = useTranslation();
  return (
    <div className={styles.app}>
      <h1>
        <Text fontFamily="primary" size="xl">
          {t("hero.eyebrow")}
        </Text>
      </h1>
      <div></div>
    </div>
  );
};

export default App;
