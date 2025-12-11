import { NavLink } from "react-router-dom";
import { useTheme } from "../contexts/ThemeContext.jsx";
import { useTranslation } from "react-i18next";
import defaultProfile from "../assets/profile.gif";

export default function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const { t, i18n } = useTranslation();

  const handleLangChange = (e) => {
    i18n.changeLanguage(e.target.value);
  };  const savedImage = localStorage.getItem("profile-image");
  const profileImage = savedImage ? savedImage : defaultProfile;

  return (
    <header className="navbar">
      <div className="nav-left">
        <img src={profileImage} alt="logo" className="nav-profile-img" />

        <nav className="nav-links">
            <NavLink to="/" end>
            {t("nav.home")}
          </NavLink>
          <NavLink to="/profile">{t("nav.profile")}</NavLink>
                <NavLink to="/settings">{t("nav.settings")}</NavLink>
                    </nav>
                </div>

      <div className="nav-right">
        <select
          className="lang-select"
          value={i18n.language}
          onChange={handleLangChange}
        >
          <option value="en">EN</option>
          <option value="de">DE</option>
          <option value="ar">AR</option>
        </select>

            <button
            className={`theme-toggle ${theme === "dark" ? "theme-dark" : ""}`}
            onClick={toggleTheme}
            type="button"
                     >
            <span className="toggle-circle" />
            <span className="toggle-text">
                {theme === "dark" ? t("theme.dark") : t("theme.light")}
            </span>
            </button>
      </div>
    </header>
  );
}
