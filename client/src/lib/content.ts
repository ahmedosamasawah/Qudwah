import { LearningPath, Madhhab, Role, Module, Lesson } from './types';

// Helper to create lessons content
const createCommonLessons = (role: Role): Module[] => [
  {
    id: 'basics',
    title: 'Foundations of Salah',
    titleAr: 'أركان الصلاة',
    description: 'Before we begin, let us understand the importance and prerequisites of prayer.',
    descriptionAr: 'قبل أن نبدأ، دعونا نفهم أهمية الصلاة وشروطها.',
    lessons: [
      {
        id: 'importance',
        title: 'The Station of Prayer',
        titleAr: 'مكانة الصلاة',
        description: 'Understanding why we pray and its spiritual significance.',
        descriptionAr: 'فهم سبب صلاتنا وأهميتها الروحية.',
        content: `
# The Pillar of Deen

The Prophet (peace be upon him) said: 
**رَأْسُ الأَمْرِ الإِسْلامُ وَعَمُودُهُ الصَّلاةُ**
*"The head of the matter is Islam, its pillar is the Prayer..."* (Tirmidhi)

Salah is your direct connection to your Creator. It is not just a ritual, but a meeting. When you stand for prayer, you are standing before the King of Kings.

### Intent (Niyyah)
Every action in Islam begins with intention. For prayer, the intention resides in the heart. You must know which prayer you are about to perform (e.g., Zuhr, Asr) and that you are doing it for the sake of Allah.
        `,
        contentAr: `
# عمود الدين

قال رسول الله صلى الله عليه وسلم:
**رَأْسُ الأَمْرِ الإِسْلامُ وَعَمُودُهُ الصَّلاةُ**
(رواه الترمذي)

الصلاة هي صلتك المباشرة بخالقك. ليست مجرد طقوس، بل هي لقاء. عندما تقف للصلاة، فأنت تقف بين يدي ملك الملوك.

### النية
إنما الأعمال بالنيات. في الصلاة، محل النية القلب. يجب أن تعرف أي صلاة ستقوم بها (مثل الظهر أو العصر) وأنك تفعل ذلك لوجه الله تعالى.
        `,
        durationMinutes: 5,
        isCompleted: false,
        arabicTerm: 'Salah',
      },
      {
        id: 'taharah',
        title: 'Purity (Taharah)',
        titleAr: 'الطهارة',
        description: 'Wudu and the conditions of purity required for prayer.',
        descriptionAr: 'الوضوء وشروط الطهارة المطلوبة للصلاة.',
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
        contentAr: `
# شروط الصلاة

قبل أن تدخل في الصلاة، يجب أن تتوفر شروط محددة:

1. **الطهارة من الحدث**: يجب أن تكون على وضوء.
2. **الطهارة من النجاسة**: يجب أن يكون جسدك وثيابك ومكان صلاتك طاهراً.
3. **ستر العورة**:
   - الرجال: من السرة إلى الركبة.
   - النساء: جميع الجسد ما عدا الوجه والكفين.
4. **استقبال القبلة**: التوجه نحو الكعبة المشرفة.
5. **دخول الوقت**: يجب أن يكون وقت الصلاة قد حان.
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
    titleAr: 'القيام',
    description: 'How to start the prayer and stand before Allah.',
    descriptionAr: 'كيف تبدأ الصلاة وتقف بين يدي الله.',
    lessons: [
      {
        id: 'takbir',
        title: 'Takbirat al-Ihram',
        titleAr: 'تكبيرة الإحرام',
        description: 'The opening declaration that enters you into the sacred state.',
        descriptionAr: 'الإعلان الافتتاحي الذي يدخلك في الصلاة.',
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
        contentAr: `
# تكبيرة الإحرام

تبدأ الصلاة بتكبيرة الإحرام، وهي قول:

**اللَّهُ أَكْبَرُ**

### كيف تؤديها:
1. استقبل القبلة.
2. ارفع يديك.
3. قل "الله أكبر".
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

const getHandPlacementAr = (madhhab: Madhhab): string => {
  switch (madhhab) {
    case 'hanafi': return "الرجال: وضع اليدين تحت السرة، اليد اليمنى تمسك بالرسغ الأيسر. النساء: وضع اليدين على الصدر.";
    case 'shafii': return "وضع اليدين فوق السرة وتحت الصدر، اليد اليمنى تمسك بالساعد الأيسر.";
    case 'maliki': return "المشهور هو إرسال اليدين (السدل)، وإن كان القبض (وضع اليدين على الصدر) جائزاً أيضاً.";
    case 'hanbali': return "وضع اليدين تحت السرة، اليد اليمنى فوق اليسرى.";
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

const getRecitationRuleAr = (role: Role, madhhab: Madhhab): string => {
  if (role === 'mamum') {
    if (madhhab === 'hanafi') return "لا تقرأ الفاتحة خلف الإمام. قراءة الإمام تكفيك.";
    if (madhhab === 'shafii') return "يجب عليك قراءة الفاتحة خلف الإمام في جميع الصلوات، حتى الجهرية، بعد أن ينتهي الإمام من قراءتها.";
    return "اقرأ الفاتحة سراً في الصلوات السرية. في الصلوات الجهرية، استمع للإمام.";
  }
  return "اقرأ الفاتحة في كل ركعة. هذا ركن من أركان الصلاة.";
};

export const getLearningPath = (madhhab: Madhhab, role: Role): LearningPath => {
  const commonModules = createCommonLessons(role);
  
  // Customize the Takbir lesson with Madhhab specifics
  const standingModule = commonModules.find(m => m.id === 'standing');
  if (standingModule) {
    standingModule.lessons.push({
      id: 'hands',
      title: 'Position of Hands',
      titleAr: 'وضعية اليدين',
      description: `Where to place your hands according to the ${madhhab} school.`,
      descriptionAr: `أين تضع يديك وفق المذهب ${madhhab === 'hanafi' ? 'الحنفي' : madhhab === 'shafii' ? 'الشافعي' : madhhab === 'maliki' ? 'المالكي' : 'الحنبلي'}.`,
      content: `
# Hand Placement (${madhhab.charAt(0).toUpperCase() + madhhab.slice(1)})

After saying the Takbir, the placement of hands differs among the schools.

### The Ruling
**${getHandPlacement(madhhab)}**

### Focus
Keep your eyes focused on the place of Sujud (prostration). Do not look around.
      `,
      contentAr: `
# وضعية اليدين (${madhhab === 'hanafi' ? 'الحنفي' : madhhab === 'shafii' ? 'الشافعي' : madhhab === 'maliki' ? 'المالكي' : 'الحنبلي'})

بعد تكبيرة الإحرام، يختلف وضع اليدين باختلاف المذاهب.

### الحكم
**${getHandPlacementAr(madhhab)}**

### التركيز
اجعل نظرك موضع سجودك. لا تلتفت.
      `,
      durationMinutes: 2,
      isCompleted: false,
      fiqhNotes: {
        [madhhab]: "This is the established position in the reliable books of the Madhhab."
      },
      fiqhNotesAr: {
        [madhhab]: "هذا هو المعتمد في كتب المذهب."
      }
    });

    standingModule.lessons.push({
      id: 'recitation',
      title: 'Recitation (Qira\'ah)',
      titleAr: 'القراءة',
      description: `Rules of reciting Al-Fatiha as a ${role}.`,
      descriptionAr: `أحكام قراءة الفاتحة بصفتك ${role === 'imam' ? 'إماماً' : 'مأموماً'}.`,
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
      contentAr: `
# قراءة الفاتحة

قال رسول الله صلى الله عليه وسلم: *"لا صلاة لمن لم يقرأ بفاتحة الكتاب."*

**بِسْمِ اللَّهِ الرَّحْمَٰنِ الرَّحِيمِ**
**الْحَمْدُ لِلَّهِ رَبِّ الْعَالَمِينَ**
**الرَّحْمَٰنِ الرَّحِيمِ**
**مَالِكِ يَوْمِ الدِّينِ**
**إِيَّاكَ نَعْبُدُ وَإِيَّاكَ نَسْتَعِينُ**
**اهْدِنَا الصِّرَاطَ الْمُسْتَقِيمَ**
**صِرَاطَ الَّذِينَ أَنْعَمْتَ عَلَيْهِمْ غَيْرِ الْمَغْضُوبِ عَلَيْهِمْ وَلَا الضَّالِّينَ**

### واجبك كـ ${role === 'imam' ? 'إمام' : 'مأموم'} (${madhhab === 'hanafi' ? 'حنفي' : madhhab === 'shafii' ? 'شافعي' : madhhab === 'maliki' ? 'مالكي' : 'حنبلي'})
${getRecitationRuleAr(role, madhhab)}

${role === 'imam' ? "بصفتك إماماً، يجب أن تكون قراءتك واضحة وصحيحة. اجهر بالقراءة في أول ركعتين من الفجر والمغرب والعشاء." : ""}
      `,
      durationMinutes: 5,
      isCompleted: false,
    });
  }

  // Add Ruku and Sujud modules
  commonModules.push({
    id: 'actions',
    title: 'Ruku & Sujud',
    titleAr: 'الركوع والسجود',
    description: 'Bowing and Prostrating with correctness.',
    descriptionAr: 'الركوع والسجود بشكل صحيح.',
    lessons: [
      {
        id: 'ruku',
        title: 'The Bowing (Ruku)',
        titleAr: 'الركوع',
        description: 'How to bow perfectly.',
        descriptionAr: 'كيفية الركوع الصحيح.',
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
        contentAr: `
# الركوع

انحنِ بخصرك حتى يستقيم ظهرك. ضع يديك على ركبتيك مع تفريق الأصابع.

### أذكار الركوع
قل ثلاث مرات:

**سُبْحَانَ رَبِّيَ الْعَظِيمِ**

${madhhab === 'hanafi' ? "**ملاحظة:** يباعد الرجال مرفقيهم عن جوانبهم. وتضم النساء مرفقيهن." : ""}
        `,
        durationMinutes: 4,
        isCompleted: false,
        arabicTerm: 'Ruku'
      },
      {
        id: 'sujud',
        title: 'The Prostration (Sujud)',
        titleAr: 'السجود',
        description: 'The closest a servant is to their Lord.',
        descriptionAr: 'أقرب ما يكون العبد من ربه.',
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
        contentAr: `
# السجود

اسجد على سبعة أعظم:
1. الجبهة (والأنف)
2. الكفين
3. الركبتين
4. القدمين (أطراف الأصابع تجاه القبلة)

### أذكار السجود
قل ثلاث مرات:

**سُبْحَانَ رَبِّيَ الْأَعْلَى**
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
    titleAr: `مسار الصلاة: ${madhhab === 'hanafi' ? 'الحنفي' : madhhab === 'shafii' ? 'الشافعي' : madhhab === 'maliki' ? 'المالكي' : 'الحنبلي'} - ${role === 'imam' ? 'الإمام' : 'المأموم'}`,
    description: `A complete guide to mastering the prayer according to the ${madhhab} school for a ${role}.`,
    descriptionAr: `دليل كامل لإتقان الصلاة وفق المذهب ${madhhab === 'hanafi' ? 'الحنفي' : madhhab === 'shafii' ? 'الشافعي' : madhhab === 'maliki' ? 'المالكي' : 'الحنبلي'} لـ ${role === 'imam' ? 'الإمام' : 'المأموم'}.`,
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
