import { ReadingLesson, WritingLesson, SpeakingLesson, ConversationScenario, FillBlankExercise, TranslationExercise, SentenceBuildingExercise, FreeWritingPrompt } from '../types';

export const READING_LESSONS: ReadingLesson[] = [
  {
    id: 'read-letters',
    title: 'Membaca Huruf Hijaiyah & Vocalization',
    level: 'A0 Absolute Beginner',
    cefrLevel: 'A0 Absolute Beginner',
    category: 'Letters',
    fullArabic: 'أَ - بَ - تَ - ثَ - جَ - حَ - خَ - دَ - ذَ - رَ - زَ - سَ - شَ - صَ - ضَ - طَ - ظَ - عَ - غَ - فَ - قَ - كَ - لَ - مَ - نَ - هَ - وَ - يَي',
    fullHarakat: 'أَ - بَ - تَ - ثَ - جَ - حَ - خَ - دَ - ذَ - رَ - زَ - سَ - شَ - صَ - ضَ - طَ - ظَ - عَ - غَ - فَ - قَ - كَ - لَ - مَ - نَ - هَ - وَ - يَي',
    translationId: 'Pengenalan bunyi vocal harakat Fathah pada 28 huruf Hijaiyah utama.',
    words: [
      { ar: 'أَ', id: 'A', type: 'Huruf (Kata Hubung)', notes: 'Hamzah Fathah' },
      { ar: 'بَ', id: 'Ba', type: 'Huruf (Kata Hubung)', notes: 'Baq Fathah' },
      { ar: 'تَ', id: 'Ta', type: 'Huruf (Kata Hubung)', notes: 'Taq Fathah' },
      { ar: 'عَ', id: 'Ain', type: 'Huruf (Kata Hubung)', notes: 'Makhraj Tengah Tenggorokan' },
      { ar: 'غَ', id: 'Ghoin', type: 'Huruf (Kata Hubung)', notes: 'Makhraj Atas Tenggorokan' }
    ],
    comprehensionQuestions: [
      {
        id: 'q-let-1',
        question: 'Manakah makhraj huruf "ع" (Ain)?',
        options: ['Ujung Bibir', 'Tengah Tenggorokan (Wasaat Al-Halq)', 'Pangkal Lidah', 'Hidung'],
        answerIndex: 1,
        explanation: 'Huruf Ain (ع) keluar dari tengah tenggorokan (Wasaat Al-Halq).'
      }
    ]
  },
  {
    id: 'read-words',
    title: 'Membaca Kata Mufrod (Single Words)',
    level: 'A0 Absolute Beginner',
    cefrLevel: 'A0 Absolute Beginner',
    category: 'Words',
    fullArabic: 'كِتَابٌ - قَلَمٌ - مَدْرَسَةٌ - أُسْتَاذٌ - طَالِبٌ - بَيْتٌ - مَسْجِدٌ - مَطَارٌ',
    fullHarakat: 'كِتَابٌ - قَلَمٌ - مَدْرَسَةٌ - أُسْتَاذٌ - طَالِبٌ - بَيْتٌ - مَسْجِدٌ - مَطَارٌ',
    translationId: 'Buku - Pena - Sekolah - Guru - Siswa - Rumah - Masjid - Bandara.',
    words: [
      { ar: 'كِتَابٌ', id: 'Buku', root: 'ك-ت-ب', type: 'Isim (Kata Benda)' },
      { ar: 'قَلَمٌ', id: 'Pena / Pulpen', root: 'ق-ل-م', type: 'Isim (Kata Benda)' },
      { ar: 'مَدْرَسَةٌ', id: 'Sekolah', root: 'د-ر-س', type: 'Isim (Kata Benda)' },
      { ar: 'طَالِبٌ', id: 'Siswa / Penuntut Ilmu', root: 'ط-ل-ب', type: 'Isim (Kata Benda)' }
    ],
    comprehensionQuestions: [
      {
        id: 'q-w-1',
        question: 'Apa arti dari kata "طَالِبٌ"?',
        options: ['Guru', 'Siswa / Penuntut Ilmu', 'Penjual', 'Dokter'],
        answerIndex: 1,
        explanation: 'Kata "طَالِبٌ" berasal dari isim fa’il root (ط-ل-ب) yang berarti pencari ilmu / siswa.'
      }
    ]
  },
  {
    id: 'read-sentences',
    title: 'Pengenalan Kalimat Interaktif (Sentences)',
    level: 'A1 Beginner',
    cefrLevel: 'A1 Beginner',
    category: 'Sentences',
    fullArabic: 'ذَهَبَ أَحْمَدُ إِلَى السُّوقِ صَبَاحًا.',
    fullHarakat: 'ذَهَبَ أَحْمَدُ إِلَى السُّوقِ صَبَاحًا.',
    translationId: 'Ahmad pergi ke pasar di pagi hari.',
    words: [
      {
        ar: 'ذَهَبَ',
        id: 'Dia (Laki-laki) pergi',
        meaning: 'Dia (Laki-laki) pergi',
        root: 'ذهب',
        type: "Fi'il (Kata Kerja)",
        grammar: 'Past tense (Fi\'il Madhi 3rd Person)',
        pronunciation: 'ذَهَبَ (Dzahaba)',
        notes: 'Kata kerja bentuk lampau untuk subjek laki-laki tunggal (Huwa)'
      },
      {
        ar: 'أَحْمَدُ',
        id: 'Ahmad',
        meaning: 'Ahmad (Nama Orang)',
        root: 'ح-م-د',
        type: 'Isim (Kata Benda)',
        grammar: 'Subject (Fa\'il Marfu\' with Dhommah)',
        pronunciation: 'أَحْمَدُ (Aḥmadu)',
        notes: 'Subjek pelaku perbuatan (Fa’il)'
      },
      {
        ar: 'إِلَى',
        id: 'Ke / Kepada',
        meaning: 'Ke / Kepada',
        type: 'Huruf (Kata Hubung)',
        grammar: 'Preposition (Harf Jar)',
        pronunciation: 'إِلَى (Ilā)',
        notes: 'Mengkasrahkan kata benda setelahnya'
      },
      {
        ar: 'السُّوقِ',
        id: 'Pasar',
        meaning: 'Pasar',
        root: 'س-و-ق',
        type: 'Isim (Kata Benda)',
        grammar: 'Noun (Isim Majrur with Kasrah)',
        pronunciation: 'السُّوقِ (As-Sūqi)',
        notes: 'Kata benda ma’rifah (menggunakan Alif Lam)'
      },
      {
        ar: 'صَبَاحًا',
        id: 'Di pagi hari',
        meaning: 'Di pagi hari',
        root: 'ص-ب-ح',
        type: 'Isim (Kata Benda)',
        grammar: 'Time Adverb (Zharaf Zaman Manshub)',
        pronunciation: 'صَبَاحًا (Ṣabāḥan)',
        notes: 'Keterangan waktu pagi hari dengan Tanwin Fathah'
      }
    ],
    comprehensionQuestions: [
      {
        id: 'q-sen-1',
        question: 'أَيْنَ ذَهَبَ أَحْمَدُ؟ (Ke manakah Ahmad pergi?)',
        options: [
          'A. الْمَدْرَسَة (Sekolah)',
          'B. السُّوق (Pasar)',
          'C. الْفُنْدُق (Hotel)',
          'D. الْمَطَار (Bandara)'
        ],
        answerIndex: 1,
        explanation: 'Jawaban yang benar adalah B. السُّوق (Pasar). Berdasarkan kalimat "ذَهَبَ أَحْمَدُ إِلَى السُّوقِ صَبَاحًا", Ahmad pergi ke pasar (السُّوق) di pagi hari.'
      }
    ]
  },
  {
    id: 'read-daily-conv',
    title: 'Percakapan Sehari-hari (Daily Conversations)',
    level: 'A1 Beginner',
    cefrLevel: 'A1 Beginner',
    category: 'Daily conversations',
    fullArabic: 'أَحْمَد: السَّلَامُ عَلَيْكُمْ. خَالِد: وَعَلَيْكُمُ السَّلَامُ. كَيْفَ حَالُكَ؟ أَحْمَد: بِخَيْرٍ وَالْحَمْدُ لِلَّهِ. مِنْ أَيْنَ أَنْتَ؟ خَالِد: أَنَا مِنْ إِنْدُونِيسِيَا.',
    fullHarakat: 'أَحْمَد: السَّلَامُ عَلَيْكُمْ. خَالِد: وَعَلَيْكُمُ السَّلَامُ. كَيْفَ حَالُكَ؟ أَحْمَد: بِخَيْرٍ وَالْحَمْدُ لِلَّهِ. مِنْ أَيْنَ أَنْتَ؟ خَالِد: أَنَا مِنْ إِنْدُونِيسِيَا.',
    translationId: 'Ahmad: Assalamu alaikum. Khalid: Wa alaikumsalam. Bagaimana kabarmu? Ahmad: Baik alhamdulillah. Dari mana asalmu? Khalid: Saya dari Indonesia.',
    words: [
      { ar: 'كَيْفَ', id: 'Bagaimana', type: 'Huruf (Kata Hubung)' },
      { ar: 'حَالُكَ', id: 'Kabarmu', root: 'ح-و-ل', type: 'Isim (Kata Benda)' },
      { ar: 'بِخَيْرٍ', id: 'Baik-baik saja', root: 'خ-ي-ر', type: 'Isim (Kata Benda)' },
      { ar: 'إِنْدُونِيسِيَا', id: 'Indonesia', type: 'Isim (Kata Benda)' }
    ],
    comprehensionQuestions: [
      {
        id: 'q-dc-1',
        question: 'Dari manakah asal Khalid dalam percakapan?',
        options: ['Arab Saudi', 'Indonesia', 'Mesir', 'Malaysia'],
        answerIndex: 1,
        explanation: 'Khalid menjawab: "أَنَا مِنْ إِنْدُونِيسِيَا" (Saya dari Indonesia).'
      }
    ]
  },
  {
    id: 'read-dialogues',
    title: 'Percakapan Di Bandara & Hotel (Dialogues)',
    level: 'A2 Elementary',
    cefrLevel: 'A2 Elementary',
    category: 'Dialogues',
    fullArabic: 'الْمُوَظَّف: أَهْلًا وَسَهْلًا! أَيْنَ جَوَازُ السَّفَرِ؟ الْمُسَافِر: هَذَا هُوَ جَوَازُ السَّفَرِ. الْمُوَظَّف: أَيْنَ سَتَقِيمُ؟ الْمُسَافِر: سَأَقِيمُ فِي فُنْدُقِ مَكَّةَ.',
    fullHarakat: 'الْمُوَظَّف: أَهْلًا وَسَهْلًا! أَيْنَ جَوَازُ السَّفَرِ؟ الْمُسَافِر: هَذَا هُوَ جَوَازُ السَّفَرِ. الْمُوَظَّف: أَيْنَ سَتَقِيمُ؟ الْمُسَافِر: سَأَقِيمُ فِي فُنْدُقِ مَكَّةَ.',
    translationId: 'Petugas: Selamat datang! Di mana paspor Anda? Penumpang: Ini dia paspor saya. Petugas: Di mana Anda akan menginap? Penumpang: Saya akan menginap di hotel Makkah.',
    words: [
      { ar: 'جَوَازُ', id: 'Paspor / Izin', root: 'ج-و-ز', type: 'Isim (Kata Benda)' },
      { ar: 'السَّفَرِ', id: 'Perjalanan', root: 'س-ف-ر', type: 'Isim (Kata Benda)' },
      { ar: 'سَتَقِيمُ', id: 'Akan tinggal / Menginap', root: 'ق-و-م', type: "Fi'il (Kata Kerja)" },
      { ar: 'فُنْدُقِ', id: 'Hotel', root: 'ف-ن-د-ق', type: 'Isim (Kata Benda)' }
    ],
    comprehensionQuestions: [
      {
        id: 'q-dial-1',
        question: 'Di manakah penumpang akan menginap?',
        options: ['Di Bandara', 'Di Hotel Makkah', 'Di Rumah Duta Besar', 'Di Jeddah'],
        answerIndex: 1,
        explanation: 'Penumpang menjawab: "سَأَقِيمُ فِي فُنْدُقِ مَكَّةَ" (Saya akan menginap di hotel Makkah).'
      }
    ]
  },
  {
    id: 'read-stories',
    title: 'Kisah Perjalanan Menuntut Ilmu (Stories)',
    level: 'B1 Intermediate',
    cefrLevel: 'B1 Intermediate',
    category: 'Stories',
    fullArabic: 'سَافَرَ أَحْمَدُ إِلَى الْمَدِينَةِ الْمُنَوَّرَةِ لِطَلَبِ الْعِلْمِ. هُوَ يَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ فِي الْجَامِعَةِ بِشَغَفٍ وَاجْتِهَادٍ. كَانَ يَحْلُمُ بِذَلِكَ مُنْذُ صِغَرِهِ.',
    fullHarakat: 'سَافَرَ أَحْمَدُ إِلَى الْمَدِينَةِ الْمُنَوَّرَةِ لِطَلَبِ الْعِلْمِ. هُوَ يَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ فِي الْجَامِعَةِ بِشَغَفٍ وَاجْتِهَادٍ. كَانَ يَحْلُمُ بِذَلِكَ مُنْذُ صِغَرِهِ.',
    translationId: 'Ahmad bepergian ke Madinah Al-Munawwarah untuk menuntut ilmu. Dia belajar bahasa Arab di universitas dengan penuh semangat dan kesungguhan. Dia telah memimpikan hal itu sejak kecil.',
    words: [
      { ar: 'سَافَرَ', id: 'Bepergian', root: 'س-ف-ر', type: "Fi'il (Kata Kerja)" },
      { ar: 'بِشَغَفٍ', id: 'Penuh antusias/semangat', root: 'ش-غ-ف', type: 'Isim (Kata Benda)' },
      { ar: 'يَحْلُمُ', id: 'Bermimpi / Bercita-cita', root: 'ح-ل-م', type: "Fi'il (Kata Kerja)" },
      { ar: 'صِغَرِهِ', id: 'Masa kecilnya', root: 'ص-غ-ر', type: 'Isim (Kata Benda)' }
    ],
    comprehensionQuestions: [
      {
        id: 'q-st-1',
        question: 'Sejak kapankah Ahmad memimpikan belajar di Madinah?',
        options: ['Sejak kemarin', 'Sejak masa kecilnya', 'Sejak lulus SMA', 'Sejak bulan lalu'],
        answerIndex: 1,
        explanation: 'Kalimat terakhir menyebutkan "مُنْذُ صِغَرِهِ" (sejak masa kecilnya).'
      }
    ]
  },
  {
    id: 'read-articles',
    title: 'Artikel: Keindahan Seni Kaligrafi Arab (Articles)',
    level: 'B2 Upper Intermediate',
    cefrLevel: 'B2 Upper Intermediate',
    category: 'Articles',
    fullArabic: 'تُعْتَبَرُ الْخُطُوطُ الْعَرَبِيَّةُ فَنًّا إِسْلَامِيًّا عَرِيقًا يَعْكِسُ جَمَالَ اللُّغَةِ وَعَظَمَتَهَا. يُعَدُّ خَطُّ النَّسْخِ وَالثُّلُثِ مِنْ أَبْرَزِ الْأَنْوَاعِ الْمُسْتَخْدَمَةِ فِي كِتَابَةِ الْمَصَاحِفِ.',
    fullHarakat: 'تُعْتَبَرُ الْخُطُوطُ الْعَرَبِيَّةُ فَنًّا إِسْلَامِيًّا عَرِيقًا يَعْكِسُ جَمَالَ اللُّغَةِ وَعَظَمَتَهَا. يُعَدُّ خَطُّ النَّسْخِ وَالثُّلُثِ مِنْ أَبْرَزِ الْأَنْوَاعِ الْمُسْتَخْدَمَةِ فِي كِتَابَةِ الْمَصَاحِفِ.',
    translationId: 'Kaligrafi Arab dianggap sebagai seni Islam bernilai tinggi yang mencerminkan keindahan dan keagungan bahasa. Khat Naskhi dan Thuluth termasuk jenis paling menonjol yang digunakan dalam penulisan Mushaf.',
    words: [
      { ar: 'الْخُطُوطُ', id: 'Garis / Kaligrafi', root: 'خ-ط-ط', type: 'Isim (Kata Benda)' },
      { ar: 'عَرِيقًا', id: 'Bernilai tinggi / Berakar kuat', root: 'ع-ر-ق', type: 'Isim (Kata Benda)' },
      { ar: 'يَعْكِسُ', id: 'Mencerminkan', root: 'ع-ك-س', type: "Fi'il (Kata Kerja)" },
      { ar: 'الْمَصَاحِفِ', id: 'Mushaf-mushaf Al-Quran', root: 'ص-ح-ف', type: 'Isim (Kata Benda)' }
    ],
    comprehensionQuestions: [
      {
        id: 'q-art-1',
        question: 'Gaya kaligrafi apakah yang paling menonjol digunakan dalam penulisan Mushaf Al-Quran?',
        options: ['Khat Riq’ah', 'Khat Naskhi dan Thuluth', 'Khat Kufi Murabba’', 'Khat Diwani'],
        answerIndex: 1,
        explanation: 'Teks menyebutkan "يُعَدُّ خَطُّ النَّسْخِ وَالثُّلُثِ مِنْ أَبْرَزِ الْأَنْوَاعِ الْمُسْتَخْدَمَةِ فِي كِتَابَةِ الْمَصَاحِفِ".'
      }
    ]
  },
  {
    id: 'read-news',
    title: 'Teks Berita: Perkembangan Teknologi AI Timur Tengah (News-style text)',
    level: 'C1 Advanced',
    cefrLevel: 'C1 Advanced',
    category: 'News-style text',
    fullArabic: 'أَعْلَنَتِ الشَّرِكَاتُ التِّقَنِيَّةُ فِي الشَّرْقِ الأَوْسَطِ عَنْ إِطْلَاقِ نَمَاذِجَ ذَكَاءٍ اصْطِنَاعِيٍّ مُتَطَوِّرَةٍ تَدْعَمُ اللُّغَةَ الْعَرَبِيَّةَ الْفُصْحَى بِدِقَّةٍ عَالِيَةٍ لِتَعْزِيزِ الِابْتِكَارِ.',
    fullHarakat: 'أَعْلَنَتِ الشَّرِكَاتُ التِّقَنِيَّةُ فِي الشَّرْقِ الأَوْسَطِ عَنْ إِطْلَاقِ نَمَاذِجَ ذَكَاءٍ اصْطِنَاعِيٍّ مُتَطَوِّرَةٍ تَدْعَمُ اللُّغَةَ الْعَرَبِيَّةَ الْفُصْحَى بِدِقَّةٍ عَالِيَةٍ لِتَعْزِيزِ الِابْتِكَارِ.',
    translationId: 'Perusahaan teknologi di Timur Tengah mengumumkan peluncuran model kecerdasan buatan (AI) canggih yang mendukung bahasa Arab Fusha dengan akurasi tinggi guna memperkuat inovasi.',
    words: [
      { ar: 'أَعْلَنَتِ', id: 'Mengumumkan', root: 'ع-ل-ن', type: "Fi'il (Kata Kerja)" },
      { ar: 'الذَّكَاءِ', id: 'Kecerdasan', root: 'ذ-ك-و', type: 'Isim (Kata Benda)' },
      { ar: 'الِاصْطِنَاعِيِّ', id: 'Buatan (Artificial)', root: 'ص-ن-ع', type: 'Isim (Kata Benda)' },
      { ar: 'لِتَعْزِيزِ', id: 'Untuk memperkuat', root: 'ع-ز-ز', type: 'Isim (Kata Benda)' }
    ],
    comprehensionQuestions: [
      {
        id: 'q-news-1',
        question: 'Tujuan utama dari peluncuran model AI bahasa Arab Fusha dalam berita tersebut adalah:',
        options: ['Memperkuat inovasi (تعزيز الابتكار)', 'Mengurangi biaya', 'Ekspor minyak', 'Menutup pasar'],
        answerIndex: 0,
        explanation: 'Kalimat penutup berita menyatakan "لِتَعْزِيزِ الِابْتِكَارِ" (untuk memperkuat inovasi).'
      }
    ]
  }
];

