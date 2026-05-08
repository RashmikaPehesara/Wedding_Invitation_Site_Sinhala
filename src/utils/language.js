import { clientData } from "@/config/clientData";

/**
 * Gets content based on current language setting with fallback to English
 * @param {string} path - Dot notation path to the content (e.g., 'hero.welcomeText')
 * @returns {any} The content or English fallback
 */
export const getContent = (path) => {
  const isSinhala = clientData.languageSettings.sinhalaEnabled;
  const parts = path.split('.');
  
  let contentSI = clientData.contentSI;
  let contentEN = clientData.contentEN;
  
  for (const part of parts) {
    contentSI = contentSI?.[part];
    contentEN = contentEN?.[part];
  }
  
  // Return Sinhala if enabled and exists, otherwise fallback to English
  if (isSinhala && contentSI && (Array.isArray(contentSI) ? contentSI.length > 0 : contentSI !== "")) {
    return contentSI;
  }
  
  return contentEN;
};

/**
 * Gets font configuration based on current language or forced language
 */
export const getFonts = () => {
  const isSinhala = clientData.languageSettings.sinhalaEnabled;
  return isSinhala ? clientData.fonts.sinhala : clientData.fonts.english;
};

/**
 * Utility to get specific font family for a style
 * @param {string} type - 'heading', 'body', 'names', 'accent'
 * @returns {string} Font family string
 */
export const getFontFamily = (type) => {
  const fonts = getFonts();
  return fonts[type] || fonts.body;
};
