import type { WiraEmotion } from "@/features/chatbot/types/companion"

export interface ChatterLine {
  id: string
  en: string
  emotion: WiraEmotion
}

export const INITIAL_GREETING: ChatterLine = {
  id: "Saya Wira. Ketuk saya kapan saja bila ingin bertanya atau menelusuri portofolio.",
  en: "I'm Wira. Tap anytime to ask a question or explore the portfolio.",
  emotion: "greeting",
}

export const IDLE_CHATTER_LINES: ReadonlyArray<ChatterLine> = [
  {
    id: "Menjaga keseimbangan antara sistem yang kokoh dan keheningan alam Nusantara.",
    en: "Balancing resilient architecture with the quiet depth of the archipelago.",
    emotion: "proud",
  },
  {
    id: "Tahukah Anda? Lukisan di beranda adalah karya Raden Saleh tahun 1867.",
    en: "Did you know? The opening landscape is by Raden Saleh, painted around 1867.",
    emotion: "curious",
  },
  {
    id: "Jika posisi saya mengganggu, Anda bisa menggeser saya ke kiri/kanan atau sembunyikan sejenak.",
    en: "Feel free to slide me horizontally or collapse me anytime if you prefer a clearer view.",
    emotion: "happy",
  },
  {
    id: "Ingin melihat arsitektur terdistribusi atau mengunduh CV? Saya siap menunjukkan jalannya.",
    en: "Looking for distributed systems work or the CV? I'd be happy to point the way.",
    emotion: "excited",
  },
]

export const SECTION_EXPLAIN_PROMPTS: Record<
  string,
  { id: string; en: string; questionId: string; questionEn: string }
> = {
  landscape: {
    id: "Selamat datang di Babak I: Lanskap Nusantara. Mau saya jelaskan filosofi lukisannya?",
    en: "Welcome to Act I: The Living Landscape. Would you like to hear the story behind it?",
    questionId: "Ceritakan filosofi Babak I dan lukisan Raden Saleh.",
    questionEn: "Tell me about Act I and the Raden Saleh landscape.",
  },
  about: {
    id: "Bagian ini merangkum perpaduan rekayasa sistem Ferdinand dengan nilai Nusantara.",
    en: "This section highlights how Ferdinand blends systems engineering with Nusantara craft.",
    questionId: "Siapa Ferdinand Ignatius dan bagaimana pendekatan rekayasanya?",
    questionEn: "Who is Ferdinand Ignatius and what is his engineering approach?",
  },
  wisdom: {
    id: "Di Babak II, tradisi Wayang Kulit menjadi refleksi etika dalam membangun perangkat lunak.",
    en: "In Act II, Wayang Kulit wisdom serves as a lens for thoughtful software engineering.",
    questionId: "Ceritakan filosofi Wayang di Babak II.",
    questionEn: "Tell me about the Wayang philosophy in Act II.",
  },
  projects: {
    id: "Di Babak III tersimpan arsip proyek dan tautan CV PDF Ferdinand. Perlu ringkasannya?",
    en: "Act III holds Ferdinand's featured projects and CV link. Need a quick summary?",
    questionId: "Tunjukkan proyek terbaik Ferdinand dan di mana letak CV-nya.",
    questionEn: "Show me Ferdinand's featured projects and where to download his CV.",
  },
  contact: {
    id: "Anda telah tiba di Epilogue. Saya dapat menampilkan detail kontak bila Anda ingin berkolaborasi.",
    en: "You have reached the Epilogue. I can share Ferdinand's contact details whenever you are ready.",
    questionId: "Bagaimana cara menghubungi Ferdinand untuk kolaborasi?",
    questionEn: "How can I contact Ferdinand for collaboration?",
  },
}

export const REACTION_LINES: Record<
  "pokeWarn" | "sulky" | "pet" | "rubSoothe" | "forgive" | "fling",
  { id: string; en: string }
> = {
  pokeWarn: {
    id: "Pelan-pelan menyentuhnya ya, terasa geli.",
    en: "Easy on the taps, that tickles a little.",
  },
  sulky: {
    id: "Kepala saya agak pusing dicolek terus. Izinkan saya beristirahat sebentar.",
    en: "I feel a little dizzy from those rapid taps. Give me a moment to rest.",
  },
  pet: {
    id: "Terima kasih, hangat sekali rasanya.",
    en: "Thank you, that feels wonderfully kind.",
  },
  rubSoothe: {
    id: "Baiklah, perasaan saya mulai lebih tenang sekarang.",
    en: "Alright, I am feeling much calmer now.",
  },
  forgive: {
    id: "Terima kasih sudah menenangkan saya. Maaf sempat cemberut tadi.",
    en: "Thank you for soothing me. Apologies for pouting earlier.",
  },
  fling: {
    id: "Cepat sekali pergeserannya di rel bawah.",
    en: "That was a brisk slide across the rail.",
  },
}