export const WRITING_LESSONS: WritingLesson[] = [
  {
    id: 'write-1',
    title: 'Latihan Huruf Sambung "Ain" & "Ghoin"',
    category: 'Huruf Hijaiyah',
    targetArabic: 'عَلِمَ الْعَالِمُ',
    translation: 'Orang berilmu itu tahu',
    grammarTip: 'Huruf Ain (ع) di awal kata ditulis dengan kepala terbuka (عـ), sedangkan di tengah kata tertutup rapat (ـعـ).'
  },
  {
    id: 'write-2',
    title: 'Kalimat Jumlah Ismiyyah',
    category: 'Kalimat Fusha',
    targetArabic: 'الْعِلْمُ نُورٌ وَالْجَهْلُ ظَلَامٌ',
    translation: 'Ilmu adalah cahaya dan kebodohan adalah kegelapan',
    grammarTip: 'Struktur MUBTADA + KHABAR. Mubtada memakai Alif Lam (الْعِلْمُ), Khabar bermayoritas Nakirah bertanwin (نُورٌ).'
  },
  {
    id: 'write-3',
    title: 'Kaligrafi Khat Naskhi Sederhana',
    category: 'Kaligrafi Naskhi',
    targetArabic: 'صَبْرٌ جَمِيلٌ',
    translation: 'Kesan kesabaran yang indah',
    grammarTip: 'Perhatikan lekukan huruf Shod (ص) dan Bii (ب) yang seimbang dalam penulisan gaya Naskhi.'
  }
];

