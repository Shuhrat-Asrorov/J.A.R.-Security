import styles from "./App.module.scss";
import { useTranslation } from "react-i18next";
import Button from "./components/Button";
import Text from "./components/Text";

const App = () => {
  const { t } = useTranslation();
  return (
    <>
      <h1>
        <Text fontFamily="primary" size="xl">
          {t("hero.eyebrow")}
        </Text>
      </h1>
      <div></div>
    </>
  );
};

export default App;
