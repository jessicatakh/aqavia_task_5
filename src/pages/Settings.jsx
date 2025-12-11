import { useTranslation } from "react-i18next";
import { useTheme } from "../contexts/ThemeContext.jsx";

export default function Settings() {
  const { t, i18n } = useTranslation();

//   
  const { theme, toggleTheme } = useTheme();

  return (
    <section className="card">
            <h1>{t("settings.title")}</h1>
      <p>{t("settings.text")}</p>

      <div className="settings-grid">
        <div>
          <h2>{t("nav.settings")} – Language</h2>
          <div className="settings-row">
            <button
              type="button"
              onClick={() => i18n.changeLanguage("en")}
              className={i18n.language === "en" ? "btn active" : "btn"}
            >
              EN
            </button>
                    <button
                    type="button"
                    onClick={() => i18n.changeLanguage("de")}
                    className={i18n.language === "de" ? "btn active" : "btn"}
            >
              DE
            </button>
            <button
              type="button"
              onClick={() => i18n.changeLanguage("ar")}
              className={i18n.language === "ar" ? "btn active" : "btn"}
            >
              AR
            </button>
          </div>
        </div>

        <div>
          <h2>Theme</h2>
                <div className="settings-row">
                    <span>{theme === "dark" ? t("theme.dark") : t("theme.light")}</span>
                    <button type="button" className="btn" onClick={toggleTheme}>
                    Toggle
                    </button>
          </div>
        </div>
      </div>
    </section>
  );
}
