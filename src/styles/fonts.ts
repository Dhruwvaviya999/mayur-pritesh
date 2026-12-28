/**
 * Self-hosted fonts (no Google Fonts CDN, so they load inside WhatsApp's in-app browser).
 * Only the script subsets and weights the design uses are imported. Each file carries a
 * unicode-range, so a font is downloaded only when text in that script is on screen.
 *
 *   Gujarati  Shrikhand (the wordmark, names, headings) + Rasa (everything else)
 *   Hindi     Rozha One (display) + Martel (text)
 *   English   Playfair Display (display) + Rasa's Latin (text)
 */

// Gujarati
import '@fontsource/shrikhand/gujarati-400.css';
import '@fontsource/rasa/gujarati-400.css';
import '@fontsource/rasa/gujarati-600.css';

// Hindi (Devanagari)
import '@fontsource/rozha-one/devanagari-400.css';
import '@fontsource/martel/devanagari-400.css';
import '@fontsource/martel/devanagari-600.css';

// Latin (English text, digits in hi/en, and Latin words such as "WhatsApp" in any language)
import '@fontsource/rasa/latin-400.css';
import '@fontsource/rasa/latin-600.css';
import '@fontsource/rasa/latin-400-italic.css';
import '@fontsource/playfair-display/latin-500.css';
import '@fontsource/playfair-display/latin-500-italic.css';
