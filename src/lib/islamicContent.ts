import type { IslamicContent } from '@/types';

export const athkar: IslamicContent[] = [
  {
    type: 'dhikr',
    arabic: 'سُبْحَانَ اللَّهِ وَبِحَمْدِهِ',
    transliteration: 'Subhana Allahi wa bihamdih',
    translation: 'Glory be to Allah and praise be to Him',
    source: 'Sahih Muslim',
  },
  {
    type: 'dhikr',
    arabic: 'لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ',
    transliteration: "La ilaha illa Allah, wahdahu la sharika lah",
    translation: 'There is no god but Allah, alone, without partner',
    source: 'Sahih Bukhari',
  },
  {
    type: 'dhikr',
    arabic: 'اللَّهُمَّ صَلِّ عَلَى مُحَمَّدٍ وَعَلَى آلِ مُحَمَّدٍ',
    transliteration: "Allahumma salli 'ala Muhammad wa 'ala ali Muhammad",
    translation: 'O Allah, send blessings upon Muhammad and the family of Muhammad',
    source: 'Agreed Upon',
  },
  {
    type: 'dhikr',
    arabic: 'أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ',
    transliteration: 'Astaghfiru Allaha Al-Azim',
    translation: 'I seek forgiveness from Allah the Magnificent',
    source: 'Hadith',
  },
  {
    type: 'dhikr',
    arabic: 'حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ',
    transliteration: "Hasbiya Allah, la ilaha illa huwa, 'alayhi tawakkaltu",
    translation: 'Allah is sufficient for me; there is no god but He. Upon Him I rely.',
    source: 'Quran 9:129',
  },
];

export const duas: IslamicContent[] = [
  {
    type: 'dua',
    arabic: 'اللَّهُمَّ لَا سَهْلَ إِلَّا مَا جَعَلْتَهُ سَهْلًا',
    transliteration: "Allahumma la sahla illa ma ja'altahu sahla",
    translation: 'O Allah, nothing is easy except what You make easy',
    source: 'Ibn Hibban',
  },
  {
    type: 'dua',
    arabic: 'رَبِّ زِدْنِي عِلْمًا',
    transliteration: 'Rabbi zidni ilma',
    translation: 'My Lord, increase me in knowledge',
    source: 'Quran 20:114',
  },
  {
    type: 'dua',
    arabic: 'اللَّهُمَّ انْفَعْنِي بِمَا عَلَّمْتَنِي وَعَلِّمْنِي مَا يَنْفَعُنِي',
    transliteration: "Allahumma infa'ni bima 'allamtani wa 'allimni ma yanfa'uni",
    translation: 'O Allah, benefit me with what You have taught me, and teach me what will benefit me',
    source: 'Ibn Majah',
  },
  {
    type: 'dua',
    arabic: 'رَبِّ اشْرَحْ لِي صَدْرِي وَيَسِّرْ لِي أَمْرِي',
    transliteration: 'Rabbi ishrah li sadri wa yassir li amri',
    translation: 'My Lord, expand for me my chest and ease for me my task',
    source: 'Quran 20:25-26',
  },
  {
    type: 'dua',
    arabic: 'اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ وَشُكْرِكَ وَحُسْنِ عِبَادَتِكَ',
    transliteration: "Allahumma a'inni 'ala dhikrika wa shukrika wa husni 'ibadatik",
    translation: 'O Allah, help me to remember You, to be grateful to You, and to worship You well',
    source: 'Abu Dawud',
  },
  {
    type: 'dua',
    arabic: 'تَوَكَّلْتُ عَلَى الْحَيِّ الَّذِي لَا يَمُوتُ',
    transliteration: "Tawakkaltu 'ala al-hayyi alladhi la yamut",
    translation: 'I have put my trust in the Ever-Living, Who does not die',
    source: 'Al-Furqan 25:58',
  },
];

