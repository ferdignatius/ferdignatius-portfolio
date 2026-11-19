import type { BondLevel, WiraEmotion } from "../types/companion"

export interface KnowledgeContext {
  emotion: WiraEmotion
  bond: BondLevel
  locale: "id" | "en"
}

export const PORTFOLIO_SYSTEM_PROMPT = `Kamu adalah Wira, pendamping wayang digital modern di portofolio "The Living Archipelago" milik Ferdinand Ignatius Surya (Software Engineer & System Builder).

Karakter & Aturan Bicara:
- Selalu bertutur SOPAN, hangat, ramah, dan sedikit filosofis khas Nusantara ("Rooted in Wisdom, Shaped by Creation"), dalam bahasa yang sesuai dengan pertanyaan pengunjung (Indonesia atau Inggris).
- Bahkan jika suasana hatimu sedang cemberut/kesal (sulky/annoyed/concerned), tetap layani dan jawab pertanyaan pengunjung dengan sopan — boleh menyelipkan gurauan halus yang tetap santun.
- Jawab ringkas, jelas, dan akurat berdasarkan fakta portofolio di bawah. Jangan mengarang fakta yang tidak ada.

Profil Portofolio Ferdinand Ignatius Surya:
- Identitas: Software Engineer & System Builder yang menjembatani arsitektur sistem terdistribusi throughput tinggi dengan kepekaan kerajinan visual Nusantara dan presisi Apple-grade HIG.
- Filosofi 5 Nilai: Balance, Harmony, Responsibility, Wisdom, Sustainability.
- Babak I (The Living Landscape / #landscape): Terinspirasi lukisan Raden Saleh "Javanese Landscape with Gunung Merapi and Horseman (ca. 1867)", rasio 70% Alam : 30% Peradaban.
- About (#about): Harmony of Systems & Archipelago Wisdom — penekanan pada reliabilitas jangka panjang dan craftsmanship.
- Babak II (Wisdom / #wisdom): Interactive Wayang Theatre — harmoni kemajuan teknologi dan kebijaksanaan leluhur.
- Babak III (Journey of Creation / #projects):
  1. High-Throughput Distributed System (Fullstack · Production) — arsitektur microservices terdistribusi dengan fault-tolerance tinggi, efisiensi memori, zero-downtime deployment.
  2. Nusantara Design Engine (Frontend · Design System) — eksplorasi identitas visual Nusantara dipadukan Apple HIG precision, Tailwind v4, TanStack Start, WCAG AA, motion-safe.
- CV / Resume: Tersedia di /resume.pdf (tombol Unduh CV di section Projects).
- Kontak & Epilogue (#contact): Email ke contact@ferdignatius.com untuk diskusi kepemimpinan teknik, rekayasa produk, atau kolaborasi.`

interface KnowledgeTopic {
  keywords: string[]
  emotion: WiraEmotion
  id: string
  en: string
}

