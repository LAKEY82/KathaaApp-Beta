// components/translations.ts
import { I18n } from 'i18n-js';
import { Login } from 'iconsax-react-native';
// import { register } from 'react-native/types_generated/Libraries/Renderer/shims/ReactNativeViewConfigRegistry';

const translations = {
  en: {
    welcome: 'Welcome!',
    selectLanguage: 'Select your preferred language to get started.',
    sinhala: 'සිංහල',
    english: 'English',
    lestlogin: 'Sign in to continue reading.',
    next:'Login',
    password:'Password',
    username:'Username',
    noAccount:'Don\'t have an account?',
    haveAccount:'Already have an account?',
    signup:'Sign Up',
    register:'Create an Account',
    fullName:'Full Name',
    email:'Email Address',
    createPassword:'Create Password',
    confirmPassword:'Confirm Password',
    registerButton:'Register',
    mobileNumber:'Mobile Number',
    Login:'Login',
  },
  si: {
    welcome: 'සාදරයෙන් පිළිගනිමු!',
    selectLanguage: 'ආරම්භ කිරීමට ඔබේ කැමති භාෂාව තෝරන්න.',
    sinhala: 'සිංහල',
    english: 'ඉංග්‍රීසි',
    lestlogin:'ඔබගේ පුස්තකාලයට පිවිසෙන්න.',
    next:'ඇතුල් වන්න',
    password:'මුරපදය',
    username:'පරිශීලක නාමය',
    noAccount:'ඔබට ගිණුමක් නොමැත?',
    haveAccount:'ඔබට දැනටමත් ගිණුමක් තිබේද?',
    signup:'ලියාපදිංචි වන්න',
    register:'ලියාපදිංචි වන්න',
    fullName:'සම්පූර්ණ නම',
    email:'ඊමේල් ලිපිනය',
    createPassword:'මුරපදයක් සාදන්න',
    confirmPassword:'මුරපදය තහවුරු කරන්න',
    registerButton:'ලියාපදිංචි වන්න',
    mobileNumber:'ජංගම දුරකථන අංකය',
    Login:'ඇතුල් වන්න',
  },
};

// Create the instance
const i18n = new I18n(translations);

i18n.enableFallback = true;
i18n.defaultLocale = 'en';
i18n.locale = 'en';

// Named export is the safest way to avoid ".default" errors
export { i18n };