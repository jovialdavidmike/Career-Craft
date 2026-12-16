/**
 * ============================================================================
 * CAREER CRAFT ACADEMY — CENTRALIZED EDITABLE WEBSITE CONTENT
 * ============================================================================
 * Update all school details, placeholders, competition notes, news cards,
 * and gallery photos in this single file. You do not need to edit layout files
 * when updating text or adding new photographs.
 * ============================================================================
 */

export type GalleryCategory =
  | 'MTN Competition'
  | 'Spelling Bee'
  | 'Classroom & School Life';

export interface GalleryPhotoItem {
  id: string;
  /**
   * Path or URL to the compressed photo (for example: "/assets/curated/mtn-frame-02.jpg").
   */
  image: string;
  title: string;
  caption: string;
  alt: string;
  category: GalleryCategory;
  /** Controls visual rhythm in the masonry gallery: 'tall' | 'wide' | 'square' */
  aspect: 'tall' | 'wide' | 'square';
  /** Helpful note shown on the placeholder frame if an image path is ever blank */
  uploadHint: string;
}

/**
 * ============================================================================
 * GALLERY PHOTOS DATA LIST (12 Curated Photos — No Page Duplicates)
 * ============================================================================
 * HOW TO ADD A NEW PHOTO LATER:
 * 1. Place your compressed .jpg or .webp photo inside `public/photos/` (or `public/assets/`).
 * 2. Copy one of the blocks below and paste it into this list.
 * 3. Update `id` (must be unique), `image` (e.g., "/photos/your-photo.jpg"),
 *    `title`, `caption`, `alt`, `aspect` ('wide' for landscape, 'tall' for portrait),
 *    and `category` ('MTN Competition', 'Spelling Bee', or 'Classroom & School Life').
 * ============================================================================
 */