export const SPEAKING_LESSONS: SpeakingLesson[] = [
  {
    id: 'spk-1',
    title: 'Makhraj Huruf "ع" (Ain) vs "أ" (Alif)',
    category: 'Makhraj Huruf',
    arabicPhrase: 'عَلِيٌّ يَعْلَمُ الْعَرَبِيَّةَ',
    phonetic: "Aliyyun ya'lamul 'arabiyyah",
    indonesianMeaning: 'Ali mengetahui bahasa Arab',
    targetMakhrajChars: [
      { char: 'ع', name: 'Ain', position: 'Wasaat Al-Halq (Tengah Tenggorokan)' },
      { char: 'أ', name: 'Hamzah', position: 'Aqsul Halq (Pangkal Tenggorokan)' }
    ]
  },
  {
    id: 'spk-2',
    title: 'Sapaan & Ungkapan Keramahan',
    category: 'Sapaan & Perkenalan',
    arabicPhrase: 'أَهْلًا وَسَهْلًا، شَرَّفْتَنَا بِزِيَارَتِكَ',
    phonetic: "Ahlan wa sahlan, sharraftana biziyaratik",
    indonesianMeaning: 'Selamat datang, Anda telah memuliakan kami dengan kunjungan Anda',
    targetMakhrajChars: [
      { char: 'ش', name: 'Syin', position: 'Wasaat Al-Lisan (Tengah Lidah)' },
      { char: 'ر', name: 'Ro', position: 'Taraf Al-Lisan (Ujung Lidah)' }
    ]
  },
  {
    id: 'spk-3',
    title: 'Makhraj Huruf "ض" (Dhad) & "ظ" (Zho)',
    category: 'Makhraj Huruf',
    arabicPhrase: 'الرَّجُلُ الصَّالِحُ حَافِظٌ عَلَى الصَّلَاةِ',
    phonetic: "Ar-rajulus shalihu hafizhun 'alas shalah",
    indonesianMeaning: 'Pria yang saleh itu selalu menjaga shalatnya',
    targetMakhrajChars: [
      { char: 'ض', name: 'Dhad', position: 'Tepi Lidah bertemu Geraham Atas' },
      { char: 'ظ', name: 'Zho', position: 'Ujung Lidah bertemu Ujung Gigi Seri Atas' }
    ]
  }
];

