import React, { useState, useEffect, useRef } from 'react';
import { Send, Mic, MicOff, Volume2, Sparkles, MessageSquare, RotateCcw, Brain, CheckCircle2, HelpCircle, ArrowRight, Zap, RefreshCw, Compass, Coffee, Briefcase, Plane, Home, BookOpen, GraduationCap, Users, UserCheck, Flame, ShieldAlert, Building2, ShoppingBag, Car, Stethoscope, UserPlus, Hotel, Utensils, Eye, Languages, Subtitles, EyeOff, Palmtree } from 'lucide-react';
import confetti from 'canvas-confetti';
import { AiAvatarFace, AvatarState } from '../AiAvatarFace';
import { GeminiLiveSession } from '../GeminiLiveSession';
import { TextToSpeechStudio, TtsGender, TtsSpeed, TtsStyleMode } from '../TextToSpeechStudio';
import { SpeechToTextPipeline } from '../SpeechToTextPipeline';

export type AiTalkLevel = 'beginner' | 'intermediate' | 'advanced';
export type ConversationModeId = 'tutor' | 'friend' | 'roleplay' | 'freetalk' | 'challenge';
export type TutorPersonaId = 'sara' | 'omar' | 'faisal' | 'layla';
export type LiveTranslationOption = 'live_translation' | 'subtitle' | 'off' | 'immersion';

export interface TranslationOptionConfig {
  id: LiveTranslationOption;
  label: string;
  sublabel: string;
  badge: string;
  icon: any;
  color: string;
}

export const TRANSLATION_OPTIONS: TranslationOptionConfig[] = [
  {
    id: 'live_translation',
    label: 'Live Translation',
    sublabel: 'Arabic ↔ Indonesian parallel line-by-line',
    badge: 'Bilingual Parallel',
    icon: Languages,
    color: 'border-emerald-400/50 text-emerald-300 bg-emerald-500/10'
  },
  {
    id: 'subtitle',
    label: 'Subtitle Mode',
    sublabel: 'Gaya subtitle sinematik di bawah teks Arab',
    badge: 'Cinema Subtitle',
    icon: Subtitles,
    color: 'border-cyan-400/50 text-cyan-300 bg-cyan-500/10'
  },
  {
    id: 'off',
    label: 'Translation Off',
    sublabel: 'Sembunyikan terjemahan untuk latihan fokus',
    badge: 'Pure Reading',
    icon: EyeOff,
    color: 'border-slate-500/50 text-slate-300 bg-slate-800/40'
  },
  {
    id: 'immersion',
    label: 'Immersion',
    sublabel: 'Hanya Bahasa Arab (100% Arabic Only)',
    badge: '100% Full Arabic',
    icon: Palmtree,
    color: 'border-amber-400/50 text-amber-300 bg-amber-500/10'
  }
];

export type CorrectionModeId = 'gentle' | 'standard' | 'strict' | 'native_coach';

export interface CorrectionModeConfig {
  id: CorrectionModeId;
  label: string;
  sublabel: string;
  badge: string;
  icon: any;
  color: string;
  description: string;
}

export const CORRECTION_MODES: CorrectionModeConfig[] = [
  {
    id: 'gentle',
    label: 'Gentle Mode',
    sublabel: 'Memberi petunjuk & clue (tidak langsung mengoreksi total)',
    badge: '💡 Clues & Hints',
    icon: Sparkles,
    color: 'border-amber-400/50 text-amber-300 bg-amber-500/10',
    description: 'AI memberi petunjuk halus dan saran berpikir tanpa langsung membeberkan semua kesalahan atau memberikan jawaban instan.'
  },
  {
    id: 'standard',
    label: 'Standard Mode',
    sublabel: 'Menunjukkan kesalahan secara langsung & solusi',
    badge: '🔍 Direct Correction',
    icon: CheckCircle2,
    color: 'border-emerald-400/50 text-emerald-300 bg-emerald-500/10',
    description: 'AI menunjukkan titik kesalahan utama dengan jelas dan memberikan kalimat perbaikan Bahasa Arab yang fasih.'
  },
  {
    id: 'strict',
    label: 'Strict Mode',
    sublabel: 'Mengoreksi detail grammar (Nahwu/Shorof/Harakat)',
    badge: '🎓 Academic Grammar',
    icon: ShieldAlert,
    color: 'border-rose-400/50 text-rose-300 bg-rose-500/10',
    description: 'Menganalisis dan mengoreksi setiap detail tata bahasa, hukum Nahwu, Shorof, I\'rab, harakat, dan struktur kalimat secara ketat.'
  },
  {
    id: 'native_coach',
    label: 'Native Coach',
    sublabel: 'Memberi koreksi kealamian (naturalness & idiom)',
    badge: '🗣️ Naturalness & Idioms',
    icon: UserCheck,
    color: 'border-cyan-400/50 text-cyan-300 bg-cyan-500/10',
    description: 'Fokus pada gaya penutur asli Arab. Kalimat gramatikal yang terkesan kaku akan disempurnakan menjadi ungkapan alami (Usloob Fashiih).'
  }
];

export interface TutorPersonaConfig {
  id: TutorPersonaId;
  name: string;
  arabicName: string;
  gender: 'Female' | 'Male';
  avatarEmoji: string;
  badge: string;
  recommendedLevel: string;
  description: string;
  traits: string[];
  greetingArabic: string;
  greetingIndonesian: string;
  phoneticLatin: string;
  color: string;
}

export const NATIVE_TUTORS: TutorPersonaConfig[] = [
  {
    id: 'sara',
    name: 'Sara',
    arabicName: 'أُسْتَاذَة سَارَة',
    gender: 'Female',
    avatarEmoji: '👩‍🏫',
    badge: 'Friendly & Patient',
    recommendedLevel: 'Beginner Friendly',
    description: 'Ramah, sabar & penyayang. Bimbingan bertahap dari nol dengan pujian yang hangat.',
    traits: ['Female', 'Friendly', 'Patient', 'Native Arabic', 'Beginner friendly'],
    greetingArabic: 'مَرْحَبًا بِكَ! أَنَا أُسْتَاذَة سَارَة، سَعِيدَةٌ جِدًّا بِلِقَائِكَ. دَعْنَا نَتَعَلَّمْ مَعًا بِصَبْرٍ وَهُدُوءٍ.',
    greetingIndonesian: 'Selamat datang! Saya Ustadzah Sara, sangat senang bertemu denganmu. Mari belajar bersama dengan sabar dan tenang.',
    phoneticLatin: 'Marhaban bika! Ana Ustadzah Sara, sa\'idatun jiddan biliqaik. Da\'na natallam ma\'an bisabrin wa hudu\'.',
    color: 'border-pink-400/50 text-pink-300 bg-pink-500/10'
  },
  {
    id: 'omar',
    name: 'Omar',
    arabicName: 'أُسْتَاذ عُمَر',
    gender: 'Male',
    avatarEmoji: '👨‍🏫',
    badge: 'Professional & Structured',
    recommendedLevel: 'Intermediate / Advanced',
    description: 'Profesional & akademis. Berfokus pada presisi tata bahasa, kosa kata Fusha kaya & percakapan formal.',
    traits: ['Male', 'Professional', 'Native Arabic', 'Intermediate/Advanced'],
    greetingArabic: 'أَهْلًا وَسَهْلًا! أَنَا الأُسْتَاذُ عُمَر. جَاهِزٌ لِتَطْوِيرِ مَهَارَاتِكَ فِي اللُّغَةِ الْعَرَبِيَّةِ الْفُصْحَى بِإِتْقَانٍ.',
    greetingIndonesian: 'Selamat datang! Saya Ustadz Omar. Siap untuk mengembangkan keterampilan Bahasa Arab Fusha Anda dengan mahir.',
    phoneticLatin: 'Ahlan wa sahlan! Anal Ustadzu Omar. Jahizun litathwiri maharatika fil lughatil \'arabiyyatil fush-ha bi itqan.',
    color: 'border-indigo-400/50 text-indigo-300 bg-indigo-500/10'
  },
  {
    id: 'faisal',
    name: 'Faisal',
    arabicName: 'أُسْتَاذ فَيْصَل',
    gender: 'Male',
    avatarEmoji: '🧔‍♂️',
    badge: 'Warm & Communicative',
    recommendedLevel: 'All Levels',
    description: 'Penutur asli hangat dan komunikatif dari Madinah. Mahir membangun suasana obrolan yang interaktif.',
    traits: ['Male', 'Warm', 'Communicative', 'Native Arabic', 'All Levels'],
    greetingArabic: 'أَهْلًا يَا صَدِيقِي! أَنَا الأُسْتَاذُ فَيْصَل. كَيْفَ يُمْكِنُنِي مُسَاعَدَتُكَ الْيَوْمَ فِي رِحْلَتِكَ؟',
    greetingIndonesian: 'Halo sahabatku! Saya Ustadz Faisal. Bagaimana saya bisa membantumu hari ini dalam perjalanan belajarmu?',
    phoneticLatin: 'Ahlan ya shadiqi! Anal Ustadzu Faisal. Kaifa yumkinuni musa\'adatuka al-yauma fii rihlatik?',
    color: 'border-amber-400/50 text-amber-300 bg-amber-500/10'
  },
  {
    id: 'layla',
    name: 'Layla',
    arabicName: 'أُسْتَاذَة لَيْلَى',
    gender: 'Female',
    avatarEmoji: '🧕',
    badge: 'Expressive & Energetic',
    recommendedLevel: 'Interactive Daily',
    description: 'Ekspresif, energetik dan penuh semangat. Membuat latihan percakapan terasa menyenangkan.',
    traits: ['Female', 'Expressive', 'Energetic', 'Native Arabic', 'Interactive'],
    greetingArabic: 'أَهْلًا وَمَرْحَبًا! أَنَا أُسْتَاذَة لَيْلَى، حَمَاسِيٌّ جِدًّا لِلْبَدْءِ فِي هَذِهِ الْمُحَادَثَةِ الشَّيِّقَةِ!',
    greetingIndonesian: 'Halo dan selamat datang! Saya Ustadzah Layla, sangat bersemangat untuk memulai percakapan menarik ini!',
    phoneticLatin: 'Ahlan wa marhaban! Ana Ustadzah Layla, hamasiyyun jiddan lilbad\'i fii hazihil muhadatsatis syayyiqah!',
    color: 'border-emerald-400/50 text-emerald-300 bg-emerald-500/10'
  }
];