export const GALLERY_PHOTOS: GalleryPhotoItem[] = [
  {
    id: 'mtn-frame-02',
    image: '/assets/curated/mtn-frame-02.jpg',
    title: 'MTN mPulse Spelling Bee — Student Delegate',
    caption: 'Our student in uniform at the MTN mPulse Spelling Bee 2026.',
    alt: 'Career Craft Academy student wearing sky-blue shirt and red tie inside the MTN mPulse Spelling Bee 2026 frame',
    category: 'MTN Competition',
    aspect: 'tall',
    uploadHint: 'MTN mPulse Spelling Bee 2026',
  },
  {
    id: 'classroom-02',
    image: '/assets/aistudio/classroom-02_7ecd5b99.jpg',
    title: 'Practical Science Demonstration',
    caption: 'Students observing an evaporation and condensation experiment in class.',
    alt: 'Career Craft Academy students gathered around a live evaporation and condensation science demonstration',
    category: 'Classroom & School Life',
    aspect: 'wide',
    uploadHint: 'Practical Science Demonstration',
  },
  {
    id: 'mtn-frame-06',
    image: '/assets/curated/mtn-frame-06.jpg',
    title: 'MTN mPulse Spelling Bee — Representative',
    caption: 'Career Craft Academy pupil representing the school at the MTN competition.',
    alt: 'Career Craft Academy student in sky-blue uniform and red neck ribbon holding the MTN mPulse Spelling Bee 2026 frame',
    category: 'MTN Competition',
    aspect: 'tall',
    uploadHint: 'MTN mPulse Spelling Bee 2026',
  },
  {
    id: 'spelling-bee-03',
    image: '/assets/aistudio/spelling-bee-03_7a40bcdc.jpg',
    title: 'Certificate of Achievement — Spelling Bee',
    caption: 'Presentation of the Millicent Ukachukwu Spelling Bee Certificate of Achievement.',
    alt: 'Student and staff member holding a Millicent Ukachukwu Spelling Bee Certificate of Achievement',
    category: 'Spelling Bee',
    aspect: 'tall',
    uploadHint: 'Spelling Bee Certificate of Achievement',
  },
  {
    id: 'mtn-02',
    image: '/assets/aistudio/mtn-02_0a2876c8.jpg',
    title: 'MTN mPulse Spelling Bee — Contestant Session',
    caption: 'Contestants seated in the competition hall during the MTN mPulse Spelling Bee.',
    alt: 'Students wearing yellow MTN mPulse Spelling Bee shirts and contestant number bibs inside the hall',
    category: 'MTN Competition',
    aspect: 'wide',
    uploadHint: 'MTN mPulse Spelling Bee Contestants',
  },
  {
    id: 'classroom-01',
    image: '/assets/aistudio/classroom-01_a45b3fe2.jpg',
    title: 'Focused Classroom Learning',
    caption: 'Students taking notes during an interactive class session.',
    alt: 'Career Craft Academy students seated at wooden desks writing in notebooks during a lesson',
    category: 'Classroom & School Life',
    aspect: 'wide',
    uploadHint: 'Focused Classroom Learning',
  },
  {
    id: 'mtn-frame-05',
    image: '/assets/curated/mtn-frame-05.jpg',
    title: 'MTN mPulse Spelling Bee — Contestant Portrait',
    caption: 'Our student smiling at the MTN mPulse Spelling Bee Abuja Regional Final 2026.',
    alt: 'Career Craft Academy student smiling inside the MTN mPulse Spelling Bee 2026 frame',
    category: 'MTN Competition',
    aspect: 'tall',
    uploadHint: 'MTN mPulse Spelling Bee 2026',
  },
  {
    id: 'school-life-03',
    image: '/assets/aistudio/school-life-03_644bf76b.jpg',
    title: 'Teacher and Students Moment',
    caption: 'Warm classroom rapport between teacher and learners at Career Craft Academy.',
    alt: 'Smiling teacher taking a group photo with Career Craft Academy students inside the classroom',
    category: 'Classroom & School Life',
    aspect: 'tall',
    uploadHint: 'Teacher and Students Moment',
  },
  {
    id: 'classroom-03',
    image: '/assets/aistudio/classroom-03_baf166c9.jpg',
    title: 'Hands-On Craft & Creative Activity',
    caption: 'Students working with colourful paper materials during a practical class project.',
    alt: 'Students in Career Craft Academy uniform holding colourful craft paper strips in the classroom',
    category: 'Classroom & School Life',
    aspect: 'wide',
    uploadHint: 'Hands-On Craft Activity',
  },
  {
    id: 'spelling-bee-02',
    image: '/assets/aistudio/spelling-bee-02_05c954b4.jpg',
    title: 'Spelling Bee Award Presentation',
    caption: 'Third Place (Lower Primary) award presentation with school leaders.',
    alt: 'Two Career Craft Academy staff members with Lower Primary student holding the Third Place Spelling Bee award board',
    category: 'Spelling Bee',
    aspect: 'tall',
    uploadHint: 'Spelling Bee Award Presentation',
  },
  {
    id: 'school-life-01',
    image: '/assets/aistudio/school-life-01_14ec40bd.jpg',
    title: 'School Assembly & Courtyard Gathering',
    caption: 'Students seated in the school courtyard during a general assembly.',
    alt: 'Career Craft Academy students gathered in rows in the school courtyard listening to staff',
    category: 'Classroom & School Life',
    aspect: 'wide',
    uploadHint: 'School Courtyard Assembly',
  },
  {
    id: 'school-life-02',
    image: '/assets/aistudio/school-life-02_743f743f.jpg',
    title: 'Student Excursion & Outdoor Group',
    caption: 'Career Craft Academy students dressed in uniform during an external school outing.',
    alt: 'Group of Career Craft Academy students in light-blue uniforms and red ties standing outdoors under trees',
    category: 'Classroom & School Life',
    aspect: 'wide',
    uploadHint: 'Student Excursion Group',
  },
];