export const SCENARIOS: ConversationScenario[] = [
  {
    id: 'scen-airport',
    title: '✈️ Bandara & Imigrasi (Airport)',
    iconName: 'Plane',
    description: 'Pemeriksaan paspor, visa, bagasi & informasi penerbangan di Bandara Jeddah/Riyadh.',
    locationName: 'Bandara King Abdulaziz Jiddah',
    avatarRole: 'Petugas Imigrasi Bandara',
    initialArabicMessage: 'مَرْحَبًا! جَوَازَ السَّفَرِ وَالتَّأْشِيرَةَ مِنْ فَضْلِكَ. مَا هُوَ غَرَضُ زِيَارَتِكَ؟',
    initialIndonesianTranslation: 'Selamat datang! Paspor dan visa tolong. Apa tujuan kunjungan Anda?',
    initialPhonetic: 'Marhaban! Jawazas safari wat ta’shirata min fadhlik. Ma huwa gharadhu ziyaratik?',
    suggestedPhrases: [
      { ar: 'غَرَضُ الزِّيَارَةِ هُوَ لِأَدَاءِ الْعُمْرَةِ', id: 'Tujuan kunjungan adalah ibadah umrah', phonetic: 'Gharadhuz ziyarati huwa li adail umrah' },
      { ar: 'هَذَا هُوَ جَوَازُ سَفَرِي وَتَذْكِرَتِي', id: 'Ini paspor dan tiket perjalanan saya', phonetic: 'Haza huwa jawazu safari wa tazkirati' }
    ]
  },
  {
    id: 'scen-hotel',
    title: '🏨 Hotel & Penginapan (Hotel)',
    iconName: 'Compass',
    description: 'Proses check-in, pemesanan kamar, meminta kuintansi & fasilitas hotel Makkah/Madinah.',
    locationName: 'Hotel Makkah Al-Mukarramah',
    avatarRole: 'Resepsionis Hotel Arab',
    initialArabicMessage: 'أَهْلًا وَسَهْلًا بِكَ فِي الْفُنْدُقِ! هَلْ لَدَيْكَ حَجْزٌ مُسْبَقٌ؟',
    initialIndonesianTranslation: 'Selamat datang di hotel! Apakah Anda memiliki reservasi sebelumnya?',
    initialPhonetic: 'Ahlan wa sahlan bika fil funduq! Hal ladaika hajzun musbaq?',
    suggestedPhrases: [
      { ar: 'نَعَمْ، لَدَيَّ حَجْزٌ بِاسْمِ أَحْمَدَ', id: 'Ya, saya punya reservasi atas nama Ahmad', phonetic: 'Na\'am, ladaayya hajzun bismi Ahmad' },
      { ar: 'أُرِيدُ غُرْفَةً مُطِلَّةً عَلَى الْحَرَمِ', id: 'Saya ingin kamar yang menghadap ke Haram', phonetic: 'Uridu ghurfatan muthillatan \'alal haram' }
    ]
  },
  {
    id: 'scen-cafe',
    title: '🍽️ Restoran & Kuliner Arab (Restaurant)',
    iconName: 'Coffee',
    description: 'Memesan Qahwah Arabia, Nasi Mandhi/Kabsa, dan meminta nota pembayaran.',
    locationName: 'Restoran Arab Tradisional',
    avatarRole: 'Pelayan Restoran Arab',
    initialArabicMessage: 'مَسَاءُ الْخَيْرِ! مَاذَا تُحِبُّ أَنْ تَطْلُبَ الْيَوْمَ مِنَ الْمَأْكُولَاتِ وَالْمَشْرُوبَاتِ؟',
    initialIndonesianTranslation: 'Selamat sore! Apa yang ingin Anda pesan hari ini dari makanan dan minuman?',
    initialPhonetic: "Masa'ul khair! Maaza tuhibbu an tatluba al-yauma minal ma'kulati wal mashrubat?",
    suggestedPhrases: [
      { ar: 'أُرِيدُ قَهْوَةً عَرَبِيَّةً مَعَ التَّمْرِ', id: 'Saya ingin kopi Arab dengan kurma', phonetic: 'Uridu qahwatan arabiyyatan ma’at tamr' },
      { ar: 'أَعْطِنِي وَجْبَةَ أَرُزِّ الْمَنْدِي مَعَ الدَّجَاجِ', id: 'Tolong beri saya porsi nasi mandhi dengan ayam', phonetic: "A'tini wajbata aruzzil mandi ma'ad dajaj" }
    ]
  },
  {
    id: 'scen-souq',
    title: '🛒 Belanja di Souq (Shopping)',
    iconName: 'ShoppingBag',
    description: 'Tawar-menawar buah kurma, minyak wangi ud, kain & oleh-oleh khas Timur Tengah.',
    locationName: 'Souq Al-Balad, Jeddah',
    avatarRole: 'Pedagang Arab Khas Souq',
    initialArabicMessage: 'أَهْلًا يَا حَبِيبِي! أَيَّ خِدْمَةٍ؟ عِنْدَنَا أَفْضَلُ أَنَّوَاعِ التَّمْرِ وَالْعُودِ.',
    initialIndonesianTranslation: 'Selamat datang saudaraku! Ada yang bisa dibantu? Kami memiliki kurma dan minyak gaharu terbaik.',
    initialPhonetic: 'Ahlan ya habibi! Ayya khidmah? Indana afdhalu anwa’it tamri wal ud.',
    suggestedPhrases: [
      { ar: 'بِمَ هَذَا التَّمْرُ العَجْوَةُ؟', id: 'Berapa harga kurma ajwa ini?', phonetic: 'Bima hazat tamrul ajwah?' },
      { ar: 'هَلْ هُنَاكَ خَصْمٌ لِلْحُجَّاجِ؟', id: 'Apakah ada diskon untuk jamaah haji/umrah?', phonetic: 'Hal hunaka khashmun lil hujjaj?' }
    ]
  },
  {
    id: 'scen-taxi',
    title: '🚕 Taksi & Transportasi (Taxi)',
    iconName: 'Compass',
    description: 'Menentukan tujuan ke Masjidil Haram, negosiasi ongkos taksi & rute perjalanan.',
    locationName: 'Kota Madinah Al-Munawwarah',
    avatarRole: 'Sopir Taksi Madinah',
    initialArabicMessage: 'أَهْلًا يَا أُخَيَّ! إِلَى أَيْنَ تُرِيدُ أَنْ نَذْهَبَ الْآنَ؟',
    initialIndonesianTranslation: 'Selamat datang saudarau! Ke mana kita akan pergi sekarang?',
    initialPhonetic: 'Ahlan ya ukhayya! Ila ayna turidu an nazhaba al-aan?',
    suggestedPhrases: [
      { ar: 'إِلَى الْمَسْجِدِ النَّبَوِيِّ مِنْ فَضْلِكَ', id: 'Ke Masjid Nabawi tolong', phonetic: 'Ilal masjidin nabawiyyi min fadhlika' },
      { ar: 'كَمِ الأُجْرَةُ إِلَى هَذَا المَكَانِ؟', id: 'Berapa ongkos ke tempat ini?', phonetic: 'Kamil ujratu ila hazal makan?' }
    ]
  },
  {
    id: 'scen-hospital',
    title: '🏥 Rumah Sakit & Kesehatan (Hospital)',
    iconName: 'Compass',
    description: 'Konsultasi dokter, menyampaikan gejala sakit & membeli obat di apotek.',
    locationName: 'Rumah Sakit King Faisal',
    avatarRole: 'Dokter / Petugas Medis Arab',
    initialArabicMessage: 'شَفَاكَ اللهُ! مِمَّا تَشْتَكِي الْيَوْمَ؟ مَا هِيَ الأَعْرَاضُ؟',
    initialIndonesianTranslation: 'Semoga Allah menyembuhkanmu! Apa yang kamu keluhkan hari ini? Apa gejalanya?',
    initialPhonetic: 'Syafakallah! Mimma tasytaki al-yaum? Ma hiyal a\'radh?',
    suggestedPhrases: [
      { ar: 'أَشْعُرُ بِأَلَمٍ فِي الرَّأْسِ وَحُمَّى', id: 'Saya merasa sakit kepala dan demam', phonetic: 'Asy\'uru bi alamin fir ra\'si wa humma' },
      { ar: 'أَحْتَاجُ إِلَى دَوَاءِ لِلسُّعَالِ', id: 'Saya butuh obat untuk batuk', phonetic: 'Ahtaju ila dawain lis su\'al' }
    ]
  },
  {
    id: 'scen-university',
    title: '🏫 Universitas & Sekolah (University)',
    iconName: 'Compass',
    description: 'Percakapan akademis, jadwal kuliah, perpustakaan & diskusi antar mahasiswa.',
    locationName: 'Universitas Islam Madinah',
    avatarRole: 'Dosen / Mahasiswa Arab',
    initialArabicMessage: 'أَهْلًا بِكَ فِي الْجَامِعَةِ! فِي أَيِّ كُلِّيَّةٍ تَدْرُسُ؟',
    initialIndonesianTranslation: 'Selamat datang di universitas! Di fakultas mana Anda belajar?',
    initialPhonetic: 'Ahlan bika fil jami\'ah! Fii ayyi kulliyyatin tadrus?',
    suggestedPhrases: [
      { ar: 'أَدْرُسُ فِي كُلِّيَّةِ اللُّغَةِ الْعَرَبِيَّةِ', id: 'Saya belajar di Fakultas Bahasa Arab', phonetic: 'Adrusu fii kulliyyatil lughatil \'arabiyyah' },
      { ar: 'أَيْنَ تَقَعُ الْمَكْتَبَةُ الْمَرْكَزِيَّةُ؟', id: 'Di mana letak perpustakaan pusat?', phonetic: 'Ayna taqa\'ul maktabatul markaziyyah?' }
    ]
  },
  {
    id: 'scen-job',
    title: '💼 Wawancara Kerja (Job Interview)',
    iconName: 'Compass',
    description: 'Simulasi wawancara kerja, perkenalan kualifikasi, pengalaman & negosiasi.',
    locationName: 'Kantor Perusahaan Riyadh',
    avatarRole: 'Manajer HRD Perusahaan Arab',
    initialArabicMessage: 'مَرْحَبًا بِكَ فِي المُقَابَلَةِ! عَرِّفْنَا بِنَفْسِكَ وَبِخِبْرَتِكَ السَّابِقَةِ.',
    initialIndonesianTranslation: 'Selamat datang di wawancara! Perkenalkan diri Anda dan pengalaman sebelumnya.',
    initialPhonetic: 'Marhaban bika fil muqabalah! \'Arrifna binafsika wa bikhibratikas sabiqah.',
    suggestedPhrases: [
      { ar: 'اسْمِي أَحْمَدُ وَلَدَيَّ خِبْرَةٌ فِي المَبِيعَاتِ', id: 'Nama saya Ahmad dan punya pengalaman sales', phonetic: 'Ismi Ahmad wa ladayya khibratun fil mabai\'at' },
      { ar: 'أَتَحَدَّثُ اللُّغَةَ الإِنْجِلِيزِيَّةَ وَالْعَرَبِيَّةَ', id: 'Saya berbicara B. Inggris dan B. Arab', phonetic: 'Atahaddatsul lughatal injiliziyyata wal \'arabiyyah' }
    ]
  },
  {
    id: 'scen-meet',
    title: '👋 Perkenalan & Bertemu Orang (Meeting People)',
    iconName: 'Compass',
    description: 'Menyapa teman baru, menanyakan asal, pekerjaan, hobi & bertukar kontak.',
    locationName: 'Taman / Pertemuan Kasual',
    avatarRole: 'Teman Penutur Asli Arab',
    initialArabicMessage: 'تَشَرَّفْنَا بِالْتِقَائِكَ! اسْمِي فَيْصَلٌ، مِنْ أَيِّ بَلَدٍ أَنْتَ؟',
    initialIndonesianTranslation: 'Senang bertemu denganmu! Namaku Faisal, dari negara mana kamu berasal?',
    initialPhonetic: 'Tasyarrafna biltiqaik! Ismi Faisal, min ayyi baladin ant?',
    suggestedPhrases: [
      { ar: 'أَنَا مِنْ إِندُونِيسِيَا، وَأَنَا سَعِيدٌ بِلِقَائِكَ', id: 'Saya dari Indonesia, senang bertemu denganmu', phonetic: 'Ana min Indunisiya, wa ana sa\'idun biliqaik' },
      { ar: 'مَا هُوَ عَمَلُكَ فِي هَذِهِ الْمَدِينَةِ؟', id: 'Apa pekerjaanmu di kota ini?', phonetic: 'Ma huwa \'amaluka fii hazihil madinah?' }
    ]
  },
  {
    id: 'scen-umrah',
    title: '🕌 Wisata & Umrah Haji (Travel)',
    iconName: 'Compass',
    description: 'Panduan tata cara ibadah Umrah, ziarah Makkah Madinah & tempat bersejarah.',
    locationName: 'Makkah Al-Mukarramah',
    avatarRole: 'Pembimbing / Muthawwif Native Arab',
    initialArabicMessage: 'مَرْحَبًا بِكُمْ فِي مَكَّةَ الْمُكَرَّمَةِ! هَلْ أَنْتُمْ جَاهِزُونَ لِأَدَاءِ مَنَاسِكِ الْعُمْرَةِ؟',
    initialIndonesianTranslation: 'Selamat datang di Makkah Al-Mukarramah! Apakah Anda siap untuk melaksanakan tata cara ibadah Umrah?',
    initialPhonetic: 'Marhaban bikum fii Makkatal Mukarramah! Hal antum jahizuna li adai manasikil umrah?',
    suggestedPhrases: [
      { ar: 'نَعَمْ، أَنَا جَاهِزٌ بِفَضْلِ اللهِ', id: 'Ya, saya siap dengan karunia Allah', phonetic: 'Na’am, ana jahiz bi fadhlillah' },
      { ar: 'كَيْفَ نَبْدَأُ الطَّوَافَ يَا أُسْتَاذُ؟', id: 'Bagaimana kita memulai tawaf wahai Ustadz?', phonetic: 'Kaifa nabda’ut thawafa ya ustadz?' }
    ]
  },
  {
    id: 'scen-daily',
    title: '🏠 Kehidupan Sehari-hari (Daily Life)',
    iconName: 'Compass',
    description: 'Obrolan harian di rumah, aktivitas pagi, memasak & kebiasaan sehari-hari.',
    locationName: 'Rumah / Apartment',
    avatarRole: 'Teman Serumah Native Arab',
    initialArabicMessage: 'صَبَاحُ الْخَيْرِ! مَاذَا سَنَفْعَلُ الْيَوْمَ فِي الْبَيْتِ؟',
    initialIndonesianTranslation: 'Selamat pagi! Apa yang akan kita lakukan hari ini di rumah?',
    initialPhonetic: 'Shabahul khair! Maaza sanaf\'alul yauma fil bait?',
    suggestedPhrases: [
      { ar: 'سَأُعِدُّ طَعَامَ الإِفْطَارِ الْآنَ', id: 'Saya akan menyiapkan makanan sarapan sekarang', phonetic: 'Sa u\'iddu tha\'amal ifthari al-aan' },
      { ar: 'هَلْ نَذْهَبُ إِلَى السُّوبَرْمَارْكِتِ؟', id: 'Apakah kita pergi ke supermarket?', phonetic: 'Hal nazhabu ilas supermarket?' }
    ]
  }
];

