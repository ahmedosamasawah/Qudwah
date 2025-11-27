import { LearningPath, Madhhab, Role, Module, Lesson } from './types';

// Helper to create lessons content
const createCommonLessons = (role: Role): Module[] => [
  {
    id: 'basics',
    title: 'Foundations of Salah',
    description: 'Before we begin, let us understand the importance and prerequisites of prayer.',
    lessons: [
      {
        id: 'importance',
        title: 'The Station of Prayer',
        description: 'Understanding why we pray and its spiritual significance.',
        content: `
# The Pillar of Deen

The Prophet (peace be upon him) said: 
**رَأْسُ الأَمْرِ الإِسْلامُ وَعَمُودُهُ الصَّلاةُ**
*"The head of the matter is Islam, its pillar is the Prayer..."* (Tirmidhi)

Salah is your direct connection to your Creator. It is not just a ritual, but a meeting. When you stand for prayer, you are standing before the King of Kings.

### Intent (Niyyah)
Every action in Islam begins with intention. For prayer, the intention resides in the heart. You must know which prayer you are about to perform (e.g., Zuhr, Asr) and that you are doing it for the sake of Allah.
        `,
        durationMinutes: 5,
        isCompleted: false,
        arabicTerm: 'Salah',
      },
      {
        id: 'taharah',
        title: 'Purity (Taharah)',
        description: 'Wudu and the conditions of purity required for prayer.',
        content: `
# Conditions of Prayer

Before you can enter the state of prayer, you must meet specific conditions (Shuroot):

1. **Purity from Hadath**: You must be in a state of Wudu (ablution).
2. **Purity from Najasah**: Your body, clothes, and place of prayer must be free from impurities.
3. **Covering the Awrah**: 
   - Men: Navel to knees.
   - Women: Entire body except face and hands.
4. **Facing the Qiblah**: Turning towards the Kaaba in Mecca.
5. **Time**: The prayer time must have entered.
        `,
        durationMinutes: 7,
        isCompleted: false,
        arabicTerm: 'Taharah',
      }
    ]
  },
  {
    id: 'standing',
    title: 'The Standing (Qiyam)',
    description: 'How to start the prayer and stand before Allah.',
    lessons: [
      {
        id: 'takbir',
        title: 'Takbirat al-Ihram',
        description: 'The opening declaration that enters you into the sacred state.',
        content: `
# The Opening Takbir

The prayer begins with **Takbirat al-Ihram**. This is the saying of:

**اللَّهُ أَكْبَرُ**
*"Allahu Akbar"* (Allah is the Greatest).

### How to perform it:
1. Face the Qiblah.
2. Raise your hands.
3. Say "Allahu Akbar".
        `,
        durationMinutes: 3,
        isCompleted: false,
        arabicTerm: 'Takbir',
      }
    ]
  }
];

// Specialized content generators
const getHandPlacement = (madhhab: Madhhab): string => {
  switch (madhhab) {
    case 'hanafi': return "Men: Place hands below the navel, right hand grasping the left wrist. Women: Place hands on the chest.";
    case 'shafii': return "Place hands above the navel and below the chest, right hand holding the left forearm/wrist.";
    case 'maliki': return "The preferred view (Mashhur) is to leave the hands hanging at the sides (Sadl), though placing them on the chest is also permitted (Qabd).";
    case 'hanbali': return "Place hands below the navel, right hand over the left.";
    default: return "";
  }
};

const getRecitationRule = (role: Role, madhhab: Madhhab): string => {
  if (role === 'mamum') {
    if (madhhab === 'hanafi') return "Do not recite Al-Fatiha behind the Imam. The Imam's recitation suffices for you.";
    if (madhhab === 'shafii') return "You MUST recite Al-Fatiha behind the Imam in all prayers, even audible ones, after the Imam finishes his recitation.";
    return "Recite Al-Fatiha silently in quiet prayers. In audible prayers, listen to the Imam.";
  }
  return "Recite Al-Fatiha in every Rak'ah. This is a pillar of the prayer.";
};