/**
 * ============================================================================
 * GENERAL SCHOOL DETAILS, PLACEHOLDERS & SECTION COPY
 * ============================================================================
 */
export const SCHOOL_CONTENT = {
  identity: {
    name: 'Career Craft Academy',
    location: 'Abuja, Nigeria',
    /**
     * Replace with path to your school crest/logo image (e.g. "/photos/logo.png").
     * Leave as "" to display the bespoke Career Craft Academy crest mark.
     */
    logoImage: '/assets/school-logo.jpg',
    admissionsNotice: '[ADMISSIONS OPEN — TERM/YEAR]',
  },

  contact: {
    address: '[SCHOOL ADDRESS, ABUJA]',
    phone: '[PHONE NUMBER]',
    whatsappDisplay: '[WHATSAPP NUMBER]',
    /** Replace with "https://wa.me/234XXXXXXXXXX" once the official WhatsApp number is confirmed */
    whatsappHref: '',
    email: '[OFFICIAL EMAIL]',
    hours: '[SCHOOL HOURS — e.g. Monday to Friday, 7:30 AM – 3:00 PM]',
  },

  hero: {
    kicker: 'Abuja, Nigeria · [ADMISSIONS OPEN — TERM/YEAR]',
    headline: 'Raising Confident, Skilled Learners for a Changing World',
    supportingSentence:
      'Career Craft Academy combines strong secondary school academics with practical science, digital technology, and character formation in Abuja.',
    primaryCta: 'Start Admission Enquiry',
    secondaryCta: 'View Our Gallery',
    featuredPhoto: {
      image: '/assets/aistudio/IMG_20261107_145418_d8037748.jpg',
      title: 'MTN mPulse Spelling Bee Regional Final 2026',
      caption:
        'Our students and staff representing Career Craft Academy at the MTN mPulse Spelling Bee Regional Final 2026.',
      alt: 'Career Craft Academy students and staff on stage at the MTN mPulse Spelling Bee Regional Final 2026',
      uploadHint: 'Featured Competition Photo',
    },
    polaroidPhoto: {
      image: '/assets/curated/mtn-frame-03.jpg',
      alt: 'Smiling Career Craft Academy student in sky-blue uniform and red tie holding the MTN mPulse Spelling Bee 2026 frame',
      caption: 'MTN mPulse 2026',
    },
    trustStrip: [
      {
        label: 'Junior Secondary',
        detail: 'JSS1 – JSS3 Foundation [EDITABLE]',
      },
      {
        label: 'Senior Secondary',
        detail: 'SS1 – SS3 Pathways [EDITABLE]',
      },
      {
        label: 'Science & Technology',
        detail: 'Practical & Digital Skills [EDITABLE]',
      },
      {
        label: 'Competitions & Clubs',
        detail: 'MTN & Spelling Bee Showcases',
      },
    ],
  },

  welcome: {
    sectionEyebrow: 'Welcome & Ethos',
    heading: 'A Message from the School Leadership',
    headName: '[HEAD OF SCHOOL NAME]',
    headTitle: '[PRINCIPAL / HEAD OF SCHOOL — CAREER CRAFT ACADEMY]',
    paragraphs: [
      '[WELCOME MESSAGE PLACEHOLDER — Replace with a short greeting from the Principal or Proprietor welcoming parents, students, and partners to Career Craft Academy in Abuja.]',
      '[SECOND PARAGRAPH PLACEHOLDER — Share the school’s commitment to disciplined study, practical skills, and helping every child discover their strengths across Junior and Senior Secondary School.]',
    ],
    values: [
      {
        number: '01',
        title: 'Academic Excellence',
        description:
          'Structured, attentive teaching across core secondary subjects so every learner builds steady confidence and strong understanding.',
      },
      {
        number: '02',
        title: 'Character and Discipline',
        description:
          'Respect, integrity, responsibility, and orderly conduct woven into daily school life inside and outside the classroom.',
      },
      {
        number: '03',
        title: 'Practical Skills for the Future',
        description:
          'Hands-on exposure to science experiments, digital literacy, agriculture, and real-world problem solving beyond textbooks.',
      },
    ],
  },

  academics: {
    sectionEyebrow: 'Academic Programme',
    heading: 'Structured Secondary Learning from JSS1 to SS3',
    intro:
      'Our curriculum supports steady academic progression from foundational Junior Secondary studies to focused Senior Secondary preparation.',
    levels: [
      {
        code: 'JSS1 – JSS3',
        title: 'Junior Secondary School',
        summary:
          'Building strong literacy, numeracy, scientific curiosity, and foundational practical habits during the formative secondary years.',
        subjects: [
          'English Language',
          'Mathematics',
          'Basic Science',
          'Digital Technology',
          'Agriculture',
          '[ADDITIONAL JSS SUBJECTS — EDITABLE]',
        ],
        note: '[EDITABLE NOTE — Add term structure or JSS focus areas when confirmed.]',
      },
      {
        code: 'SS1 – SS3',
        title: 'Senior Secondary School',
        summary:
          'Deepening analytical thinking, laboratory practice, and career readiness as students prepare for senior secondary milestones.',
        subjects: [
          'English Language',
          'Mathematics',
          'Chemistry',
          'Digital Technology',
          'Agriculture',
          '[ADDITIONAL SS SUBJECTS — EDITABLE]',
        ],
        note: '[EDITABLE NOTE — Add senior pathways (Science, Arts, Commercial) when confirmed.]',
      },
    ],
  },

  competitions: {
    sectionEyebrow: 'Beyond the Classroom',
    heading: 'Competitions and Student Showcases',
    intro:
      'Participating in external competitions challenges our learners to apply classroom knowledge, communicate clearly, and collaborate under real-world conditions.',
    highlights: [
      {
        id: 'mtn-competition',
        title: 'MTN mPulse Spelling Bee',
        image: '/assets/curated/hansel-mtn-frame.jpg',
        alt: 'Hansel Abraham holding the MTN mPulse Spelling Bee 2026 frame at the Abuja Regional Final',
        caption:
          'Hansel Abraham — Seventh Position, MTN mPulse Spelling Bee Abuja Regional Final, 7 November 2026',
        uploadHint: 'MTN mPulse Spelling Bee Highlight',
        date: '7 November 2026',
        activity:
          'Career Craft Academy students represented the school at the MTN mPulse Spelling Bee Abuja Regional Final on 7 November 2026. [ADD MORE DETAILS — EDITABLE]',
        result:
          'Hansel Abraham — Seventh Position, MTN mPulse Spelling Bee Abuja Regional Final, 7 November 2026',
      },
      {
        id: 'spelling-bee-competition',
        title: "Millicent Ukachukwu's Spelling Bee",
        image: '/assets/aistudio/spelling-bee-04_2b39ff4a.jpg',
        alt: 'Career Craft Academy students and staff holding the Millicent Ukachukwu Spelling Bee Third Place award at British Nigerian Academy',
        caption:
          'Our students at Millicent Ukachukwu’s Spelling Bee hosted at British Nigerian Academy.',
        uploadHint: 'Millicent Ukachukwu Spelling Bee Highlight',
        date: '25 April 2026 [CONFIRM DATE IF NEEDED]',
        activity:
          'A delegation of Career Craft Academy learners competed in Millicent Ukachukwu’s Spelling Bee Competition at British Nigerian Academy. [ADD MORE DETAILS — EDITABLE]',
        result: 'Third Place (Lower Primary) — ₦30,000 award & Certificate of Achievement.',
      },
    ],
  },

  admissions: {
    sectionEyebrow: 'Admissions',
    heading: 'Begin Your Child’s Journey with Us',
    intro:
      'We welcome enquiries from families across Abuja for Junior and Senior Secondary placement. Follow four straightforward steps below.',
    steps: [
      {
        step: '01',
        title: 'Enquire',
        description:
          'Submit the admission enquiry form below or contact the school office by phone or WhatsApp.',
      },
      {
        step: '02',
        title: 'Visit the School',
        description:
          'Tour our classrooms and meet with the admissions desk at [SCHOOL ADDRESS, ABUJA].',
      },
      {
        step: '03',
        title: 'Assessment / Interview',
        description:
          'Your child completes a friendly placement assessment and brief welcome conversation.',
      },
      {
        step: '04',
        title: 'Enrol',
        description:
          'Receive placement confirmation, complete registration requirements, and join the next term.',
      },
    ],
    classOptions: ['JSS1', 'JSS2', 'JSS3', 'SS1', 'SS2', 'SS3'],
  },

  partners: {
    sectionEyebrow: 'Corporate, NGO & Sponsor Partnerships',
    heading: 'Partner With Career Craft Academy',
    intro:
      'We welcome collaboration with organisations, foundations, NGOs, and community sponsors committed to strengthening secondary education and practical skills in Abuja.',
    featuredStudentPhoto: {
      image: '/assets/curated/mtn-frame-04.jpg',
      alt: 'Smiling Career Craft Academy student with braids in sky-blue uniform and red bow holding the MTN mPulse Spelling Bee 2026 frame',
      caption: 'Our student representing Career Craft Academy at the MTN mPulse Spelling Bee 2026.',
    },
    pillars: [
      {
        title: 'Laptops & ICT Equipment',
        description:
          'Supporting digital literacy, coding clubs, and computer-based practice with workstations, tablets, and connectivity tools.',
      },
      {
        title: 'Science & Learning Materials',
        description:
          'Equipping laboratories and classrooms with Chemistry apparatus, Basic Science kits, textbooks, and library resources.',
      },
      {
        title: 'Student Scholarships',
        description:
          'Sponsoring tuition or examination support for promising students so financial barriers never limit capability.',
      },
      {
        title: 'School Building & Improvements',
        description:
          'Co-investing in classroom furniture, science labs, clean water, solar power, and safe learning spaces.',
      },
    ],
    ctaLabel: 'Partner With Us',
    officialEmailLabel: 'Official Partnership Desk',
  },

  news: {
    sectionEyebrow: 'News & Events',
    heading: 'School Updates & Upcoming Dates',
    intro: 'Editable placeholders for term announcements, open days, and student events.',
    items: [
      {
        id: 'news-1',
        date: '[DATE — e.g. TERM / MONTH / YEAR]',
        category: 'Admissions',
        title: '[NEWS TITLE 1 — e.g. Admissions Open for Next Academic Session]',
        summary:
          '[SHORT EDITABLE SUMMARY — Add details about registration dates, entrance assessment windows, or parent visits.]',
      },
      {
        id: 'news-2',
        date: '[DATE — e.g. MONTH / YEAR]',
        category: 'Competitions',
        title: '[NEWS TITLE 2 — e.g. Student Participation in External Science & Spelling Events]',
        summary:
          '[SHORT EDITABLE SUMMARY — Share confirmed updates on student projects, clubs, and upcoming inter-school events.]',
      },
      {
        id: 'news-3',
        date: '[DATE — e.g. MONTH / YEAR]',
        category: 'Community',
        title: '[NEWS TITLE 3 — e.g. Parent Orientation or Open Day Notice]',
        summary:
          '[SHORT EDITABLE SUMMARY — Add information for parents, guardians, and visiting community partners.]',
      },
    ],
  },

  footer: {
    tagline:
      'Raising confident, disciplined, and practically skilled secondary school learners in Abuja, Nigeria.',
    credit: 'Website by 413 Media Labs',
  },
} as const;
