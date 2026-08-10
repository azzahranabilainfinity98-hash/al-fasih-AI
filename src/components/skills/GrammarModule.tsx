import React, { useState } from 'react';
import {
  BookOpen,
  Sparkles,
  Volume2,
  CheckCircle2,
  XCircle,
  HelpCircle,
  Search,
  ChevronRight,
  Award,
  Layers,
  Zap,
  ArrowRight,
  BookMarked,
  Info,
  Bot,
  Brain,
  MessageSquare,
  GraduationCap,
  Lightbulb,
  Loader2,
  RefreshCw,
  Send
} from 'lucide-react';

export interface GrammarTopic {
  id: string;
  category: 'Nouns & Pronouns' | 'Verbs & Tenses' | 'Sentence Structure' | 'Particles & Modifiers';
  titleId: string;
  titleAr: string;
  summary: string;
  keyRules: string[];
  examples: Array<{
    ar: string;
    harakat: string;
    latin: string;
    id: string;
    note: string;
  }>;
  quiz: {
    question: string;
    options: string[];
    answerIndex: number;
    explanation: string;
  };
}

export interface GrammarAiResult {
  topicTitle: string;
  depthMode: 'beginner' | 'standard' | 'deep';
  summaryAnswer: string;
  explanationPoints: string[];
  rulesAndAnalogy: string;
  examples: Array<{
    ar: string;
    harakat: string;
    latin: string;
    translation: string;
    explanation: string;
  }>;
  deepIrabOrTips: string;
  relatedQuestions: string[];
}

export type DepthMode = 'beginner' | 'standard' | 'deep';

export const SAMPLE_GRAMMAR_QUESTIONS = [
  'Kenapa di sini menggunakan هذا bukannya هذه?',
  'Perbedaan Kana (كان) dan Inna (إن) beserta efek I’rab-nya?',
  'Kenapa kata kerja ini diawali huruf Yaa’ dan berharakat Sukun?',
  'Kapan menggunakan Dhamir Muttashil vs Dhamir Munfashil?',
  'Kenapa kata "الشَّمْسُ" termasuk Muannas padahal tidak ada Ta’ Marbutah?',
  'Bagaimana aturan penulisan Musanna (Dual) saat Manshub & Majrur?'
];