export interface ConversationModeConfig {
  id: ConversationModeId;
  label: string;
  sublabel: string;
  badge: string;
  icon: any;
  color: string;
}

export const CONVERSATION_MODES: ConversationModeConfig[] = [
  {
    id: 'tutor',
    label: 'Tutor Mode',
    sublabel: 'AI membimbing & mengoreksi',
    badge: '🎓 Guidance',
    icon: GraduationCap,
    color: 'border-amber-400/40 text-amber-300 bg-amber-500/10'
  },
  {
    id: 'friend',
    label: 'Native Friend',
    sublabel: 'AI menjadi teman akrab',
    badge: '🤝 Casual',
    icon: Users,
    color: 'border-emerald-400/40 text-emerald-300 bg-emerald-500/10'
  },
  {
    id: 'roleplay',
    label: 'Role Play',
    sublabel: 'AI menjadi karakter skenario',
    badge: '🎭 Scenario',
    icon: UserCheck,
    color: 'border-cyan-400/40 text-cyan-300 bg-cyan-500/10'
  },
  {
    id: 'freetalk',
    label: 'Free Talk',
    sublabel: 'Percakapan bebas santai',
    badge: '💬 Open',
    icon: MessageSquare,
    color: 'border-purple-400/40 text-purple-300 bg-purple-500/10'
  },
  {
    id: 'challenge',
    label: 'Challenge',
    sublabel: 'B. Arab lebih sulit & balaghah',
    badge: '🔥 Hard Arab',
    icon: Flame,
    color: 'border-rose-400/40 text-rose-300 bg-rose-500/10'
  }
];

export interface RolePlayCategory {
  id: string;
  emoji: string;
  label: string;
  arabicTitle: string;
  description: string;
  aiRole: string;
  starterPrompt: string;
  suggestedFirstMessages: string[];
}

export const ROLEPLAY_CATEGORIES: RolePlayCategory[] = [
  {
    id: 'airport',
    emoji: '✈️',
    label: 'Airport (Bandara)',
    arabicTitle: 'الْمَطَارُ (Al-Mathar)',
    description: 'Pemeriksaan paspor, bagasi, imigrasi & informasi penerbangan',
    aiRole: 'Petugas Imigrasi & Tiketing Bandara King Abdulaziz Jiddah',
    starterPrompt: 'مَرْحَبًا بِكَ فِي الْمَطَارِ! أَيْنَ جَوَازُ سَفَرِكَ وَتَذْكِرَتُكَ؟',
    suggestedFirstMessages: [
      'هَذَا هُوَ جَوَازُ سَفَرِي وَتَذْكِرَتِي (Ini paspor dan tiket saya)',
      'أَيْنَ بَوَّابَةُ الصُّعُودِ إِلَى الطَّائِرَةِ؟ (Di mana gate boarding pesawat?)'
    ]
  },
  {
    id: 'hotel',
    emoji: '🏨',
    label: 'Hotel (Penginapan)',
    arabicTitle: 'الْفُنْدُقُ (Al-Funduq)',
    description: 'Check-in, pesan kamar, layanan kamar & fasilitas hotel',
    aiRole: 'Resepsionis Hotel Makkah/Madinah',
    starterPrompt: 'أَهْلًا وَسَهْلًا بِكَ فِي الْفُنْدُقِ! هَلْ لَدَيْكَ حَجْزٌ مُسْبَقٌ؟',
    suggestedFirstMessages: [
      'نَعَمْ، لَدَيَّ حَجْزٌ بِاسْمِ أَحْمَدَ (Ya, saya punya reservasi atas nama Ahmad)',
      'أُرِيدُ غُرْفَةً مُطِلَّةً عَلَى الْحَرَمِ (Saya ingin kamar menghadap Haram)'
    ]
  },
  {
    id: 'restaurant',
    emoji: '🍽️',
    label: 'Restaurant (Restoran)',
    arabicTitle: 'الْمَطْعَمُ (Al-Math\'am)',
    description: 'Memesan makanan, bertanya menu Arab & membayar tagihan',
    aiRole: 'Pelayan Restoran Arab/Timur Tengah',
    starterPrompt: 'مَرْحَبًا! تَفَضَّلْ قَائِمَةَ الطَّعَامِ. مَاذَا تُحِبُّ أَنْ تَطْلُبَ الْيَوْمَ؟',
    suggestedFirstMessages: [
      'أُرِيدُ طَبَقَ كَبْسَةٍ مَعَ الدَّجَاجِ (Saya ingin porsi Kabsa dengan ayam)',
      'هَاتِ لِي كُوبًا مِنَ الشَّايِ بِالنَّعْنَاِع (Tolong bawakan secangkir teh mint)'
    ]
  },
  {
    id: 'shopping',
    emoji: '🛒',
    label: 'Shopping (Belanja)',
    arabicTitle: 'التَّسَوُّقُ (At-Tasawwuq)',
    description: 'Tawar-menawar di pasar, belanja oleh-oleh & pembayaran',
    aiRole: 'Pedagang Pasar Tradisional Souq Makkah',
    starterPrompt: 'أَهْلًا بِكَ فِي السُّوقِ! عِنْدَنَا تَمْرٌ فَاخِرٌ وَعِطْرٌ طَيِّبٌ. مَاذَا تَبْحَثُ عَنْهُ؟',
    suggestedFirstMessages: [
      'بِكَمْ هَذَا الْكِيلُو مِنَ التَّمْرِ الْعَجْوَةِ؟ (Berapa harga 1 kg kurma Ajwa ini?)',
      'هَلْ يُمْكِنُ أَنْ تُعْطِيَنِي خَصْمًا؟ (Bisakah berikan saya diskon?)'
    ]
  },
  {
    id: 'taxi',
    emoji: '🚕',
    label: 'Taxi (Transportasi)',
    arabicTitle: 'سَيَّارَةُ الأُجْرَةِ (Sayyaratul Ujrah)',
    description: 'Menentukan tujuan, negosiasi tarif & rute perjalanan',
    aiRole: 'Sopir Taksi Kota Madinah / Makkah',
    starterPrompt: 'أَهْلًا يَا أُخَيَّ! إِلَى أَيْنَ تُرِيدُ أَنْ نَذْهَبَ الْآنَ؟',
    suggestedFirstMessages: [
      'إِلَى الْمَسْجِدِ الْحَرَامِ، مِنْ فَضْلِكَ (Ke Masjidil Haram, tolong)',
      'كَمِ الأُجْرَةُ إِلَى هَذَا الْعُنْوَانِ؟ (Berapa ongkos ke alamat ini?)'
    ]
  },
  {
    id: 'hospital',
    emoji: '🏥',
    label: 'Hospital (Rumah Sakit)',
    arabicTitle: 'الْمُسْتَشْفَى (Al-Mustasyfa)',
    description: 'Konsultasi dokter, menjelaskan gejala & membeli obat di apotek',
    aiRole: 'Dokter / Petugas Medis Rumah Sakit',
    starterPrompt: 'شَفَاكَ اللهُ! مِمَّا تَشْتَكِي الْيَوْمَ؟ مَا هِيَ الأَعْرَاضُ؟',
    suggestedFirstMessages: [
      'أَشْعُرُ بِأَلَمٍ فِي الرَّأْسِ وَحُمَّى (Saya merasa sakit kepala dan demam)',
      'أَحْتَاجُ إِلَى دَوَاءِ لِلسُّعَالِ (Saya butuh obat untuk batuk)'
    ]
  },
  {
    id: 'university',
    emoji: '🏫',
    label: 'University (Universitas)',
    arabicTitle: 'الْجَامِعَةُ (Al-Jami\'ah)',
    description: 'Percakapan kampus, jadwal kuliah, perpustakaan & diskusi dosen',
    aiRole: 'Dosen / Mahasiswa Universitas Islam Madinah',
    starterPrompt: 'أَهْلًا بِكَ فِي الْجَامِعَةِ! فِي أَيِّ كُلِّيَّةٍ تَدْرُسُ؟',
    suggestedFirstMessages: [
      'أَدْرُسُ فِي كُلِّيَّةِ اللُّغَةِ الْعَرَبِيَّةِ (Saya belajar di Fakultas Bahasa Arab)',
      'أَيْنَ تَقَعُ الْمَكْتَبَةُ الْمَرْكَزِيَّةُ؟ (Di mana letak perpustakaan pusat?)'
    ]
  },
  {
    id: 'job_interview',
    emoji: '💼',
    label: 'Job Interview (Wawancara)',
    arabicTitle: 'مُقَابَلَةُ الْعَمَلِ (Muqabalatul \'Amal)',
    description: 'Wawancara kerja, menceritakan pengalaman & keahlian',
    aiRole: 'Manajer HRD Perusahaan Arab',
    starterPrompt: 'مَرْحَبًا بِكَ فِي المُقَابَلَةِ! عَرِّفْنَا بِنَفْسِكَ وَبِخِبْرَتِكَ السَّابِقَةِ.',
    suggestedFirstMessages: [
      'اسْمِي أَحْمَدُ وَلَدَيَّ خِبْرَةٌ فِي المَبِيعَاتِ (Nama saya Ahmad, punya pengalaman di sales)',
      'أَتَحَدَّثُ اللُّغَةَ الإِنْجِلِيزِيَّةَ وَالْعَرَبِيَّةَ (Saya berbicara bahasa Inggris dan Arab)'
    ]
  },
  {
    id: 'meeting_people',
    emoji: '👋',
    label: 'Meeting People (Perkenalan)',
    arabicTitle: 'التَّعَارُفُ (At-Ta\'aruf)',
    description: 'Menyapa, berkenalan nama, asal negara & bertukar kontak',
    aiRole: 'Teman Baru Penutur Asli Arab',
    starterPrompt: 'تَشَرَّفْنَا بِالْتِقَائِكَ! اسْمِي فَيْصَلٌ، مِنْ أَيِّ بَلَدٍ أَنْتَ؟',
    suggestedFirstMessages: [
      'أَنَا مِنْ إِندُونِيسِيَا، وَأَنَا سَعِيدٌ بِلِقَائِكَ (Saya dari Indonesia, senang bertemu denganmu)',
      'مَا هُوَ عَمَلُكَ فِي هَذِهِ الْمَدِينَةِ؟ (Apa pekerjaanmu di kota ini?)'
    ]
  },
  {
    id: 'travel',
    emoji: '🕌',
    label: 'Travel (Wisata & Umrah)',
    arabicTitle: 'السِّيَاحَةُ وَالعُمْرَةُ (As-Siyahah wal \'Umrah)',
    description: 'Manasik, ziarah Makkah Madinah, tempat bersejarah & panduan tour',
    aiRole: 'Muthawwif / Pemandu Wisata Islami',
    starterPrompt: 'أَهْلًا بِكُـمْ فِي الرِّحْلَةِ الْمُبَارَكَةِ! هَلْ أَنْتُمْ جَاهِزُونَ لِلزِّيَارَةِ؟',
    suggestedFirstMessages: [
      'نَعَمْ، نُرِيدُ زِيَارَةَ جَبَلِ أُحُدٍ وَمَسْجِدِ قُبَاءٍ (Ya, kami ingin ziarah ke Jabal Uhud & Masjid Quba)',
      'كَيْفَ نُؤَدِّي مَنَاسِكَ الْعُمْرَةِ بِالشَّكْلِ الصَّحِيحِ؟ (Bagaimana tata cara umrah yang benar?)'
    ]
  },
  {
    id: 'daily_life',
    emoji: '🏠',
    label: 'Daily Life (Kehidupan Sehari-hari)',
    arabicTitle: 'الْحَيَاةُ الْيَوْمِيَّةُ (Al-Hayatul Yaumiyyah)',
    description: 'Aktivitas rumah, memasak, belanja bulanan & kebiasaan harian',
    aiRole: 'Anggota Keluarga / Teman Serumah',
    starterPrompt: 'صَبَاحُ الْخَيْرِ! مَاذَا سَنَفْعَلُ الْيَوْمَ فِي الْبَيْتِ؟',
    suggestedFirstMessages: [
      'سَأُعِدُّ طَعَامَ الإِفْطَارِ الْآنَ (Saya akan menyiapkan sarapan sekarang)',
      'هَلْ نَذْهَبُ إِلَى السُّوبَرْمَارْكِتِ لِلشِّرَاءِ؟ (Apakah kita pergi ke supermarket untuk belanja?)'
    ]
  }
];