export const VALID_LICENSE_KEYS = [
  'ALFA-VIP-2026-9999',
  'LUX-NATIVE-8888',
  'ARABIC-PRO-1234',
  'INDONESIA-ALFASHIH-2026'
];

export const FILL_BLANK_EXERCISES: FillBlankExercise[] = [
  {
    id: 'fb-1',
    sentenceWithBlank: 'ذَهَبَ أَحْمَدُ إِلَى ____ صَبَاحًا.',
    correctWord: 'السُّوقِ',
    options: ['السُّوقِ', 'الْمَدْرَسَةِ', 'الْمَطَارِ', 'الْفُنْدُقِ'],
    translation: 'Ahmad pergi ke pasar di pagi hari.',
    grammarExplanation: 'Kata setelah huruf jar "إِلَى" berkedudukan majrur dengan kasrah (السُّوقِ).'
  },
  {
    id: 'fb-2',
    sentenceWithBlank: 'الْعِلْمُ ____ وَالْجَهْلُ ظَلَامٌ.',
    correctWord: 'نُورٌ',
    options: ['نُورٌ', 'جَمِيلٌ', 'سَرِيعٌ', 'كَبِيرٌ'],
    translation: 'Ilmu adalah cahaya dan kebodohan adalah kegelapan.',
    grammarExplanation: 'Predikat (khabar) untuk mubtada "الْعِلْمُ" menggunakan nakirah bertanwin dhammah (نُورٌ).'
  },
  {
    id: 'fb-3',
    sentenceWithBlank: 'أَنَا أَدْرُسُ اللُّغَةَ ____ فِي الْجَامِعَةِ.',
    correctWord: 'الْعَرَبِيَّةَ',
    options: ['الْعَرَبِيَّةَ', 'الْإِنْجِلِيزِيَّةَ', 'الْإِنْدُونِيسِيَّةَ', 'الْإِسْبَانِيَّةَ'],
    translation: 'Saya belajar bahasa Arab di universitas.',
    grammarExplanation: 'Na\'at / sifat mengikuti man\'ut (اللُّغَةَ) dalam hal alif lam dan harakat fathah.'
  },
  {
    id: 'fb-4',
    sentenceWithBlank: 'هَذَا هُوَ ____ السَّفَرِ.',
    correctWord: 'جَوَازُ',
    options: ['جَوَازُ', 'تَذْكِرَةُ', 'مَطَارُ', 'فُنْدُقُ'],
    translation: 'Ini dia paspor perjalanan.',
    grammarExplanation: 'Mudhaf "جَوَازُ" berpasangan dengan mudhaf ilaih "السَّفَرِ" membentuk frasa idhafah.'
  }
];

