import en from "./en.json";
import uk from "./uk.json";
import be from "./be.json";
import ru from "./ru.json";
import pl from "./pl.json";
import cs from "./cs.json";
import sk from "./sk.json";
import bg from "./bg.json";
import mk from "./mk.json";
import sr from "./sr.json";
import hr from "./hr.json";
import sl from "./sl.json";
import de from "./de.json";
import nl from "./nl.json";
import nb from "./nb.json";
import sv from "./sv.json";
import es from "./es.json";
import fr from "./fr.json";
import it from "./it.json";
import pt from "./pt.json";
import ro from "./ro.json";
import vi from "./vi.json";
import tl from "./tl.json";
import ja from "./ja.json";
import ko from "./ko.json";
import zh from "./zh.json";
import zhTW from "./zh-TW.json";
import bn from "./bn.json";
import hi from "./hi.json";
import ar from "./ar.json";
import fa from "./fa.json";

export const reasonsMessages = {
  en,
  uk,
  be,
  ru,
  pl,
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
} as const;

export type ReasonsLocale = keyof typeof reasonsMessages;