export interface AiTalkMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  arabicText?: string;
  indonesianTranslation?: string;
  phoneticLatin?: string;
  followUpQuestionArabic?: string;
  followUpQuestionTranslation?: string;
  hasCorrection?: boolean;
  correctionNote?: string;
  correctedUserArabic?: string;
  correctionModeUsed?: CorrectionModeId;
  suggestedReplies?: string[];
  contextSummary?: string;
  timestamp: Date;
}

export interface TopicOption {
  id: string;
  label: string;
  icon: any;
  starterPrompt: string;
}

const TOPICS: TopicOption[] = [
  {
    id: 'free',
    label: 'Bicara Bebas (Free Talk)',
    icon: MessageSquare,
    starterPrompt: 'أَهْلًا يَا أُسْتَاذُ! أُرِيدُ أَنْ أَتَحَدَّثَ مَعَكَ بِلُغَةٍ عَرَبِيَّةٍ بَسِيطَةٍ.'
  },
  {
    id: 'hobbies',
    label: 'Hobi & Kegemaran',
    icon: Coffee,
    starterPrompt: 'مَا هِيَ هِوَايَتُكَ الْمُفَضَّلَةُ؟ أُحِبُّ شُرْبَ الْقَهْوَةِ وَقِرَاءَةَ الْكُتُبِ.'
  },
  {
    id: 'work',
    label: 'Pekerjaan & Karir',
    icon: Briefcase,
    starterPrompt: 'أُرِيدُ أَنْ أَتَحَدَّثَ عَنْ عَمَلِي وَمُسْتَقْبَلِي.'
  },
  {
    id: 'travel',
    label: 'Wisata & Perjalanan',
    icon: Plane,
    starterPrompt: 'أَحْلُمُ بِالْسَّفَرِ إِلَى مَكَّةَ وَالْمَدِينَةِ وَالْقَاهِرَةِ.'
  },
  {
    id: 'daily',
    label: 'Kehidupan Sehari-hari',
    icon: Home,
    starterPrompt: 'مَاذَا تَفْعَلُ فِي صَبَاحِ كُلِّ يَوْمٍ؟'
  }
];