export const TRANSLATION_EXERCISES: TranslationExercise[] = [
  {
    id: 'tr-1',
    indonesianPrompt: 'Ahmad pergi ke pasar di pagi hari.',
    targetArabic: 'ذَهَبَ أَحْمَدُ إِلَى السُّوقِ صَبَاحًا.',
    phonetic: 'Zahaba Ahmadu ilas suuqi shabahan.',
    grammarTip: 'Jumlah Fi\'liyyah: Fi\'il (ذَهَبَ) + Fa\'il (أَحْمَدُ) + Jar Majrur + Zharaf Zaman.'
  },
  {
    id: 'tr-2',
    indonesianPrompt: 'Ilmu adalah cahaya dan kebodohan adalah kegelapan.',
    targetArabic: 'الْعِلْمُ نُورٌ وَالْجَهْلُ ظَلَامٌ.',
    phonetic: 'Al-ilmu nurun wal jahlu zhalam.',
    grammarTip: 'Jumlah Ismiyyah dengan pola Mubtada + Khabar berpasangan.'
  },
  {
    id: 'tr-3',
    indonesianPrompt: 'Saya belajar bahasa Arab di universitas.',
    targetArabic: 'أَنَا أَدْرُسُ اللُّغَةَ الْعَرَبِيَّةَ فِي الْجَامِعَةِ.',
    phonetic: 'Ana adrusul lughatal \'arabiyyata fil jami\'ah.',
    grammarTip: 'Fi\'il Mudhari untuk dhamir "Ana" diawali huruf Hamzah (أَدْرُسُ).'
  },
  {
    id: 'tr-4',
    indonesianPrompt: 'Di mana paspor perjalanan Anda?',
    targetArabic: 'أَيْنَ جَوَازُ السَّفَرِ؟',
    phonetic: 'Ayna jawazus safari?',
    grammarTip: 'Isim Istifham "أَيْنَ" diikuti susunan Idhafah (Mudhaf + Mudhaf ilaih).'
  }
];