export const GRAMMAR_TOPICS: GrammarTopic[] = [
  // 1. PRONOUNS
  {
    id: 'pronouns',
    category: 'Nouns & Pronouns',
    titleId: 'Pronouns (Dhamir / الضَّمَائِر)',
    titleAr: 'الضَّمَائِر (المنفصلة والمُتَّصِلة)',
    summary: 'Kata ganti dalam Bahasa Arab terbagi menjadi Dhamir Munfashil (terpisah seperti أنا, أنت, هو) dan Dhamir Muttashil (bersambung seperti -ي, -كَ, -هُ).',
    keyRules: [
      'Dhamir Munfashil berdiri sendiri sebagai subjek (Mubtada) e.g., أَنَا طَالِبٌ (Saya seorang siswa).',
      'Dhamir Muttashil menempel pada Isim menjadi Kepemilikan e.g., كِتَابِي (Bukuku).',
      'Dhamir Muttashil menempel pada Fi’il menjadi Objek (Maf’ul) e.g., رَأَيْتُهُ (Saya melihatnya).'
    ],
    examples: [
      { ar: 'أَنَا طَالِبٌ', harakat: 'أَنَا طَالِبٌ', latin: 'Ana taalibun', id: 'Saya seorang siswa laki-laki.', note: 'Dhamir Munfashil (أَنَا)' },
      { ar: 'هِيَ مُعَلِّمَةٌ', harakat: 'هِيَ مُعَلِّمَةٌ', latin: 'Hiya mu’allimatun', id: 'Dia (perempuan) seorang guru.', note: 'Dhamir Munfashil (هِيَ)' },
      { ar: 'كِتَابِي جَدِيدٌ', harakat: 'كِتَابِي جَدِيدٌ', latin: 'Kitaabii jadiidun', id: 'Bukuku baru.', note: 'Dhamir Muttashil (-ي)' }
    ],
    quiz: {
      question: 'Manakah bentuk Dhamir Muttashil (kata ganti bersambung) yang berarti "Rumah kita / Rumah kami"?',
      options: ['بَيْتُهُ', 'بَيْتُكَ', 'بَيْتُنَا', 'بَيْتُهَا'],
      answerIndex: 2,
      explanation: 'Akhiran "-نَا" adalah Dhamir Muttashil untuk mutakallim ma’al ghair (kami/kita), sehingga بَيْتُنَا berarti "rumah kami/kita".'
    }
  },

  // 2. GENDER
  {
    id: 'gender',
    category: 'Nouns & Pronouns',
    titleId: 'Gender (Muzakkar & Muannas / المُذَكَّر وَالمُؤَنَّث)',
    titleAr: 'المُذَكَّر وَالمُؤَنَّث',
    summary: 'Setiap Isim (kata benda/sifat) dalam Bahasa Arab ber-gender: Muzakkar (Laki-laki) atau Muannas (Perempuan).',
    keyRules: [
      'Secara umum, tanda utama Muannas adalah Ta’ Marbutah (ـَة / ة) di akhir kata, misal: مَدْرَسَةٌ (sekolah).',
      'Ciri Muannas lain: Alif Maqsurah (ى) e.g., بُشْرَى, dan Alif Mamdudah (اء) e.g., صَحْرَاء.',
      'Muannas Sima’i (anggota tubuh berpasangan & benda alam khusus) e.g., عَيْنٌ (mata), أَرْضٌ (bumi), شَمْسٌ (matahari).'
    ],
    examples: [
      { ar: 'قَلَمٌ', harakat: 'قَلَمٌ', latin: 'Qalamun', id: 'Pena (Muzakkar)', note: 'Tidak ada akhiran Ta’ Marbutah' },
      { ar: 'سَيَّارَةٌ', harakat: 'سَيَّارَةٌ', latin: 'Sayyaaratun', id: 'Mobil (Muannas)', note: 'Memiliki Ta’ Marbutah (ة)' },
      { ar: 'الشَّمْسُ طَالِعَةٌ', harakat: 'الشَّمْسُ طَالِعَةٌ', latin: 'Ash-shamsu taali’atun', id: 'Matahari terbit (Muannas Sima’i)', note: 'الشَّمْسُ dianggap Muannas' }
    ],
    quiz: {
      question: 'Manakah di antara kata berikut yang tergolong kata benda Muannas (Feminine)?',
      options: ['كِتَابٌ', 'مَسْجِدٌ', 'حَدِيقَةٌ', 'بَابٌ'],
      answerIndex: 2,
      explanation: 'Kata "حَدِيقَةٌ" (Taman) diakhiri dengan Ta’ Marbutah (ة), menjadikannya kata benda Muannas.'
    }
  },

  // 3. SINGULAR
  {
    id: 'singular',
    category: 'Nouns & Pronouns',
    titleId: 'Singular (Mufrad / المَفْرَد)',
    titleAr: 'المُفْرَد (Isim Tunggal)',
    summary: 'Isim Mufrad adalah kata benda/sifat yang menunjukkan jumlah satu (tunggal).',
    keyRules: [
      'Bentuk dasar kata benda tanpa imbuhan bilangan.',
      'Menerima Harakat Asli: Rafa’ (Dammah ـُ / ـٌ), Nasab (Fathah ـَ / ـً), Jar (Kasrah ـِ / ـٍ).',
      'Contoh: كِتَابٌ (Satu buku) -> رَأَيْتُ كِتَابًا (Saya melihat satu buku).'
    ],
    examples: [
      { ar: 'مُسْلِمٌ', harakat: 'مُسْلِمٌ', latin: 'Muslimun', id: 'Seorang muslim laki-laki.', note: 'Marfu’ dengan Dammahtain' },
      { ar: 'مَدِينَةٌ', harakat: 'مَدِينَةٌ', latin: 'Madiinatun', id: 'Satu kota.', note: 'Mufrad Muannas' }
    ],
    quiz: {
      question: 'Apa tanda I’rab Rafa’ utama untuk Isim Mufrad?',
      options: ['Fathah', 'Dammah', 'Kasrah', 'Sukun'],
      answerIndex: 1,
      explanation: 'Tanda Rafa’ utama untuk Isim Mufrad adalah harakat Dammah (ـُ / ـٌ).'
    }
  },

  // 4. DUAL
  {
    id: 'dual',
    category: 'Nouns & Pronouns',
    titleId: 'Dual (Musanna / المُثَنَّى)',
    titleAr: 'المُثَنَّى (Isim Ganda)',
    summary: 'Isim Musanna menunjukkan jumlah persis dua (ganda), dibuat dengan menambahkan akhiran khusus pada bentuk Mufrad.',
    keyRules: [
      'Saat Rafa’: Tambahkan akhiran "-َانِ" (-aani) e.g., كِتَابَانِ (Dua buku).',
      'Saat Nasab & Jar: Tambahkan akhiran "-َيْنِ" (-aini) e.g., قَرَأْتُ كِتَابَيْنِ (Saya membaca dua buku).',
      'Nun di akhir Musanna selalu berharakat Kasrah (نِ).'
    ],
    examples: [
      { ar: 'طَالِبَانِ', harakat: 'طَالِبَانِ', latin: 'Taalibaani', id: 'Dua orang siswa (Marfu’)', note: 'Akhiran -َانِ (Rafa’)' },
      { ar: 'رَأَيْتُ طَالِبَيْنِ', harakat: 'رَأَيْتُ طَالِبَيْنِ', latin: 'Ra’aitu taalibaini', id: 'Saya melihat dua orang siswa (Manshub)', note: 'Akhiran -َيْنِ (Nasab)' }
    ],
    quiz: {
      question: 'BAGAIMANA bentuk Musanna dari kata "قَلَمٌ" (Pena) ketika berposisi sebagai objek (Manshub)?',
      options: ['قَلَمَانِ', 'قَلَمَيْنِ', 'أَقْلَامٌ', 'قَلَمُونَ'],
      answerIndex: 1,
      explanation: 'Bentuk Musanna saat Manshub (objek) menggunakan akhiran "-َيْنِ", menjadi "قَلَمَيْنِ".'
    }
  },

  // 5. PLURAL
  {
    id: 'plural',
    category: 'Nouns & Pronouns',
    titleId: 'Plural (Jamak / الجَمْع)',
    titleAr: 'الجَمْع (Muzakkar Salim, Muannas Salim, Taksir)',
    summary: 'Jamak menunjukkan jumlah tiga atau lebih. Terbagi 3: Jamak Muzakkar Salim, Jamak Muannas Salim, dan Jamak Taksir.',
    keyRules: [
      'Jamak Muzakkar Salim: Imbuhan "-ُونَ" (Rafa’) / "-ِينَ" (Nasab/Jar) e.g., مُسْلِمُونَ / مُسْلِمِينَ.',
      'Jamak Muannas Salim: Imbuhan "-َاتٌ" / "-َاتٍ" e.g., مُسْلِمَاتٌ.',
      'Jamak Taksir: Perubahan pola bentuk dasar (Broken Plural) e.g., كِتَابٌ -> كُتُبٌ, قَلَمٌ -> أَقْلَامٌ.'
    ],
    examples: [
      { ar: 'المُؤْمِنُونَ صَادِقُونَ', harakat: 'المُؤْمِنُونَ صَادِقُونَ', latin: 'Al-mu’minuuna saadiquuna', id: 'Orang-orang beriman itu jujur.', note: 'Jamak Muzakkar Salim (-ُونَ)' },
      { ar: 'الطَّالِبَاتُ مُجْتَهِدَاتٌ', harakat: 'الطَّالِبَاتُ مُجْتَهِدَاتٌ', latin: 'At-taalibaatu mujtahidaatun', id: 'Siswi-siswi itu rajin.', note: 'Jamak Muannas Salim (-َاتٌ)' },
      { ar: 'قَرَأْتُ أَقْلَامًا وَكُتُبًا', harakat: 'قَرَأْتُ أَقْلَامًا وَكُتُبًا', latin: 'Qara’tu aqlaaman wa kutuban', id: 'Saya membaca buku-buku.', note: 'Jamak Taksir (كُتُبٌ)' }
    ],
    quiz: {
      question: 'Manakah bentuk Jamak Muzakkar Salim saat berkedudukan Rafa’?',
      options: ['مُهَنْدِسِينَ', 'مُهَنْدِسُونَ', 'مُهَنْدِسَاتٌ', 'مَهَانِدَةٌ'],
      answerIndex: 1,
      explanation: 'Jamak Muzakkar Salim dalam keadaan Rafa’ diakhiri dengan "-ُونَ" (مُهَنْدِسُونَ).'
    }
  },

  // 6. VERB - PAST
  {
    id: 'verb_past',
    category: 'Verbs & Tenses',
    titleId: 'Verb - Past (Fi’il Maadhi / الفِعْلُ المَاضِي)',
    titleAr: 'الفِعْلُ المَاضِي (Kata Kerja Lampau)',
    summary: 'Fi’il Maadhi menyatakan pekerjaan yang telah selesai dilakukan di masa lalu.',
    keyRules: [
      'Bentuk standar dasar adalah dhamir Huwa (هو) 3 huruf e.g., كَتَبَ (Dia telah menulis).',
      'Konjugasi Dhamir: Ana (كَتَبْتُ), Anta (كَتَبْتَ), Anti (كَتَبْتِ), Nahnu (كَتَبْنَا), Hum (كَتَبُوا).',
      'Selalu Mabni (harakat dasar tetap sesuai dhamir penyambung).'
    ],
    examples: [
      { ar: 'ذَهَبَ أَحْمَدُ إِلَى المَسْجِدِ', harakat: 'ذَهَبَ أَحْمَدُ إِلَى المَسْجِدِ', latin: 'Dzahaba Aḥmadu ilal masjidi', id: 'Ahmad telah pergi ke masjid.', note: 'Huwa (ذَهَبَ)' },
      { ar: 'أَنَا كَتَبْتُ الدَّرْسَ', harakat: 'أَنَا كَتَبْتُ الدَّرْسَ', latin: 'Ana katabtu ad-darsa', id: 'Saya telah menulis pelajaran.', note: 'Ana (كَتَبْتُ)' },
      { ar: 'هُمْ شَرِبُوا المَاءَ', harakat: 'هُمْ شَرِبُوا المَاءَ', latin: 'Hum syaribul maa’a', id: 'Mereka telah minum air.', note: 'Hum (شَرِبُوا)' }
    ],
    quiz: {
      question: 'Bagaimana bentuk Fi’il Maadhi dari kata "ذَهَبَ" (pergi) untuk subjek "KAMI / KITA" (Nahnu)?',
      options: ['ذَهَبْتُ', 'ذَهَبْتَ', 'ذَهَبْنَا', 'ذَهَبُوا'],
      answerIndex: 2,
      explanation: 'Untuk dhamir "Nahnu" (kami/kita), Fi’il Maadhi diberi akhiran "-نَا", menjadi "ذَهَبْنَا".'
    }
  },

  // 7. VERB - PRESENT
  {
    id: 'verb_present',
    category: 'Verbs & Tenses',
    titleId: 'Verb - Present (Fi’il Mudhari’ / الفِعْلُ المُضَارِعُ)',
    titleAr: 'الفِعْلُ المُضَارِعُ (Kata Kerja Sekarang / Kebiasaan)',
    summary: 'Fi’il Mudhari’ menyatakan pekerjaan yang sedang berlangsung atau kebiasaan.',
    keyRules: [
      'Diawali salah satu huruf Anaitu (أَ - نَ - يَ - تَ): Ana (أَكْتُبُ), Nahnu (نَكْتُبُ), Huwa (يَكْتُبُ), Anta/Hiya (تَكْتُبُ).',
      'Harakat huruf terakhir pada keadaan Marfu’ adalah Dammah (ـُ).',
      'Perempuan tunggal (Anti): تَكْتُبِينَ (menggunakan Ya’ Mu مخاطبة dan Nun).'
    ],
    examples: [
      { ar: 'أَنَا أَشْرَبُ القَهْوَةَ', harakat: 'أَنَا أَشْرَبُ القَهْوَةَ', latin: 'Ana asyrabu al-qahwata', id: 'Saya sedang minum kopi.', note: 'Awalan Hamzah (أَشْرَبُ)' },
      { ar: 'هُوَ يَدْرُسُ اللُّغَةَ العَرَبِيَّةَ', harakat: 'هُوَ يَدْرُسُ اللُّغَةَ العَرَبِيَّةَ', latin: 'Huwa yadrusu al-lughatal ’arabiyyata', id: 'Dia sedang belajar Bahasa Arab.', note: 'Awalan Ya’ (يَدْرُسُ)' }
    ],
    quiz: {
      question: 'Apa awalan huruf Fi’il Mudhari’ untuk dhamir "NAHNU" (Kami/Kita)?',
      options: ['Huruf Ya’ (يـ)', 'Huruf Nun (نـ)', 'Huruf Hamzah (أـ)', 'Huruf Ta’ (تـ)'],
      answerIndex: 1,
      explanation: 'Dhamir Nahnu menggunakan awalan huruf Nun (نـ), contohnya: نَذْهَبُ (Kami pergi).'
    }
  },

  // 8. VERB - FUTURE
  {
    id: 'verb_future',
    category: 'Verbs & Tenses',
    titleId: 'Verb - Future (Fi’il Mustaqbal / الفِعْلُ المُسْتَقْبَلُ)',
    titleAr: 'الفِعْلُ المُسْتَقْبَلُ (سَـ وَ سَوْفَ)',
    summary: 'Menyatakan pekerjaan yang akan datang, dibuat dengan menambahkan awalan Sa- (سَـ) atau Saufa (سَوْفَ) sebelum Fi’il Mudhari’.',
    keyRules: [
      'Awalan "سَـ" (Sa-) digunakan untuk masa depan dekat (near future) e.g., سَأَسَافِرُ غَدًا (Saya akan bepergian besok).',
      'Kata "سَوْفَ" (Saufa) digunakan untuk masa depan yang lebih jauh / penekanan kuat (distant future) e.g., كَلَّا سَوْفَ تَعْلَمُونَ.',
      'Fi’il Mudhari’ setelah Sa- / Saufa tetap ber-I’rab Marfu’.'
    ],
    examples: [
      { ar: 'سَأَذْهَبُ إِلَى المَكْتَبَةِ', harakat: 'سَأَذْهَبُ إِلَى المَكْتَبَةِ', latin: 'Sa-azhabu ilal maktabati', id: 'Saya akan pergi ke perpustakaan sebentar lagi.', note: 'Awalan سَـ (Masa depan dekat)' },
      { ar: 'سَوْفَ يَنْجَحُ المُجْتَهِدُ', harakat: 'سَوْفَ يَنْجَحُ المُجْتَهِدُ', latin: 'Saufa yanjahu al-mujtahidu', id: 'Orang yang bersungguh-sungguh kelak akan sukses.', note: 'سَوْفَ (Masa depan jauh)' }
    ],
    quiz: {
      question: 'Manakah perbedaan penggunaan antara awalan "سَـ" dan kata "سَوْفَ"?',
      options: [
        'Sa- untuk masa depan dekat, Saufa untuk masa depan lebih jauh / penekanan',
        'Sa- untuk Fi’il Maadhi, Saufa untuk Fi’il Mudhari’',
        'Sa- mengubah harakat menjadi Kasrah, Saufa Dammah',
        'Tidak ada perbedaan sama sekali'
      ],
      answerIndex: 0,
      explanation: 'Awalan "سَـ" digunakan untuk waktu dekat (near future), sedangkan "سَوْفَ" untuk waktu lebih jauh (distant future).'
    }
  },

  // 9. ADJECTIVE
  {
    id: 'adjective',
    category: 'Sentence Structure',
    titleId: 'Adjective (Na’at & Man’ut / النَّعْت وَالمَنْعُوت)',
    titleAr: 'النَّعْت وَالمَنْعُوت (Kata Sifat)',
    summary: 'Kata sifat (Na’at) harus mengikuti kata yang disifatkan (Man’ut) dalam 4 hal: I’rab, Gender, Jumlah, dan Ma’rifah/Nakirah.',
    keyRules: [
      'I’rab: Jika Man’ut Marfu’, Na’at ikut Marfu’. Jika Manshub, ikut Manshub.',
      'Gender: Muzakkar menyifati Muzakkar, Muannas menyifati Muannas.',
      'Definiteness: Nakirah + Nakirah e.g., كِتَابٌ جَدِيدٌ, Ma’rifah + Ma’rifah e.g., الكِتَابُ الجَدِيدُ.'
    ],
    examples: [
      { ar: 'طَالِبٌ نَشِيطٌ', harakat: 'طَالِبٌ نَشِيطٌ', latin: 'Taalibun nasiitun', id: 'Siswa yang rajin (Nakirah).', note: 'Sama-sama Nakirah & Muzakkar' },
      { ar: 'المَدْرَسَةُ الكَبِيرَةُ', harakat: 'المَدْرَسَةُ الكَبِيرَةُ', latin: 'Al-madiinatul kabiiratu', id: 'Sekolah yang besar itu (Ma’rifah).', note: 'Sama-sama Ma’rifah & Muannas' }
    ],
    quiz: {
      question: 'Manakah susunan Na’at - Man’ut yang BENAR untuk "Anak perempuan yang cantik itu"?',
      options: ['البِنْتُ الجَمِيلُ', 'البِنْتُ الجَمِيلَةُ', 'بِنْتٌ الجَمِيلَةُ', 'البِنْتُ جَمِيلَةٌ'],
      answerIndex: 1,
      explanation: 'Kata البِنْتُ adalah Ma’rifah & Muannas, maka kata sifatnya harus ikut Ma’rifah & Muannas: الجَمِيلَةُ.'
    }
  },

  // 10. PREPOSITION
  {
    id: 'preposition',
    category: 'Sentence Structure',
    titleId: 'Preposition (Harf Jar / حُرُوفُ الجَرِّ)',
    titleAr: 'حُرُوفُ الجَرِّ (Kata Depan)',
    summary: 'Harf Jar adalah kata depan yang menyebabkan kata benda (Isim) setelahnya berharakat Kasrah (Majrur).',
    keyRules: [
      'Harf Jar utama: مِنْ (dari), إِلَى (ke), عَنْ (tentang), عَلَى (di atas), فِي (di dalam), بِـ (dengan), لِـ (untuk), كَـ (seperti).',
      'Isim setelah Harf Jar dinamakan Isim Majrur.',
      'Tanda Majrur utama untuk Isim Mufrad adalah Kasrah (ـِ / ـٍ).'
    ],
    examples: [
      { ar: 'الكِتَابُ عَلَى المَكْتَبِ', harakat: 'الكِتَابُ عَلَى المَكْتَبِ', latin: 'Al-kitaabu ’alal maktabi', id: 'Buku itu di atas meja.', note: 'عَلَى menjadikan المَكْتَبِ Kasrah' },
      { ar: 'ذَهَبْتُ إِلَى المَسْجِدِ', harakat: 'ذَهَبْتُ إِلَى المَسْجِدِ', latin: 'Dzahabtu ilal masjidi', id: 'Saya pergi ke masjid.', note: 'إِلَى menjadikan المَسْجِدِ Kasrah' }
    ],
    quiz: {
      question: 'Apa akibat hukum I’rab terhadap Isim yang terletak persis setelah Harf Jar (seperti فِي / إِلَى)?',
      options: ['Menjadi Marfu’ (Dammah)', 'Menjadi Manshub (Fathah)', 'Menjadi Majrur (Kasrah)', 'Menjadi Majzum (Sukun)'],
      answerIndex: 2,
      explanation: 'Harf Jar menyebabkan Isim setelahnya berstatus Majrur dengan tanda utama Kasrah.'
    }
  },

  // 11. IDAFAH
  {
    id: 'idafah',
    category: 'Sentence Structure',
    titleId: 'Idafah (Possessive / الإِضَافَة)',
    titleAr: 'الإِضَافَة (المُضَاف وَالمُضَاف إِلَيْهِ)',
    summary: 'Idafah adalah penyandaran satu Isim (Mudhaf) ke Isim lain (Mudhaf Ilaih) untuk menunjukkan kepemilikan atau pengkhususan.',
    keyRules: [
      'Mudhaf (kata pertama): TIDAK BOLEH ber-Alif Lam (الـ) dan TIDAK BOLEH ber-Tanwin.',
      'Mudhaf Ilaih (kata kedua): SELALU Majrur (Kasrah / Kasrahtain).',
      'Contoh: كِتَابُ الطَّالِبِ (Buku siswa), بَيْتُ اللهِ (Baitullah / Rumah Allah).'
    ],
    examples: [
      { ar: 'كِتَابُ الطَّالِبِ جَدِيدٌ', harakat: 'كِتَابُ الطَّالِبِ جَدِيدٌ', latin: 'Kitaabut taalibi jadiidun', id: 'Buku siswa itu baru.', note: 'كِتَابُ (Mudhaf), الطَّالِبِ (Mudhaf Ilaih)' },
      { ar: 'مَفَاتِيحُ السَّيَّارَةِ', harakat: 'مَفَاتِيحُ السَّيَّارَةِ', latin: 'Mafaatiihus sayyaarati', id: 'Kunci-kunci mobil.', note: 'السَّيَّارَةِ berharakat Kasrah' }
    ],
    quiz: {
      question: 'Manakah syarat utama yang HARUS dipenuhi oleh Mudhaf (kata pertama dalam Idafah)?',
      options: [
        'Harus memakai Alif Lam (الـ) dan Tanwin',
        'Tidak boleh memakai Alif Lam (الـ) dan tidak boleh ber-Tanwin',
        'Harus selalu berharakat Kasrah',
        'Harus selalu berbentuk kata kerja'
      ],
      answerIndex: 1,
      explanation: 'Mudhaf tidak boleh kemasukan Alif Lam (الـ) dan tidak boleh ber-Tanwin.'
    }
  },

  // 12. MUBTADA-KHABAR
  {
    id: 'mubtada_khabar',
    category: 'Sentence Structure',
    titleId: 'Mubtada - Khabar (Jumlah Ismiyyah / المُبْتَدَأ وَالخَبَر)',
    titleAr: 'المُبْتَدَأ وَالخَبَر (الجُمْلَةُ الإِسْمِيَّةُ)',
    summary: 'Kalimat nominal (Jumlah Ismiyyah) terdiri dari Mubtada (Subjek) dan Khabar (Predikat).',
    keyRules: [
      'Mubtada: Umumnya ber-Alif Lam (Ma’rifah) dan Marfu’ (Dammah).',
      'Khabar: Penjelas Mubtada, umumnya Nakirah (tanpa Al-) dan Marfu’.',
      'Kesesuaian Gender: Mubtada Muzakkar -> Khabar Muzakkar. Mubtada Muannas -> Khabar Muannas.'
    ],
    examples: [
      { ar: 'العِلْمُ نُورٌ', harakat: 'العِلْمُ نُورٌ', latin: 'Al-’ilmu nuurun', id: 'Ilmu itu adalah cahaya.', note: 'العِلْمُ (Mubtada), نُورٌ (Khabar)' },
      { ar: 'الطَّالِبَةُ مُجْتَهِدَةٌ', harakat: 'الطَّالِبَةُ مُجْتَهِدَةٌ', latin: 'At-taalibatu mujtahidatun', id: 'Siswi itu rajin.', note: 'Keduanya Muannas Marfu’' }
    ],
    quiz: {
      question: 'Manakah posisi I’rab standar untuk Mubtada dan Khabar dalam Jumlah Ismiyyah?',
      options: ['Keduanya Manshub (Fathah)', 'Keduanya Marfu’ (Dammah)', 'Mubtada Kasrah, Khabar Fathah', 'Keduanya Majzur (Sukun)'],
      answerIndex: 1,
      explanation: 'Baik Mubtada maupun Khabar standar berkedudukan Marfu’ (tanda utama Dammah).'
    }
  },

  // 13. KANA
  {
    id: 'kana',
    category: 'Particles & Modifiers',
    titleId: 'Kana & Saudaranya (Kana wa Akhawatuha / كَانَ وَأَخَوَاتُهَا)',
    titleAr: 'كَانَ وَأَخَوَاتُهَا (المَرْفُوعات وَالمَنْصُوبَات)',
    summary: 'Kana (كَانَ) dan saudaranya merusak tatanan Jumlah Ismiyyah: Mengukuhkan Mubtada tetap Marfu’ (Isim Kana) dan MERUBAH Khabar menjadi Manshub (Khabar Kana).',
    keyRules: [
      'Fungsi: Tarfa’ul Isma wa Tanshibul Khabara (تَرْفَعُ الإِسْمَ وَتَنْصِبُ الخَبَرَ).',
      'Saudara Kana utama: كَانَ (Dahulu/Adalah), أَصْبَحَ (Di waktu pagi/Menjadi), لَيْسَ (Bukan/Tidak), صَارَ (Menjadi).',
      'Contoh: العِلْمُ نُورٌ -> كَانَ العِلْمُ نُورًا.'
    ],
    examples: [
      { ar: 'كَانَ الطَّالِبُ مُجْتَهِدًا', harakat: 'كَانَ الطَّالِبُ مُجْتَهِدًا', latin: 'Kaana at-taalibu mujtahidan', id: 'Dahulu siswa itu rajin.', note: 'مُجْتَهِدًا berubah jadi Manshub (Fathah)' },
      { ar: 'لَيْسَ الإِمْتِحَانُ صَعْبًا', harakat: 'لَيْسَ الإِمْتِحَانُ صَعْبًا', latin: 'Laisa al-imtihaanu sa’ban', id: 'Ujian itu tidak sulit.', note: 'صَعْبًا menjadi Manshub' }
    ],
    quiz: {
      question: 'Apa perubahan I’rab yang terjadi pada KHABAR ketika dimasuki oleh kata "كَانَ"?',
      options: ['Berubah dari Marfu’ menjadi Manshub (Fathah)', 'Berubah menjadi Majrur (Kasrah)', 'Tetap Dammah', 'Menjadi Sukun'],
      answerIndex: 0,
      explanation: 'Kana merubah Khabar yang tadinya Marfu’ menjadi Manshub (Fathah).'
    }
  },

  // 14. INNA
  {
    id: 'inna',
    category: 'Particles & Modifiers',
    titleId: 'Inna & Saudaranya (Inna wa Akhawatuha / إِنَّ وَأَخَوَاتُهَا)',
    titleAr: 'إِنَّ وَأَخَوَاتُهَا (حُرُوفُ التَّأْكِيد)',
    summary: 'Inna (إِنَّ) dan saudaranya bekerja KETALIKAN dari Kana: MERUBAH Mubtada menjadi Manshub (Isim Inna) dan mengukuhkan Khabar tetap Marfu’ (Khabar Inna).',
    keyRules: [
      'Fungsi: Tanshibul Isma wa Tarfa’ul Khabara (تَنْصِبُ الإِسْمَ وَتَرْفَعُ الخَبَرَ).',
      'Saudara Inna utama: إِنَّ (Sesungguhnya), أَنَّ (Bahwa), كَأَنَّ (Seakan-akan), لَكِنَّ (Akan tetapi), لَعَلَّ (Semoga/Mudah-mudahan).',
      'Contoh: اللهُ غَفُورٌ -> إِنَّ اللهَ غَفُورٌ.'
    ],
    examples: [
      { ar: 'إِنَّ اللهَ غَفُورٌ رَحِيمٌ', harakat: 'إِنَّ اللهَ غَفُورٌ رَحِيمٌ', latin: 'Innallaaha ghafuurun rahiimun', id: 'Sesungguhnya Allah Maha Pengampun lagi Maha Penyayang.', note: 'اللهَ menjadi Manshub (Fathah)' },
      { ar: 'الوَقْتَ ثَمِينٌ', harakat: 'إِنَّ الوَقْتَ ثَمِينٌ', latin: 'Innal waqta tsamiinun', id: 'Sesungguhnya waktu itu sangat berharga.', note: 'الوَقْتَ manshub, ثَمِينٌ marfu’' }
    ],
    quiz: {
      question: 'Manakah efek I’rab dari kata "إِنَّ" terhadap Mubtada (Isim Inna)?',
      options: ['Menjadikan Isim Inna Manshub (Fathah)', 'Menjadikan Isim Inna Majrur (Kasrah)', 'Menjadikan Isim Inna Sukun', 'Tidak merubah harakat sama sekali'],
      answerIndex: 0,
      explanation: 'Inna berfungsi menashabkan Isimnya (Mubtada menjadi Manshub berharakat Fathah).'
    }
  },

  // 15. CONDITIONAL
  {
    id: 'conditional',
    category: 'Particles & Modifiers',
    titleId: 'Conditional Clauses (Syarat wa Jawab / أَدَوَاتُ الشَّرْطِ)',
    titleAr: 'أَدَوَاتُ الشَّرْطِ (إِنْ - مَنْ - إِذَا)',
    summary: 'Kalimat bersyarat (Kalimat Pengandaian) menggunakan Harf Syarat + Fi’il Syarat + Jawab Syarat.',
    keyRules: [
      'Harf Syarat Jazim (Menyukunkan 2 Fi’il): إِنْ (jika), مَنْ (barangsiapa), مَا (apa pun) e.g., إِنْ تَدْرُسْ تَنْجَحْ.',
      'Fi’il Syarat dan Jawab Syarat keduanya menjadi Majzum (berharakat Sukun).',
      'Kata "إِذَا" (apabila) adalah Isim Syarat gairu jazim (tidak menyukunkan fi’il secara lafaz).'
    ],
    examples: [
      { ar: 'إِنْ تَدْرُسْ تَنْجَحْ', harakat: 'إِنْ تَدْرُسْ تَنْجَحْ', latin: 'In tadrus tanjah', id: 'Jika engkau belajar, engkau akan lulus.', note: 'تَدْرُسْ & تَنْجَحْ keduanya Sukun (Majzum)' },
      { ar: 'مَنْ يَعْمَلْ خَيْرًا يَرَه', harakat: 'مَنْ يَعْمَلْ خَيْرًا يَرَه', latin: 'Man ya’mal khairan yarah', id: 'Barangsiapa mengerjakan kebaikan, ia akan melihat balasan-Nya.', note: 'مَنْ menyukunkan يَعْمَلْ' }
    ],
    quiz: {
      question: 'Apa harakat akhir dari kata kerja (Fi’il) pada Fi’il Syarat dan Jawab Syarat setelah kata "إِنْ" (jika)?',
      options: ['Fathah (Manshub)', 'Sukun (Majzum)', 'Dammah (Marfu’)', 'Kasrah (Majrur)'],
      answerIndex: 1,
      explanation: 'Kata "إِنْ" adalah Harf Syarat Jazim yang menyukunkan (Majzum) Fi’il Syarat dan Jawab Syarat.'
    }
  },

  // 16. RELATIVE CLAUSES
  {
    id: 'relative_clauses',
    category: 'Particles & Modifiers',
    titleId: 'Relative Clauses (Isim Mawshul / الأَسْمَاءُ المَوْصُولَة)',
    titleAr: 'الأَسْمَاءُ المَوْصُولَة (الَّذِي - الَّتِي - الَّذِينَ)',
    summary: 'Isim Mawshul adalah kata sambung yang menghubungkan kata benda dengan anak kalimat penjelas (Silah Mawshul).',
    keyRules: [
      'Muzakkar Singular: الَّذِي (Yang / yang mana). Dual: اللَّذَانِ. Plural: الَّذِينَ.',
      'Muannas Singular: الَّتِي (Yang). Dual: اللَّتَانِ. Plural: اللَّاتِي / اللَّائِي.',
      'Contoh: الطَّالِبُ الَّذِي يَدْرُسُ (Siswa yang sedang belajar).'
    ],
    examples: [
      { ar: 'جَاءَ الطَّالِبُ الَّذِي يَدْرُسُ', harakat: 'جَاءَ الطَّالِبُ الَّذِي يَدْرُسُ', latin: 'Jaa’at taalibul lazii yadrusu', id: 'Telah datang siswa yang sedang belajar itu.', note: 'الَّذِي untuk Muzakkar Single' },
      { ar: 'رَأَيْتُ الطَّالِبَةَ الَّتِي فَازَتْ', harakat: 'رَأَيْتُ الطَّالِبَةَ الَّتِي فَازَتْ', latin: 'Ra’aitut taalibatal latii faazat', id: 'Saya melihat siswi yang menang itu.', note: 'الَّتِي untuk Muannas Single' }
    ],
    quiz: {
      question: 'Isim Mawshul manakah yang tepat untuk menggantikan subjek "Siswa-siswa laki-laki" (Jamak Muzakkar)?',
      options: ['الَّذِي', 'الَّتِي', 'الَّذِينَ', 'اللَّاتِي'],
      answerIndex: 2,
      explanation: 'Untuk Jamak Muzakkar (Siswa-siswa laki-laki), Isim Mawshul yang digunakan adalah "الَّذِينَ".'
    }
  }
];