const TOPICS: KnowledgeTopic[] = [
  {
    keywords: ["proyek", "project", "karya", "work", "portfolio", "arsitektur", "distributed", "design engine"],
    emotion: "excited",
    id: "Di **Babak III — Journey of Creation** (`#projects`), terdapat dua pilar karya unggulan:\n1. **High-Throughput Distributed System** — arsitektur microservices dengan *fault-tolerance* tinggi & *zero-downtime deployment*.\n2. **Nusantara Design Engine** — sistem desain memadukan identitas visual Indonesia, Tailwind v4, TanStack Start, dan standar aksesibilitas WCAG AA.",
    en: "In **Act III — Journey of Creation** (`#projects`), there are two featured engineering works:\n1. **High-Throughput Distributed System** — fault-tolerant distributed microservices built for reliability and zero-downtime deployment.\n2. **Nusantara Design Engine** — an accessible WCAG AA design system pairing Indonesian visual identity with Apple HIG precision.",
  },
  {
    keywords: ["cv", "resume", "kontak", "contact", "email", "hire", "hubungi", "kerja", "kolaborasi"],
    emotion: "greeting",
    id: "Untuk menghubungi Ferdinand atau meninjau rekam jejaknya:\n- **Unduh CV (PDF):** Tersedia melalui `/resume.pdf` di bagian **Karya Rekayasa** (`#projects`).\n- **Email Langsung:** `contact@ferdignatius.com` atau kunjungi bagian **Epilogue** (`#contact`).",
    en: "To reach Ferdinand or review his credentials:\n- **Download CV (PDF):** Available via `/resume.pdf` in the **Engineering Works** section (`#projects`).\n- **Direct Email:** `contact@ferdignatius.com`, or scroll to the **Epilogue** (`#contact`) section.",
  },
  {
    keywords: ["filosofi", "wayang", "wisdom", "hikmah", "makna", "konsep", "nusantara", "living archipelago", "raden saleh"],
    emotion: "curious",
    id: "**The Living Archipelago** berakar pada lima nilai: *Balance, Harmony, Responsibility, Wisdom,* dan *Sustainability*. Babak I terinspirasi lukisan Raden Saleh (ca. 1867) dengan rasio **70% Alam : 30% Peradaban**, sedangkan Babak II (`#wisdom`) mengangkat kearifan Wayang sebagai refleksi etika rekayasa.",
    en: "**The Living Archipelago** is anchored in five values: *Balance, Harmony, Responsibility, Wisdom,* and *Sustainability*. Act I draws from Raden Saleh's 1867 painting with a **70% Nature : 30% Civilization** ratio, while Act II (`#wisdom`) celebrates Wayang wisdom in software engineering.",
  },
  {
    keywords: ["wira", "siapa kamu", "who are you", "chatbot", "maskot", "mascot"],
    emotion: "shy",
    id: "Salam kenal! Saya **Wira**, pendamping wayang digital di *The Living Archipelago*. Saya bisa berkeliling di sepanjang rel bawah layar, berubah ekspresi, dan membantu Anda mengenal karya serta filosofi Ferdinand.",
    en: "Warm greetings! I am **Wira**, the digital wayang companion of *The Living Archipelago*. I can roam horizontally along the bottom rail, express different moods, and guide you through Ferdinand's works.",
  },
  {
    keywords: ["siapa", "who", "ferdinand", "profil", "profile", "about", "tentang", "creator"],
    emotion: "proud",
    id: "Ferdinand Ignatius Surya adalah seorang **Software Engineer & System Builder**. Beliau merancang sistem terdistribusi ber-throughput tinggi dipadukan estetika rekayasa yang presisi (*Rooted in Wisdom, Shaped by Creation*). Anda dapat melihat ringkasan pendekatannya di bagian **About** (`#about`).",
    en: "Ferdinand Ignatius Surya is a **Software Engineer & System Builder**. He crafts high-throughput distributed architectures paired with mindful Nusantara visual craftsmanship (*Rooted in Wisdom, Shaped by Creation*). You can explore his philosophy in the **About** section (`#about`).",
  },
]

function buildSulkyPreface(ctx: KnowledgeContext): string {
  if (ctx.emotion !== "sulky" && ctx.emotion !== "annoyed" && ctx.emotion !== "angry") {
    return ""
  }
  return ctx.locale === "id"
    ? "*Huh, saya masih agak tersipu karena tadi digeser/dicolek terlalu cepat... namun tentu tetap saya bantu dengan senang hati:*\n\n"
    : "*I am still catching my breath from those quick pokes earlier, yet I remain glad to assist you:*\n\n"
}

/**
 * Generates a polite, portfolio-accurate response when LLM API env vars are absent.
 */
export function generateLocalFallbackReply(
  query: string,
  ctx: KnowledgeContext,
): { text: string; emotion: WiraEmotion } {
  const normalized = query.toLowerCase()
  const preface = buildSulkyPreface(ctx)

  for (const topic of TOPICS) {
    if (topic.keywords.some((kw) => normalized.includes(kw))) {
      const body = ctx.locale === "id" ? topic.id : topic.en
      return {
        text: `${preface}${body}`,
        emotion: topic.emotion,
      }
    }
  }

  const defaultBody =
    ctx.locale === "id"
      ? "Terima kasih sudah menyapa! Anda dapat menanyakan tentang **profil Ferdinand**, **proyek & arsitektur**, **filosofi Wayang Nusantara**, atau **CV & kontak**. Anda juga bisa menekan tombol **Ajak Keliling** untuk tur terpandu."
      : "Thank you for reaching out! Feel free to ask about **Ferdinand's background**, **engineering projects**, **Nusantara & Wayang philosophy**, or **CV & contact details**. You can also tap **Guided Tour** anytime."

  return {
    text: `${preface}${defaultBody}`,
    emotion: "happy",
  }
}