export const SENTENCE_BUILDING_EXERCISES: SentenceBuildingExercise[] = [
  {
    id: 'sb-1',
    indonesianTranslation: 'Ahmad pergi ke pasar di pagi hari.',
    correctSequence: ['ذَهَبَ', 'أَحْمَدُ', 'إِلَى', 'السُّوقِ', 'صَبَاحًا.'],
    scrambledWords: ['صَبَاحًا.', 'إِلَى', 'ذَهَبَ', 'السُّوقِ', 'أَحْمَدُ'],
    grammarTip: 'Urutan kata: Kata Kerja (ذَهَبَ) → Pelaku (أَحْمَدُ) → Huruf Jar (إِلَى) → Tempat (السُّوقِ) → Waktu (صَبَاحًا).'
  },
  {
    id: 'sb-2',
    indonesianTranslation: 'Ilmu adalah cahaya dan kebodohan adalah kegelapan.',
    correctSequence: ['الْعِلْمُ', 'نُورٌ', 'وَالْجَهْلُ', 'ظَلَامٌ.'],
    scrambledWords: ['نُورٌ', 'الْعِلْمُ', 'ظَلَامٌ.', 'وَالْجَهْلُ'],
    grammarTip: 'Urutan kata: Subjek 1 (الْعِلْمُ) → Predikat 1 (نُورٌ) → Kata Hubung (وَ) + Subjek 2 (الْجَهْلُ) → Predikat 2 (ظَلَامٌ).'
  },
  {
    id: 'sb-3',
    indonesianTranslation: 'Saya belajar bahasa Arab di universitas.',
    correctSequence: ['أَنَا', 'أَدْرُسُ', 'اللُّغَةَ', 'الْعَرَبِيَّةَ', 'فِي', 'الْجَامِعَةِ.'],
    scrambledWords: ['الْعَرَبِيَّةَ', 'أَنَا', 'فِي', 'اللُّغَةَ', 'الْجَامِعَةِ.', 'أَدْرُسُ'],
    grammarTip: 'Urutan kata: Saya (أَنَا) → Belajar (أَدْرُسُ) → Bahasa (اللُّغَةَ) → Arab (الْعَرَبِيَّةَ) → Di (فِي) → Universitas (الْجَامِعَةِ).'
  },
  {
    id: 'sb-4',
    indonesianTranslation: 'Saya akan menginap di hotel Makkah.',
    correctSequence: ['سَأَقِيمُ', 'فِي', 'فُنْدُقِ', 'مَكَّةَ.'],
    scrambledWords: ['فُنْدُقِ', 'سَأَقِيمُ', 'مَكَّةَ.', 'فِي'],
    grammarTip: 'Urutan kata: Akan tinggal (سَأَقِيمُ) → Di (فِي) → Hotel (فُنْدُقِ) → Makkah (مَكَّةَ).'
  }
];