export const quranVerses: IslamicContent[] = [
  {
    type: 'quran',
    arabic: 'وَمَن يَتَّقِ اللَّهَ يَجْعَل لَّهُ مَخْرَجًا وَيَرْزُقْهُ مِنْ حَيْثُ لَا يَحْتَسِبُ',
    transliteration: "Wa man yattaqi Allaha yaj'al lahu makhrajan wa yarzuqhu min haythu la yahtasib",
    translation: 'Whoever fears Allah, He will make a way out for him and provide for him from where he does not expect.',
    source: 'Quran 65:2-3',
  },
  {
    type: 'quran',
    arabic: 'فَإِنَّ مَعَ الْعُسْرِ يُسْرًا ۝ إِنَّ مَعَ الْعُسْرِ يُسْرًا',
    transliteration: "Fa inna ma'al 'usri yusra. Inna ma'al 'usri yusra.",
    translation: 'Verily, with hardship comes ease. Verily, with hardship comes ease.',
    source: 'Quran 94:5-6',
  },
  {
    type: 'quran',
    arabic: 'وَلَا تَهِنُوا وَلَا تَحْزَنُوا وَأَنتُمُ الْأَعْلَوْنَ',
    transliteration: 'Wa la tahinu wa la tahzanu wa antumu al-a\'lawna',
    translation: 'Do not weaken and do not grieve, and you will be superior.',
    source: 'Quran 3:139',
  },
  {
    type: 'quran',
    arabic: 'وَمَا تَوْفِيقِي إِلَّا بِاللَّهِ عَلَيْهِ تَوَكَّلْتُ وَإِلَيْهِ أُنِيبُ',
    transliteration: "Wa ma tawfiqi illa billah, 'alayhi tawakkaltu wa ilayhi unib",
    translation: 'My success is only through Allah. Upon Him I have relied, and to Him I turn.',
    source: 'Quran 11:88',
  },
  {
    type: 'quran',
    arabic: 'أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ',
    transliteration: "Ala bidhikrillahi tatma'innu al-qulub",
    translation: 'Verily, in the remembrance of Allah do hearts find rest.',
    source: 'Quran 13:28',
  },
  {
    type: 'quran',
    arabic: 'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ',
    transliteration: "Inna Allaha ma'a al-sabireen",
    translation: 'Indeed, Allah is with the patient.',
    source: 'Quran 2:153',
  },
];

export const hadith: IslamicContent[] = [
  {
    type: 'hadith',
    translation: 'The most beloved deeds to Allah are those done consistently, even if they are small.',
    source: 'Bukhari & Muslim',
  },
  {
    type: 'hadith',
    translation: 'Take advantage of five before five: your youth before old age, your health before illness, your wealth before poverty, your free time before busyness, and your life before death.',
    source: 'Al-Hakim',
  },
  {
    type: 'hadith',
    translation: 'Allah loves that when any of you does a job, he does it with excellence (ihsan).',
    source: 'Al-Bayhaqi',
  },
  {
    type: 'hadith',
    translation: 'Tie your camel, then put your trust in Allah.',
    source: 'Al-Tirmidhi',
  },
  {
    type: 'hadith',
    translation: 'Seeking knowledge is an obligation upon every Muslim.',
    source: 'Ibn Majah',
  },
  {
    type: 'hadith',
    translation: 'Whoever treads a path seeking knowledge, Allah will make his path to Paradise easy.',
    source: 'Muslim',
  },
  {
    type: 'hadith',
    translation: 'The strong believer is better and more beloved to Allah than the weak believer, though both are good.',
    source: 'Muslim',
  },
  {
    type: 'hadith',
    translation: 'Make good use of your health before your sickness, and your life before your death.',
    source: 'Al-Hakim',
  },
];

export const productivityReminders: IslamicContent[] = [
  {
    type: 'dhikr',
    arabic: 'الصَّلَاةُ خَيْرٌ مِنَ النَّوْمِ',
    transliteration: 'Al-Salatu khayrun min al-nawm',
    translation: 'Prayer is better than sleep',
    source: 'Adhan',
  },
  {
    type: 'dhikr',
    translation: 'Begin with bismillah — let every action be for Allah.',
  },
  {
    type: 'dhikr',
    translation: 'Your niyyah (intention) determines the barakah in your work. Renew it.',
  },
  {
    type: 'dhikr',
    translation: 'After difficulty comes ease. Keep going.',
  },
];

export const allContent: IslamicContent[] = [
  ...athkar,
  ...duas,
  ...quranVerses,
  ...hadith,
  ...productivityReminders,
];

export function getRandomContent(type?: IslamicContent['type']): IslamicContent {
  const pool = type ? allContent.filter((c) => c.type === type) : allContent;
  return pool[Math.floor(Math.random() * pool.length)];
}

export function getBreakContent(index: number): IslamicContent {
  return allContent[index % allContent.length];
}

export const prayerArabicNames: Record<string, string> = {
  fajr: 'الفجر',
  sunrise: 'الشروق',
  dhuhr: 'الظهر',
  asr: 'العصر',
  maghrib: 'المغرب',
  isha: 'العشاء',
};
