import en from "./locales/en.json";
import pl from "./locales/pl.json";
import uk from "./locales/uk.json";
import ru from "./locales/ru.json";
import be from "./locales/be.json";
import cs from "./locales/cs.json";
import sk from "./locales/sk.json";
import bg from "./locales/bg.json";
import mk from "./locales/mk.json";
import sr from "./locales/sr.json";
import hr from "./locales/hr.json";
import sl from "./locales/sl.json";
import de from "./locales/de.json";
import nl from "./locales/nl.json";
import nb from "./locales/nb.json";
import sv from "./locales/sv.json";
import es from "./locales/es.json";
import fr from "./locales/fr.json";
import it from "./locales/it.json";
import pt from "./locales/pt.json";
import ro from "./locales/ro.json";
import vi from './locales/vi.json'
import tl from './locales/tl.json'
import ja from "./locales/ja.json";
import ko from "./locales/ko.json";
import zh from "./locales/zh.json";
import zhTW from "./locales/zh-TW.json";
import bn from './locales/bn.json';
import hi from './locales/hi.json';
import ar from './locales/ar.json';
import fa from './locales/fa.json';

/*
|--------------------------------------------------------------------------
| Translation Messages
|--------------------------------------------------------------------------
|
| Every locale JSON is collected into a single object.
| Locale type is automatically inferred from available files.
|
*/

export const messages = {
  en,
  pl,
  uk,
  ru,
  be,
  cs,
  sk,
  bg,
  mk,
  sr,
  hr,
  sl,
  de,
  nl,
  nb,
  sv,
  es,
  fr,
  it,
  pt,
  ro,
  vi,
  tl,
  ja,
  ko,
  zh,
  "zh-TW": zhTW,
  bn,
  hi,
  ar,
  fa,
};

export type Locale = keyof typeof messages;

export const locales = Object.keys(messages) as Locale[];