export const getLearningPath = (madhhab: Madhhab, role: Role): LearningPath => {
  const commonModules = createCommonLessons(role);
  
  // Customize the Takbir lesson with Madhhab specifics
  const standingModule = commonModules.find(m => m.id === 'standing');
  if (standingModule) {
    standingModule.lessons.push({
      id: 'hands',
      title: 'Position of Hands',
      description: `Where to place your hands according to the ${madhhab} school.`,
      content: `
# Hand Placement (${madhhab.charAt(0).toUpperCase() + madhhab.slice(1)})

After saying the Takbir, the placement of hands differs among the schools.

### The Ruling
**${getHandPlacement(madhhab)}**

### Focus
Keep your eyes focused on the place of Sujud (prostration). Do not look around.
      `,
      durationMinutes: 2,
      isCompleted: false,
      fiqhNotes: {
        [madhhab]: "This is the established position in the reliable books of the Madhhab."
      }
    });

    standingModule.lessons.push({
      id: 'recitation',
      title: 'Recitation (Qira\'ah)',
      description: `Rules of reciting Al-Fatiha as a ${role}.`,
      content: `
# Reciting Al-Fatiha

The Prophet (peace be upon him) said: *"There is no prayer for the one who does not recite the Opening of the Book (Al-Fatiha)."*

**بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ**
**الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ**
**الرَّحْمَٰنِ الرَّحِيمِ**
**مَالِكِ يَوْمِ الدِّينِ**
**إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ**
**اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ**
**صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ**

### Your Duty as a ${role.charAt(0).toUpperCase() + role.slice(1)} (${madhhab})
${getRecitationRule(role, madhhab)}

${role === 'imam' ? "As an Imam, your recitation must be clear and correct. In Fajr, Maghrib, and Isha, recite aloud in the first two Rak'ahs." : ""}
      `,
      durationMinutes: 5,
      isCompleted: false,
    });
  }

  // Add Ruku and Sujud modules
  commonModules.push({
    id: 'actions',
    title: 'Ruku & Sujud',
    description: 'Bowing and Prostrating with correctness.',
    lessons: [
      {
        id: 'ruku',
        title: 'The Bowing (Ruku)',
        description: 'How to bow perfectly.',
        content: `
# Ruku (Bowing)

Bend at the waist until your back is straight. Place your hands on your knees, fingers spread.

### Adhkar of Ruku
Say this three times:

**سُبْحَانَ رَبِّيَ الْعَظِيمِ**
*"Subhana Rabbiyal Azeem"* 
(Glory be to my Lord, the Magnificent)

${madhhab === 'hanafi' ? "**Note:** Men should keep elbows away from sides. Women should keep them close and tuck in." : ""}
        `,
        durationMinutes: 4,
        isCompleted: false,
        arabicTerm: 'Ruku'
      },
      {
        id: 'sujud',
        title: 'The Prostration (Sujud)',
        description: 'The closest a servant is to their Lord.',
        content: `
# Sujud (Prostration)

Go down to the floor placing 7 bones on the ground:
1. Forehead (and nose)
2. Two palms
3. Two knees
4. Two feet (toes facing Qiblah)

### Adhkar of Sujud
Say this three times:

**سُبْحَانَ رَبِّيَ الْأَعْلَى**
*"Subhana Rabbiyal A'la"* 
(Glory be to my Lord, the Most High)
        `,
        durationMinutes: 5,
        isCompleted: false,
        arabicTerm: 'Sujud'
      }
    ]
  });

  return {
    id: `${madhhab}-${role}`,
    madhhab,
    role,
    title: `Prayer Path: ${madhhab.charAt(0).toUpperCase() + madhhab.slice(1)} ${role.charAt(0).toUpperCase() + role.slice(1)}`,
    description: `A complete guide to mastering the prayer according to the ${madhhab} school for a ${role}.`,
    modules: commonModules
  };
};

export const getAllPaths = () => {
  const madhhabs: Madhhab[] = ['shafii', 'hanafi', 'maliki', 'hanbali'];
  const roles: Role[] = ['imam', 'mamum'];
  const paths: LearningPath[] = [];

  madhhabs.forEach(m => {
    roles.forEach(r => {
      paths.push(getLearningPath(m, r));
    });
  });

  return paths;
};
