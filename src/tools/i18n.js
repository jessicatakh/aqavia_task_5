import i18n from "i18next";
import { initReactI18next } from "react-i18next";

const savedLang = localStorage.getItem("lang") || "en";

const resources = {
  en: {
    translation: {
      nav: {
        home: "Home",
        profile: "Profile",
        settings: "Settings",
      },
      theme: {
        light: "Light",
        dark: "Dark",
      },
      home: {
        title: "Welcome",
        text: "This is the home page. You can test language and theme here.",
      },
      profile: {
        title: "Profile",
        text: "Simple profile page for the task.",
        upload: "Change Image",
        editName: "Edit Name",
        save: "Save",
        cancel: "Cancel",

        defaultName: "Batout",
placeholder: "Enter your name",

      },
      settings: {
        title: "Settings",
        text: "Change language and theme globally for all pages.",
      },
    },
  },

  de: {
    translation: {
      nav: {
        home: "Startseite",
        profile: "Profil",
        settings: "Einstellungen",
      },
      theme: {
        light: "Hell",
        dark: "Dunkel",
      },
      home: {
        title: "Willkommen",
        text: "Dies ist die Startseite. Hier kannst du Sprache und Theme testen.",
      },
      profile: {
        title: "Profil",
        text: "Einfache Profilseite für die Aufgabe.",
        upload: "Bild ändern",
        editName: "Name bearbeiten",
        save: "Speichern",
        cancel: "Abbrechen",

        defaultName: "Batout",
placeholder: "Geben Sie Ihren Namen ein",

      },
      settings: {
        title: "Einstellungen",
        text: "Sprache und Theme global für alle Seiten ändern.",
      },
    },
  },

  ar: {
    translation: {
      nav: {
        home: "الرئيسية",
        profile: "الملف الشخصي",
        settings: "الإعدادات",
      },
      theme: {
        light: "وضع فاتح",
        dark: "وضع داكن",
      },
      home: {
        title: "أهلاً وسهلاً",
        text: "الصفحة الرئيسية",
      },
      profile: {
        title: "الملف الشخصي",
        text: "ملف شخصي هنا",
        upload: "تغيير الصورة",
        editName: "تعديل الاسم",
        save: "حفظ",
        cancel: "إلغاء",
        defaultName: "بطوط",
placeholder: "اكتبي اسمك",

      },
      settings: {
        title: "الإعدادات",
        text: "تغيير اللغة و اللون ",
      },
    },
  },
};

i18n.use(initReactI18next).init({
  resources,
  lng: savedLang,
  fallbackLng: "en",
  interpolation: {
    escapeValue: false,
  },
});

// تخزين اللغة المختارة
i18n.on("languageChanged", (lng) => {
  localStorage.setItem("lang", lng);
});

export default i18n;