export const AiTalkModule: React.FC = () => {
  // Conversation Configuration
  const [level, setLevel] = useState<AiTalkLevel>('beginner');
  const [conversationMode, setConversationMode] = useState<ConversationModeId>('tutor');
  const [selectedTopic, setSelectedTopic] = useState<string>('Bicara Bebas (Free Talk)');
  const [tutorPersona, setTutorPersona] = useState<TutorPersonaId>('sara');

  const activeTutor = NATIVE_TUTORS.find((t) => t.id === tutorPersona) || NATIVE_TUTORS[0];
  const activeModeConfig = CONVERSATION_MODES.find((m) => m.id === conversationMode) || CONVERSATION_MODES[0];

  // Messages & Memory State
  const [messages, setMessages] = useState<AiTalkMessage[]>([
    {
      id: 'init-aitalk',
      role: 'assistant',
      content: 'أَهْلًا وَسَهْلًا بِكَ فِي "AI TALK"! أَنَا جَاهِزٌ لِلْحَدِيثِ مَعَكَ بِحُرِّيَّةٍ. عَن أَيِّ مَوْضُوعٍ تُرِيدُ أَنْ نَتَكَلَّمَ الْيَوْمَ؟',
      arabicText: 'أَهْلًا وَسَهْلًا بِكَ فِي "AI TALK"! أَنَا جَاهِزٌ لِلْحَدِيثِ مَعَكَ بِحُرِّيَّةٍ. عَن أَيِّ مَوْضُوعٍ تُرِيدُ أَنْ نَتَكَلَّمَ الْيَوْمَ؟',
      indonesianTranslation: 'Selamat datang di "AI TALK"! Saya siap berbicara bebas bersamamu. Tentang topik apa kamu ingin kita berbicara hari ini?',
      phoneticLatin: 'Ahlan wa sahlan bika fii "AI TALK"! Ana jahizun lil-haditsi ma\'aka bi-hurriyyah. \'An ayyi maudhu\'in turidu an natakallama al-yauma?',
      followUpQuestionArabic: 'مَا هُوَ اسْمُكَ وَمِنْ أَيْنَ أَنْتَ؟',
      followUpQuestionTranslation: 'Siapa namamu dan dari mana kamu berasal?',
      suggestedReplies: [
        'اسْمِي أَحْمَدُ وَأَنَا مِنْ إِندُونِيسِيَا (Nama saya Ahmad dari Indonesia)',
        'أَنَا طَالِبٌ أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ (Saya murid yang belajar B. Arab)'
      ],
      contextSummary: 'Sesi baru AI TALK dimulai. AI siap mengingat konteks percakapan Anda.',
      timestamp: new Date()
    }
  ]);

  const [activeTab, setActiveTab] = useState<'turn_chat' | 'gemini_live' | 'tts_studio' | 'stt_pipeline'>('turn_chat');
  const [inputMsg, setInputMsg] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isRecording, setIsRecording] = useState(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState<string | null>(null);
  const [translationOption, setTranslationOption] = useState<LiveTranslationOption>('live_translation');
  const [correctionMode, setCorrectionMode] = useState<CorrectionModeId>('gentle');
  const [peekTranslationIds, setPeekTranslationIds] = useState<Record<string, boolean>>({});
  const [avatarState, setAvatarState] = useState<AvatarState>('idle');

  // TTS Voice Mode States
  const [ttsGender, setTtsGender] = useState<TtsGender>('female');
  const [ttsSpeed, setTtsSpeed] = useState<TtsSpeed>('normal');
  const [ttsStyle, setTtsStyle] = useState<TtsStyleMode>('native');

  const chatEndRef = useRef<HTMLDivElement>(null);

  // Auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isLoading]);

  // Audio Text-to-Speech
  const speakArabic = (msgId: string, text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ar-SA';
    
    // Configure rate: Slow = 0.65x, Normal = 1.0x (or 1.05x in Native mode)
    let rate = ttsSpeed === 'slow' ? 0.65 : 1.0;
    if (ttsStyle === 'native' && ttsSpeed === 'normal') rate = 1.05;
    utterance.rate = rate;

    // Configure pitch: Female = 1.25, Male = 0.85
    utterance.pitch = ttsGender === 'female' ? 1.25 : 0.85;

    const voices = window.speechSynthesis.getVoices();
    const arabicVoice = voices.find(v => v.lang.includes('ar') || v.name.toLowerCase().includes('arabic'));
    if (arabicVoice) {
      utterance.voice = arabicVoice;
    }

    utterance.onstart = () => {
      setIsPlayingAudio(msgId);
      setAvatarState('speaking');
    };
    utterance.onend = () => {
      setIsPlayingAudio(null);
      setAvatarState('happy');
    };
    utterance.onerror = () => {
      setIsPlayingAudio(null);
      setAvatarState('idle');
    };

    window.speechSynthesis.speak(utterance);
  };

  const handleSendMessage = async (customText?: string) => {
    const textToSend = customText || inputMsg;
    if (!textToSend.trim() || isLoading) return;

    const userMsgObj: AiTalkMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: textToSend,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsgObj]);
    if (!customText) setInputMsg('');
    setIsLoading(true);

    try {
      const response = await fetch('/api/ai-talk', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: textToSend,
          level,
          conversationMode,
          topic: selectedTopic,
          tutorPersona,
          translationOption,
          correctionMode,
          chatHistory: messages.map((m) => ({
            role: m.role,
            content: m.arabicText || m.content
          }))
        })
      });

      const data = await response.json();

      const botMsgObj: AiTalkMessage = {
        id: (Date.now() + 1).toString(),
        role: 'assistant',
        content: data.arabicText,
        arabicText: data.arabicText,
        indonesianTranslation: data.indonesianTranslation,
        phoneticLatin: data.phoneticLatin,
        followUpQuestionArabic: data.followUpQuestionArabic,
        followUpQuestionTranslation: data.followUpQuestionTranslation,
        hasCorrection: data.hasCorrection,
        correctionNote: data.correctionNote,
        correctedUserArabic: data.correctedUserArabic,
        correctionModeUsed: data.correctionModeUsed || correctionMode,
        suggestedReplies: data.suggestedReplies,
        contextSummary: data.contextSummary,
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, botMsgObj]);

      if (!data.hasCorrection) {
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } });
      }

      if (data.arabicText) {
        speakArabic(botMsgObj.id, `${data.arabicText} ${data.followUpQuestionArabic || ''}`);
      }
    } catch (err) {
      console.error('AI TALK error:', err);
    } finally {
      setIsLoading(false);
    }
  };

  // Voice Speech-to-Text Input (Microphone)
  const toggleSpeechRecognition = () => {
    if (!('webkitSpeechRecognition' in window || 'SpeechRecognition' in window)) {
      alert('Browser Anda tidak mendukung Speech Recognition. Gunakan Chrome atau ketik teks.');
      return;
    }

    if (isRecording) {
      setIsRecording(false);
      return;
    }

    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    const recognition = new SpeechRecognition();
    recognition.lang = 'ar-SA';
    recognition.interimResults = false;

    recognition.onstart = () => setIsRecording(true);
    recognition.onresult = (event: any) => {
      const transcript = event.results[0][0].transcript;
      setInputMsg(transcript);
      setIsRecording(false);
      handleSendMessage(transcript);
    };
    recognition.onerror = () => setIsRecording(false);
    recognition.onend = () => setIsRecording(false);

    recognition.start();
  };

  // Reset Conversation
  const handleSelectTutor = (tutor: TutorPersonaConfig) => {
    setTutorPersona(tutor.id);
    if (tutor.id === 'sara') {
      setLevel('beginner');
    } else if (tutor.id === 'omar') {
      setLevel('intermediate');
    }

    const greetingMsg: AiTalkMessage = {
      id: Date.now().toString(),
      role: 'assistant',
      content: tutor.greetingArabic,
      arabicText: tutor.greetingArabic,
      indonesianTranslation: tutor.greetingIndonesian,
      phoneticLatin: tutor.phoneticLatin,
      followUpQuestionArabic: 'مَاذَا تُرِيدُ أَنْ نَتَكَلَّمَ عَنْهُ الْيَوْمَ؟',
      followUpQuestionTranslation: 'Apa yang ingin kita bicarakan hari ini?',
      suggestedReplies: [
        'أُرِيدُ أَنْ أَتَعَلَّمَ الْعَرَبِيَّةَ مَعَكِ (Saya ingin belajar B. Arab bersamamu)',
        'كَيْفَ حَالُكِ/حَالُكَ الْيَوْمَ؟ (Bagaimana kabarmu hari ini?)'
      ],
      contextSummary: `Anda sekarang mengobrol dengan ${tutor.name} (${tutor.arabicName}) - ${tutor.badge}.`,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, greetingMsg]);
    speakArabic(greetingMsg.id, `${tutor.greetingArabic} مَاذَا تُرِيدُ أَنْ نَتَكَلَّمَ عَنْهُ الْيَوْمَ؟`);
  };

  const handleReset = () => {
    setMessages([
      {
        id: Date.now().toString(),
        role: 'assistant',
        content: 'مَرْحَبًا مِنْ جَدِيدٍ! دَعْنَا نَبْدَأُ مُحَادَثَةً جَدِيدَةً.',
        arabicText: 'مَرْحَبًا مِنْ جَدِIDٍ! دَعْنَا نَبْدَأُ مُحَادَثَةً جَدِيدَةً.',
        indonesianTranslation: 'Selamat datang kembali! Mari kita mulai percakapan baru.',
        phoneticLatin: 'Marhaban min jadid! Da\'na nabda\'u muhadatsatan jadidah.',
        followUpQuestionArabic: 'مَاذَا تُرِيدُ أَنْ تَقُولَ لِي؟',
        followUpQuestionTranslation: 'Apa yang ingin kamu katakan padaku?',
        suggestedReplies: [
          'أُرِيدُ أَنْ أَتَعَلَّمَ الْعَرَبِيَّةَ (Saya ingin belajar B. Arab)',
          'كَيْفَ حَالُكَ الْيَوْمَ؟ (Bagaimana kabarmu hari ini?)'
        ],
        contextSummary: 'Memori percakapan direset.',
        timestamp: new Date()
      }
    ]);
  };

  // Latest context summary
  const lastBotMsg = [...messages].reverse().find((m) => m.role === 'assistant' && m.contextSummary);

  return (
    <div className="w-full space-y-4 p-4 pb-28">
      {/* Tab Mode Switcher: STT Pipeline vs TTS Studio vs Gemini Live vs Interactive AI Tutor Chat */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 p-1.5 bg-slate-900/90 border border-amber-500/30 rounded-2xl max-w-5xl mx-auto shadow-xl">
        <button
          onClick={() => setActiveTab('stt_pipeline')}
          className={`py-2.5 px-3 rounded-xl font-black text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 border ${
            activeTab === 'stt_pipeline'
              ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-500 text-slate-950 border-amber-300 shadow-lg scale-[1.02]'
              : 'bg-slate-950 text-slate-300 border-slate-800 hover:text-amber-200'
          }`}
        >
          <Mic className="w-4 h-4 fill-slate-950" />
          <span>🎙️ Speech-To-Text Pipeline</span>
        </button>

        <button
          onClick={() => setActiveTab('tts_studio')}
          className={`py-2.5 px-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 border ${
            activeTab === 'tts_studio'
              ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-500 text-slate-950 border-amber-300 shadow-lg scale-[1.02] font-black'
              : 'bg-slate-950 text-slate-300 border-slate-800 hover:text-amber-200'
          }`}
        >
          <Volume2 className="w-4 h-4" />
          <span>🔊 Text-To-Speech Studio</span>
        </button>

        <button
          onClick={() => setActiveTab('gemini_live')}
          className={`py-2.5 px-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 border ${
            activeTab === 'gemini_live'
              ? 'bg-gradient-to-r from-emerald-400 to-teal-400 text-slate-950 border-emerald-300 shadow-lg scale-[1.02] font-black'
              : 'bg-slate-950 text-slate-300 border-slate-800 hover:text-amber-200'
          }`}
        >
          <Zap className="w-4 h-4 fill-slate-950 animate-pulse" />
          <span>⚡ Gemini Live</span>
        </button>

        <button
          onClick={() => setActiveTab('turn_chat')}
          className={`py-2.5 px-3 rounded-xl font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 border ${
            activeTab === 'turn_chat'
              ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-lg scale-[1.02] font-black'
              : 'bg-slate-950 text-slate-300 border-slate-800 hover:text-amber-200'
          }`}
        >
          <MessageSquare className="w-4 h-4" />
          <span>💬 AI Tutor Chat</span>
        </button>
      </div>

      {activeTab === 'stt_pipeline' ? (
        <SpeechToTextPipeline />
      ) : activeTab === 'tts_studio' ? (
        <TextToSpeechStudio />
      ) : activeTab === 'gemini_live' ? (
        <GeminiLiveSession />
      ) : (
        <>
          {/* 1. Header Banner & Core Capabilities */}
      <div className="bg-gradient-to-r from-slate-950 via-[#0C291E] to-slate-950 border-2 border-amber-500/40 rounded-3xl p-4 shadow-2xl space-y-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          {/* Avatar Canvas Display */}
          <div className="flex items-center gap-4">
            <AiAvatarFace
              gender={activeTutor.gender}
              tutorName={activeTutor.name}
              arabicName={activeTutor.arabicName}
              avatarState={isLoading ? 'thinking' : isRecording ? 'listening' : avatarState}
              onStateChange={(st) => setAvatarState(st)}
              interactiveControls={false}
              size="md"
            />

            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-black text-amber-100 flex items-center gap-2">
                  AI TALK AVATAR
                  <span className="text-[10px] font-mono font-extrabold px-2.5 py-0.5 bg-gradient-to-r from-amber-500 to-emerald-500 text-slate-950 rounded-full uppercase tracking-wider shadow">
                    Live Animated
                  </span>
                </h2>
              </div>

              <p className="text-xs text-amber-200/90 font-medium">
                Avatar AI Penutur Asli ({activeTutor.name} - {activeTutor.gender}) beranimasi realtime dengan ekspresi, lip-sync, dan respon emosi.
              </p>

              {/* Quick state preview pills */}
              <div className="flex flex-wrap gap-1 pt-1.5">
                {(['idle', 'listening', 'thinking', 'speaking', 'happy', 'confused', 'encouraging', 'correcting'] as AvatarState[]).map((st) => (
                  <button
                    key={st}
                    onClick={() => setAvatarState(st)}
                    className={`text-[9px] font-mono font-bold px-2 py-0.5 rounded-md border transition-all ${
                      avatarState === st
                        ? 'bg-amber-400 text-slate-950 border-amber-300 font-black scale-105'
                        : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-amber-200'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <button
            onClick={handleReset}
            className="p-2.5 bg-slate-900 hover:bg-slate-800 border border-slate-700 text-slate-300 hover:text-amber-300 rounded-2xl transition-all shrink-0"
            title="Reset Chat"
          >
            <RotateCcw className="w-5 h-5" />
          </button>
        </div>

        {/* 🎓 NATIVE TUTOR PERSONALITY SELECTOR */}
        <div className="space-y-2 pt-2 border-t border-amber-500/20">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold text-amber-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
              🎓 Native Tutor Personality (Pilih Tutor AI Anda):
            </span>
            <span className="text-[10px] text-amber-200/90 font-medium">
              Tutor aktif: <strong className="text-amber-300">{activeTutor.name} ({activeTutor.arabicName})</strong>
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {NATIVE_TUTORS.map((tutor) => {
              const isSelected = tutor.id === tutorPersona;
              return (
                <button
                  key={tutor.id}
                  onClick={() => handleSelectTutor(tutor)}
                  className={`p-2.5 rounded-2xl border transition-all text-left flex flex-col justify-between relative group ${
                    isSelected
                      ? 'bg-gradient-to-br from-amber-400 via-amber-300 to-yellow-400 text-slate-950 border-amber-200 shadow-xl scale-[1.02] font-black'
                      : 'bg-slate-950/80 text-slate-200 border-slate-800 hover:border-amber-400/50 hover:bg-slate-900'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xl">{tutor.avatarEmoji}</span>
                      <span className={`text-[9px] font-bold px-1.5 py-0.5 rounded-full border ${
                        tutor.gender === 'Female'
                          ? isSelected ? 'bg-slate-950 text-pink-300 border-pink-400' : 'bg-pink-950/60 text-pink-300 border-pink-500/40'
                          : isSelected ? 'bg-slate-950 text-indigo-300 border-indigo-400' : 'bg-indigo-950/60 text-indigo-300 border-indigo-500/40'
                      }`}>
                        {tutor.gender}
                      </span>
                    </div>

                    <div className="font-black text-sm leading-tight flex items-center gap-1">
                      <span>{tutor.name}</span>
                      <span className={`text-[10px] font-serif ${isSelected ? 'text-slate-900' : 'text-amber-300'}`}>
                        ({tutor.arabicName})
                      </span>
                    </div>

                    <div className={`text-[10px] font-bold mt-0.5 ${isSelected ? 'text-slate-900' : 'text-amber-300/90'}`}>
                      {tutor.badge}
                    </div>

                    {/* Personality Traits Pills */}
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {tutor.traits.map((trait, idx) => (
                        <span
                          key={idx}
                          className={`text-[8px] font-mono font-bold px-1.5 py-0.5 rounded-md ${
                            isSelected
                              ? 'bg-slate-950/20 text-slate-950 font-extrabold border border-slate-950/30'
                              : 'bg-slate-900 text-slate-300 border border-slate-800'
                          }`}
                        >
                          {trait}
                        </span>
                      ))}
                    </div>

                    <p className={`text-[9px] mt-1.5 line-clamp-2 leading-relaxed ${isSelected ? 'text-slate-950 font-semibold' : 'text-slate-400'}`}>
                      {tutor.description}
                    </p>
                  </div>

                  <div className={`mt-2 pt-1.5 border-t text-[9px] font-bold flex items-center justify-between ${
                    isSelected ? 'border-slate-950/20 text-slate-950' : 'border-slate-800 text-amber-300/70'
                  }`}>
                    <span>{isSelected ? '✓ Tutor Aktif' : 'Pilih Tutor Ini'}</span>
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Level Selector Pills */}
        <div className="space-y-1.5 pt-1 border-t border-amber-500/20">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold text-amber-300 uppercase tracking-wider font-mono">
              ⚡ Level Adaptasi Bahasa Arab:
            </span>
            <button
              onClick={() => setTranslationOption(prev => prev === 'off' ? 'live_translation' : 'off')}
              className="text-slate-400 hover:text-amber-200 underline font-medium"
            >
              {translationOption === 'off' ? '👁️ Tampilkan Terjemahan' : '👁️ Mode Bebas Terjemahan'}
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            <button
              onClick={() => setLevel('beginner')}
              className={`py-2 px-2 rounded-2xl text-xs font-bold transition-all border text-center ${
                level === 'beginner'
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md scale-[1.02]'
                  : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-amber-400/50'
              }`}
            >
              🌱 Beginner (Mubtadi')
            </button>
            <button
              onClick={() => setLevel('intermediate')}
              className={`py-2 px-2 rounded-2xl text-xs font-bold transition-all border text-center ${
                level === 'intermediate'
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md scale-[1.02]'
                  : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-amber-400/50'
              }`}
            >
              🌿 Intermediate (Mutawassit)
            </button>
            <button
              onClick={() => setLevel('advanced')}
              className={`py-2 px-2 rounded-2xl text-xs font-bold transition-all border text-center ${
                level === 'advanced'
                  ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md scale-[1.02]'
                  : 'bg-slate-900/80 text-slate-300 border-slate-800 hover:border-amber-400/50'
              }`}
            >
              🌳 Advanced (Mutaqaddim)
            </button>
          </div>
        </div>

        {/* 🔊 TEXT-TO-SPEECH (TTS) VOICE MODE SELECTOR */}
        <div className="space-y-2 pt-2 border-t border-amber-500/20">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold text-amber-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
              <Volume2 className="w-3.5 h-3.5 text-amber-400" />
              TEXT-TO-SPEECH (Suara AI Arab):
            </span>
            <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-400/40 font-bold px-2 py-0.5 rounded-full">
              Female/Male • Slow/Normal • Native
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {/* Gender Toggle */}
            <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setTtsGender('female')}
                className={`flex-1 py-1 px-1.5 rounded-lg text-[10px] font-bold transition-all ${
                  ttsGender === 'female' ? 'bg-amber-400 text-slate-950 font-black' : 'text-slate-400'
                }`}
              >
                Female (Layla)
              </button>
              <button
                onClick={() => setTtsGender('male')}
                className={`flex-1 py-1 px-1.5 rounded-lg text-[10px] font-bold transition-all ${
                  ttsGender === 'male' ? 'bg-emerald-400 text-slate-950 font-black' : 'text-slate-400'
                }`}
              >
                Male (Faisal)
              </button>
            </div>

            {/* Speed Toggle */}
            <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setTtsSpeed('slow')}
                className={`flex-1 py-1 px-1.5 rounded-lg text-[10px] font-bold transition-all ${
                  ttsSpeed === 'slow' ? 'bg-cyan-400 text-slate-950 font-black' : 'text-slate-400'
                }`}
              >
                Slow (0.65x)
              </button>
              <button
                onClick={() => setTtsSpeed('normal')}
                className={`flex-1 py-1 px-1.5 rounded-lg text-[10px] font-bold transition-all ${
                  ttsSpeed === 'normal' ? 'bg-amber-400 text-slate-950 font-black' : 'text-slate-400'
                }`}
              >
                Normal (1.0x)
              </button>
            </div>

            {/* Style Toggle */}
            <div className="flex items-center bg-slate-950 p-1 rounded-xl border border-slate-800">
              <button
                onClick={() => setTtsStyle('native')}
                className={`flex-1 py-1 px-1.5 rounded-lg text-[10px] font-bold transition-all ${
                  ttsStyle === 'native' ? 'bg-emerald-400 text-slate-950 font-black' : 'text-slate-400'
                }`}
              >
                Native Speaker
              </button>
              <button
                onClick={() => setTtsStyle('standard')}
                className={`flex-1 py-1 px-1.5 rounded-lg text-[10px] font-bold transition-all ${
                  ttsStyle === 'standard' ? 'bg-slate-300 text-slate-950 font-black' : 'text-slate-400'
                }`}
              >
                Standard
              </button>
            </div>
          </div>
        </div>

        {/* 💡 AI CORRECTION MODE SELECTOR */}
        <div className="space-y-2 pt-2 border-t border-amber-500/20">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold text-amber-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              AI CORRECTION MODE (Mode Koreksi AI):
            </span>
            <span className="text-[10px] bg-amber-500/20 text-amber-300 border border-amber-400/40 font-bold px-2 py-0.5 rounded-full">
              {CORRECTION_MODES.find(c => c.id === correctionMode)?.badge}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {CORRECTION_MODES.map((mode) => {
              const IconComp = mode.icon;
              const isSelected = mode.id === correctionMode;
              return (
                <button
                  key={mode.id}
                  onClick={() => setCorrectionMode(mode.id)}
                  className={`p-2.5 rounded-2xl border transition-all text-left flex flex-col justify-between group ${
                    isSelected
                      ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-500 text-slate-950 border-amber-300 shadow-lg font-black scale-[1.02]'
                      : 'bg-slate-950/80 text-slate-300 border-slate-800 hover:border-amber-400/40 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <IconComp className={`w-4 h-4 shrink-0 ${isSelected ? 'text-slate-950' : 'text-amber-400'}`} />
                    <span className="text-xs font-black truncate">{mode.label}</span>
                  </div>
                  <span className={`text-[9.5px] line-clamp-2 leading-tight ${isSelected ? 'text-slate-950 font-bold' : 'text-slate-400'}`}>
                    {mode.sublabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 🌐 LIVE TRANSLATION MODE SELECTOR */}
        <div className="space-y-2 pt-2 border-t border-amber-500/20">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold text-amber-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
              <Languages className="w-3.5 h-3.5 text-amber-400" />
              LIVE TRANSLATION Mode (Arabic ↔ Indonesian):
            </span>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 font-bold px-2 py-0.5 rounded-full">
              Pilihan Terjemahan Realtime
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {TRANSLATION_OPTIONS.map((opt) => {
              const IconComp = opt.icon;
              const isSelected = opt.id === translationOption;
              return (
                <button
                  key={opt.id}
                  onClick={() => setTranslationOption(opt.id)}
                  className={`p-2.5 rounded-2xl border transition-all text-left flex flex-col justify-between group ${
                    isSelected
                      ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-500 text-slate-950 border-amber-300 shadow-lg font-extrabold scale-[1.02]'
                      : 'bg-slate-950/80 text-slate-300 border-slate-800 hover:border-amber-400/40 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <IconComp className={`w-4 h-4 shrink-0 ${isSelected ? 'text-slate-950' : 'text-amber-400'}`} />
                    <span className="text-xs font-black truncate">{opt.label}</span>
                  </div>
                  <span className={`text-[9.5px] line-clamp-2 leading-tight ${isSelected ? 'text-slate-950 font-bold' : 'text-slate-400'}`}>
                    {opt.sublabel}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Immersion Active Special Banner */}
          {translationOption === 'immersion' && (
            <div className="bg-gradient-to-r from-emerald-950 via-[#0A2A1E] to-slate-950 border border-emerald-500/50 p-2.5 px-3.5 rounded-2xl flex items-center justify-between text-xs text-emerald-200 shadow-md">
              <div className="flex items-center gap-2">
                <Palmtree className="w-4 h-4 text-emerald-400 animate-bounce" />
                <span className="font-bold text-amber-200 font-serif">
                  🌴 Mode Immersion Aktif: Hanya Bahasa Arab (100% Arabic Only)
                </span>
              </div>
              <span className="text-[10px] font-mono bg-emerald-500 text-slate-950 font-black px-2 py-0.5 rounded-full">
                حِصْنُ العَرَبِيَّةِ
              </span>
            </div>
          )}
        </div>

        {/* 🎭 CONVERSATION MODE SELECTOR */}
        <div className="space-y-2 pt-2 border-t border-amber-500/20">
          <div className="flex items-center justify-between text-[11px]">
            <span className="font-bold text-amber-300 uppercase tracking-wider font-mono flex items-center gap-1.5">
              🎭 Conversation Mode (Mode Percakapan):
            </span>
            <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold border ${activeModeConfig.color}`}>
              {activeModeConfig.badge}
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5">
            {CONVERSATION_MODES.map((m) => {
              const IconComp = m.icon;
              const isSelected = m.id === conversationMode;
              return (
                <button
                  key={m.id}
                  onClick={() => setConversationMode(m.id)}
                  className={`p-2 rounded-2xl border transition-all text-left flex flex-col justify-between ${
                    isSelected
                      ? 'bg-amber-400 text-slate-950 border-amber-300 shadow-md scale-[1.02] font-black'
                      : 'bg-slate-950/80 text-slate-300 border-slate-800 hover:border-amber-400/40 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-1.5 mb-1">
                    <IconComp className={`w-3.5 h-3.5 shrink-0 ${isSelected ? 'text-slate-950' : 'text-amber-400'}`} />
                    <span className="text-xs font-extrabold truncate">{m.label}</span>
                  </div>
                  <span className={`text-[9px] line-clamp-1 ${isSelected ? 'text-slate-900 font-semibold' : 'text-slate-400'}`}>
                    {m.sublabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* 2. Topic & Role Play Category Selector */}
      <div className="space-y-3">
        {/* If Mode is Role Play or User wants to browse scenarios */}
        <div className="bg-slate-900/90 border border-cyan-500/30 rounded-3xl p-3.5 space-y-3 shadow-xl">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-base">🎭</span>
              <div>
                <h4 className="text-xs font-black text-cyan-200 uppercase tracking-wider font-mono">
                  Skenario Role Play Interaktif (11 Skenario)
                </h4>
                <p className="text-[10px] text-slate-400">
                  Pilih situasi untuk simulasi percakapan nyata dengan AI yang berakting sebagai karakter.
                </p>
              </div>
            </div>
            {conversationMode !== 'roleplay' && (
              <button
                onClick={() => setConversationMode('roleplay')}
                className="text-[10px] bg-cyan-500/20 text-cyan-300 font-bold px-2.5 py-1 rounded-xl border border-cyan-500/40 hover:bg-cyan-500/30 transition-all"
              >
                Aktifkan Role Play
              </button>
            )}
          </div>

          {/* 11 Role Play Category Cards Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 max-h-64 overflow-y-auto pr-1 scrollbar-thin">
            {ROLEPLAY_CATEGORIES.map((cat) => {
              const isSelected = selectedTopic === cat.label && conversationMode === 'roleplay';
              return (
                <button
                  key={cat.id}
                  onClick={() => {
                    setConversationMode('roleplay');
                    setSelectedTopic(cat.label);
                    handleSendMessage(cat.starterPrompt);
                  }}
                  className={`p-2.5 rounded-2xl border transition-all text-left flex flex-col justify-between group ${
                    isSelected
                      ? 'bg-gradient-to-br from-cyan-400 to-emerald-400 text-slate-950 border-cyan-200 shadow-lg font-bold scale-[1.02]'
                      : 'bg-slate-950/80 text-slate-200 border-slate-800 hover:border-cyan-400/50 hover:bg-slate-900'
                  }`}
                >
                  <div className="space-y-1">
                    <div className="flex items-center justify-between">
                      <span className="text-lg">{cat.emoji}</span>
                      <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded-full border ${
                        isSelected ? 'bg-slate-950 text-cyan-300 border-cyan-400' : 'bg-slate-900 text-slate-400 border-slate-800'
                      }`}>
                        Role Play
                      </span>
                    </div>
                    <div className="font-extrabold text-xs truncate leading-tight">
                      {cat.label}
                    </div>
                    <div className={`text-[10px] font-serif dir-rtl ${isSelected ? 'text-slate-900 font-black' : 'text-cyan-300'}`} dir="rtl">
                      {cat.arabicTitle}
                    </div>
                    <p className={`text-[9px] line-clamp-2 leading-relaxed ${isSelected ? 'text-slate-900' : 'text-slate-400'}`}>
                      {cat.description}
                    </p>
                  </div>
                  <div className={`mt-2 pt-1.5 border-t text-[9px] font-semibold flex items-center justify-between ${
                    isSelected ? 'border-slate-900/20 text-slate-950' : 'border-slate-800 text-amber-300/80'
                  }`}>
                    <span className="truncate">Peran: {cat.aiRole}</span>
                    <ArrowRight className="w-3 h-3 shrink-0 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* General Topics Quick Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 scrollbar-none">
          <span className="text-[10px] font-bold text-slate-400 uppercase font-mono shrink-0">
            Topik Lain:
          </span>
          {TOPICS.map((top) => {
            const IconComp = top.icon;
            const isSelected = selectedTopic === top.label && conversationMode !== 'roleplay';
            return (
              <button
                key={top.id}
                onClick={() => {
                  setSelectedTopic(top.label);
                  handleSendMessage(top.starterPrompt);
                }}
                className={`px-3 py-1.5 rounded-2xl text-xs font-semibold shrink-0 transition-all flex items-center gap-1.5 border ${
                  isSelected
                    ? 'bg-emerald-400 text-slate-950 font-black border-emerald-300 shadow'
                    : 'bg-slate-900/90 text-slate-300 border-slate-800 hover:text-amber-200'
                }`}
              >
                <IconComp className="w-3.5 h-3.5" />
                <span>{top.label}</span>
              </button>
            );
          })}
        </div>

        {/* Active AI Memory Card */}
        {lastBotMsg?.contextSummary && (
          <div className="bg-slate-950/90 border border-emerald-500/30 rounded-2xl p-2.5 px-3.5 flex items-center gap-2.5 text-xs text-emerald-300 shadow-inner">
            <Brain className="w-4 h-4 text-emerald-400 shrink-0 animate-pulse" />
            <div className="truncate">
              <span className="font-extrabold uppercase font-mono text-[10px] text-amber-400 block">
                🧠 Memori AI &amp; Konteks Percakapan:
              </span>
              <span className="text-slate-200 text-[11px] font-medium truncate block">
                {lastBotMsg.contextSummary}
              </span>
            </div>
          </div>
        )}
      </div>

      {/* 3. Conversation Message Stream */}
      <div className="space-y-4 pt-1">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';

          if (isUser) {
            return (
              <div key={msg.id} className="flex justify-end">
                <div className="max-w-[85%] bg-gradient-to-r from-amber-500 to-amber-400 text-slate-950 p-4 rounded-3xl rounded-tr-none shadow-xl space-y-1">
                  <div className="flex items-center justify-between text-[10px] font-bold text-slate-900/80">
                    <span>Anda</span>
                    <span>{msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                  </div>
                  <div className="font-serif text-lg font-bold dir-rtl leading-relaxed" dir="rtl">
                    {msg.content}
                  </div>
                </div>
              </div>
            );
          }

          return (
            <div key={msg.id} className="space-y-3 animate-fadeIn">
              {/* User Correction Card if present */}
              {msg.hasCorrection && msg.correctionNote && (
                <div className="bg-amber-950/60 border-2 border-amber-500/50 rounded-2xl p-3.5 space-y-2 text-xs shadow-lg">
                  <div className="flex items-center justify-between text-amber-300 font-extrabold gap-2">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <span>💡 AI Correction Feedback</span>
                    </div>
                    {msg.correctionModeUsed && (
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/40 text-amber-300 font-bold uppercase shrink-0">
                        Mode {CORRECTION_MODES.find(c => c.id === msg.correctionModeUsed)?.label || msg.correctionModeUsed}
                      </span>
                    )}
                  </div>

                  <p className="text-slate-200 leading-relaxed font-medium">
                    {msg.correctionNote}
                  </p>

                  {msg.correctedUserArabic && (
                    <div className="bg-slate-950 p-2.5 rounded-xl border border-amber-500/30 flex items-center justify-between gap-2">
                      <span className="text-[10px] text-slate-400 font-mono">
                        {msg.correctionModeUsed === 'gentle'
                          ? 'Arah Acuan Kalimat:'
                          : msg.correctionModeUsed === 'native_coach'
                          ? 'Versi Penutur Asli Alami:'
                          : msg.correctionModeUsed === 'strict'
                          ? 'Formulasi Nahwu Tepat:'
                          : 'Versi Perbaikan Fasih:'}
                      </span>
                      <span className="font-serif text-base text-amber-200 font-bold dir-rtl" dir="rtl">
                        {msg.correctedUserArabic}
                      </span>
                    </div>
                  )}
                </div>
              )}

              {/* Main AI Response Box */}
              <div className="bg-gradient-to-b from-[#0D241C] via-[#091A14] to-slate-950 border-2 border-emerald-500/40 p-5 rounded-3xl rounded-tl-none shadow-2xl space-y-4">
                <div className="flex items-center justify-between border-b border-emerald-500/20 pb-2">
                  <div className="flex items-center gap-2">
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-ping" />
                    <span className="text-xs font-black text-amber-200 uppercase tracking-wide">
                      AI TALK Coach (Ustadz Faisal)
                    </span>
                  </div>

                  <button
                    onClick={() => speakArabic(msg.id, `${msg.arabicText} ${msg.followUpQuestionArabic || ''}`)}
                    className="flex items-center gap-1.5 bg-amber-500/20 hover:bg-amber-500/30 border border-amber-400/40 text-amber-300 px-3 py-1 rounded-xl text-xs font-bold transition-all"
                  >
                    <Volume2 className="w-3.5 h-3.5 text-amber-400" />
                    <span>{isPlayingAudio === msg.id ? 'Memutar...' : 'Audio AI'}</span>
                  </button>
                </div>

                {/* Arabic Text Response & Translation Mode Handling */}
                <div className="space-y-2">
                  <div className="font-serif text-2xl sm:text-3xl text-amber-100 font-bold leading-loose dir-rtl" dir="rtl">
                    {msg.arabicText || msg.content}
                  </div>

                  {/* 1. Live Translation Mode (Parallel line-by-line) */}
                  {translationOption === 'live_translation' && (
                    <div className="space-y-1 bg-slate-950/50 p-2.5 rounded-2xl border border-emerald-500/20">
                      {msg.phoneticLatin && (
                        <p className="text-xs text-emerald-300 font-mono italic">
                          "{msg.phoneticLatin}"
                        </p>
                      )}
                      {msg.indonesianTranslation && (
                        <p className="text-xs text-slate-200 font-medium">
                          🇮🇩 {msg.indonesianTranslation}
                        </p>
                      )}
                    </div>
                  )}

                  {/* 2. Subtitle Mode (Cinema-style overlay card) */}
                  {translationOption === 'subtitle' && msg.indonesianTranslation && (
                    <div className="bg-slate-950/90 border border-cyan-500/40 px-3.5 py-2.5 rounded-2xl shadow-lg flex items-center gap-2.5 text-xs text-cyan-200">
                      <span className="text-[9px] font-extrabold uppercase bg-cyan-400 text-slate-950 px-1.5 py-0.5 rounded font-mono shrink-0">
                        🎬 SUBTITLE
                      </span>
                      <span className="font-medium italic text-cyan-100">
                        "{msg.indonesianTranslation}"
                      </span>
                    </div>
                  )}

                  {/* 3. Translation Off Mode (Peek toggle option) */}
                  {translationOption === 'off' && (
                    <div className="pt-1">
                      <button
                        onClick={() => setPeekTranslationIds(prev => ({ ...prev, [msg.id]: !prev[msg.id] }))}
                        className="text-[10px] text-slate-400 hover:text-amber-300 font-mono underline flex items-center gap-1"
                      >
                        <Eye className="w-3 h-3 text-amber-400" />
                        <span>{peekTranslationIds[msg.id] ? 'Sembunyikan Terjemahan' : 'Intip Terjemahan (Peek Translation)'}</span>
                      </button>
                      {peekTranslationIds[msg.id] && msg.indonesianTranslation && (
                        <p className="text-xs text-amber-200/90 bg-slate-950/80 p-2 rounded-xl border border-slate-800 mt-1 font-medium">
                          🇮🇩 {msg.indonesianTranslation}
                        </p>
                      )}
                    </div>
                  )}

                  {/* 4. Immersion Mode (Hanya Bahasa Arab - No Indonesian shown) */}
                  {translationOption === 'immersion' && (
                    <div className="text-[10px] text-emerald-400/80 font-mono flex items-center gap-1 pt-1">
                      <Palmtree className="w-3 h-3 text-emerald-400" />
                      <span>حِصْنُ العَرَبِيَّةِ - Mode Immersion (Hanya Bahasa Arab)</span>
                    </div>
                  )}
                </div>

                {/* ❓ Follow-up Question Highlight Card (Bertanya Balik) */}
                {msg.followUpQuestionArabic && (
                  <div className="bg-gradient-to-r from-amber-500/20 via-emerald-500/20 to-slate-900 border-2 border-amber-400/60 p-4 rounded-2xl space-y-2 shadow-lg">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-black text-amber-300 uppercase tracking-widest flex items-center gap-1.5 font-mono">
                        <HelpCircle className="w-4 h-4 text-amber-400" />
                        Pertanyaan AI Untuk Anda (Follow-up Question):
                      </span>
                      <span className="text-[10px] bg-amber-400 text-slate-950 font-bold px-2 py-0.5 rounded-full">
                        Jawablah Suara / Teks
                      </span>
                    </div>

                    <div className="font-serif text-2xl text-amber-200 font-extrabold dir-rtl" dir="rtl">
                      {msg.followUpQuestionArabic}
                    </div>

                    {translationOption !== 'immersion' && translationOption !== 'off' && msg.followUpQuestionTranslation && (
                      <p className="text-xs text-slate-200 italic font-semibold">
                        🇮🇩 artinya: "{msg.followUpQuestionTranslation}"
                      </p>
                    )}
                  </div>
                )}

                {/* Suggested Reply Chips */}
                {msg.suggestedReplies && msg.suggestedReplies.length > 0 && (
                  <div className="pt-2 border-t border-slate-800 space-y-2">
                    <span className="text-[11px] text-slate-400 font-bold block">
                      💡 Saran Balasan Cepat (Ketuk untuk menjawab):
                    </span>
                    <div className="flex flex-wrap gap-2">
                      {msg.suggestedReplies.map((reply, rIdx) => (
                        <button
                          key={rIdx}
                          onClick={() => handleSendMessage(reply)}
                          className="px-3.5 py-2 bg-slate-900 hover:bg-slate-800 border border-amber-500/30 hover:border-amber-400 text-amber-200 rounded-2xl text-xs font-serif font-bold transition-all shadow text-right dir-rtl"
                          dir="rtl"
                        >
                          {reply}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {isLoading && (
          <div className="bg-slate-900/90 p-4 rounded-3xl border border-amber-500/30 flex items-center justify-center gap-3 text-xs text-amber-300 animate-pulse">
            <Brain className="w-5 h-5 text-amber-400 animate-spin" />
            <span className="font-extrabold">AI TALK sedang memproses kontek &amp; menyiapkan pertanyaan balik...</span>
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* 4. Bottom Sticky Input & Microphone Bar */}
      <div className="fixed bottom-14 left-0 right-0 max-w-2xl mx-auto px-4 z-40">
        <div className="bg-slate-950/95 border-2 border-amber-500/40 rounded-3xl p-2.5 shadow-[0_-10px_30px_rgba(0,0,0,0.8)] backdrop-blur-xl space-y-2">
          {/* Quick Grammar & Vocab Questions Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 scrollbar-none">
            <span className="text-[9px] font-bold text-amber-400 font-mono uppercase shrink-0 flex items-center gap-1">
              <Sparkles className="w-3 h-3 text-amber-400" />
              Tanya AI:
            </span>
            <button
              type="button"
              onClick={() => {
                setInputMsg('Apa perbedaan ذهب dan ذهبت؟');
                handleSendMessage('Apa perbedaan ذهب dan ذهبت؟');
              }}
              className="text-[10px] bg-amber-500/10 hover:bg-amber-500/20 text-amber-200 border border-amber-500/30 font-semibold px-2.5 py-1 rounded-xl whitespace-nowrap transition-all shrink-0 hover:border-amber-400"
            >
              ❓ Apa perbedaan ذهب dan ذهبت؟
            </button>
            <button
              type="button"
              onClick={() => {
                setInputMsg('Apa perbedaan ذَهَبَ dan يَذْهَبُ؟');
                handleSendMessage('Apa perbedaan ذَهَبَ dan يَذْهَبُ؟');
              }}
              className="text-[10px] bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-200 border border-emerald-500/30 font-semibold px-2.5 py-1 rounded-xl whitespace-nowrap transition-all shrink-0 hover:border-emerald-400"
            >
              📖 Bedanya ذَهَبَ dan يَذْهَبُ
            </button>
            <button
              type="button"
              onClick={() => {
                setInputMsg('Berikan contoh kalimat Fi\'il Madhi dan mudhari');
                handleSendMessage('Berikan contoh kalimat Fi\'il Madhi dan mudhari');
              }}
              className="text-[10px] bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-200 border border-cyan-500/30 font-semibold px-2.5 py-1 rounded-xl whitespace-nowrap transition-all shrink-0 hover:border-cyan-400"
            >
              💡 Contoh Fi'il Madhi & Mudhari
            </button>
          </div>

          {/* Main Input Form */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSendMessage();
            }}
            className="flex items-center gap-2"
          >
            {/* Mic Button */}
            <button
              type="button"
              onClick={toggleSpeechRecognition}
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 transition-all ${
                isRecording
                  ? 'bg-rose-600 text-white animate-pulse shadow-[0_0_20px_rgba(225,29,72,0.8)]'
                  : 'bg-slate-900 text-amber-400 border border-amber-500/30 hover:bg-amber-500/20'
              }`}
              title="Gunakan Suara (Voice STT)"
            >
              {isRecording ? <MicOff className="w-5 h-5 animate-bounce" /> : <Mic className="w-5 h-5" />}
            </button>

            {/* Text Input */}
            <input
              type="text"
              value={inputMsg}
              onChange={(e) => setInputMsg(e.target.value)}
              placeholder={isRecording ? 'Mendengarkan ucapan Arab...' : 'Ketik jawaban / percakapan...'}
              className="flex-1 bg-slate-900 border border-slate-800 text-amber-100 placeholder-slate-500 rounded-2xl px-4 py-3 text-sm focus:outline-none focus:border-amber-400 font-serif"
              dir="auto"
            />

            {/* Send Button */}
            <button
              type="submit"
              disabled={!inputMsg.trim() || isLoading}
              className="w-12 h-12 rounded-2xl bg-gradient-to-r from-amber-400 to-emerald-400 text-slate-950 flex items-center justify-center shrink-0 font-bold transition-all shadow-lg hover:brightness-110 disabled:opacity-50"
            >
              <Send className="w-5 h-5" />
            </button>
          </form>

          {/* Quick Voice Prompt Helper */}
          <div className="flex items-center justify-between text-[10px] text-slate-400 px-2 font-medium">
            <span>💡 Tekan 🎙️ Mic untuk bicara Bahasa Arab secara langsung</span>
            <span className="font-mono text-amber-400">Level: {level.toUpperCase()}</span>
          </div>
        </div>
      </div>
        </>
      )}
    </div>
  );
};
