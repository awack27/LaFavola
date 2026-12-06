import type { Language } from '@/translations';
import generalDE from '../Settings/General/settingsDE.json';
import generalEN from '../Settings/General/settings.EN.json';
import impressumDE from '../Settings/Impressum/settingsDE.json';
import impressumEN from '../Settings/Impressum/settings.EN.json';
import servicesDE from '../Settings/Services/settingsDE.json';
import servicesEN from '../Settings/Services/settings.EN.json';
import ingredientsDE from '../Settings/Ingredients/settingsDE.json';
import ingredientsEN from '../Settings/Ingredients/settings.EN.json';
import previousEventsDE from '../Settings/PreviousEvents/settingsDE.json';
import previousEventsEN from '../Settings/PreviousEvents/settings.EN.json';
import galleryDE from '../Settings/Gallery/settingsDE.json';
import galleryEN from '../Settings/Gallery/settings.EN.json';
import requestDE from '../Settings/Request/settingsDE.json';
import requestEN from '../Settings/Request/settings.EN.json';
import privacyDE from '../Settings/Datenschutz/settingsDE.json';
import privacyEN from '../Settings/Datenschutz/settings.EN.json';

export const settingsByLanguage = {
  de: { restaurant: generalDE, impressum: impressumDE, services: servicesDE, ingredients: ingredientsDE, previousEvents: previousEventsDE, gallery: galleryDE, request: requestDE, privacy: privacyDE },
  en: { restaurant: generalEN, impressum: impressumEN, services: servicesEN, ingredients: ingredientsEN, previousEvents: previousEventsEN, gallery: galleryEN, request: requestEN, privacy: privacyEN },
} as const;

export const getSettings = (language: Language) => settingsByLanguage[language];
export const settings = settingsByLanguage.de;
