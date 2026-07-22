import type { NameOfAllah } from '@/types';

/**
 * The 99 Names of Allah (Asma-ul-Husna) with structured daily reflections.
 *
 * Content follows the "Daily Name of Allah" generation spec:
 *   1. The Name (Arabic, transliteration, meaning)
 *   2. A Qur'anic / hadith reference — CITATION ONLY, never fabricated wording,
 *      so the user can look the source up themselves.
 *   3. A short explanation grounded in classical commentary style.
 *   4. Concrete daily-life connections (the core section).
 *   5. One small action for today.
 *   6. A short du'a / dhikr using the name.
 *
 * Ordering follows the well-known Tirmidhi enumeration so the app can cycle
 * through all 99 names systematically (~14 weeks) rather than at random.
 */
export const asmaulHusna: NameOfAllah[] = [
  {
    number: 1,
    arabic: 'الرَّحْمَٰن',
    transliteration: 'Ar-Rahman',
    meaning: 'The Most Compassionate',
    reference: "Qur'an 1:1-3",
    explanation:
      "Ar-Rahman describes a mercy so vast it covers all of creation — believer and disbeliever, human and animal — before anyone has earned it. Classical commentators pair it with Ar-Raheem: Ar-Rahman is the boundless mercy He shows to everyone in this life, while Ar-Raheem is the special mercy reserved for the believers. It is the first thing you say in every rak'ah, before you ask for anything at all.",
    dailyLife: [
      "When you catch yourself thinking you've messed up too many times to come back — the same morning you slept through Fajr again — this name says the door was never a reward for good behaviour; it was open first.",
      "When someone cuts you off in traffic and your instinct is to assume the worst about them, remembering that Allah's default toward all people is mercy makes it a little easier to loosen your grip on the anger.",
    ],
    action:
      "Before your next request in du'a today, pause and say 'Ya Rahman' first — begin by naming the mercy, not the need.",
    dua: {
      arabic: 'يَا رَحْمَٰنُ ارْحَمْنِي بِرَحْمَتِكَ الْوَاسِعَةِ',
      transliteration: "Ya Rahmanu irhamni bi-rahmatika al-wasi'ah",
      translation: 'O Most Compassionate, have mercy on me with Your vast mercy.',
    },
  },
  {
    number: 2,
    arabic: 'الرَّحِيم',
    transliteration: 'Ar-Raheem',
    meaning: 'The Most Merciful',
    reference: "Qur'an 1:1-3",
    explanation:
      "Ar-Raheem is the continuous, acting mercy Allah pours specifically onto those who turn to Him. Where Ar-Rahman is the ocean, Ar-Raheem is the rain that reaches your own field. Scholars note the form of the word implies a mercy that keeps arriving, not a one-time gift.",
    dailyLife: [
      "You finally sit to pray after a long, distracted day and feel like a fraud for only showing up now — Ar-Raheem is the reminder that the mercy waiting for the one who turns back is personal and specific, aimed at you.",
      "A friend forgives you for something small and it lands warmly; let that be a pointer to how much more gently the Most Merciful receives your return.",
    ],
    action:
      "The next time you feel unworthy to make du'a, make it anyway and open with 'Ya Raheem' — mercy is exactly the door for people who feel that way.",
    dua: {
      arabic: 'يَا رَحِيمُ ارْحَمْنِي رَحْمَةً تُغْنِينِي بِهَا عَنْ رَحْمَةِ مَنْ سِوَاكَ',
      transliteration: "Ya Raheemu irhamni rahmatan tughnini biha 'an rahmati man siwak",
      translation: 'O Most Merciful, grant me a mercy that frees me from needing the mercy of anyone but You.',
    },
  },
  {
    number: 3,
    arabic: 'الْمَلِك',
    transliteration: 'Al-Malik',
    meaning: 'The King, The Sovereign',
    reference: "Qur'an 59:23",
    explanation:
      "Al-Malik is the true Owner and Sovereign of everything, whose kingship needs nothing and answers to no one. Every other authority — a manager, a government, a landlord — holds only borrowed, temporary power. Recognising Him as the real King quietly right-sizes every smaller power over your life.",
    dailyLife: [
      "When a boss's approval feels like it controls your whole mood, remembering Al-Malik puts that authority back in proportion — real and worth respecting, but on loan and passing.",
      "When you feel powerless over your circumstances — a decision made about you, not by you — it steadies you to know the ultimate say belongs to the One who is entirely just.",
    ],
    action:
      "The next time you feel small in front of someone's authority today, silently say 'Al-Malik' and remember whose kingdom you're all standing in.",
    dua: {
      arabic: 'يَا مَالِكَ الْمُلْكِ اجْعَلْنِي مِنْ عِبَادِكَ الصَّالِحِينَ',
      transliteration: "Ya Malika al-mulki ij'alni min 'ibadika as-salihin",
      translation: 'O Sovereign of all dominion, make me among Your righteous servants.',
    },
  },
  {
    number: 4,
    arabic: 'الْقُدُّوس',
    transliteration: 'Al-Quddus',
    meaning: 'The Most Holy, The Pure',
    reference: "Qur'an 59:23",
    explanation:
      "Al-Quddus is utterly pure — free of every flaw, limitation, and imperfection our minds could imagine of Him. He is above needing rest, above making mistakes, above the pettiness of created things. The name invites you to stop projecting human smallness onto God.",
    dailyLife: [
      "When you've been let down by people you looked up to and feel a creeping cynicism about everything, Al-Quddus is a place to rest your trust that is genuinely without a flaw.",
      "In a moment of self-disgust over a bad habit, turning toward the Pure One is not about matching His purity but about facing the right direction — toward cleansing rather than shame.",
    ],
    action:
      "After a slip today, say 'Subbuhun Quddus' once and treat it as facing back toward purity rather than sinking into guilt.",
    dua: {
      arabic: 'سُبُّوحٌ قُدُّوسٌ رَبُّ الْمَلَائِكَةِ وَالرُّوحِ',
      transliteration: 'Subbuhun Quddusun Rabbu al-mala\'ikati wa ar-ruh',
      translation: 'Perfect and Most Holy, Lord of the angels and the Spirit.',
    },
  },
  {
    number: 5,
    arabic: 'السَّلَام',
    transliteration: 'As-Salam',
    meaning: 'The Source of Peace, The Flawless',
    reference: "Qur'an 59:23",
    explanation:
      "As-Salam is the Source of all peace and safety, Himself free from every defect and the One who grants security to His creation. Peace is not just something He gives; it is something He is. This is why the greeting between Muslims — salam — is literally invoking one of His names over each other.",
    dailyLife: [
      "When your chest is tight before a hard conversation or a medical result, turning to As-Salam is turning to the actual origin of the calm you're chasing, not a distraction from the fear.",
      "You say 'as-salamu alaykum' a dozen times a day on autopilot — noticing it is His name reshapes the greeting into a small du'a of safety over the person in front of you.",
    ],
    action:
      "Say your next 'as-salamu alaykum' slowly and mean it — you're asking the Source of Peace to place peace over someone.",
    dua: {
      arabic: 'اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ',
      transliteration: 'Allahumma anta as-Salamu wa minka as-salam',
      translation: 'O Allah, You are Peace and from You comes peace.',
    },
  },
  {
    number: 6,
    arabic: 'الْمُؤْمِن',
    transliteration: "Al-Mu'min",
    meaning: 'The Granter of Security, The Faithful',
    reference: "Qur'an 59:23",
    explanation:
      "Al-Mu'min is the One who gives security and who confirms the truth of His messengers and His promises. He is faithful to what He has said — His word can be relied on absolutely. Classical scholars link it to the safety He grants the heart that trusts Him.",
    dailyLife: [
      "When anxiety keeps running worst-case scenarios at 2am, Al-Mu'min is the One whose promise of provision and care is the one guarantee that will not break.",
      "When you feel let down by a broken promise from someone, it eases the sting to lean on the One who has never once failed to keep His word.",
    ],
    action:
      "The next time a worry spirals today, name one promise of Allah you're leaning on and say 'Ya Mu'min' as you do.",
    dua: {
      arabic: 'يَا مُؤْمِنُ آمِنْ رَوْعَاتِي وَاسْتُرْ عَوْرَاتِي',
      transliteration: "Ya Mu'minu amin raw'ati wa astur 'awrati",
      translation: 'O Granter of Security, calm my fears and cover my faults.',
    },
  },
  {
    number: 7,
    arabic: 'الْمُهَيْمِن',
    transliteration: 'Al-Muhaymin',
    meaning: 'The Guardian, The Overseer',
    reference: "Qur'an 59:23",
    explanation:
      "Al-Muhaymin combines watchfulness, protection, and complete control — He oversees every affair and safeguards it. Nothing slips past His attention or falls outside His management. It is a name of both authority and tender guardianship.",
    dailyLife: [
      "When you're responsible for something bigger than you can control — a sick parent, a team at work, a child — Al-Muhaymin is the reminder that the real oversight was never fully on your shoulders.",
      "When you send off a decision into an uncertain future and feel the urge to keep checking on it, you can hand the watching over to the One who never looks away.",
    ],
    action:
      "Pick one thing you're anxiously over-managing today and consciously say 'Ya Muhaymin, You are watching over this' as you step back.",
    dua: {
      arabic: 'يَا مُهَيْمِنُ احْفَظْنِي بِحِفْظِكَ',
      transliteration: 'Ya Muhayminu ihfazni bi-hifzik',
      translation: 'O Guardian, protect me with Your protection.',
    },
  },
  {
    number: 8,
    arabic: 'الْعَزِيز',
    transliteration: 'Al-Aziz',
    meaning: 'The Almighty, The Invincible',
    reference: "Qur'an 59:23",
    explanation:
      "Al-Aziz is might that can never be overcome — honour and strength that no force can dent. The word also carries the sense of something rare and precious. He is mighty, yet He shares a portion of true honour with those who attach themselves to Him.",
    dailyLife: [
      "When you feel humiliated after being talked down to in a meeting, Al-Aziz is the reminder that real honour is granted by Him, not withdrawn by a colleague's tone.",
      "When you're tempted to compromise your values to be accepted by a group, remembering that dignity comes from the Almighty makes the trade look as bad as it actually is.",
    ],
    action:
      "The next time you feel belittled today, silently seek your worth from Al-Aziz instead of from the person's approval.",
    dua: {
      arabic: 'يَا عَزِيزُ أَعِزَّنِي بِطَاعَتِكَ وَلَا تُذِلَّنِي بِمَعْصِيَتِكَ',
      transliteration: "Ya Azizu a'izzani bi-ta'atika wa la tudhillani bi-ma'siyatik",
      translation: 'O Almighty, honour me through obedience to You and do not disgrace me through disobedience.',
    },
  },
  {
    number: 9,
    arabic: 'الْجَبَّار',
    transliteration: 'Al-Jabbar',
    meaning: 'The Compeller, The Restorer',
    reference: "Qur'an 59:23",
    explanation:
      "Al-Jabbar carries two connected meanings: the One whose will is irresistibly carried out, and the One who mends what is broken — the same root as setting a fractured bone. His overwhelming power is also the power to restore. Nothing is too shattered for Him to repair.",
    dailyLife: [
      "When something in your life feels broken beyond fixing — a relationship, your confidence after a failure — Al-Jabbar is the One whose specialty is mending exactly what looks unfixable.",
      "When you feel steamrolled by circumstances you can't change, this name reframes it: the same irresistible power flattening your plans can just as easily set your situation right.",
    ],
    action:
      "Name one broken thing in your life today and ask Al-Jabbar specifically to mend it — the way you'd hand a broken bone to someone who sets bones.",
    dua: {
      arabic: 'يَا جَبَّارُ اجْبُرْ كَسْرِي وَأَصْلِحْ حَالِي',
      transliteration: 'Ya Jabbaru ijbur kasri wa aslih hali',
      translation: 'O Restorer, mend my brokenness and set my affairs right.',
    },
  },
  {
    number: 10,
    arabic: 'الْمُتَكَبِّر',
    transliteration: 'Al-Mutakabbir',
    meaning: 'The Supreme in Greatness',
    reference: "Qur'an 59:23",
    explanation:
      "Al-Mutakabbir is rightfully and perfectly great — greatness that belongs to Him alone by pure entitlement. When a human is arrogant it is a lie, because they are claiming what isn't theirs; when it is His, it is simply the truth. Knowing this name is the cure for the pride that creeps into our own hearts.",
    dailyLife: [
      "When you catch yourself needing to be seen as the smartest in the room, Al-Mutakabbir gently reminds you that true greatness is already taken, and it isn't yours.",
      "When someone belittles you out of arrogance, it helps to remember their claimed superiority is borrowed and hollow — real greatness sits with the One who doesn't need to prove it.",
    ],
    action:
      "The next time you feel the urge to boast or one-up someone today, hold it back and quietly hand that greatness back to its rightful Owner.",
    dua: {
      arabic: 'يَا مُتَكَبِّرُ طَهِّرْ قَلْبِي مِنَ الْكِبْرِ',
      transliteration: 'Ya Mutakabbiru tahhir qalbi min al-kibr',
      translation: 'O Supreme in Greatness, purify my heart from arrogance.',
    },
  },
  {
    number: 11,
    arabic: 'الْخَالِق',
    transliteration: 'Al-Khaliq',
    meaning: 'The Creator',
    reference: "Qur'an 59:24",
    explanation:
      "Al-Khaliq brings things into existence from nothing, measuring out every detail with purpose. He is not only the Creator who began things long ago but the One creating in every moment. Nothing exists by accident under this name.",
    dailyLife: [
      "When you feel like a mistake or an afterthought, Al-Khaliq is the reminder that you were deliberately designed, not randomly assembled — including the parts of yourself you struggle to accept.",
      "Looking at something ordinary — the veins on a leaf, your own hand typing — can shift a flat, grey day into quiet wonder when you remember each detail was chosen.",
    ],
    action:
      "Stop once today and really look at one created thing for ten seconds, then say 'Ya Khaliq' — let the wonder be the dhikr.",
    dua: {
      arabic: 'يَا خَالِقُ أَحْسِنْ خَلْقِي وَخُلُقِي',
      transliteration: 'Ya Khaliqu ahsin khalqi wa khuluqi',
      translation: 'O Creator, make beautiful my form and my character.',
    },
  },
  {
    number: 12,
    arabic: 'الْبَارِئ',
    transliteration: "Al-Bari'",
    meaning: 'The Originator, The Maker',
    reference: "Qur'an 59:24",
    explanation:
      "Al-Bari' is the Maker who brings creation into being flawlessly proportioned and free of contradiction. Where Al-Khaliq emphasises the decree and design, Al-Bari' emphasises the actual bringing-into-existence, distinct and without a prior model. He originates without copying anyone.",
    dailyLife: [
      "When comparison online makes you feel like a lesser copy of other people, Al-Bari' reminds you that you were originated, not duplicated — there was no template you're failing to match.",
      "Facing a blank page or an empty project, it can loosen the fear to remember the One who makes from nothing is the One you're asking for help.",
    ],
    action:
      "Before you start something creative today — a message, a plan, a dish — say 'Bismillah, Ya Bari'' and begin without comparing it to anyone else's.",
    dua: {
      arabic: 'يَا بَارِئُ اهْدِنِي لِمَا خَلَقْتَنِي لَهُ',
      transliteration: 'Ya Bari\'u ihdini lima khalaqtani lah',
      translation: 'O Maker, guide me to that for which You created me.',
    },
  },
  {
    number: 13,
    arabic: 'الْمُصَوِّر',
    transliteration: 'Al-Musawwir',
    meaning: 'The Fashioner of Forms',
    reference: "Qur'an 59:24",
    explanation:
      "Al-Musawwir gives every created thing its distinct shape, features, and character — no two faces, no two fingerprints alike. He is the artist behind the endless variety of forms. This name celebrates that difference itself is intentional.",
    dailyLife: [
      "On a day you dislike your reflection, Al-Musawwir is the reminder that the One who shapes forms chose yours on purpose, features and all.",
      "When someone's oddness or difference irritates you, remembering that the Fashioner deliberately made variety can turn annoyance into a small appreciation.",
    ],
    action:
      "The next time you look in a mirror today, resist the critique and say 'Ya Musawwir' — thank the One who shaped you.",
    dua: {
      arabic: 'يَا مُصَوِّرُ حَسِّنْ صُورَتِي بِحُسْنِ خُلُقِي',
      transliteration: "Ya Musawwiru hassin surati bi-husni khuluqi",
      translation: 'O Fashioner of Forms, beautify my form with beautiful character.',
    },
  },
  {
    number: 14,
    arabic: 'الْغَفَّار',
    transliteration: 'Al-Ghaffar',
    meaning: 'The Ever-Forgiving',
    reference: "Qur'an 71:10",
    explanation:
      "Al-Ghaffar forgives repeatedly and habitually — the intensive form of the word means He does not tire of forgiving no matter how often you return. He also conceals faults, covering what would embarrass you. The name assumes you will keep needing it, and answers that need with an open door.",
    dailyLife: [
      "When you fall into the same sin you swore off last week and feel too ashamed to seek forgiveness again, Al-Ghaffar is precisely the name for the repeat offender — that is what it's built for.",
      "When you're haunted by an old mistake nobody knows about, this name is the reminder that the One who could have exposed you chose to conceal it.",
    ],
    action:
      "Say 'Astaghfirullah' ten times today for one specific thing you keep repeating — without the caveat that you'll probably do it again.",
    dua: {
      arabic: 'يَا غَفَّارُ اغْفِرْ لِي ذَنْبِي كُلَّهُ دِقَّهُ وَجِلَّهُ',
      transliteration: 'Ya Ghaffaru ighfir li dhanbi kullahu diqqahu wa jillah',
      translation: 'O Ever-Forgiving, forgive all my sins, the small of them and the great.',
    },
  },
  {
    number: 15,
    arabic: 'الْقَهَّار',
    transliteration: 'Al-Qahhar',
    meaning: 'The Subduer, The Dominant',
    reference: "Qur'an 39:4",
    explanation:
      "Al-Qahhar has total, irresistible dominance over all things — everything is subdued beneath His will, whether it likes it or not. Even the mightiest tyrants and the most stubborn circumstances are ultimately overpowered by Him. For the oppressed, this is a name of enormous comfort.",
    dailyLife: [
      "When someone with power over you is behaving unjustly and seems untouchable, Al-Qahhar is the reminder that no one is beyond being subdued by Him.",
      "When a craving or a habit feels stronger than your willpower, you can appeal to the One who overpowers all things to overpower this one for you.",
    ],
    action:
      "Name one thing that feels bigger than you today — a fear, a habit, an unjust situation — and ask Al-Qahhar to subdue it.",
    dua: {
      arabic: 'يَا قَهَّارُ اقْهَرْ نَفْسِيَ الْأَمَّارَةَ بِالسُّوءِ',
      transliteration: "Ya Qahharu iqhar nafsiya al-ammarata bi-as-su'",
      translation: 'O Subduer, subdue my soul that urges me toward wrong.',
    },
  },
  {
    number: 16,
    arabic: 'الْوَهَّاب',
    transliteration: 'Al-Wahhab',
    meaning: 'The Bestower',
    reference: "Qur'an 38:9",
    explanation:
      "Al-Wahhab gives freely and continuously, expecting nothing in return — a gift, not a transaction. The intensive form means the giving never stops and never runs low. He gives to those who ask and to those who never think to.",
    dailyLife: [
      "When you're counting what you lack, Al-Wahhab redirects you to the pile of things you never earned and never paid for — eyesight, a working heartbeat, the people who love you.",
      "When you want something you have no 'right' to and feel awkward asking, this name reminds you He gives out of generosity, not because you've qualified.",
    ],
    action:
      "List three things you have today that you never worked for, and thank Al-Wahhab for each by name.",
    dua: {
      arabic: 'رَبَّنَا لَا تُزِغْ قُلُوبَنَا بَعْدَ إِذْ هَدَيْتَنَا وَهَبْ لَنَا مِنْ لَدُنْكَ رَحْمَةً',
      transliteration: 'Rabbana la tuzigh qulubana ba\'da idh hadaytana wa hab lana min ladunka rahmah',
      translation: 'Our Lord, let not our hearts deviate after You have guided us, and bestow upon us mercy from Yourself.',
    },
  },
  {
    number: 17,
    arabic: 'الرَّزَّاق',
    transliteration: 'Ar-Razzaq',
    meaning: 'The Provider',
    reference: "Qur'an 51:58",
    explanation:
      "Ar-Razzaq is the One who provides for every creature — not just wealth and food, but knowledge, companionship, peace of mind, and every sustenance the soul needs. The intensive form means He provides constantly, for all, forever. Your rizq is guaranteed; your job is to seek it honestly, not to secure it by anxiety.",
    dailyLife: [
      "When money worries wake you before your alarm, Ar-Razzaq is the reminder that the same One who kept you fed every day so far has not resigned from the job overnight.",
      "When you feel starved of something less tangible — encouragement, an idea, a friend — remember He provides that kind of sustenance too, and can send it from anywhere.",
    ],
    action:
      "The next time you eat today, pause before the first bite and consciously trace the food back to Ar-Razzaq.",
    dua: {
      arabic: 'اللَّهُمَّ يَا رَزَّاقُ ارْزُقْنِي رِزْقًا حَلَالًا طَيِّبًا',
      transliteration: 'Allahumma ya Razzaqu urzuqni rizqan halalan tayyiba',
      translation: 'O Allah, O Provider, grant me provision that is lawful and pure.',
    },
  },
  {
    number: 18,
    arabic: 'الْفَتَّاح',
    transliteration: 'Al-Fattah',
    meaning: 'The Opener',
    reference: "Qur'an 34:26",
    explanation:
      "Al-Fattah opens what is closed: locked doors of provision, sealed hearts, tangled problems, and paths that seemed to have none. He is also the One who judges and decides between people with truth. When every option in front of you has quietly shut, this is the name that opens a door you couldn't see.",
    dailyLife: [
      "When you've been rejected from the job or the opportunity you were sure was the one, Al-Fattah is the reminder that He opens doors from directions you weren't even watching.",
      "When your own heart feels closed — hard, distant from prayer, unmoved — you can ask the Opener to open it, because that lock is His to turn too.",
    ],
    action:
      "Facing a closed door today, make du'a with 'Ya Fattah' and then take one small step toward a different door, trusting Him to open the right one.",
    dua: {
      arabic: 'يَا فَتَّاحُ افْتَحْ لِي أَبْوَابَ رَحْمَتِكَ وَرِزْقِكَ',
      transliteration: 'Ya Fattahu iftah li abwaba rahmatika wa rizqik',
      translation: 'O Opener, open for me the doors of Your mercy and provision.',
    },
  },
  {
    number: 19,
    arabic: 'الْعَلِيم',
    transliteration: 'Al-Alim',
    meaning: 'The All-Knowing',
    reference: "Qur'an 2:32",
    explanation:
      "Al-Alim knows everything — the seen and unseen, what was, what is, what will be, and what would have been. His knowledge is complete and effortless, missing not a single detail of your inner and outer life. He knows the reason behind your tears even when you can't name it.",
    dailyLife: [
      "When you're misunderstood and can't get people to see your real intentions, Al-Alim is the relief that One already knows exactly what you meant.",
      "When you don't even understand your own confused feelings, it comforts to bring them to the One who knows what they are better than you do.",
    ],
    action:
      "The next time you feel unseen or misjudged today, take a breath and say 'Ya Alim, You know' — and let that be enough for the moment.",
    dua: {
      arabic: 'يَا عَلِيمُ عَلِّمْنِي مَا يَنْفَعُنِي وَانْفَعْنِي بِمَا عَلَّمْتَنِي',
      transliteration: "Ya Alimu 'allimni ma yanfa'uni wa anfa'ni bima 'allamtani",
      translation: 'O All-Knowing, teach me what benefits me and benefit me by what You have taught me.',
    },
  },
  {
    number: 20,
    arabic: 'الْقَابِض',
    transliteration: 'Al-Qabid',
    meaning: 'The Withholder, The Constrictor',
    reference: "Qur'an 2:245",
    explanation:
      "Al-Qabid withholds and constricts by His wisdom — tightening provision, opportunity, or ease for reasons that are always purposeful. It is paired with Al-Basit, the One who expands; the two together mean your life's tightening and loosening are both from Him. A constriction is never neglect; it is a deliberate hand.",
    dailyLife: [
      "When money, energy, or opportunities suddenly feel tight and squeezed, Al-Qabid reminds you the constriction is measured and temporary, not a sign you've been abandoned.",
      "When your heart feels spiritually dry and closed, this name lets you name it honestly as a state Allah allows — and wait patiently for the expansion that follows.",
    ],
    action:
      "In a moment of constriction today, instead of panicking, say 'Ya Qabid' and treat the tightness as a message to lean in, not pull away.",
    dua: {
      arabic: 'يَا قَابِضُ لَا تَقْبِضْ عَنِّي فَضْلَكَ وَرَحْمَتَكَ',
      transliteration: 'Ya Qabidu la taqbid \'anni fadlaka wa rahmatak',
      translation: 'O Withholder, do not withhold from me Your bounty and mercy.',
    },
  },
  {
    number: 21,
    arabic: 'الْبَاسِط',
    transliteration: 'Al-Basit',
    meaning: 'The Extender, The Expander',
    reference: "Qur'an 2:245",
    explanation:
      "Al-Basit opens up and expands — provision, the chest with relief, the heart with contentment, and the soul with ease. After every constriction from Al-Qabid, He is the One who loosens the grip. He can expand your circumstances or, more importantly, expand your capacity to bear them.",
    dailyLife: [
      "After a long tight stretch, when things suddenly ease — a bill gets covered, a burden lifts — Al-Basit is worth naming so the relief becomes gratitude instead of luck.",
      "When you feel your chest physically constrict with stress, you can ask the Expander to widen it, the same way the Qur'an describes His expanding of the Prophet's chest.",
    ],
    action:
      "When something goes unexpectedly right today, pause and attribute the expansion to Al-Basit out loud before you move on.",
    dua: {
      arabic: 'يَا بَاسِطُ ابْسُطْ عَلَيَّ مِنْ رِزْقِكَ وَبَرَكَاتِكَ',
      transliteration: 'Ya Basitu ibsut \'alayya min rizqika wa barakatik',
      translation: 'O Expander, extend upon me Your provision and blessings.',
    },
  },
  {
    number: 22,
    arabic: 'الْخَافِض',
    transliteration: 'Al-Khafid',
    meaning: 'The Abaser',
    reference: "Qur'an 56:3",
    explanation:
      "Al-Khafid lowers the arrogant, the tyrannical, and the falsely elevated — bringing down what has risen without right. It is paired with Ar-Rafi', the One who raises; together they mean status in this world rises and falls only by His hand. No worldly high place is permanent unless He keeps it there.",
    dailyLife: [
      "When you watch someone rise through dishonesty and it feels like injustice wins, Al-Khafid is the reminder that He lowers what was raised on a lie, in His time.",
      "When your own pride is swelling after a success, this name is a sober check: the One who lifts can also lower, so wear the high place lightly.",
    ],
    action:
      "In a moment of pride today, catch it and remember Al-Khafid — hold your success loosely as a loan, not a possession.",
    dua: {
      arabic: 'اللَّهُمَّ اخْفِضْ كُلَّ ظَالِمٍ بَاغٍ وَاكْفِنِي شَرَّهُ',
      transliteration: 'Allahumma ikhfid kulla zalimin baghin wa akfini sharrah',
      translation: 'O Allah, bring low every transgressing oppressor and protect me from their harm.',
    },
  },
  {
    number: 23,
    arabic: 'الرَّافِع',
    transliteration: "Ar-Rafi'",
    meaning: 'The Exalter, The Raiser',
    reference: "Qur'an 40:15",
    explanation:
      "Ar-Rafi' raises and elevates — in rank, in honour, in nearness to Him — those He chooses. He lifts the humble, the sincere, and the patient, often precisely when the world has written them off. Real elevation is His to grant, not something you can seize by self-promotion.",
    dailyLife: [
      "When you keep doing good quietly and no one notices, Ar-Rafi' is the reminder that the raising that matters is recorded with Him, not in anyone's feed.",
      "When you feel low after a failure or a public embarrassment, this name holds out hope: the One who raises can lift you from exactly this floor.",
    ],
    action:
      "Do one good deed today that no human will see, and entrust the reward to Ar-Rafi' alone.",
    dua: {
      arabic: 'يَا رَافِعُ ارْفَعْ قَدْرِي عِنْدَكَ وَفِي قُلُوبِ عِبَادِكَ',
      transliteration: "Ya Rafi'u irfa' qadri 'indaka wa fi qulubi 'ibadik",
      translation: 'O Exalter, raise my standing with You and in the hearts of Your servants.',
    },
  },
  {
    number: 24,
    arabic: 'الْمُعِزّ',
    transliteration: "Al-Mu'izz",
    meaning: 'The Giver of Honor',
    reference: "Qur'an 3:26",
    explanation:
      "Al-Mu'izz grants honour, strength, and dignity to whomever He wills. The Qur'an ties this directly to His sovereignty: He gives honour and takes it away, and no council or crowd can override that decree. True 'izzah is downloaded from Him, not conferred by status symbols.",
    dailyLife: [
      "When you feel the pull to chase honour through money, titles, or the right circles, Al-Mu'izz reminds you the source was never those things — it was always Him.",
      "When you've been shamed or diminished by others, this name assures you that the One who dispenses real honour can restore yours in an instant.",
    ],
    action:
      "The next time you're tempted to seek status from people today, redirect the request to Al-Mu'izz and seek honour from Him first.",
    dua: {
      arabic: 'يَا مُعِزُّ أَعِزَّنِي بِالْإِيمَانِ وَالطَّاعَةِ',
      transliteration: "Ya Mu'izzu a'izzani bi-al-imani wa at-ta'ah",
      translation: 'O Giver of Honor, honour me through faith and obedience.',
    },
  },
  {
    number: 25,
    arabic: 'الْمُذِلّ',
    transliteration: 'Al-Mudhill',
    meaning: 'The Giver of Dishonor',
    reference: "Qur'an 3:26",
    explanation:
      "Al-Mudhill withholds honour and humbles those who earn it — the arrogant, the oppressor, the one who takes their power for granted. Paired with Al-Mu'izz, it completes the picture: both honour and humbling flow from a single wise hand. It is a warning against pride and a comfort against tyrants.",
    dailyLife: [
      "When you feel yourself looking down on someone, Al-Mudhill is a quiet warning that the One who humbles the arrogant is watching that exact posture.",
      "When an oppressor seems endlessly protected, this name reassures you that being humbled is entirely within Allah's power and timing.",
    ],
    action:
      "Catch one flicker of superiority in yourself today and, instead of feeding it, seek refuge with Allah from being among those He humbles.",
    dua: {
      arabic: 'اللَّهُمَّ لَا تُذِلَّنِي وَأَعِذْنِي مِنْ خِزْيِ الدُّنْيَا وَالْآخِرَةِ',
      transliteration: "Allahumma la tudhillani wa a'idhni min khizyi ad-dunya wa al-akhirah",
      translation: 'O Allah, do not disgrace me, and protect me from the humiliation of this life and the next.',
    },
  },
  {
    number: 26,
    arabic: 'السَّمِيع',
    transliteration: "As-Sami'",
    meaning: 'The All-Hearing',
    reference: "Qur'an 2:127",
    explanation:
      "As-Sami' hears everything — every spoken word, every whisper, and every unspoken plea inside your chest, all at once, without confusion. No voice is too faint and no crowd too loud for Him. He hears the du'a you couldn't put into words as clearly as the one you said aloud.",
    dailyLife: [
      "When you're crying silently so no one hears and feel utterly alone in it, As-Sami' is the One already listening to what you can't say out loud.",
      "When you feel unheard in your family or at work — talked over, dismissed — this name assures you the most important Listener never missed a word.",
    ],
    action:
      "Make one du'a today in complete silence, moving only your heart, and trust that As-Sami' received it fully.",
    dua: {
      arabic: 'يَا سَمِيعُ اسْمَعْ دُعَائِي وَاسْتَجِبْ لِي',
      transliteration: "Ya Sami'u isma' du'a'i wa astajib li",
      translation: 'O All-Hearing, hear my supplication and respond to me.',
    },
  },
  {
    number: 27,
    arabic: 'الْبَصِير',
    transliteration: 'Al-Basir',
    meaning: 'The All-Seeing',
    reference: "Qur'an 42:11",
    explanation:
      "Al-Basir sees all things — the visible and the hidden, the deed and the intention behind it. His sight misses nothing, in the dark or the light, in public or in the privacy of your thoughts. This is both a check on secret wrongdoing and a comfort that your unseen struggles are witnessed.",
    dailyLife: [
      "When you work hard at something no one notices — caring for a parent, resisting a temptation alone — Al-Basir is the reminder that the effort was never actually invisible.",
      "When you're about to do something you'd be embarrassed for others to see, remembering the All-Seeing reframes 'no one's watching' as simply untrue.",
    ],
    action:
      "The next time you feel your quiet effort is unseen today, say 'Ya Basir, You see it' and let that steady you.",
    dua: {
      arabic: 'يَا بَصِيرُ اجْعَلْنِي مِمَّنْ تَنْظُرُ إِلَيْهِ بِعَيْنِ رِضَاكَ',
      transliteration: 'Ya Basiru ij\'alni mimman tanzuru ilayhi bi-\'ayni ridak',
      translation: 'O All-Seeing, make me among those You look upon with the eye of Your pleasure.',
    },
  },
  {
    number: 28,
    arabic: 'الْحَكَم',
    transliteration: 'Al-Hakam',
    meaning: 'The Judge',
    reference: "Qur'an 6:114",
    explanation:
      "Al-Hakam is the ultimate Judge whose verdict is final and perfectly just, needing no appeal and no correction. Every wrong that went unaddressed and every right that went unrewarded will be settled by Him. His judgement accounts for what no human court could ever see.",
    dailyLife: [
      "When you've been wronged and there's no earthly way to get justice, Al-Hakam is where you can set the case down, knowing the real verdict is coming and will be exact.",
      "When you're tempted to appoint yourself judge over someone's heart or motives, this name reminds you the bench is already taken by One far better qualified.",
    ],
    action:
      "Hand over one grievance you've been replaying to Al-Hakam today, and consciously stop being the prosecutor in your own head.",
    dua: {
      arabic: 'اللَّهُمَّ يَا حَكَمُ احْكُمْ بَيْنِي وَبَيْنَ خَصْمِي بِعَدْلِكَ',
      transliteration: 'Allahumma ya Hakamu ihkum bayni wa bayna khasmi bi-\'adlik',
      translation: 'O Allah, O Judge, judge between me and my adversary with Your justice.',
    },
  },
  {
    number: 29,
    arabic: 'الْعَدْل',
    transliteration: 'Al-Adl',
    meaning: 'The Utterly Just',
    reference: "Qur'an 6:115",
    explanation:
      "Al-Adl is perfect, absolute justice — He never wrongs anyone by even an atom's weight, and every portion He decrees is precisely fair. What looks unequal to us is measured against knowledge we don't have. His justice is not cold; it is inseparable from His wisdom and mercy.",
    dailyLife: [
      "When life feels unfair — someone else gets the ease you prayed for — Al-Adl is the reminder that the full accounting isn't in yet, and He never miscounts.",
      "When you're deciding how to split something or treat people, this name nudges you to mirror His fairness in your own small rulings.",
    ],
    action:
      "Find one place today where you can be scrupulously fair even though no one would notice if you weren't — and be fair there for Al-Adl's sake.",
    dua: {
      arabic: 'يَا عَدْلُ اجْعَلْنِي مِنْ أَهْلِ الْعَدْلِ وَالْإِنْصَافِ',
      transliteration: "Ya Adlu ij'alni min ahli al-'adli wa al-insaf",
      translation: 'O Utterly Just, make me among the people of justice and fairness.',
    },
  },
  {
    number: 30,
    arabic: 'اللَّطِيف',
    transliteration: 'Al-Latif',
    meaning: 'The Subtle, The Most Gentle',
    reference: "Qur'an 67:14",
    explanation:
      "Al-Latif is gentle and subtle — He arranges good for you through channels so fine and quiet you often only see them in hindsight. He is kind in ways too delicate to notice at the time, slipping mercy into hardship. His gentleness reaches the places no one else can see into.",
    dailyLife: [
      "Looking back on a painful detour that turned out to protect you from something worse, Al-Latif is the name for that quiet, behind-the-scenes kindness you didn't feel while it happened.",
      "When you're being harsh with yourself, this name models the gentleness you're missing — the Most Gentle deals with you far more softly than you deal with you.",
    ],
    action:
      "Recall one hard thing from your past that quietly turned out to be for your good, and thank Al-Latif for the kindness you couldn't see at the time.",
    dua: {
      arabic: 'يَا لَطِيفُ الْطُفْ بِي فِي أُمُورِي كُلِّهَا',
      transliteration: 'Ya Latifu iltuf bi fi umuri kulliha',
      translation: 'O Most Gentle, be gentle with me in all my affairs.',
    },
  },
  {
    number: 31,
    arabic: 'الْخَبِير',
    transliteration: 'Al-Khabir',
    meaning: 'The All-Aware',
    reference: "Qur'an 67:14",
    explanation:
      "Al-Khabir is aware of the innermost reality of everything — the hidden causes, the secret motives, the fine print of every situation. His awareness goes beneath the surface that others judge you by. Nothing about your true state is concealed from Him, and nothing about your circumstances is a mystery to Him.",
    dailyLife: [
      "When you're judged on appearances and can't explain the whole story, Al-Khabir is the One already aware of every hidden factor you couldn't voice.",
      "When you don't know the full picture of a decision and have to act on incomplete information, you can lean on the One who is fully aware of what you can't see.",
    ],
    action:
      "Before a decision you feel unsure about today, ask Al-Khabir — who knows all the hidden factors — to steer you toward what's actually best.",
    dua: {
      arabic: 'يَا خَبِيرُ دَبِّرْ لِي أَمْرِي بِعِلْمِكَ وَخِبْرَتِكَ',
      transliteration: 'Ya Khabiru dabbir li amri bi-\'ilmika wa khibratik',
      translation: 'O All-Aware, arrange my affairs by Your knowledge and awareness.',
    },
  },
  {
    number: 32,
    arabic: 'الْحَلِيم',
    transliteration: 'Al-Halim',
    meaning: 'The Forbearing',
    reference: "Qur'an 2:235",
    explanation:
      "Al-Halim is forbearing — He does not rush to punish, giving people time, room, and repeated chances to turn back. He is not indifferent to wrong; He is patient with the wrongdoer out of wisdom and mercy. The delay in consequence is itself a gift, an open window to change.",
    dailyLife: [
      "When you're stunned that you're still here and still provided for despite what you did last night, Al-Halim is the name for the patience that held back what you might have deserved.",
      "When someone tests your patience and you want to snap, this name gives you a model: the Forbearing gives room before reacting, and you can borrow a little of that.",
    ],
    action:
      "The next time someone provokes you today, pause for three breaths and imitate Al-Halim before you respond.",
    dua: {
      arabic: 'يَا حَلِيمُ ارْزُقْنِي حِلْمًا وَأَنَاةً فِي الشَّدَائِدِ',
      transliteration: 'Ya Halimu urzuqni hilman wa anatan fi ash-shada\'id',
      translation: 'O Forbearing, grant me forbearance and composure in hardships.',
    },
  },
  {
    number: 33,
    arabic: 'الْعَظِيم',
    transliteration: 'Al-Azim',
    meaning: 'The Magnificent',
    reference: "Qur'an 2:255",
    explanation:
      "Al-Azim is magnificent beyond any grasp — greatness in essence, attributes, and authority that no mind can fully encompass. Everything else shrinks to its true size next to Him. Standing before this magnitude is what worship is meant to feel like.",
    dailyLife: [
      "When a problem has swollen to fill your entire mind, remembering Al-Azim resizes it — it's real, but it is not magnificent, and He is.",
      "When you feel your own ego inflating, contemplating His magnitude is the fastest way to remember your actual scale.",
    ],
    action:
      "In your sujud today, say 'Subhana Rabbiya al-Azim' slowly three times and let one big worry shrink against His magnitude.",
    dua: {
      arabic: 'سُبْحَانَ رَبِّيَ الْعَظِيمِ وَبِحَمْدِهِ',
      transliteration: 'Subhana Rabbiya al-Azimi wa bihamdih',
      translation: 'Glory to my Lord, the Magnificent, and to Him is praise.',
    },
  },
  {
    number: 34,
    arabic: 'الْغَفُور',
    transliteration: 'Al-Ghafur',
    meaning: 'The All-Forgiving',
    reference: "Qur'an 39:53",
    explanation:
      "Al-Ghafur forgives deeply and completely, not only pardoning the sin but concealing it and erasing its trace. Where Al-Ghaffar stresses the repeated forgiving, Al-Ghafur stresses how thoroughly each sin is wiped. No sin is too large for this name — despair is the only thing it can't cover.",
    dailyLife: [
      "When one particular sin feels too big to ever be forgiven and you're carrying it like a stone, Al-Ghafur is the direct answer: the size of the sin was never the limiting factor.",
      "When guilt is making you avoid Allah rather than run to Him, this name flips it — the enormity you feel is the reason to come, not to stay away.",
    ],
    action:
      "Bring the one sin you think is 'too much' to Allah today and ask Al-Ghafur to forgive it specifically, without downplaying it.",
    dua: {
      arabic: 'يَا غَفُورُ اغْفِرْ لِي مَا لَا يَغْفِرُهُ سِوَاكَ',
      transliteration: 'Ya Ghafuru ighfir li ma la yaghfiruhu siwak',
      translation: 'O All-Forgiving, forgive me for that which none but You can forgive.',
    },
  },
  {
    number: 35,
    arabic: 'الشَّكُور',
    transliteration: 'Ash-Shakur',
    meaning: 'The Most Appreciative',
    reference: "Qur'an 35:30",
    explanation:
      "Ash-Shakur appreciates and rewards even the smallest good disproportionately — a tiny sincere act multiplied many times over. He notices the effort behind the deed, not just the deed. Nothing good you do, however minor, is ever overlooked or under-valued by Him.",
    dailyLife: [
      "When you do something small and good — a kind text, moving a hazard off the road, a suppressed harsh word — Ash-Shakur is the reminder that He noticed and valued it more than you did.",
      "When you feel your worship is too little to matter, this name reassures you that He appreciates the small and consistent, and rewards it generously.",
    ],
    action:
      "Do one tiny good deed today that feels almost too small to count, and trust Ash-Shakur to treat it as anything but small.",
    dua: {
      arabic: 'يَا شَكُورُ اجْعَلْنِي لَكَ شَكَّارًا وَتَقَبَّلْ قَلِيلَ عَمَلِي',
      transliteration: 'Ya Shakuru ij\'alni laka shakkaran wa taqabbal qalila \'amali',
      translation: 'O Most Appreciative, make me deeply grateful to You and accept my small deeds.',
    },
  },
  {
    number: 36,
    arabic: 'الْعَلِيّ',
    transliteration: 'Al-Ali',
    meaning: 'The Most High',
    reference: "Qur'an 2:255",
    explanation:
      "Al-Ali is exalted above all creation in His essence, His power, and His majesty — high above any limitation or rival. Nothing is above Him and everything is beneath His authority. His highness is not distance; the Most High is also intimately near to those who call Him.",
    dailyLife: [
      "When you feel crushed under people or problems that loom over you, Al-Ali is the reminder that all of it sits beneath the One you're actually appealing to.",
      "When you're tempted to elevate someone or something in your heart above where it belongs, this name recalibrates: only One is truly high.",
    ],
    action:
      "The next time something feels like it towers over you today, raise your hands even slightly and say 'Ya Ali' — remember what's actually above it all.",
    dua: {
      arabic: 'سُبْحَانَ رَبِّيَ الْأَعْلَى وَبِحَمْدِهِ',
      transliteration: "Subhana Rabbiya al-A'la wa bihamdih",
      translation: 'Glory to my Lord, the Most High, and to Him is praise.',
    },
  },
  {
    number: 37,
    arabic: 'الْكَبِير',
    transliteration: 'Al-Kabir',
    meaning: 'The Most Great',
    reference: "Qur'an 34:23",
    explanation:
      "Al-Kabir is the truly Great — greatness in every attribute, before which all claimed greatness is trivial. Every takbir you say, 'Allahu Akbar', is a declaration that He is greater than whatever is in front of you at that moment. It is the recurring reset button of the Muslim's day.",
    dailyLife: [
      "When the phone rings with news that makes your stomach drop, 'Allahu Akbar' is you telling your own heart that He is greater than this too.",
      "When something worldly is pulling you away from prayer, saying the takbir at the start of salah is a literal act of declaring it smaller than Him.",
    ],
    action:
      "Say 'Allahu Akbar' once today with full attention when you're stressed, and actually mean 'He is greater than this.'",
    dua: {
      arabic: 'اللَّهُ أَكْبَرُ كَبِيرًا وَالْحَمْدُ لِلَّهِ كَثِيرًا',
      transliteration: 'Allahu Akbaru kabiran wa al-hamdu lillahi kathira',
      translation: 'Allah is the Greatest, immensely great, and all praise is due to Allah, abundantly.',
    },
  },
  {
    number: 38,
    arabic: 'الْحَفِيظ',
    transliteration: 'Al-Hafiz',
    meaning: 'The Preserver, The Protector',
    reference: "Qur'an 11:57",
    explanation:
      "Al-Hafiz preserves and protects — He guards your deeds so none are lost, guards you from unseen harms, and preserves what He wills of His creation. Countless dangers pass by you daily that you never even learn about because He turned them away. Your good deeds are being safely recorded even when you forget them.",
    dailyLife: [
      "When you send your child, or yourself, out into a risky world, Al-Hafiz is the One you entrust the protection to that no seatbelt or plan can fully provide.",
      "When you feel your quiet acts of worship are just evaporating unnoticed, this name assures you they're being carefully preserved, not lost.",
    ],
    action:
      "Recite Ayat al-Kursi once today when leaving home and consciously place your safety in the care of Al-Hafiz.",
    dua: {
      arabic: 'يَا حَفِيظُ احْفَظْنِي مِنْ بَيْنِ يَدَيَّ وَمِنْ خَلْفِي',
      transliteration: 'Ya Hafizu ihfazni min bayni yadayya wa min khalfi',
      translation: 'O Preserver, protect me from before me and from behind me.',
    },
  },
  {
    number: 39,
    arabic: 'الْمُقِيت',
    transliteration: 'Al-Muqit',
    meaning: 'The Sustainer, The Nourisher',
    reference: "Qur'an 4:85",
    explanation:
      "Al-Muqit provides the exact nourishment each creature needs to survive and grow — the physical food of the body and the sustenance of the soul. He apportions it precisely, watching over every living thing's upkeep. Nothing that lives is left without what keeps it alive.",
    dailyLife: [
      "When you're running on empty and wonder how you'll keep going, Al-Muqit is the reminder that the One sustaining you knows the exact dose of strength you need for today.",
      "When you feel spiritually malnourished — dry, distant — this name points you to the true source of the soul's food, which is remembrance of Him.",
    ],
    action:
      "When you feel depleted today, take two minutes of dhikr as a real 'meal' for your soul, asking Al-Muqit to nourish it.",
    dua: {
      arabic: 'يَا مُقِيتُ أَقِتْ قَلْبِي بِذِكْرِكَ وَجَسَدِي بِرِزْقِكَ',
      transliteration: 'Ya Muqitu aqit qalbi bi-dhikrika wa jasadi bi-rizqik',
      translation: 'O Sustainer, nourish my heart with Your remembrance and my body with Your provision.',
    },
  },
  {
    number: 40,
    arabic: 'الْحَسِيب',
    transliteration: 'Al-Hasib',
    meaning: 'The Reckoner, The Sufficient',
    reference: "Qur'an 4:6",
    explanation:
      "Al-Hasib carries two linked meanings: the One who takes full and precise account of every deed, and the One who is entirely sufficient for those who rely on Him. He is the accountant who misses nothing and the guarantor who is enough on His own. 'Hasbunallah' — Allah is sufficient for us — draws directly on this name.",
    dailyLife: [
      "When you feel you're not enough — not doing enough, not earning enough — Al-Hasib reminds you that He is sufficient, so your worth isn't riding on the tally.",
      "When you're anxious about how a situation will be judged, this name reassures you the final reckoning is with One who is perfectly precise and perfectly fair.",
    ],
    action:
      "The next time you feel overwhelmed by 'not enough' today, say 'Hasbunallahu wa ni'mal wakil' and let Him be the sufficiency.",
    dua: {
      arabic: 'حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ',
      transliteration: "Hasbiya Allahu la ilaha illa huwa 'alayhi tawakkaltu",
      translation: 'Allah is sufficient for me; there is no god but He. Upon Him I rely.',
    },
  },
  {
    number: 41,
    arabic: 'الْجَلِيل',
    transliteration: 'Al-Jalil',
    meaning: 'The Majestic',
    reference: "Qur'an 55:27",
    explanation:
      "Al-Jalil possesses absolute majesty — grandeur, loftiness, and awe-inspiring greatness in every attribute. It is the quality that makes hearts feel reverence and humility. His majesty is what puts the seriousness back into worship that had gone routine.",
    dailyLife: [
      "When prayer has become a checklist you rush through, contemplating Al-Jalil restores the sense that you are standing before real majesty, not going through motions.",
      "When you're overly impressed by human grandeur — wealth, fame, spectacle — this name reminds you where true majesty resides, and how small the imitations are.",
    ],
    action:
      "Before one salah today, pause for five seconds and remind yourself Whose majesty you're about to stand before.",
    dua: {
      arabic: 'يَا جَلِيلُ امْلَأْ قَلْبِي بِهَيْبَتِكَ وَإِجْلَالِكَ',
      transliteration: 'Ya Jalilu imla\' qalbi bi-haybatika wa ijlalik',
      translation: 'O Majestic, fill my heart with awe and reverence of You.',
    },
  },
  {
    number: 42,
    arabic: 'الْكَرِيم',
    transliteration: 'Al-Karim',
    meaning: 'The Most Generous, The Noble',
    reference: "Qur'an 82:6",
    explanation:
      "Al-Karim is generous and noble beyond measure — He gives without being asked, forgives when able to punish, and honours those who come to Him. His generosity is not diminished by giving, and His nobility means He never shames the one who begs from Him. He is embarrassed to turn away empty hands raised to Him.",
    dailyLife: [
      "When you hesitate to ask Allah for something 'too big' or 'too worldly', Al-Karim is the reminder that His generosity isn't rationed and He isn't burdened by big requests.",
      "When someone humbles themselves to ask you for help, imitating Al-Karim means responding without making them feel small for asking.",
    ],
    action:
      "Ask Allah for something generous today — bigger than you'd normally dare — precisely because He is Al-Karim.",
    dua: {
      arabic: 'يَا كَرِيمُ أَكْرِمْنِي بِطَاعَتِكَ وَجُودِكَ',
      transliteration: 'Ya Karimu akrimni bi-ta\'atika wa judik',
      translation: 'O Most Generous, ennoble me through Your obedience and Your bounty.',
    },
  },
  {
    number: 43,
    arabic: 'الرَّقِيب',
    transliteration: 'Ar-Raqib',
    meaning: 'The Ever-Watchful',
    reference: "Qur'an 4:1",
    explanation:
      "Ar-Raqib watches over all things constantly — not from a distance, but with complete, active awareness of every state you are in. This name pairs closely with Al-Alim, but adds continuous observation to knowledge. His watchfulness is both a deterrent from wrong and a comfort when you feel unseen.",
    dailyLife: [
      "When you're tempted to cut a corner no one would catch — at work, in a relationship, on your phone — Ar-Raqib reframes 'no one's watching' as simply false.",
      "When you feel unappreciated and invisible to the people around you, His watchfulness means your effort was never actually unseen.",
    ],
    action:
      "The next time you're alone and about to do something you'd hide from others, say 'Allahu Raqib alayya' — not as a threat, but as a reminder you're never alone.",
    dua: {
      arabic: 'اللَّهُمَّ إِنِّي أَسْأَلُكَ أَنْ تَكُونَ رَقِيبًا عَلَيَّ فِي سِرِّي وَعَلَانِيَتِي',
      transliteration: 'Allahumma inni as\'aluka an takuna Raqiban \'alayya fi sirri wa \'alaniyati',
      translation: 'O Allah, I ask You to be watchful over me in my private and public affairs.',
    },
  },
  {
    number: 44,
    arabic: 'الْمُجِيب',
    transliteration: 'Al-Mujib',
    meaning: 'The Responsive One',
    reference: "Qur'an 11:61",
    explanation:
      "Al-Mujib answers the one who calls on Him — sometimes with exactly what was asked, sometimes with something better, sometimes by holding it for when it will do the most good. He is never deaf to a sincere call. A du'a is never wasted; it is only ever answered in one of these ways.",
    dailyLife: [
      "When you've prayed for the same thing for years with no visible answer and you're losing heart, Al-Mujib is the reassurance that a response is coming, even if not in the form you scripted.",
      "When a du'a is answered quickly and you almost don't notice, naming Al-Mujib turns the coincidence back into a conversation.",
    ],
    action:
      "Make one specific, concrete du'a today and watch for His response in any of its forms — the same, better, or delayed.",
    dua: {
      arabic: 'يَا مُجِيبُ أَجِبْ دَعْوَتِي وَحَقِّقْ رَجَائِي',
      transliteration: 'Ya Mujibu ajib da\'wati wa haqqiq raja\'i',
      translation: 'O Responsive One, answer my call and fulfil my hope.',
    },
  },
  {
    number: 45,
    arabic: 'الْوَاسِع',
    transliteration: "Al-Wasi'",
    meaning: 'The All-Encompassing, The Vast',
    reference: "Qur'an 2:268",
    explanation:
      "Al-Wasi' is boundless — His knowledge, mercy, provision, and forgiveness are so vast they can never be exhausted or crowded out. Giving to one never means less for another. There is always room in His mercy for you, no matter how late or how many others are already there.",
    dailyLife: [
      "When you feel like you've used up your share of second chances, Al-Wasi' reminds you His forgiveness has no ceiling to hit.",
      "When jealousy whispers that someone else's blessing came at your expense, this name corrects it — His vastness means their gain took nothing from your portion.",
    ],
    action:
      "Notice one flash of envy today and counter it by asking Al-Wasi', whose bounty is limitless, to give to you too — without wishing it away from anyone.",
    dua: {
      arabic: 'يَا وَاسِعُ أَغْنِنِي بِفَضْلِكَ الْوَاسِعِ عَمَّنْ سِوَاكَ',
      transliteration: 'Ya Wasi\'u aghnini bi-fadlika al-wasi\'i \'amman siwak',
      translation: 'O All-Encompassing, enrich me by Your vast bounty above all others.',
    },
  },
  {
    number: 46,
    arabic: 'الْحَكِيم',
    transliteration: 'Al-Hakim',
    meaning: 'The All-Wise',
    reference: "Qur'an 31:27",
    explanation:
      "Al-Hakim places everything in its perfect place at its perfect time, for reasons that are always sound even when hidden from us. His wisdom means nothing He decrees is random or pointless. The delay, the closed door, the hardship — each has a wisdom you may or may not be shown.",
    dailyLife: [
      "When something you wanted badly falls apart and makes no sense, Al-Hakim is the anchor: there is a wisdom in it, whether or not you ever get to see it.",
      "When you're tempted to demand answers from Allah about 'why', this name gently reframes the question into trust that a wise hand is arranging things.",
    ],
    action:
      "Take one thing that hasn't gone your way and say 'You are Al-Hakim, You know why' — and let the demand for an explanation soften.",
    dua: {
      arabic: 'يَا حَكِيمُ عَلِّمْنِي الْحِكْمَةَ وَارْزُقْنِي حُسْنَ الْفَهْمِ',
      transliteration: 'Ya Hakimu \'allimni al-hikmata wa urzuqni husna al-fahm',
      translation: 'O All-Wise, teach me wisdom and grant me sound understanding.',
    },
  },
  {
    number: 47,
    arabic: 'الْوَدُود',
    transliteration: 'Al-Wadud',
    meaning: 'The Most Loving',
    reference: "Qur'an 85:14",
    explanation:
      "Al-Wadud loves and is beloved — a warm, affectionate, expressive love, not a cold approval. He loves those who turn to Him and shows that love through His care and closeness. His love for the repentant one is often greater than before they slipped.",
    dailyLife: [
      "When you feel unlovable — after failing, or when human relationships have made you doubt you're worth loving — Al-Wadud is the direct reassurance that His love isn't conditional on your performance.",
      "When you love someone deeply, that very capacity is a small trace of a name of His; the source of all love is loving you first.",
    ],
    action:
      "Do one act of worship today thinking not 'I have to' but 'the One I'm doing this for loves me' — and notice how it changes the feel.",
    dua: {
      arabic: 'اللَّهُمَّ يَا وَدُودُ اجْعَلْنِي مِمَّنْ تُحِبُّهُ وَيُحِبُّكَ',
      transliteration: 'Allahumma ya Wadudu ij\'alni mimman tuhibbuhu wa yuhibbuk',
      translation: 'O Allah, O Most Loving, make me among those You love and who love You.',
    },
  },
  {
    number: 48,
    arabic: 'الْمَجِيد',
    transliteration: 'Al-Majid',
    meaning: 'The Most Glorious',
    reference: "Qur'an 11:73",
    explanation:
      "Al-Majid combines majesty with generosity and nobility — glory that is not distant but expresses itself in kindness and honour toward creation. It is greatness that stoops to be generous. His glory is dignified and abundant at once.",
    dailyLife: [
      "When you assume that greatness means being unapproachable, Al-Majid corrects it — the most glorious is also the most generous and near.",
      "When you want to be respected, this name shows the higher pattern: real glory is coupled with generosity, not aloofness.",
    ],
    action:
      "Pair one act of dignity with one act of generosity today — hold yourself well and give freely — reflecting Al-Majid.",
    dua: {
      arabic: 'يَا مَجِيدُ أَكْرِمْنِي بِمَجْدِكَ وَعِزِّكَ',
      transliteration: 'Ya Majidu akrimni bi-majdika wa \'izzik',
      translation: 'O Most Glorious, honour me through Your glory and might.',
    },
  },
  {
    number: 49,
    arabic: 'الْبَاعِث',
    transliteration: "Al-Ba'ith",
    meaning: 'The Resurrector, The Raiser',
    reference: "Qur'an 22:7",
    explanation:
      "Al-Ba'ith raises the dead to life on the Day of Resurrection and revives what seems finished. He is also the One who raised up prophets and who can awaken a heart that had gone numb. Nothing is so dead that He cannot bring it back to life.",
    dailyLife: [
      "When you feel spiritually dead inside — no motivation to pray, no feeling in dhikr — Al-Ba'ith is the One who revives exactly that kind of deadness.",
      "When a dream or a relationship feels beyond revival, this name holds open the possibility that the One who resurrects the dead can breathe life back into it.",
    ],
    action:
      "Name one 'dead' area of your life today — a lapsed habit, a cold heart — and ask Al-Ba'ith to revive it.",
    dua: {
      arabic: 'يَا بَاعِثُ ابْعَثْ فِي قَلْبِي حَيَاةَ الْإِيمَانِ',
      transliteration: 'Ya Ba\'ithu ib\'ath fi qalbi hayata al-iman',
      translation: 'O Resurrector, revive in my heart the life of faith.',
    },
  },
  {
    number: 50,
    arabic: 'الشَّهِيد',
    transliteration: 'Ash-Shahid',
    meaning: 'The All-Witnessing',
    reference: "Qur'an 22:17",
    explanation:
      "Ash-Shahid is present as a witness to everything, always — nothing happens outside His direct witnessing. He is the ultimate witness who will testify to the truth on the Day of Judgement. Whatever no one saw, He witnessed; whatever was denied, He will confirm.",
    dailyLife: [
      "When you're falsely accused and can't prove your innocence, Ash-Shahid is the witness who saw the truth and whose testimony is the one that ultimately counts.",
      "When you keep a promise or a trust that no one is checking, this name reminds you the most important witness is present and attentive.",
    ],
    action:
      "In a moment today where honesty is hard and unwitnessed, choose it anyway with the awareness that Ash-Shahid is present.",
    dua: {
      arabic: 'اللَّهُمَّ كَفَى بِكَ شَهِيدًا فَاشْهَدْ لِي بِالصِّدْقِ',
      transliteration: 'Allahumma kafa bika shahidan fa-ishhad li bi-as-sidq',
      translation: 'O Allah, You are sufficient as a Witness, so bear witness to my truthfulness.',
    },
  },
  {
    number: 51,
    arabic: 'الْحَقّ',
    transliteration: 'Al-Haqq',
    meaning: 'The Truth, The Real',
    reference: "Qur'an 20:114",
    explanation:
      "Al-Haqq is the Truth — real in a way nothing else fully is, the unchanging Reality behind all passing appearances. His existence, His promise, and His words are the standard by which everything else is measured true or false. Anchoring to Him is anchoring to the only thing that will never turn out to be an illusion.",
    dailyLife: [
      "In a world of curated images and half-truths, Al-Haqq is the one Reality that isn't a performance — a place to stand when everything feels fake.",
      "When you're chasing something that keeps promising fulfilment and not delivering, this name asks whether you're pursuing the Real or a mirage.",
    ],
    action:
      "Identify one 'mirage' you've been chasing today, and reorient one small choice toward Al-Haqq — the Real thing instead.",
    dua: {
      arabic: 'يَا حَقُّ ثَبِّتْنِي عَلَى الْحَقِّ حَتَّى أَلْقَاكَ',
      transliteration: 'Ya Haqqu thabbitni \'ala al-haqqi hatta alqak',
      translation: 'O Truth, keep me firm upon the truth until I meet You.',
    },
  },
  {
    number: 52,
    arabic: 'الْوَكِيل',
    transliteration: 'Al-Wakil',
    meaning: 'The Trustee, The Disposer of Affairs',
    reference: "Qur'an 3:173",
    explanation:
      "Al-Wakil is the One you can appoint to handle your affairs, and who handles them perfectly. Tawakkul — reliance — means doing your part and then genuinely handing the outcome to Him as your Trustee. He is the manager who never drops the file and never sleeps on the job.",
    dailyLife: [
      "After you've prepared as much as you can for an interview or exam, Al-Wakil is who you hand the result to so the waiting doesn't eat you alive.",
      "When a situation is completely out of your hands, this name lets you formally transfer it: 'I've done my part; You are my Wakil for the rest.'",
    ],
    action:
      "Tie your camel today — do your practical part on one worry — then say 'Hasbunallahu wa ni'mal wakil' and genuinely let go of the outcome.",
    dua: {
      arabic: 'حَسْبُنَا اللَّهُ وَنِعْمَ الْوَكِيلُ',
      transliteration: 'Hasbunallahu wa ni\'mal wakil',
      translation: 'Allah is sufficient for us, and He is the best Disposer of affairs.',
    },
  },
  {
    number: 53,
    arabic: 'الْقَوِيّ',
    transliteration: 'Al-Qawiyy',
    meaning: 'The Most Strong',
    reference: "Qur'an 42:19",
    explanation:
      "Al-Qawiyy possesses complete, absolute strength that never weakens, tires, or falls short. All the power in creation is a small loan from Him. When your own strength runs out, His is the reservoir that never does.",
    dailyLife: [
      "When you're at the end of your physical or emotional strength and can't take another step, Al-Qawiyy is the source you can draw on precisely because His strength has no bottom.",
      "When you feel too weak to resist a temptation, you can borrow strength from the Strong rather than relying on your own willpower alone.",
    ],
    action:
      "At your most tired moment today, say 'Ya Qawiyy, give me strength' and lean on His strength for the next single task.",
    dua: {
      arabic: 'يَا قَوِيُّ قَوِّنِي عَلَى طَاعَتِكَ وَتَرْكِ مَعْصِيَتِكَ',
      transliteration: 'Ya Qawiyyu qawwini \'ala ta\'atika wa tarki ma\'siyatik',
      translation: 'O Most Strong, strengthen me to obey You and to leave disobedience.',
    },
  },
  {
    number: 54,
    arabic: 'الْمَتِين',
    transliteration: 'Al-Matin',
    meaning: 'The Firm, The Steadfast',
    reference: "Qur'an 51:58",
    explanation:
      "Al-Matin is firm and unshakeable — strength that is also utterly stable and enduring, never wavering or being overpowered. Where Al-Qawiyy is the magnitude of power, Al-Matin is its steadiness. He is the solid ground that does not shift under you.",
    dailyLife: [
      "When everything in your life feels unstable — plans changing, ground moving — Al-Matin is the one fixed point that does not wobble.",
      "When your own resolve keeps caving, this name is a place to ask for firmness that comes from something steadier than your mood.",
    ],
    action:
      "When your resolve wavers on something good today, hold to it for five more minutes and ask Al-Matin to make you firm.",
    dua: {
      arabic: 'يَا مَتِينُ ثَبِّتْ قَلْبِي عَلَى دِينِكَ',
      transliteration: 'Ya Matinu thabbit qalbi \'ala dinik',
      translation: 'O Steadfast, make my heart firm upon Your religion.',
    },
  },
  {
    number: 55,
    arabic: 'الْوَلِيّ',
    transliteration: 'Al-Waliyy',
    meaning: 'The Protecting Friend, The Patron',
    reference: "Qur'an 2:257",
    explanation:
      "Al-Waliyy is the close ally, guardian, and protecting friend of the believers — He takes charge of their affairs and stands with them. It is an intimate, warm word: not a distant deity but a patron who is on your side. If Allah is your Wali, you are never truly without a protector.",
    dailyLife: [
      "When you feel friendless or without anyone in your corner, Al-Waliyy is the ally who never leaves your side and whose backing outweighs any other.",
      "When you feel small facing a powerful opponent, this name reminds you Whose side you're on, and Who is on yours.",
    ],
    action:
      "In a lonely moment today, say 'Allahu Waliyyi' — Allah is my protecting friend — and let that companionship register.",
    dua: {
      arabic: 'اللَّهُ وَلِيِّي فِي الدُّنْيَا وَالْآخِرَةِ فَتَوَلَّنِي',
      transliteration: 'Allahu waliyyi fi ad-dunya wa al-akhirah fa-tawallani',
      translation: 'Allah is my protector in this world and the next, so take charge of my affairs.',
    },
  },
  {
    number: 56,
    arabic: 'الْحَمِيد',
    transliteration: 'Al-Hamid',
    meaning: 'The Praiseworthy',
    reference: "Qur'an 31:12",
    explanation:
      "Al-Hamid is worthy of all praise in His essence and His actions — praised whether or not anyone praises Him, deserving of gratitude in ease and in hardship alike. Every praise ever offered ultimately belongs to Him. He is praiseworthy even in the decrees we don't understand.",
    dailyLife: [
      "When something goes wrong and 'Alhamdulillah' feels hard to say, Al-Hamid is the reminder that He remains worthy of praise even in the hardship, not only the ease.",
      "When you're fishing for praise from others, this name reorients you to the only One whose praise-worthiness is complete and unconditional.",
    ],
    action:
      "Say 'Alhamdulillah' once today for something difficult, praising Al-Hamid even where you can't yet see the good.",
    dua: {
      arabic: 'الْحَمْدُ لِلَّهِ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ',
      transliteration: 'Al-hamdu lillahi hamdan kathiran tayyiban mubarakan fih',
      translation: 'All praise is due to Allah, abundant, pure, and blessed praise.',
    },
  },
  {
    number: 57,
    arabic: 'الْمُحْصِي',
    transliteration: 'Al-Muhsi',
    meaning: 'The Enumerator, The Reckoner of All',
    reference: "Qur'an 19:94",
    explanation:
      "Al-Muhsi counts and encompasses everything precisely — every atom, every breath, every deed, every word, without missing or miscounting a single one. Nothing is too small or too numerous for His exact account. Every tiny good you've done is counted; so is every wrong, which is a reason to be careful and to repent.",
    dailyLife: [
      "When you feel your small good deeds don't add up to anything, Al-Muhsi is the reminder that every one is individually counted, not rounded down to zero.",
      "When you're tempted by a 'small' sin you assume won't matter, this name recalls that it too is precisely enumerated.",
    ],
    action:
      "Do one small good deed today knowing Al-Muhsi is counting it, and skip one small wrong knowing the same.",
    dua: {
      arabic: 'يَا مُحْصِي أَحْصِ لِي حَسَنَاتِي وَتَجَاوَزْ عَنْ سَيِّئَاتِي',
      transliteration: 'Ya Muhsi ahsi li hasanati wa tajawaz \'an sayyi\'ati',
      translation: 'O Enumerator, count my good deeds and overlook my bad ones.',
    },
  },
  {
    number: 58,
    arabic: 'الْمُبْدِئ',
    transliteration: "Al-Mubdi'",
    meaning: 'The Originator, The Initiator',
    reference: "Qur'an 85:13",
    explanation:
      "Al-Mubdi' begins and initiates creation from nothing, without any prior model — the very first cause of everything. He starts what has never existed before. If He could bring the whole of existence out of nothing, a new beginning for you is a small thing to Him.",
    dailyLife: [
      "When you feel it's too late to start over — a habit, a career, your relationship with Allah — Al-Mubdi' is the reminder that the One who originates from nothing can begin something new for you today.",
      "Facing a fresh start that feels daunting, you can lean on the One whose specialty is beginnings.",
    ],
    action:
      "Begin one small new good thing today — a first page, a first day — and dedicate the beginning to Al-Mubdi'.",
    dua: {
      arabic: 'يَا مُبْدِئُ ابْدَأْ لِي أَمْرًا رَشِيدًا',
      transliteration: 'Ya Mubdi\'u ibda\' li amran rashida',
      translation: 'O Originator, begin for me an affair of right guidance.',
    },
  },
  {
    number: 59,
    arabic: 'الْمُعِيد',
    transliteration: "Al-Mu'id",
    meaning: 'The Restorer, The Reviver',
    reference: "Qur'an 85:13",
    explanation:
      "Al-Mu'id brings back and restores — He who originated creation the first time will recreate it after death, and He restores what has passed away. Paired with Al-Mubdi', He completes the cycle of beginning and returning. Nothing that ends is truly beyond His power to bring back.",
    dailyLife: [
      "When you've lost something and mourn that it's gone for good, Al-Mu'id is the reminder that the One who restores can return good to you, in this life or the next.",
      "When you've drifted far from a better version of yourself, this name assures you He can restore what you thought you'd permanently lost.",
    ],
    action:
      "Name one good thing you've drifted away from and take one step to restore it today, asking Al-Mu'id for help.",
    dua: {
      arabic: 'يَا مُعِيدُ أَعِدْنِي إِلَى أَحْسَنِ حَالٍ عِنْدَكَ',
      transliteration: 'Ya Mu\'idu a\'idni ila ahsani halin \'indak',
      translation: 'O Restorer, return me to the best state in Your sight.',
    },
  },
  {
    number: 60,
    arabic: 'الْمُحْيِي',
    transliteration: 'Al-Muhyi',
    meaning: 'The Giver of Life',
    reference: "Qur'an 30:50",
    explanation:
      "Al-Muhyi gives life — biological life to bodies, and spiritual life to hearts that had gone dead. The same One who greens a barren land after rain can green a barren heart. Every heartbeat and every flicker of faith is His gift, moment to moment.",
    dailyLife: [
      "When your heart feels dead in worship, Al-Muhyi is the reminder that the One who revives dead earth with rain can revive your heart with a single moment of sincerity.",
      "Seeing spring return to a bare tree, you can read it as a live demonstration of a name of Allah — and a promise about your own revival.",
    ],
    action:
      "Notice one sign of life today — a plant, a baby, your own breath — and thank Al-Muhyi for the life you didn't create.",
    dua: {
      arabic: 'يَا مُحْيِي أَحْيِ قَلْبِي بِنُورِ مَعْرِفَتِكَ',
      transliteration: 'Ya Muhyi ahyi qalbi bi-nuri ma\'rifatik',
      translation: 'O Giver of Life, give my heart life through the light of knowing You.',
    },
  },
  {
    number: 61,
    arabic: 'الْمُمِيت',
    transliteration: 'Al-Mumit',
    meaning: 'The Bringer of Death',
    reference: "Qur'an 57:2",
    explanation:
      "Al-Mumit is the One who brings death, in His time and by His decree — the appointed end that no one escapes and no one meets early. Remembering this name is not morbid; it is the great clarifier of what actually matters. Death from Him is a transition, not an annihilation.",
    dailyLife: [
      "When you're sweating a trivial worry, remembering Al-Mumit — that this life ends — sifts the genuinely important from the noise very quickly.",
      "When you're putting off making things right with Allah or with people, this name reminds you the window is finite and known only to Him.",
    ],
    action:
      "Ask yourself once today: if this were my last week, what would I fix? Then do one small piece of it.",
    dua: {
      arabic: 'اللَّهُمَّ يَا مُمِيتُ أَحْسِنْ خَاتِمَتِي وَتَوَفَّنِي وَأَنْتَ رَاضٍ عَنِّي',
      transliteration: 'Allahumma ya Mumitu ahsin khatimati wa tawaffani wa anta radin \'anni',
      translation: 'O Allah, O Bringer of Death, make my end good and take my soul while You are pleased with me.',
    },
  },
  {
    number: 62,
    arabic: 'الْحَيّ',
    transliteration: 'Al-Hayy',
    meaning: 'The Ever-Living',
    reference: "Qur'an 2:255",
    explanation:
      "Al-Hayy is the Ever-Living — life that had no beginning and will have no end, life in its most complete and perfect form. Everything else that lives borrows its life from Him. He never dies, never sleeps, and is never unavailable when you call.",
    dailyLife: [
      "When you're relying on people who inevitably let you down or pass away, Al-Hayy is the anchor that never dies and never leaves — the safe place for ultimate trust.",
      "When grief over loss overwhelms you, this name is a reminder to put your deepest reliance on the One who does not die.",
    ],
    action:
      "When you feel let down by someone today, redirect the deepest part of your reliance to Al-Hayy — 'Ya Hayyu Ya Qayyum'.",
    dua: {
      arabic: 'يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ',
      transliteration: 'Ya Hayyu ya Qayyumu bi-rahmatika astaghith',
      translation: 'O Ever-Living, O Self-Subsisting, by Your mercy I seek relief.',
    },
  },
  {
    number: 63,
    arabic: 'الْقَيُّوم',
    transliteration: 'Al-Qayyum',
    meaning: 'The Self-Subsisting, Sustainer of All',
    reference: "Qur'an 2:255",
    explanation:
      "Al-Qayyum subsists by Himself, needing nothing, while everything else subsists only through Him — He holds all of existence in place at every instant. If His sustaining hand withdrew for a moment, all things would collapse. You are being actively upheld right now by this name.",
    dailyLife: [
      "When you feel you're barely holding your life together, Al-Qayyum is the reminder that you were never actually the one holding it up — He is.",
      "In a sleepless, anxious night, calling 'Ya Qayyum' turns to the One who never sleeps and is managing the universe while you rest.",
    ],
    action:
      "Tonight before sleep, hand the running of everything you can't control to Al-Qayyum, who stays awake over it all.",
    dua: {
      arabic: 'يَا حَيُّ يَا قَيُّومُ أَصْلِحْ لِي شَأْنِي كُلَّهُ',
      transliteration: 'Ya Hayyu ya Qayyumu aslih li sha\'ni kullah',
      translation: 'O Ever-Living, O Self-Subsisting, set right all of my affairs.',
    },
  },
  {
    number: 64,
    arabic: 'الْوَاجِد',
    transliteration: 'Al-Wajid',
    meaning: 'The Finder, The Resourceful',
    reference: "Qur'an 93:7",
    explanation:
      "Al-Wajid finds and possesses whatever He wills — nothing He seeks is beyond His reach, and He lacks nothing. He is perfectly resourceful, never at a loss and never in want. Whatever you need that seems unfindable, He can bring it into being.",
    dailyLife: [
      "When you've searched everywhere for a solution and found none, Al-Wajid is the One for whom no resource is out of reach.",
      "When you feel you lack what it takes to handle something, this name reminds you the Resourceful One is not limited by your limited means.",
    ],
    action:
      "Bring one 'I can't find a way' problem to Al-Wajid today and ask Him, the Resourceful, to find the way you can't.",
    dua: {
      arabic: 'يَا وَاجِدُ لَا تُفْقِدْنِي شَيْئًا أَحْتَاجُ إِلَيْهِ',
      transliteration: 'Ya Wajidu la tufqidni shay\'an ahtaju ilayh',
      translation: 'O Finder, do not let me lack anything I truly need.',
    },
  },
  {
    number: 65,
    arabic: 'الْمَاجِد',
    transliteration: 'Al-Majid',
    meaning: 'The Noble, The Illustrious',
    reference: "Qur'an 85:15",
    explanation:
      "Al-Majid (in this fuller form) is abundant in glory and generosity — nobility of essence combined with lavish goodness toward creation. His honour overflows into how generously He treats those beneath Him. It is greatness that expresses itself in kindness.",
    dailyLife: [
      "When you meet someone important who is also humble and generous, you've seen a faint echo of Al-Majid — and a model for how to carry any status you're given.",
      "When you want to be 'somebody', this name redefines nobility as generosity, not dominance.",
    ],
    action:
      "Treat someone 'beneath' you in status — in service, in age, in rank — with pointed generosity today, in imitation of Al-Majid.",
    dua: {
      arabic: 'يَا مَاجِدُ عَامِلْنِي بِكَرَمِكَ لَا بِعَمَلِي',
      transliteration: 'Ya Majidu \'amilni bi-karamika la bi-\'amali',
      translation: 'O Noble One, deal with me by Your generosity, not by my deeds.',
    },
  },
  {
    number: 66,
    arabic: 'الْوَاحِد',
    transliteration: 'Al-Wahid',
    meaning: 'The One',
    reference: "Qur'an 39:4",
    explanation:
      "Al-Wahid is One — unique, with no partner, no equal, and no one sharing in His divinity or His attributes. All the fractured loyalties of the heart are meant to converge on this single point. Tawhid, the core of Islam, is simply living as if this name is true.",
    dailyLife: [
      "When your heart is pulled in a dozen directions — pleasing this person, chasing that goal — Al-Wahid calls it back to one centre that simplifies everything.",
      "When you feel divided and scattered inside, meditating on the One can be strangely integrating: one Lord, one direction, one aim.",
    ],
    action:
      "Notice one thing today competing with Allah for the throne of your heart, and consciously return that seat to Al-Wahid.",
    dua: {
      arabic: 'يَا وَاحِدُ وَحِّدْ قَلْبِي عَلَى مَحَبَّتِكَ',
      transliteration: 'Ya Wahidu wahhid qalbi \'ala mahabbatik',
      translation: 'O One, unite my heart upon Your love.',
    },
  },
  {
    number: 67,
    arabic: 'الْأَحَد',
    transliteration: 'Al-Ahad',
    meaning: 'The Unique, The Indivisible',
    reference: "Qur'an 112:1",
    explanation:
      "Al-Ahad is uniquely One in a way that admits no division, no parts, and no plurality within Himself — an oneness beyond even the concept of counting. Al-Wahid denies any partner beside Him; Al-Ahad denies any composition within Him. He is utterly, indivisibly singular.",
    dailyLife: [
      "When you feel utterly alone, there's a quiet dignity in reflecting that the One you worship knows a solitude no creature does — and is enough, alone.",
      "When your understanding of God gets cluttered with images and comparisons, Al-Ahad strips it back to pure, uncompoundable oneness.",
    ],
    action:
      "Recite Surah Al-Ikhlas once today slowly, letting 'Qul huwa Allahu Ahad' actually sink in rather than passing over it.",
    dua: {
      arabic: 'قُلْ هُوَ اللَّهُ أَحَدٌ اللَّهُ الصَّمَدُ',
      transliteration: 'Qul huwa Allahu Ahad, Allahu as-Samad',
      translation: 'Say: He is Allah, the One; Allah, the Eternal Refuge.',
    },
  },
  {
    number: 68,
    arabic: 'الصَّمَد',
    transliteration: 'As-Samad',
    meaning: 'The Eternal, The Self-Sufficient Refuge',
    reference: "Qur'an 112:2",
    explanation:
      "As-Samad is the One everyone turns to in need while He needs no one — the eternal, self-sufficient master to whom all creatures ultimately go for their wants. He is full while all else is empty, the door that everything knocks on. Depending on Him is depending on the only truly independent Being.",
    dailyLife: [
      "When you notice how needy you are — for food, air, approval, help — As-Samad is the reminder of the one Being who needs nothing and can fill every gap.",
      "When you keep going to people to fill a need only He can fill, this name gently redirects your neediness to its proper address.",
    ],
    action:
      "The next time you feel a deep need today, take it first to As-Samad before you take it to any person.",
    dua: {
      arabic: 'يَا صَمَدُ إِلَيْكَ أَتَوَجَّهُ بِحَاجَتِي',
      transliteration: 'Ya Samadu ilayka atawajjahu bi-hajati',
      translation: 'O Self-Sufficient Refuge, to You I turn with my need.',
    },
  },
  {
    number: 69,
    arabic: 'الْقَادِر',
    transliteration: 'Al-Qadir',
    meaning: 'The All-Powerful, The Capable',
    reference: "Qur'an 46:33",
    explanation:
      "Al-Qadir is fully capable of doing whatever He wills — nothing is difficult for Him, and no outcome is beyond His power. The odds, the obstacles, and the impossibilities that stop us do not apply to Him. 'Impossible' is a word about our limits, not His.",
    dailyLife: [
      "When a situation looks statistically hopeless and everyone says it can't happen, Al-Qadir is the reminder that possibility isn't set by the odds but by His power.",
      "When you're tempted to give up on a du'a because 'it's just not realistic', this name asks: realistic for whom?",
    ],
    action:
      "Make one du'a today for something that feels impossible, addressing Al-Qadir — for whom it isn't.",
    dua: {
      arabic: 'يَا قَادِرُ أَنْتَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ فَاقْضِ حَاجَتِي',
      transliteration: 'Ya Qadiru anta \'ala kulli shay\'in qadirun fa-iqdi hajati',
      translation: 'O All-Powerful, You are capable of all things, so fulfil my need.',
    },
  },
  {
    number: 70,
    arabic: 'الْمُقْتَدِر',
    transliteration: 'Al-Muqtadir',
    meaning: 'The Omnipotent, The Prevailing',
    reference: "Qur'an 54:42",
    explanation:
      "Al-Muqtadir is the intensified form of power — total, prevailing, decisive omnipotence that carries out its will without any resistance succeeding. Where Al-Qadir affirms capability, Al-Muqtadir stresses that this power dominates and prevails absolutely. Nothing can stand against what He decides to do.",
    dailyLife: [
      "When a powerful force seems to be having its way unchecked — an illness, an injustice, a system — Al-Muqtadir reminds you there is a power above it that prevails.",
      "When you feel your plans are at the mercy of forces bigger than you, this name locates the biggest force of all with the One you're already asking.",
    ],
    action:
      "Surrender one outcome you've been anxiously trying to force today to Al-Muqtadir, whose power actually prevails.",
    dua: {
      arabic: 'يَا مُقْتَدِرُ بِقُدْرَتِكَ اكْفِنِي مَا أَهَمَّنِي',
      transliteration: 'Ya Muqtadiru bi-qudratika ikfini ma ahammani',
      translation: 'O Omnipotent, by Your power spare me what worries me.',
    },
  },
  {
    number: 71,
    arabic: 'الْمُقَدِّم',
    transliteration: 'Al-Muqaddim',
    meaning: 'The Expediter, The Bringer-Forward',
    reference: 'Sahih Muslim 771',
    explanation:
      "Al-Muqaddim brings forward and advances whatever and whomever He wills — hastening things, raising some ahead of others, moving events to their appointed front. The order of your life, what comes sooner and what comes later, is arranged by Him. Nothing arrives early or late by accident.",
    dailyLife: [
      "When someone 'behind' you races ahead and it stings, Al-Muqaddim is the reminder that He advances people by a wisdom that isn't about queue-jumping.",
      "When you're impatient for something to hurry up, this name is a place to ask Him to bring it forward — if it's good for you.",
    ],
    action:
      "Ask Al-Muqaddim today to advance one good thing you've been waiting on, and to put you forward in what pleases Him.",
    dua: {
      arabic: 'يَا مُقَدِّمُ قَدِّمْنِي فِي الْخَيْرِ وَلَا تُؤَخِّرْنِي',
      transliteration: 'Ya Muqaddimu qaddimni fi al-khayri wa la tu\'akhkhirni',
      translation: 'O Expediter, advance me in goodness and do not hold me back.',
    },
  },
  {
    number: 72,
    arabic: 'الْمُؤَخِّر',
    transliteration: "Al-Mu'akhkhir",
    meaning: 'The Delayer',
    reference: 'Sahih Muslim 771',
    explanation:
      "Al-Mu'akhkhir delays and postpones by His wisdom — holding some things back to their proper, later time. A delay from Him is not denial; it is precise timing you can't yet see the sense of. Often the very thing you begged to have sooner would have harmed you had it come early.",
    dailyLife: [
      "When a du'a has been 'delayed' for years, Al-Mu'akhkhir reframes it: not refused, but held for a moment that will serve you better.",
      "When you're frustrated something hasn't happened yet, this name invites you to trust the timing of the One who delays only for good reason.",
    ],
    action:
      "Take one delayed hope today and say 'You are Al-Mu'akhkhir; Your timing is better than mine' — and stop rushing it.",
    dua: {
      arabic: 'يَا مُؤَخِّرُ أَخِّرْ عَنِّي كُلَّ سُوءٍ وَعَجِّلْ لِي كُلَّ خَيْرٍ',
      transliteration: 'Ya Mu\'akhkhiru akhkhir \'anni kulla su\'in wa \'ajjil li kulla khayr',
      translation: 'O Delayer, keep every harm away from me and hasten every good to me.',
    },
  },
  {
    number: 73,
    arabic: 'الْأَوَّل',
    transliteration: 'Al-Awwal',
    meaning: 'The First',
    reference: "Qur'an 57:3",
    explanation:
      "Al-Awwal is the First, before whom there was nothing — no time, no matter, no cause. He precedes all beginnings and depends on nothing that came before. Whatever chain of causes you trace back, He is before the very first link.",
    dailyLife: [
      "When you trace your blessings back through the people and events that led to them, Al-Awwal is the First cause behind the whole chain — the One to actually thank.",
      "When you feel your story started badly or too late, this name reminds you the real First author of your life predates every human beginning.",
    ],
    action:
      "Trace one good thing in your life back through its causes today until you reach Al-Awwal, and thank Him at the source.",
    dua: {
      arabic: 'يَا أَوَّلُ يَا آخِرُ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ',
      transliteration: 'Ya Awwalu ya Akhiru ikfini bi-halalika \'an haramik',
      translation: 'O First, O Last, suffice me with what is lawful against what is forbidden.',
    },
  },
  {
    number: 74,
    arabic: 'الْآخِر',
    transliteration: 'Al-Akhir',
    meaning: 'The Last',
    reference: "Qur'an 57:3",
    explanation:
      "Al-Akhir is the Last, who remains after everything else has passed away — when all creation ends, He alone endures. He is the One you will return to when nothing you leaned on is left. Everything you hold has an expiry date except Him.",
    dailyLife: [
      "When you're overly attached to something that will not last — money, status, even people — Al-Akhir is the reminder of the one relationship that outlasts them all.",
      "At a funeral or a loss, this name reorients you to the One who remains when everything you can hold is gone.",
    ],
    action:
      "Loosen your grip on one thing you're over-attached to today by remembering it ends, but Al-Akhir remains.",
    dua: {
      arabic: 'يَا آخِرُ اجْعَلْ آخِرَ كَلَامِي لَا إِلَهَ إِلَّا اللَّهُ',
      transliteration: 'Ya Akhiru ij\'al akhira kalami la ilaha illa Allah',
      translation: 'O Last, make the last of my words "There is no god but Allah."',
    },
  },
  {
    number: 75,
    arabic: 'الظَّاهِر',
    transliteration: 'Az-Zahir',
    meaning: 'The Manifest',
    reference: "Qur'an 57:3",
    explanation:
      "Az-Zahir is the Manifest — so evident through His signs that all of creation points to Him for anyone who looks. He is above everything, higher than all. Every leaf, star, and heartbeat is a visible fingerprint of an invisible Maker.",
    dailyLife: [
      "On a day faith feels abstract, Az-Zahir invites you to just look — the sheer existence of anything at all is a manifest sign pointing back to Him.",
      "When you want a sign, this name says the signs are already everywhere; the task is to start noticing them.",
    ],
    action:
      "Pick one ordinary thing today — sunlight, a bird, your breath — and consciously read it as a sign pointing to Az-Zahir.",
    dua: {
      arabic: 'يَا ظَاهِرُ أَرِنِي آيَاتِكَ فِي كُلِّ شَيْءٍ',
      transliteration: 'Ya Zahiru arini ayatika fi kulli shay\'',
      translation: 'O Manifest, show me Your signs in everything.',
    },
  },
  {
    number: 76,
    arabic: 'الْبَاطِن',
    transliteration: 'Al-Batin',
    meaning: 'The Hidden, The Intimate',
    reference: "Qur'an 57:3",
    explanation:
      "Al-Batin is hidden — beyond the reach of sight and imagination, closer to you than you can perceive. Nothing encompasses Him, yet He encompasses all. He is nearer than your own jugular vein while remaining beyond full comprehension.",
    dailyLife: [
      "When Allah feels far away and unreachable, Al-Batin is the paradoxical comfort that He is actually nearer to you than your own thoughts.",
      "When you keep a secret so private you've told no one, this name reminds you the Hidden One is already intimately present within it, gently.",
    ],
    action:
      "In a private moment today, speak to Al-Batin about something you've told no one — He is already closer than your own breath.",
    dua: {
      arabic: 'يَا بَاطِنُ يَا قَرِيبُ اقْتَرِبْ مِنِّي بِرَحْمَتِكَ',
      transliteration: 'Ya Batinu ya Qaribu iqtarib minni bi-rahmatik',
      translation: 'O Hidden, O Near, draw close to me with Your mercy.',
    },
  },
  {
    number: 77,
    arabic: 'الْوَالِي',
    transliteration: 'Al-Wali',
    meaning: 'The Governor, The Patron of All',
    reference: "Qur'an 13:11",
    explanation:
      "Al-Wali governs and manages all of creation — every affair, everywhere, is under His command and care. Nothing runs on its own; the whole of existence is being administered by Him. The affairs that feel chaotic to you are, at the highest level, being governed with perfect control.",
    dailyLife: [
      "When the world's events feel out of control — headlines, crises, chaos — Al-Wali is the reminder that all of it is being governed, even where you can't see the order.",
      "When your own affairs feel like they're spinning, this name lets you hand the governing of them to the One already in charge.",
    ],
    action:
      "When the news or your own life feels chaotic today, say 'Ya Wali, You govern all of this' and let some of the weight off.",
    dua: {
      arabic: 'يَا وَالِي تَوَلَّ أَمْرِي وَلَا تَكِلْنِي إِلَى نَفْسِي',
      transliteration: 'Ya Wali tawalla amri wa la takilni ila nafsi',
      translation: 'O Governor, take charge of my affairs and do not leave me to myself.',
    },
  },
  {
    number: 78,
    arabic: 'الْمُتَعَالِي',
    transliteration: "Al-Muta'ali",
    meaning: 'The Most Exalted',
    reference: "Qur'an 13:9",
    explanation:
      "Al-Muta'ali is supremely exalted — far above every deficiency, every false notion, and everything creation could imagine of Him. He transcends all limits and comparisons. However high your concept of Him climbs, He is higher still.",
    dailyLife: [
      "When you shrink Allah down to fit your worries — as if He might not manage your problem — Al-Muta'ali corrects the scale: He is exalted far above such smallness.",
      "When people or ideologies claim ultimate authority, this name keeps the top spot reserved for the One truly above all.",
    ],
    action:
      "Catch one moment today where you've made Allah 'too small' for your problem, and consciously exalt Him above it.",
    dua: {
      arabic: 'يَا مُتَعَالِي ارْفَعْنِي إِلَيْكَ وَلَا تَجْعَلْنِي مِنَ الْغَافِلِينَ',
      transliteration: 'Ya Muta\'ali irfa\'ni ilayka wa la taj\'alni min al-ghafilin',
      translation: 'O Most Exalted, raise me toward You and do not make me among the heedless.',
    },
  },
  {
    number: 79,
    arabic: 'الْبَرّ',
    transliteration: 'Al-Barr',
    meaning: 'The Source of Goodness, The Most Kind',
    reference: "Qur'an 52:28",
    explanation:
      "Al-Barr is the source of all goodness and kindness — abundantly good to His creation, gentle in His dealings, and generous in overlooking faults. His goodness reaches even those who forget to thank Him. Every kindness you've ever received traces back to this name.",
    dailyLife: [
      "When you tally up how good your life actually is beneath the complaints, Al-Barr is the source behind all of it — the health, the safety, the small comforts.",
      "When you're kind to your own parents, that very goodness (birr) is named after a trace of His, and a way to draw near to Him.",
    ],
    action:
      "Do one act of kindness (birr) to a parent or elder today, in imitation of Al-Barr's goodness to you.",
    dua: {
      arabic: 'يَا بَرُّ عَامِلْنِي بِبِرِّكَ وَاجْعَلْنِي بَارًّا',
      transliteration: 'Ya Barru \'amilni bi-birrika wa ij\'alni barra',
      translation: 'O Source of Goodness, treat me with Your goodness and make me a doer of good.',
    },
  },
  {
    number: 80,
    arabic: 'التَّوَّاب',
    transliteration: 'At-Tawwab',
    meaning: 'The Accepter of Repentance',
    reference: "Qur'an 2:128",
    explanation:
      "At-Tawwab repeatedly turns back to His servant in acceptance every time the servant turns back to Him in repentance. The intensive form means He keeps accepting, no matter how often you return. He even inspires the repentance in the first place — the urge you feel to come back is itself His mercy pulling you.",
    dailyLife: [
      "When you're afraid you've repented and relapsed too many times for it to still count, At-Tawwab is the exact answer — He turns back to you every single time you turn to Him.",
      "When you feel the pull to make things right after a slip, recognise that pull itself as At-Tawwab already reaching toward you.",
    ],
    action:
      "Make a sincere tawbah today for one thing, and if you've repented of it before, do it anyway — At-Tawwab accepts the returning one, every time.",
    dua: {
      arabic: 'رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ',
      transliteration: 'Rabbi ighfir li wa tub \'alayya innaka anta at-Tawwabu ar-Rahim',
      translation: 'My Lord, forgive me and accept my repentance; You are the Accepter of Repentance, the Merciful.',
    },
  },
  {
    number: 81,
    arabic: 'الْمُنْتَقِم',
    transliteration: 'Al-Muntaqim',
    meaning: 'The Avenger',
    reference: "Qur'an 32:22",
    explanation:
      "Al-Muntaqim brings just retribution upon persistent, unrepentant wrongdoers — but only after giving them ample time and warning to turn back. His vengeance is never hasty or excessive; it is measured justice, not cruelty. For the oppressed who have no earthly recourse, it is a promise that wrongdoing will not go unanswered.",
    dailyLife: [
      "When you've been badly wronged and there's no way to get justice in this life, Al-Muntaqim lets you set down the burden of revenge — it is in far more capable, and far fairer, hands.",
      "This name also checks your own persistence in wrong: it's a sober reminder to be among those who turn back before the reckoning, relying on His mercy.",
    ],
    action:
      "Release one desire for personal revenge to Al-Muntaqim today, trusting His justice over your own, and forgive what you can.",
    dua: {
      arabic: 'اللَّهُمَّ لَا تَجْعَلْنِي مَحَلًّا لِنِقْمَتِكَ وَاعْفُ عَنِّي',
      transliteration: 'Allahumma la taj\'alni mahallan li-niqmatika wa\'fu \'anni',
      translation: 'O Allah, do not make me a target of Your retribution, and pardon me.',
    },
  },
  {
    number: 82,
    arabic: 'الْعَفُوّ',
    transliteration: "Al-'Afuww",
    meaning: 'The Pardoner, The Effacer of Sins',
    reference: "Qur'an 22:60",
    explanation:
      "Al-'Afuww not only forgives but erases the sin entirely, as if it never happened — going beyond Al-Ghafur's concealment to complete effacement. The scale of the sin is left with no trace against you. The Prophet ﷺ taught that Allah loves to pardon, which is why 'afw is the du'a to lean into during Laylat al-Qadr.",
    dailyLife: [
      "When shame keeps replaying an old sin, Al-'Afuww offers something bigger than being forgiven — being wiped clean, with the record itself erased.",
      "When you're deciding whether to hold a grudge, this name models a higher path than mere forgiveness: to pardon so completely you let the offence go entirely.",
    ],
    action:
      "Say the Prophet's du'a 'Allahumma innaka 'Afuwwun tuhibbu al-'afwa fa'fu 'anni' today, and pardon one person the way you're asking to be pardoned.",
    dua: {
      arabic: 'اللَّهُمَّ إِنَّكَ عَفُوٌّ تُحِبُّ الْعَفْوَ فَاعْفُ عَنِّي',
      transliteration: 'Allahumma innaka \'Afuwwun tuhibbu al-\'afwa fa\'fu \'anni',
      translation: 'O Allah, You are the Pardoner and love to pardon, so pardon me.',
    },
  },
  {
    number: 83,
    arabic: 'الرَّؤُوف',
    transliteration: "Ar-Ra'uf",
    meaning: 'The Most Kind, The Compassionate',
    reference: "Qur'an 9:117",
    explanation:
      "Ar-Ra'uf is intensely kind and tender — a compassion so gentle it seeks to spare you hardship and takes pity on your weakness. It is even softer and more careful than mercy, a kindness that doesn't want to see you strained. He is gentle with your struggles precisely because He knows how you were made.",
    dailyLife: [
      "When you're being hard on yourself for not being 'stronger', Ar-Ra'uf is the reminder that the One who made you is tender toward the very weakness you're punishing yourself for.",
      "When someone is struggling and your instinct is judgement, this name invites the gentler response of compassion for their weakness instead.",
    ],
    action:
      "Show pointed tenderness to one struggling person today — or to yourself — in imitation of Ar-Ra'uf's gentleness.",
    dua: {
      arabic: 'يَا رَؤُوفُ ارْأَفْ بِي وَبِعِبَادِكَ الضُّعَفَاءِ',
      transliteration: 'Ya Ra\'ufu ir\'af bi wa bi-\'ibadika ad-du\'afa\'',
      translation: 'O Most Kind, be tender with me and with Your weak servants.',
    },
  },
  {
    number: 84,
    arabic: 'مَالِكُ الْمُلْك',
    transliteration: 'Malik-ul-Mulk',
    meaning: 'Owner of All Sovereignty',
    reference: "Qur'an 3:26",
    explanation:
      "Malik-ul-Mulk owns all dominion absolutely — He gives power to whom He wills and strips it from whom He wills, freely, without answering to anyone. Every throne, title, and possession is on temporary loan from the true Owner. What He lends, He can recall; what He recalls, He can grant to someone else in an instant.",
    dailyLife: [
      "When you're gripping something tightly as 'mine' — a role, a possession, a position — Malik-ul-Mulk reminds you it was always on loan, which makes it easier to hold gently.",
      "When you envy someone's power or wealth, this name recalls that it was handed to them by an Owner who can redistribute at will, so it's not the fixed prize it looks like.",
    ],
    action:
      "Name one thing you call 'mine' today and mentally return its ownership to Malik-ul-Mulk — you're a caretaker, not the owner.",
    dua: {
      arabic: 'يَا مَالِكَ الْمُلْكِ آتِنِي مِنْ مُلْكِكَ مَا يُرْضِيكَ عَنِّي',
      transliteration: 'Ya Malika al-mulki atini min mulkika ma yurdika \'anni',
      translation: 'O Owner of all Sovereignty, grant me of Your dominion what earns Your pleasure with me.',
    },
  },
  {
    number: 85,
    arabic: 'ذُو الْجَلَالِ وَالْإِكْرَام',
    transliteration: 'Dhul-Jalali wal-Ikram',
    meaning: 'Lord of Majesty and Bounty',
    reference: "Qur'an 55:78",
    explanation:
      "Dhul-Jalali wal-Ikram unites two things we rarely hold together: overwhelming majesty (jalal) and lavish generosity and honour (ikram). He is awe-inspiring and intimately generous at once — you fear His greatness and hope in His kindness in the same breath. This is the balance of khawf and raja' the Qur'an keeps returning to.",
    dailyLife: [
      "When your relationship with Allah tilts too far into fear, His ikram pulls it back toward hope; when it drifts into careless familiarity, His jalal restores the awe.",
      "When you meet someone both impressive and kind, you glimpse a faint reflection of this name — and a model for carrying strength and gentleness together.",
    ],
    action:
      "In one du'a today, hold both at once: awe of His majesty and hope in His generosity — 'Ya Dhal-Jalali wal-Ikram'.",
    dua: {
      arabic: 'يَا ذَا الْجَلَالِ وَالْإِكْرَامِ بِرَحْمَتِكَ أَسْتَغِيثُ',
      transliteration: 'Ya Dhal-Jalali wal-Ikrami bi-rahmatika astaghith',
      translation: 'O Lord of Majesty and Bounty, by Your mercy I seek relief.',
    },
  },
  {
    number: 86,
    arabic: 'الْمُقْسِط',
    transliteration: 'Al-Muqsit',
    meaning: 'The Equitable, The Dispenser of Justice',
    reference: "Qur'an 5:42",
    explanation:
      "Al-Muqsit establishes equity and fairness, giving everyone exactly their due and loving those who are fair. His justice restores balance where people have tilted it. He is fair even to those who wronged others, weighing everything with perfect equity.",
    dailyLife: [
      "When you've been treated unfairly, Al-Muqsit is the reassurance that the ledger will be balanced with perfect equity, down to the smallest detail.",
      "When you hold power over others — as a parent, manager, or referee of any small dispute — this name calls you to the equity He loves.",
    ],
    action:
      "Find one situation today where you can restore fairness — settle a debt, correct an imbalance, give someone their due — for the love of Al-Muqsit.",
    dua: {
      arabic: 'يَا مُقْسِطُ اجْعَلْنِي مِنَ الْمُقْسِطِينَ الَّذِينَ تُحِبُّهُمْ',
      transliteration: 'Ya Muqsitu ij\'alni min al-muqsitina alladhina tuhibbuhum',
      translation: 'O Equitable One, make me among the just whom You love.',
    },
  },
  {
    number: 87,
    arabic: 'الْجَامِع',
    transliteration: "Al-Jami'",
    meaning: 'The Gatherer, The Uniter',
    reference: "Qur'an 3:9",
    explanation:
      "Al-Jami' gathers and unites — He will gather all of humanity on the Day of Judgement, and He brings together things scattered: hearts, families, and provisions from distant places. Nothing is so dispersed that He cannot reassemble it. What life has scattered, He is able to reunite.",
    dailyLife: [
      "When a family is fractured or friends have drifted apart, Al-Jami' is the One who can gather back together what has been scattered.",
      "When you feel your own life is in pieces — attention, energy, purpose all fragmented — this name is a place to ask for things to be brought back together.",
    ],
    action:
      "Make du'a to Al-Jami' today to reunite something scattered in your life — a relationship, or your own scattered focus.",
    dua: {
      arabic: 'يَا جَامِعُ اجْمَعْ شَمْلِي وَأَلِّفْ بَيْنَ قُلُوبِنَا',
      transliteration: 'Ya Jami\'u ijma\' shamli wa allif bayna qulubina',
      translation: 'O Gatherer, reunite what is scattered of me and join our hearts together.',
    },
  },
  {
    number: 88,
    arabic: 'الْغَنِيّ',
    transliteration: 'Al-Ghani',
    meaning: 'The Self-Sufficient, The Rich',
    reference: "Qur'an 39:7",
    explanation:
      "Al-Ghani is utterly free of need — rich in Himself, needing nothing from anyone, while everything needs Him. Your worship never benefits Him and your sin never harms Him; both are entirely for your own sake. He asks you to turn to Him out of love and your own need, not because He lacks anything.",
    dailyLife: [
      "When you're chasing 'enough' — enough money, enough security — Al-Ghani is the reminder that true richness is a state of not needing, found in nearness to Him, not in a number.",
      "When you feel that being closer to Allah is somehow for His benefit, this name corrects it: He is beyond needing you, so every step you take is purely your own gain.",
    ],
    action:
      "The next time you feel the ache of 'not enough' today, ask Al-Ghani for contentment (the real richness) rather than just for more.",
    dua: {
      arabic: 'اللَّهُمَّ يَا غَنِيُّ أَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ',
      transliteration: 'Allahumma ya Ghaniyyu aghnini bi-fadlika \'amman siwak',
      translation: 'O Allah, O Self-Sufficient, enrich me through Your bounty, free of need for anyone but You.',
    },
  },
  {
    number: 89,
    arabic: 'الْمُغْنِي',
    transliteration: 'Al-Mughni',
    meaning: 'The Enricher',
    reference: "Qur'an 53:48",
    explanation:
      "Al-Mughni enriches His creation — He is the One who makes others rich, filling their needs and freeing them from want. Where Al-Ghani is rich in Himself, Al-Mughni bestows richness on others. Whatever sufficiency you have is Him enriching you.",
    dailyLife: [
      "When you're financially stretched and don't see a way to be comfortable, Al-Mughni is the One who enriches from sources you can't map out.",
      "When your heart feels impoverished — empty, needy for approval — this name can enrich the heart with contentment, which is the richness that lasts.",
    ],
    action:
      "Ask Al-Mughni today to enrich you where you feel poorest — whether in your wallet or in your heart's contentment.",
    dua: {
      arabic: 'يَا مُغْنِي أَغْنِنِي بِالْقَنَاعَةِ وَبَارِكْ لِي فِيمَا رَزَقْتَنِي',
      transliteration: 'Ya Mughni aghnini bi-al-qana\'ati wa barik li fima razaqtani',
      translation: 'O Enricher, enrich me with contentment and bless what You have provided me.',
    },
  },
  {
    number: 90,
    arabic: 'الْمَانِع',
    transliteration: "Al-Mani'",
    meaning: 'The Preventer, The Withholder',
    reference: 'Sahih al-Bukhari 844',
    explanation:
      "Al-Mani' prevents and withholds by His wisdom — and when He withholds something, no force can grant it, just as when He gives, none can withhold. Sometimes His prevention is protection: He blocks what would have harmed you. Not getting something is often Him shielding you from it.",
    dailyLife: [
      "When a door slams shut on something you wanted, Al-Mani' invites you to consider He may be preventing a harm you couldn't foresee.",
      "When you're anxious about threats to what you love, this name reassures you He can withhold harm as easily as He withholds anything else.",
    ],
    action:
      "Take one recent 'no' in your life today and thank Al-Mani' for possibly withholding a harm you couldn't see.",
    dua: {
      arabic: 'اللَّهُمَّ لَا مَانِعَ لِمَا أَعْطَيْتَ وَلَا مُعْطِيَ لِمَا مَنَعْتَ',
      transliteration: 'Allahumma la mani\'a lima a\'tayta wa la mu\'tiya lima mana\'t',
      translation: 'O Allah, none can withhold what You give, and none can give what You withhold.',
    },
  },
  {
    number: 91,
    arabic: 'الضَّارّ',
    transliteration: 'Ad-Darr',
    meaning: 'The Distresser, The Allower of Harm',
    reference: "Qur'an 6:17",
    explanation:
      "Ad-Darr is the One who allows harm and hardship to reach a person by His decree — always for a wisdom, never in vain. It is always paired with An-Nafi', the Bringer of benefit: harm and benefit both flow from a single wise hand, so no created thing can truly harm or help you except by His leave. This frees you from fearing anyone but Him.",
    dailyLife: [
      "When you're afraid of what a person could do to you, Ad-Darr reframes it: no one harms you except by Allah's permission, so your fear belongs to Him alone.",
      "When hardship strikes, this name lets you meet it as something decreed with purpose, not random cruelty — and to look for the wisdom or growth folded inside it.",
    ],
    action:
      "The next time you fear someone's power to harm you today, remember no harm reaches you except by Allah's leave, and seek refuge in Him alone.",
    dua: {
      arabic: 'اللَّهُمَّ اكْشِفْ عَنِّي الضُّرَّ فَلَا كَاشِفَ لَهُ إِلَّا أَنْتَ',
      transliteration: 'Allahumma ikshif \'anni ad-durra fa-la kashifa lahu illa ant',
      translation: 'O Allah, remove harm from me, for none can remove it but You.',
    },
  },
  {
    number: 92,
    arabic: 'النَّافِع',
    transliteration: "An-Nafi'",
    meaning: 'The Bringer of Benefit',
    reference: "Qur'an 6:17",
    explanation:
      "An-Nafi' is the source of all benefit — nothing helps or profits you except by His will and permission. Paired with Ad-Darr, it means the power to benefit rests with Him alone, not with the means themselves. The medicine, the money, the connection — each is only a channel He chooses to send benefit through.",
    dailyLife: [
      "When you're leaning heavily on a means — a job, a person, a remedy — expecting it to save you, An-Nafi' redirects your reliance to the One who makes any means actually work.",
      "When you want to be of benefit to others, this name is where to ask for it — that your work and words carry real benefit, not just effort.",
    ],
    action:
      "Before relying on a means today — a medicine, a plan, a person — ask An-Nafi' to place the benefit in it, since it can't help without Him.",
    dua: {
      arabic: 'يَا نَافِعُ انْفَعْنِي بِمَا عَلَّمْتَنِي وَاجْعَلْنِي نَافِعًا لِعِبَادِكَ',
      transliteration: 'Ya Nafi\'u infa\'ni bima \'allamtani wa ij\'alni nafi\'an li-\'ibadik',
      translation: 'O Bringer of Benefit, benefit me with what You taught me and make me a benefit to Your servants.',
    },
  },
  {
    number: 93,
    arabic: 'النُّور',
    transliteration: 'An-Nur',
    meaning: 'The Light',
    reference: "Qur'an 24:35",
    explanation:
      "An-Nur is the Light of the heavens and the earth — the source of all guidance, clarity, and illumination, both the physical light of the world and the spiritual light of a guided heart. Darkness is merely the absence of Him. When confusion clouds your path, it is His light you're actually asking for.",
    dailyLife: [
      "When you feel lost, confused, or unable to see your way forward, An-Nur is the light that clears the fog — sometimes a single ayah lands and the path suddenly shows.",
      "When your heart feels dark and heavy, this name is where you ask for the inner illumination that lifts it.",
    ],
    action:
      "Recite one line of Qur'an today asking An-Nur to place its light in your heart and on the path in front of you.",
    dua: {
      arabic: 'اللَّهُمَّ اجْعَلْ فِي قَلْبِي نُورًا وَفِي بَصَرِي نُورًا',
      transliteration: 'Allahumma ij\'al fi qalbi nuran wa fi basari nura',
      translation: 'O Allah, place light in my heart and light in my sight.',
    },
  },
  {
    number: 94,
    arabic: 'الْهَادِي',
    transliteration: 'Al-Hadi',
    meaning: 'The Guide',
    reference: "Qur'an 25:31",
    explanation:
      "Al-Hadi guides — He shows the way, leads hearts to truth, and directs every creature to what sustains it. Guidance is ultimately His gift, not something you can manufacture by cleverness alone. You ask for it seventeen times a day minimum in 'ihdina as-sirat al-mustaqim'.",
    dailyLife: [
      "When you're genuinely torn about a decision and can't reason your way to clarity, Al-Hadi is the One to ask for guidance beyond your own limited view.",
      "When you long for someone you love to find their way, this name reminds you that guiding hearts is His domain — so you make du'a rather than despair or force.",
    ],
    action:
      "When you say 'ihdina as-sirat al-mustaqim' in salah today, slow down and actually mean it as a live request to Al-Hadi.",
    dua: {
      arabic: 'يَا هَادِي اهْدِنِي وَاهْدِ بِي وَاجْعَلْنِي سَبَبًا لِمَنِ اهْتَدَى',
      transliteration: 'Ya Hadi ihdini wa ihdi bi wa ij\'alni sababan li-man ihtada',
      translation: 'O Guide, guide me, guide others through me, and make me a means of guidance.',
    },
  },
  {
    number: 95,
    arabic: 'الْبَدِيع',
    transliteration: "Al-Badi'",
    meaning: 'The Incomparable Originator',
    reference: "Qur'an 2:117",
    explanation:
      "Al-Badi' originates creation with no prior model, in ways of unprecedented beauty and novelty — He invents without imitating, and nothing resembles His making. Every innovation you admire is a faint echo of the One who invented existence itself. He simply says 'Be', and it is.",
    dailyLife: [
      "Marvelling at something original and beautiful — a piece of art, an idea, a newborn's face — Al-Badi' is the ultimate source of all originality it reflects.",
      "When you feel stuck in stale patterns and can't imagine anything new, this name is where to ask for a fresh, unprecedented way out.",
    ],
    action:
      "Notice one strikingly beautiful or original thing today and trace it back to Al-Badi', the source of all novelty.",
    dua: {
      arabic: 'يَا بَدِيعَ السَّمَاوَاتِ وَالْأَرْضِ افْتَحْ لِي بَابًا لَمْ أَحْتَسِبْهُ',
      transliteration: 'Ya Badi\'a as-samawati wa al-ardi iftah li baban lam ahtasibh',
      translation: 'O Incomparable Originator of the heavens and earth, open for me a door I never expected.',
    },
  },
  {
    number: 96,
    arabic: 'الْبَاقِي',
    transliteration: 'Al-Baqi',
    meaning: 'The Everlasting',
    reference: "Qur'an 55:27",
    explanation:
      "Al-Baqi is the Everlasting — He remains forever while everything else perishes, permanent when all else is temporary. Anything you invest in Him and in the next life carries over; anything purely of this world expires. It's the name that helps you tell the lasting from the disposable.",
    dailyLife: [
      "When you're pouring your whole heart into something temporary, Al-Baqi asks whether you're building on what lasts or on what will vanish.",
      "When you grieve a loss, this name reorients you to the One and the reward that never pass away.",
    ],
    action:
      "Redirect one small effort today from something disposable toward something everlasting — a deed, a prayer, a kindness stored with Al-Baqi.",
    dua: {
      arabic: 'يَا بَاقِي اجْعَلْ عَمَلِي بَاقِيًا لِوَجْهِكَ الْكَرِيمِ',
      transliteration: 'Ya Baqi ij\'al \'amali baqiyan li-wajhika al-karim',
      translation: 'O Everlasting, make my deeds lasting, done for Your noble Face.',
    },
  },
  {
    number: 97,
    arabic: 'الْوَارِث',
    transliteration: 'Al-Warith',
    meaning: 'The Inheritor',
    reference: "Qur'an 15:23",
    explanation:
      "Al-Warith is the ultimate Inheritor — when all owners pass away, everything returns to Him, its true and only permanent owner. Every wealth and possession is a passing trust that reverts to Him in the end. Knowing this loosens the grip of greed and the fear of loss.",
    dailyLife: [
      "When you're anxious about securing an inheritance or legacy, Al-Warith reminds you that the final Inheritor of it all is Allah — which reframes what's actually worth stressing over.",
      "When you fear outliving your usefulness or losing what you've built, this name settles it: it was always going to return to Him anyway.",
    ],
    action:
      "Give a small amount of sadaqah today, sending it ahead to the One who inherits everything else you'll leave behind.",
    dua: {
      arabic: 'يَا وَارِثُ أَبْقِ لِي صَالِحَ الْعَمَلِ بَعْدَ فَنَائِي',
      transliteration: 'Ya Warithu abqi li saliha al-\'amali ba\'da fana\'i',
      translation: 'O Inheritor, let my righteous deeds remain for me after I pass away.',
    },
  },
  {
    number: 98,
    arabic: 'الرَّشِيد',
    transliteration: 'Ar-Rashid',
    meaning: 'The Guide to the Right Path',
    reference: "Qur'an 2:256",
    explanation:
      "Ar-Rashid directs all affairs with flawless right guidance and maturity — His governance is perfectly sound, needing no adviser and making no mistake. He steers everything toward its most sensible, correct end. When your own judgement fails you, His is the guidance that never misjudges.",
    dailyLife: [
      "When you doubt your own judgement after a decision that went wrong, Ar-Rashid is the perfectly sound guide to entrust your next choice to.",
      "When life seems to be steering somewhere senseless, this name reassures you a perfectly wise hand is directing affairs toward the right end.",
    ],
    action:
      "Before a decision today, admit your judgement is limited and ask Ar-Rashid to steer you toward the soundest path.",
    dua: {
      arabic: 'اللَّهُمَّ يَا رَشِيدُ أَرْشِدْنِي لِأَرْشَدِ أُمُورِي',
      transliteration: 'Allahumma ya Rashidu arshidni li-arshadi umuri',
      translation: 'O Allah, O Guide to the Right Path, direct me to the most rightly-guided of my affairs.',
    },
  },
  {
    number: 99,
    arabic: 'الصَّبُور',
    transliteration: 'As-Sabur',
    meaning: 'The Most Patient',
    reference: 'Sahih al-Bukhari 7378',
    explanation:
      "As-Sabur is patient beyond all measure — He does not hasten punishment, giving people vast time and countless chances to return, without His patience ever being from weakness. His patience is the calm of total power that is in no rush. Every day you're still given to fix things is a gift from this name.",
    dailyLife: [
      "When you're stuck in traffic, a slow queue, or a long wait for news, As-Sabur is the name to borrow patience from instead of letting the frustration boil.",
      "When you're exasperated at how slowly you or someone else is changing, this name models a patience that gives room without giving up.",
    ],
    action:
      "The next time you're stuck waiting today, say 'Ya Sabur' three times and notice whether your frustration shifts even a little.",
    dua: {
      arabic: 'يَا صَبُورُ ارْزُقْنِي صَبْرًا جَمِيلًا لَا شَكْوَى فِيهِ',
      transliteration: 'Ya Sabaru urzuqni sabran jamilan la shakwa fih',
      translation: 'O Most Patient, grant me a beautiful patience free of complaint.',
    },
  },
];

