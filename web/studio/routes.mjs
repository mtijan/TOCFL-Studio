export const HOME_TAB = "tab-home";

const entries = [
  [HOME_TAB, "beranda", "Beranda"],
  ["tab-lessons", "pelajaran", "Pelajaran"],
  ["tab-flashcard", "flashcard", "Flashcard"],
  ["tab-vocab", "kosakata", "Bank kosakata"],
  ["tab-reading", "membaca", "Membaca"],
  ["tab-listening", "mendengar", "Mendengar"],
  ["tab-writing", "menulis", "Menulis"],
  ["tab-speaking", "berbicara", "Berbicara"],
  ["tab-mock", "simulasi-band-a", "Simulasi Band A"],
  ["tab-prediction", "prediksi", "Prediksi Bab 1–8"],
];

const byTab = new Map(entries.map(entry => [entry[0], entry]));
const bySlug = new Map(entries.map(entry => [entry[1], entry[0]]));

export function routeFor(tab, lessonId) {
  const [id, slug, title] = byTab.get(tab) ?? byTab.get(HOME_TAB);
  const lesson = id === "tab-lessons" && /^b1l[1-8]$/.test(lessonId) ? lessonId : null;
  const href = lesson ? "#pelajaran/bab-" + lesson.at(-1) : "#" + slug;
  return { tab: id, lesson, title, href };
}

export function parseRoute(hash) {
  const slug = hash.replace(/^#/, "");
  const chapter = /^pelajaran\/bab-([1-8])$/.exec(slug);
  if (chapter) return routeFor("tab-lessons", "b1l" + chapter[1]);
  return routeFor(bySlug.get(slug) ?? slug);
}