export const FREE_WRITING_PROMPTS: FreeWritingPrompt[] = [
  {
    id: 'fw-1',
    title: 'Deskripsi Kegiatan Pagi Hari',
    description: 'Tuliskan 2-3 kalimat mengenai rutinitas Anda di pagi hari dalam Bahasa Arab fusha.',
    sampleKeywords: ['أَسْتَيْقِظُ', 'أُصَلِّي', 'أَشْرَبُ', 'الْقَهْوَةَ', 'أَذْهَبُ']
  },
  {
    id: 'fw-2',
    title: 'Perkenalan Diri (Ta\'aruf)',
    description: 'Tuliskan nama, asal daerah/negara, hobi, dan cita-cita Anda dalam Bahasa Arab.',
    sampleKeywords: ['اسْمِي', 'أَنَا مِنْ', 'أَعْمَلُ', 'أَدْرُسُ', 'مَرْحَبًا']
  },
  {
    id: 'fw-3',
    title: 'Pesan Singkat untuk Sahabat di Makkah',
    description: 'Tuliskan ucapan selamat dan doa untuk sahabat yang sedang melaksanakan ibadah Umrah.',
    sampleKeywords: ['مَبْرُوكٌ', 'تَقَبَّلَ اللهُ', 'الْعُمْرَةَ', 'الدُّعَاءَ', 'شُكْرًا']
  },
  {
    id: 'fw-4',
    title: 'Topik Bebas (Free Writing)',
    description: 'Tuliskan paragraf bebas sesuai ide kreativitas Anda untuk dilatih dan dievaluasi oleh AI.',
    sampleKeywords: ['اللُّغَةُ الْعَرَبِيَّةُ', 'الْحَيَاةُ', 'السَّفَرُ', 'الْعِلْمُ']
  }
];