export const GrammarModule: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'curriculum' | 'ai_consultant'>('ai_consultant');
  const [selectedTopicId, setSelectedTopicId] = useState<string>('pronouns');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');

  // Quiz state
  const [selectedQuizOption, setSelectedQuizOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);

  // Audio Play state
  const [playingAudioText, setPlayingAudioText] = useState<string | null>(null);

  // AI Grammar Consultant State
  const [aiQuestion, setAiQuestion] = useState<string>('Kenapa di sini menggunakan هذا?');
  const [depthMode, setDepthMode] = useState<DepthMode>('standard');
  const [aiResult, setAiResult] = useState<GrammarAiResult | null>(null);
  const [isLoadingAi, setIsLoadingAi] = useState<boolean>(false);
  const [aiError, setAiError] = useState<string | null>(null);

  const handleAskGrammarAi = async (overrideQuestion?: string, overrideDepth?: DepthMode) => {
    const q = overrideQuestion || aiQuestion;
    const mode = overrideDepth || depthMode;
    if (!q.trim()) return;

    if (overrideQuestion) {
      setAiQuestion(overrideQuestion);
    }
    if (overrideDepth) {
      setDepthMode(overrideDepth);
    }

    setIsLoadingAi(true);
    setAiError(null);

    try {
      const res = await fetch('/api/grammar-ai', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q,
          depthMode: mode
        })
      });

      if (!res.ok) {
        throw new Error('Gagal menghubungi AI Grammar Consultant');
      }

      const data: GrammarAiResult = await res.json();
      setAiResult(data);
    } catch (err: any) {
      console.error('Error asking Grammar AI:', err);
      setAiError(err.message || 'Terjadi kesalahan saat memproses pertanyaan grammar.');
    } finally {
      setIsLoadingAi(false);
    }
  };

  // Filter topics
  const categories = ['All', 'Nouns & Pronouns', 'Verbs & Tenses', 'Sentence Structure', 'Particles & Modifiers'];

  const filteredTopics = GRAMMAR_TOPICS.filter((t) => {
    const matchCategory = selectedCategory === 'All' || t.category === selectedCategory;
    const matchQuery =
      t.titleId.toLowerCase().includes(searchQuery.toLowerCase()) ||
      t.titleAr.includes(searchQuery) ||
      t.summary.toLowerCase().includes(searchQuery.toLowerCase());
    return matchCategory && matchQuery;
  });

  const activeTopic = GRAMMAR_TOPICS.find((t) => t.id === selectedTopicId) || GRAMMAR_TOPICS[0];

  const handleSelectTopic = (topicId: string) => {
    setSelectedTopicId(topicId);
    setSelectedQuizOption(null);
    setIsAnswerSubmitted(false);
  };

  const handlePlayAudio = (text: string) => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
      setPlayingAudioText(text);

      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'ar-SA';
      utterance.rate = 0.85;

      utterance.onend = () => setPlayingAudioText(null);
      utterance.onerror = () => setPlayingAudioText(null);

      window.speechSynthesis.speak(utterance);
    }
  };

  return (
    <div className="w-full space-y-6 max-w-6xl mx-auto p-4 sm:p-6 bg-slate-950/90 border border-amber-500/30 rounded-3xl text-slate-100 shadow-2xl">
      {/* TOP HEADER & NAVIGATION TABS */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 pb-4 border-b border-amber-500/20">
        <div>
          <div className="flex items-center gap-2">
            <span className="p-2.5 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-500 text-slate-950 shadow-md">
              <Brain className="w-6 h-6 stroke-[2.5]" />
            </span>
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-amber-200 tracking-tight">
                STUDIO GRAMMAR &amp; KONSULTAN AI NAHWU SHOROF
              </h2>
              <p className="text-xs text-slate-400 mt-0.5">
                Pahami alasan tata bahasa Arab secara instan dengan Konsultan AI &amp; Kuasai 16 Kurikulum Nahwu Shorof Lengkap.
              </p>
            </div>
          </div>
        </div>

        {/* TAB SWITCHER */}
        <div className="flex items-center p-1 bg-slate-900 border border-slate-800 rounded-2xl shrink-0 w-full md:w-auto">
          <button
            onClick={() => setActiveTab('ai_consultant')}
            className={`flex-1 md:flex-none px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'ai_consultant'
                ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 shadow-lg font-black'
                : 'text-slate-400 hover:text-amber-200'
            }`}
          >
            <Bot className="w-4 h-4" />
            <span>🤖 Konsultan AI Grammar</span>
          </button>
          <button
            onClick={() => setActiveTab('curriculum')}
            className={`flex-1 md:flex-none px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2 ${
              activeTab === 'curriculum'
                ? 'bg-gradient-to-r from-amber-400 to-yellow-400 text-slate-950 shadow-lg font-black'
                : 'text-slate-400 hover:text-amber-200'
            }`}
          >
            <BookMarked className="w-4 h-4" />
            <span>📖 Kurikulum 16 Materi</span>
          </button>
        </div>
      </div>

      {/* TAB 1: KONSULTAN AI GRAMMAR */}
      {activeTab === 'ai_consultant' && (
        <div className="space-y-6">
          {/* HERO CONSULTANT CARD */}
          <div className="p-5 sm:p-6 bg-gradient-to-br from-slate-950 via-slate-900 to-[#0B251B] border-2 border-amber-500/40 rounded-3xl space-y-5 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-amber-500/20 pb-4">
              <div className="flex items-center gap-3">
                <span className="p-3 bg-amber-500/20 border border-amber-400/40 rounded-2xl text-amber-300">
                  <Sparkles className="w-6 h-6 animate-spin-slow text-amber-400" />
                </span>
                <div>
                  <h3 className="text-lg font-black text-amber-200 flex items-center gap-2">
                    Tanya AI Grammar (Nahwu &amp; Shorof Consultant)
                  </h3>
                  <p className="text-xs text-slate-300">
                    Ketik pertanyaan tata bahasa spesifik (misal: "Kenapa di sini menggunakan هذا?") dan pilih tingkat kedalaman penjelasan.
                  </p>
                </div>
              </div>

              <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-400/40 px-3 py-1 rounded-full font-mono font-bold self-start sm:self-center">
                ● Powered by Gemini AI
              </span>
            </div>

            {/* DEPTH MODE SELECTOR BUTTONS */}
            <div className="space-y-2">
              <div className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                <GraduationCap className="w-4 h-4 text-amber-400" />
                <span>Pilih Tingkat Kedalaman Penjelasan (Explanation Depth):</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {/* Mode 1: Beginner */}
                <button
                  onClick={() => {
                    setDepthMode('beginner');
                    if (aiResult) handleAskGrammarAi(undefined, 'beginner');
                  }}
                  className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                    depthMode === 'beginner'
                      ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-400 text-slate-950 border-amber-300 shadow-lg font-black scale-[1.02]'
                      : 'bg-slate-950/80 text-slate-300 border-slate-800 hover:border-amber-400/40 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <Lightbulb className={`w-4 h-4 ${depthMode === 'beginner' ? 'text-slate-950' : 'text-amber-400'}`} />
                    <span className="text-xs font-black">🐣 Explain like beginner</span>
                  </div>
                  <span className={`text-[10px] leading-tight ${depthMode === 'beginner' ? 'text-slate-950 font-bold' : 'text-slate-400'}`}>
                    Sederhana, analogi simpel, tanpa istilah teknis rumit. Cocok untuk pemula.
                  </span>
                </button>

                {/* Mode 2: Standard */}
                <button
                  onClick={() => {
                    setDepthMode('standard');
                    if (aiResult) handleAskGrammarAi(undefined, 'standard');
                  }}
                  className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                    depthMode === 'standard'
                      ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-400 text-slate-950 border-amber-300 shadow-lg font-black scale-[1.02]'
                      : 'bg-slate-950/80 text-slate-300 border-slate-800 hover:border-amber-400/40 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <BookOpen className={`w-4 h-4 ${depthMode === 'standard' ? 'text-slate-950' : 'text-amber-400'}`} />
                    <span className="text-xs font-black">📘 Standard Explanation</span>
                  </div>
                  <span className={`text-[10px] leading-tight ${depthMode === 'standard' ? 'text-slate-950 font-bold' : 'text-slate-400'}`}>
                    Penjelasan seimbang, kaidah Nahwu runtut, dilengkapi contoh berharakat.
                  </span>
                </button>

                {/* Mode 3: Deep */}
                <button
                  onClick={() => {
                    setDepthMode('deep');
                    if (aiResult) handleAskGrammarAi(undefined, 'deep');
                  }}
                  className={`p-3.5 rounded-2xl border text-left transition-all flex flex-col justify-between ${
                    depthMode === 'deep'
                      ? 'bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-400 text-slate-950 border-amber-300 shadow-lg font-black scale-[1.02]'
                      : 'bg-slate-950/80 text-slate-300 border-slate-800 hover:border-amber-400/40 hover:bg-slate-900'
                  }`}
                >
                  <div className="flex items-center gap-2 mb-1">
                    <GraduationCap className={`w-4 h-4 ${depthMode === 'deep' ? 'text-slate-950' : 'text-amber-400'}`} />
                    <span className="text-xs font-black">🎓 Explain deeply</span>
                  </div>
                  <span className={`text-[10px] leading-tight ${depthMode === 'deep' ? 'text-slate-950 font-bold' : 'text-slate-400'}`}>
                    Mendalam &amp; akademis, analisis I'rab lengkap, hukum Nahwu &amp; rujukan kitab.
                  </span>
                </button>
              </div>
            </div>

            {/* INPUT BOX */}
            <div className="space-y-2">
              <div className="relative">
                <input
                  type="text"
                  value={aiQuestion}
                  onChange={(e) => setAiQuestion(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') handleAskGrammarAi();
                  }}
                  placeholder="Contoh: Kenapa di sini menggunakan هذا? / Perbedaan Kana dan Inna..."
                  className="w-full bg-slate-950 border-2 border-amber-500/40 rounded-2xl pl-4 pr-32 py-3.5 text-sm text-amber-100 placeholder-slate-500 focus:outline-none focus:border-amber-400"
                />
                <button
                  disabled={isLoadingAi || !aiQuestion.trim()}
                  onClick={() => handleAskGrammarAi()}
                  className="absolute right-2 top-1/2 -translate-y-1/2 px-4 py-2 rounded-xl bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-500 text-slate-950 font-black text-xs uppercase tracking-wider hover:opacity-95 transition-all shadow-md flex items-center gap-1.5 disabled:opacity-50"
                >
                  {isLoadingAi ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Menganalisis...</span>
                    </>
                  ) : (
                    <>
                      <Send className="w-3.5 h-3.5" />
                      <span>Tanyakan</span>
                    </>
                  )}
                </button>
              </div>

              {/* QUICK SAMPLE QUESTIONS PILLS */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[11px] text-slate-400 font-mono font-semibold flex items-center gap-1">
                  💡 Contoh Pertanyaan Populer (Klik untuk bertanya):
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {SAMPLE_GRAMMAR_QUESTIONS.map((sample, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleAskGrammarAi(sample)}
                      className="px-2.5 py-1 rounded-xl bg-slate-900 border border-slate-800 text-[11px] text-amber-300 hover:border-amber-400/50 hover:bg-slate-800 transition-all text-left"
                    >
                      "{sample}"
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* AI ERROR DISPLAY */}
          {aiError && (
            <div className="p-4 bg-rose-950/80 border border-rose-500/50 rounded-2xl text-xs text-rose-200 flex items-center justify-between">
              <span>{aiError}</span>
              <button
                onClick={() => handleAskGrammarAi()}
                className="px-3 py-1 bg-rose-900 rounded-lg text-white font-bold flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                Coba Lagi
              </button>
            </div>
          )}

          {/* AI RESULT DISPLAY CARD */}
          {aiResult && (
            <div className="p-6 bg-slate-900/90 border border-amber-500/40 rounded-3xl space-y-6 shadow-2xl animate-fade-in">
              {/* RESULT HEADER */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono font-extrabold uppercase bg-amber-500/20 text-amber-300 border border-amber-400/40">
                      {aiResult.depthMode === 'beginner'
                        ? '🐣 EXPLAIN LIKE BEGINNER'
                        : aiResult.depthMode === 'deep'
                        ? '🎓 EXPLAIN DEEPLY'
                        : '📘 STANDARD EXPLANATION'}
                    </span>
                    <span className="text-xs font-mono text-slate-400">● AI Grammar Analysis</span>
                  </div>
                  <h3 className="text-lg sm:text-xl font-black text-amber-200 tracking-tight">
                    {aiResult.topicTitle}
                  </h3>
                </div>

                <button
                  onClick={() => handleAskGrammarAi()}
                  className="px-3 py-1.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-slate-300 hover:text-amber-200 flex items-center gap-1.5 self-start sm:self-center"
                >
                  <RefreshCw className="w-3.5 h-3.5 text-amber-400" />
                  <span>Refresh Penjelasan</span>
                </button>
              </div>

              {/* DIRECT SUMMARY ANSWER BOX */}
              <div className="p-4 bg-gradient-to-r from-amber-500/15 via-yellow-500/10 to-emerald-500/15 border-2 border-amber-400/50 rounded-2xl space-y-1">
                <div className="text-[11px] font-mono font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Zap className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span>Ringkasan Jawaban Langsung:</span>
                </div>
                <p className="text-sm font-semibold text-amber-100 leading-relaxed">
                  {aiResult.summaryAnswer}
                </p>
              </div>

              {/* EXPLANATION POINTS */}
              <div className="space-y-2">
                <div className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>Penjelasan Runtut &amp; Kaidah Utama:</span>
                </div>

                <div className="space-y-2">
                  {aiResult.explanationPoints.map((pt, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 bg-slate-950 rounded-2xl border border-slate-800/80 text-xs text-slate-200 flex items-start gap-3"
                    >
                      <span className="w-5 h-5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-400/40 text-[10px] font-mono font-bold flex items-center justify-center shrink-0 mt-0.5">
                        {idx + 1}
                      </span>
                      <span className="leading-relaxed">{pt}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* RULES OR ANALOGY HIGHLIGHT BOX */}
              {aiResult.rulesAndAnalogy && (
                <div className="p-4 bg-slate-950 border border-amber-500/30 rounded-2xl space-y-1.5 text-xs">
                  <div className="flex items-center gap-1.5 font-extrabold text-amber-300">
                    <Lightbulb className="w-4 h-4 text-amber-400" />
                    <span>
                      {aiResult.depthMode === 'beginner'
                        ? 'Analogi Pemula Mudah Mengerti:'
                        : 'Kaidah Utama (Aturan Nahwu/Shorof):'}
                    </span>
                  </div>
                  <p className="text-slate-200 leading-relaxed font-medium">
                    {aiResult.rulesAndAnalogy}
                  </p>
                </div>
              )}

              {/* EXAMPLES WITH AUDIO PLAYBACK */}
              {aiResult.examples && aiResult.examples.length > 0 && (
                <div className="space-y-3">
                  <div className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-emerald-400" />
                    <span>Contoh Kalimat Implementasi:</span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {aiResult.examples.map((ex, idx) => (
                      <div
                        key={idx}
                        className="p-4 bg-slate-950 border border-slate-800 rounded-2xl space-y-2 flex flex-col justify-between hover:border-amber-500/40 transition-all"
                      >
                        <div className="space-y-1">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-xl sm:text-2xl font-serif text-amber-200 font-bold dir-rtl" dir="rtl">
                              {ex.harakat || ex.ar}
                            </span>
                            <button
                              onClick={() => handlePlayAudio(ex.harakat || ex.ar)}
                              className={`p-2 rounded-xl border transition-all shrink-0 ${
                                playingAudioText === (ex.harakat || ex.ar)
                                  ? 'bg-amber-400 text-slate-950 border-amber-300 animate-pulse'
                                  : 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40 hover:bg-emerald-900'
                              }`}
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          {ex.latin && <div className="text-xs text-emerald-300 font-mono italic">"{ex.latin}"</div>}
                          <div className="text-xs text-slate-200 font-semibold">{ex.translation}</div>
                        </div>

                        {ex.explanation && (
                          <div className="p-2 bg-slate-900 rounded-xl border border-slate-800 text-[11px] text-slate-300 font-medium pt-2">
                            💡 {ex.explanation}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* DEEP I'RAB OR TIPS BOX */}
              {aiResult.deepIrabOrTips && (
                <div className="p-4 bg-emerald-950/40 border border-emerald-500/30 rounded-2xl space-y-1.5 text-xs">
                  <div className="flex items-center gap-1.5 font-extrabold text-emerald-300">
                    <GraduationCap className="w-4 h-4 text-emerald-400" />
                    <span>
                      {aiResult.depthMode === 'deep'
                        ? 'Analisis I’rab Detail & Kedudukan Kata:'
                        : 'Tips Cepat Cara Mengingat:'}
                    </span>
                  </div>
                  <p className="text-slate-200 leading-relaxed font-mono">
                    {aiResult.deepIrabOrTips}
                  </p>
                </div>
              )}

              {/* RELATED FOLLOW-UP QUESTIONS */}
              {aiResult.relatedQuestions && aiResult.relatedQuestions.length > 0 && (
                <div className="space-y-2 pt-2 border-t border-slate-800">
                  <div className="text-xs font-mono font-bold text-amber-300 uppercase tracking-wider flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4 text-amber-400" />
                    <span>Rekomendasi Pertanyaan Lanjutan:</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {aiResult.relatedQuestions.map((rq, idx) => (
                      <button
                        key={idx}
                        onClick={() => handleAskGrammarAi(rq)}
                        className="px-3 py-1.5 rounded-2xl bg-slate-950 border border-amber-500/30 hover:border-amber-400 text-xs text-amber-200 transition-all flex items-center gap-1.5 text-left"
                      >
                        <span>"{rq}"</span>
                        <ArrowRight className="w-3 h-3 text-amber-400" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* TAB 2: KURIKULUM 16 MATERI GRAMMAR */}
      {activeTab === 'curriculum' && (
        <div className="space-y-6">
          {/* SEARCH BAR & CATEGORY PILLS */}
          <div className="space-y-3">
            <div className="flex flex-col sm:flex-row items-center gap-3">
              <div className="relative w-full sm:w-72">
                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Cari materi grammar (misal: Kana, Verb)..."
                  className="w-full bg-slate-900 border border-slate-800 rounded-2xl pl-9 pr-3 py-2 text-xs text-amber-100 focus:outline-none focus:border-amber-400/60"
                />
              </div>

              {/* CATEGORY FILTER PILLS */}
              <div className="flex items-center gap-1.5 overflow-x-auto w-full pb-1 scrollbar-none text-xs font-semibold">
                {categories.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`px-3 py-1.5 rounded-xl border shrink-0 transition-all ${
                      selectedCategory === cat
                        ? 'bg-amber-400 text-slate-950 font-black border-amber-300 shadow-md'
                        : 'bg-slate-900/80 text-slate-400 border-slate-800 hover:text-amber-200'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* MAIN TWO-COLUMN LAYOUT: TOPICS LIST (LEFT) vs ACTIVE TOPIC CONTENT (RIGHT) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-start">
            {/* LEFT COLUMN: TOPIC SELECTION LIST */}
            <div className="md:col-span-4 bg-slate-900/90 border border-slate-800 p-3 rounded-3xl space-y-2 max-h-[620px] overflow-y-auto scrollbar-thin scrollbar-thumb-amber-500/30">
              <div className="text-xs font-mono font-bold text-amber-300 px-2 py-1 flex items-center justify-between border-b border-slate-800">
                <span>DAFTAR MATERI GRAMMAR:</span>
                <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2 py-0.5 rounded-full">
                  {filteredTopics.length} Topik
                </span>
              </div>

              <div className="space-y-1.5 pt-1">
                {filteredTopics.map((topic, index) => {
                  const isSelected = topic.id === activeTopic.id;
                  return (
                    <button
                      key={topic.id}
                      onClick={() => handleSelectTopic(topic.id)}
                      className={`w-full p-3 rounded-2xl border text-left transition-all flex items-center justify-between group ${
                        isSelected
                          ? 'bg-gradient-to-r from-amber-400/20 via-yellow-400/10 to-emerald-500/20 border-amber-400 text-amber-200 shadow-lg scale-[1.01]'
                          : 'bg-slate-950/80 hover:bg-slate-900 border-slate-800/80 text-slate-300'
                      }`}
                    >
                      <div className="space-y-1 pr-2">
                        <div className="flex items-center gap-1.5">
                          <span className="text-[10px] font-mono text-amber-400 font-bold">#{index + 1}</span>
                          <span className="text-xs font-black text-slate-100 group-hover:text-amber-200">
                            {topic.titleId.split(' (')[0]}
                          </span>
                        </div>
                        <div className="text-xs font-serif text-amber-300 dir-rtl" dir="rtl">
                          {topic.titleAr}
                        </div>
                      </div>

                      <ChevronRight
                        className={`w-4 h-4 shrink-0 transition-transform ${
                          isSelected ? 'text-amber-400 translate-x-1' : 'text-slate-600'
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* RIGHT COLUMN: DETAILED TOPIC CONTENT, EXAMPLES & QUIZ */}
            <div className="md:col-span-8 bg-slate-900/90 border border-amber-500/30 p-5 sm:p-6 rounded-3xl space-y-6 shadow-xl">
              {/* TOPIC HEADER */}
              <div className="space-y-2 border-b border-slate-800 pb-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[10px] font-mono font-bold bg-amber-500/20 text-amber-300 border border-amber-400/40 px-2.5 py-1 rounded-full uppercase">
                    {activeTopic.category}
                  </span>

                  <button
                    onClick={() => handlePlayAudio(activeTopic.titleAr)}
                    className="flex items-center gap-1.5 text-xs font-mono text-emerald-400 hover:text-emerald-300 bg-emerald-950/60 border border-emerald-500/30 px-3 py-1 rounded-xl transition-all"
                  >
                    <Volume2 className="w-3.5 h-3.5" />
                    <span>Audio Judul</span>
                  </button>
                </div>

                <h3 className="text-xl sm:text-2xl font-black text-amber-200 tracking-tight">
                  {activeTopic.titleId}
                </h3>
                <div className="text-2xl font-serif text-amber-300 dir-rtl pt-1" dir="rtl">
                  {activeTopic.titleAr}
                </div>

                <p className="text-xs text-slate-300 leading-relaxed pt-2 bg-slate-950 p-3 rounded-2xl border border-slate-800">
                  {activeTopic.summary}
                </p>
              </div>

              {/* KEY RULES / KAIDAH UTAMA */}
              <div className="space-y-2">
                <div className="text-xs font-mono font-bold text-amber-300 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-400" />
                  <span>KAIDAH &amp; ATURAN UTAMA (ATURAN NAHWU):</span>
                </div>

                <div className="space-y-1.5">
                  {activeTopic.keyRules.map((rule, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-slate-950/80 rounded-2xl border border-slate-800/80 text-xs text-slate-200 flex items-start gap-2.5"
                    >
                      <span className="p-1 rounded-lg bg-amber-500/20 text-amber-300 font-mono font-bold text-[10px] shrink-0">
                        Rule {idx + 1}
                      </span>
                      <span className="leading-relaxed">{rule}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* EXAMPLES TABLE WITH AUDIO BUTTONS */}
              <div className="space-y-3">
                <div className="text-xs font-mono font-bold text-amber-300 flex items-center gap-1.5">
                  <BookOpen className="w-4 h-4 text-emerald-400" />
                  <span>CONTOH KALIMAT &amp; IMPLEMENTASI (EXAMPLES):</span>
                </div>

                <div className="space-y-2">
                  {activeTopic.examples.map((ex, idx) => (
                    <div
                      key={idx}
                      className="p-4 bg-slate-950 border border-slate-800 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 group hover:border-amber-500/40 transition-all"
                    >
                      <div className="space-y-1">
                        <div className="text-xl sm:text-2xl font-serif text-amber-200 font-bold dir-rtl" dir="rtl">
                          {ex.harakat}
                        </div>
                        <div className="text-xs text-emerald-300 font-mono italic">"{ex.latin}"</div>
                        <div className="text-xs text-slate-300 font-medium">{ex.id}</div>
                      </div>

                      <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                        <span className="text-[10px] bg-slate-900 text-amber-300 border border-slate-700 px-2 py-1 rounded-lg font-mono">
                          {ex.note}
                        </span>
                        <button
                          onClick={() => handlePlayAudio(ex.harakat)}
                          className={`p-2 rounded-xl border transition-all ${
                            playingAudioText === ex.harakat
                              ? 'bg-amber-400 text-slate-950 border-amber-300 animate-pulse'
                              : 'bg-emerald-950/80 text-emerald-300 border-emerald-500/40 hover:bg-emerald-900'
                          }`}
                        >
                          <Volume2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* INTERACTIVE QUIZ PRACTICE CARD */}
              <div className="p-5 bg-gradient-to-br from-slate-950 via-slate-900 to-[#0B251B] border-2 border-amber-500/40 rounded-3xl space-y-4 shadow-xl">
                <div className="flex items-center justify-between border-b border-amber-500/20 pb-3">
                  <div className="flex items-center gap-2">
                    <Zap className="w-5 h-5 text-amber-400 fill-amber-400 animate-bounce" />
                    <h4 className="text-sm font-black text-amber-200 uppercase tracking-wider">
                      Kuis Latihan Pemahaman Topik
                    </h4>
                  </div>

                  <span className="text-[10px] bg-amber-500/20 text-amber-300 px-2.5 py-0.5 rounded-full font-mono font-bold">
                    Uji Pemahaman
                  </span>
                </div>

                <p className="text-xs sm:text-sm font-semibold text-slate-100">
                  {activeTopic.quiz.question}
                </p>

                {/* QUIZ OPTIONS */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {activeTopic.quiz.options.map((opt, idx) => {
                    const isSelected = selectedQuizOption === idx;
                    const isCorrect = idx === activeTopic.quiz.answerIndex;

                    let optionStyle = 'bg-slate-900/90 border-slate-800 text-slate-200 hover:border-amber-400/50';

                    if (isAnswerSubmitted) {
                      if (isCorrect) {
                        optionStyle = 'bg-emerald-950 border-emerald-400 text-emerald-200 font-bold';
                      } else if (isSelected && !isCorrect) {
                        optionStyle = 'bg-rose-950 border-rose-500 text-rose-200';
                      }
                    } else if (isSelected) {
                      optionStyle = 'bg-amber-400/20 border-amber-400 text-amber-200 font-bold';
                    }

                    return (
                      <button
                        key={idx}
                        disabled={isAnswerSubmitted}
                        onClick={() => setSelectedQuizOption(idx)}
                        className={`p-3 rounded-2xl border text-left text-xs transition-all flex items-center justify-between gap-2 ${optionStyle}`}
                      >
                        <span className="dir-rtl text-sm font-serif" dir="rtl">{opt}</span>
                        {isAnswerSubmitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />}
                        {isAnswerSubmitted && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-rose-400 shrink-0" />}
                      </button>
                    );
                  })}
                </div>

                {/* SUBMIT BUTTON & EXPLANATION */}
                {!isAnswerSubmitted ? (
                  <button
                    disabled={selectedQuizOption === null}
                    onClick={() => setIsAnswerSubmitted(true)}
                    className="w-full py-2.5 px-4 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-emerald-500 text-slate-950 font-black text-xs uppercase tracking-wider hover:opacity-95 transition-all shadow-lg border border-amber-300 disabled:opacity-50"
                  >
                    Kirim Jawaban Kuis
                  </button>
                ) : (
                  <div className="p-3 bg-slate-950 border border-slate-800 rounded-2xl space-y-1.5 text-xs">
                    <div className="flex items-center gap-1.5 font-bold text-amber-300">
                      <Info className="w-4 h-4 text-amber-400" />
                      <span>Penjelasan Kuis:</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">{activeTopic.quiz.explanation}</p>
                    <button
                      onClick={() => {
                        setSelectedQuizOption(null);
                        setIsAnswerSubmitted(false);
                      }}
                      className="mt-2 px-3 py-1 bg-slate-900 border border-slate-700 rounded-xl text-[11px] text-amber-300 font-bold hover:bg-slate-800"
                    >
                      Coba Kuis Lagi
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
