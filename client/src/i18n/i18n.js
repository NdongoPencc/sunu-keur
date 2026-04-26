import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import LanguageDetector from 'i18next-browser-languagedetector';

// Traductions françaises
const fr = {
  nav: {
    home: "Accueil",
    explorer: "Explorer",
    tree: "Arbre",
    login: "Connexion",
    register: "Inscription",
    dashboard: "Tableau de bord",
    logout: "Déconnexion"
  },
  hero: {
    title: "Découvrez vos racines sénégalaises",
    subtitle: "Explorez les liens familiaux et spirituels de la communauté sénégalaise et sa diaspora africaine",
    cta_explore: "Explorer l'arbre",
    cta_register: "Rejoindre la communauté"
  },
  stats: {
    persons: "personnes",
    relationships: "relations", 
    countries: "pays",
    generations: "générations"
  },
  features: {
    title: "Comment ça marche",
    step1_title: "Explorez",
    step1_desc: "Parcourez les familles et découvrez les connexions",
    step2_title: "Connectez",
    step2_desc: "Trouvez les liens entre les personnalités",
    step3_title: "Contribuez",
    step3_desc: "Ajoutez vos connaissances familiales"
  },
  auth: {
    login_title: "Connexion",
    register_title: "Inscription",
    email: "Email",
    password: "Mot de passe",
    login_button: "Se connecter",
    register_button: "S'inscrire",
    forgot_password: "Mot de passe oublié ?",
    no_account: "Pas de compte ?",
    have_account: "Déjà un compte ?"
  },
  common: {
    loading: "Chargement...",
    error: "Erreur",
    success: "Succès"
  },
  footer: {
    about: "À propos",
    contact: "Contact",
    privacy: "Confidentialité",
    terms: "Conditions",
    copyright: "© 2024 SUNU KEUR. Tous droits réservés."
  }
};

// Traductions anglaises
const en = {
  nav: {
    home: "Home",
    explorer: "Explorer", 
    tree: "Tree",
    login: "Login",
    register: "Register",
    dashboard: "Dashboard",
    logout: "Logout"
  },
  hero: {
    title: "Discover your Senegalese roots",
    subtitle: "Explore family and spiritual connections of the Senegalese community and its African diaspora",
    cta_explore: "Explore tree",
    cta_register: "Join community"
  },
  stats: {
    persons: "persons",
    relationships: "relationships",
    countries: "countries", 
    generations: "generations"
  },
  features: {
    title: "How it works",
    step1_title: "Explore",
    step1_desc: "Browse families and discover connections",
    step2_title: "Connect", 
    step2_desc: "Find links between personalities",
    step3_title: "Contribute",
    step3_desc: "Add your family knowledge"
  },
  auth: {
    login_title: "Login",
    register_title: "Register",
    email: "Email",
    password: "Password",
    login_button: "Login",
    register_button: "Register",
    forgot_password: "Forgot password?",
    no_account: "No account?",
    have_account: "Already have an account?"
  },
  common: {
    loading: "Loading...",
    error: "Error",
    success: "Success"
  },
  footer: {
    about: "About",
    contact: "Contact",
    privacy: "Privacy",
    terms: "Terms",
    copyright: "© 2024 SUNU KEUR. All rights reserved."
  }
};

// Traductions arabes
const ar = {
  nav: {
    home: "الرئيسية",
    explorer: "استكشاف",
    tree: "الشجرة", 
    login: "تسجيل الدخول",
    register: "التسجيل",
    dashboard: "لوحة التحكم",
    logout: "تسجيل الخروج"
  },
  hero: {
    title: "اكتشف جذورك السنغالية",
    subtitle: "استكشف الروابط العائلية والروحية للمجتمع السنغالي والشتات الأفريقي",
    cta_explore: "استكشف الشجرة",
    cta_register: "انضم للمجتمع"
  },
  stats: {
    persons: "أشخاص",
    relationships: "علاقات",
    countries: "دول",
    generations: "أجيال"
  },
  features: {
    title: "كيف يعمل",
    step1_title: "استكشف",
    step1_desc: "تصفح العائلات واكتشف الروابط",
    step2_title: "اربط",
    step2_desc: "اعثر على الروابط بين الشخصيات", 
    step3_title: "ساهم",
    step3_desc: "أضف معرفتك العائلية"
  },
  auth: {
    login_title: "تسجيل الدخول",
    register_title: "التسجيل",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    login_button: "تسجيل الدخول", 
    register_button: "التسجيل",
    forgot_password: "نسيت كلمة المرور؟",
    no_account: "ليس لديك حساب؟",
    have_account: "لديك حساب بالفعل؟"
  },
  common: {
    loading: "جاري التحميل...",
    error: "خطأ",
    success: "نجح"
  },
  footer: {
    about: "حول",
    contact: "اتصال",
    privacy: "الخصوصية",
    terms: "الشروط",
    copyright: "© 2024 سونو كور. جميع الحقوق محفوظة."
  }
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources: {
      fr: { translation: fr },
      en: { translation: en },
      ar: { translation: ar }
    },
    fallbackLng: 'fr',
    debug: false,
    interpolation: {
      escapeValue: false
    },
    detection: {
      order: ['localStorage', 'navigator', 'htmlTag'],
      caches: ['localStorage']
    }
  });

// Fonction pour gérer le RTL
export const updateDirection = (language) => {
  const isRTL = language === 'ar';
  document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  document.documentElement.lang = language;
};

// Écouter les changements de langue
i18n.on('languageChanged', updateDirection);

export default i18n;