/**
 * Reference epoch for the daily cycle. Using a fixed anchor date means the
 * "Name of the Day" advances by exactly one each calendar day and cycles
 * through all 99 names systematically (~14 weeks) rather than at random,
 * as the spec requires. The same date always yields the same name for
 * everyone, so it can be discussed and shared.
 */
const CYCLE_EPOCH = Date.UTC(2024, 0, 1); // 1 Jan 2024
const MS_PER_DAY = 24 * 60 * 60 * 1000;

/** Number of whole days between the epoch and the given local date. */
function daysSinceEpoch(date: Date): number {
  // Normalise to local midnight so the name flips at the user's midnight.
  const localMidnight = new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime();
  return Math.floor((localMidnight - CYCLE_EPOCH) / MS_PER_DAY);
}

/** Zero-based index (0-98) of the name for a given date. */
export function getNameIndexForDate(date: Date = new Date()): number {
  const days = daysSinceEpoch(date);
  const len = asmaulHusna.length;
  return ((days % len) + len) % len;
}

/** The Name of Allah assigned to a given date (defaults to today). */
export function getNameOfDay(date: Date = new Date()): NameOfAllah {
  return asmaulHusna[getNameIndexForDate(date)];
}

/** Look up a name by its 1-based traditional number. */
export function getNameByNumber(n: number): NameOfAllah | undefined {
  return asmaulHusna.find((name) => name.number === n);
}
