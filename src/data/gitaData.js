export const CHAPTERS = [
  {
    n: 1,
    dev: 'अर्जुनविषादयोग',
    en: 'Arjuna Vishada Yoga',
    meaning: "Arjuna's Dilemma",
    v: 47,
    theme: 'Grief, moral conflict, and surrender at Kurukshetra',
  },
  {
    n: 2,
    dev: 'सांख्ययोग',
    en: 'Sankhya Yoga',
    meaning: 'Transcendental Knowledge',
    v: 72,
    theme: 'The eternal soul, steady wisdom, and selfless duty',
  },
  {
    n: 3,
    dev: 'कर्मयोग',
    en: 'Karma Yoga',
    meaning: 'Path of Selfless Action',
    v: 43,
    theme: 'Righteous action without attachment to outcomes',
  },
  {
    n: 4,
    dev: 'ज्ञानकर्मसंन्यासयोग',
    en: 'Jnana Karma Sanyasa Yoga',
    meaning: 'Wisdom in Action',
    v: 42,
    theme: 'Divine incarnation, sacrifice, and liberating knowledge',
  },
  {
    n: 5,
    dev: 'कर्मसंन्यासयोग',
    en: 'Karma Sanyasa Yoga',
    meaning: 'Renunciation of Action',
    v: 29,
    theme: 'Harmony between inner renunciation and active service',
  },
  {
    n: 6,
    dev: 'आत्मसंयमयोग',
    en: 'Dhyana Yoga',
    meaning: 'Path of Meditation',
    v: 47,
    theme: 'Mastering the mind, equanimity, and yogic stillness',
  },
  {
    n: 7,
    dev: 'ज्ञानविज्ञानयोग',
    en: 'Jnana Vijnana Yoga',
    meaning: 'Knowledge and Realization',
    v: 30,
    theme: 'Knowing the Supreme in nature, spirit, and devotion',
  },
  {
    n: 8,
    dev: 'अक्षरब्रह्मयोग',
    en: 'Aksara Brahma Yoga',
    meaning: 'The Imperishable Absolute',
    v: 28,
    theme: 'Remembrance of the Divine at every moment and beyond',
  },
  {
    n: 9,
    dev: 'राजविद्याराजगुह्ययोग',
    en: 'Raja Vidya Raja Guhya Yoga',
    meaning: 'Royal Knowledge & Secret',
    v: 34,
    theme: 'Sovereign wisdom and unconditional loving devotion',
  },
  {
    n: 10,
    dev: 'विभूतियोग',
    en: 'Vibhuti Yoga',
    meaning: 'Divine Manifestations',
    v: 42,
    theme: 'Infinite glories of the Divine pervading creation',
  },
  {
    n: 11,
    dev: 'विश्वरूपदर्शनयोग',
    en: 'Vishwaroopa Darshana Yoga',
    meaning: 'Vision of the Cosmic Form',
    v: 55,
    theme: 'The awe-inspiring universal form revealed to Arjuna',
  },
  {
    n: 12,
    dev: 'भक्तियोग',
    en: 'Bhakti Yoga',
    meaning: 'Path of Devotion',
    v: 20,
    theme: 'Qualities of a loving devotee and union through grace',
  },
  {
    n: 13,
    dev: 'क्षेत्रक्षेत्रज्ञविभागयोग',
    en: 'Kshetra Kshetrajna Vibhaga Yoga',
    meaning: 'The Field & Its Knower',
    v: 35,
    theme: 'Distinguishing matter (Prakriti) from pure consciousness',
  },
  {
    n: 14,
    dev: 'गुणत्रयविभागयोग',
    en: 'Gunatraya Vibhaga Yoga',
    meaning: 'Three Modes of Nature',
    v: 27,
    theme: 'Transcending Sattva, Rajas, and Tamas into freedom',
  },
  {
    n: 15,
    dev: 'पुरुषोत्तमयोग',
    en: 'Purushottama Yoga',
    meaning: 'The Supreme Spirit',
    v: 20,
    theme: 'The cosmic tree of existence and the Supreme Being',
  },
  {
    n: 16,
    dev: 'दैवासुरसम्पद्विभागयोग',
    en: 'Daivasura Sampad Vibhaga Yoga',
    meaning: 'Divine & Demonic Natures',
    v: 24,
    theme: 'Cultivating noble virtues and overcoming egoic impulses',
  },
  {
    n: 17,
    dev: 'श्रद्धात्रयविभागयोग',
    en: 'Shraddhatraya Vibhaga Yoga',
    meaning: 'Threefold Faith',
    v: 28,
    theme: 'How faith, nourishment, and austerity shape character',
  },
  {
    n: 18,
    dev: 'मोक्षसंन्यासयोग',
    en: 'Moksha Sanyasa Yoga',
    meaning: 'Liberation & Surrender',
    v: 78,
    theme: 'Perfection through duty, wisdom, and complete surrender',
  },
];

export const TOTAL_VERSES = CHAPTERS.reduce((sum, ch) => sum + ch.v, 0);

export const HERO_VERSES = [
  {
    ch: 2,
    vs: 47,
    sanskrit: 'कर्मण्येवाधिकारस्ते मा फलेषु कदाचन।\nमा कर्मफलहेतुर्भूर्मा ते सङ्गोऽस्त्वकर्मणि॥',
    english:
      'You have a right to perform your prescribed duty alone, never to its fruits. Let not the fruit of action be your motive, nor let your attachment be to inaction.',
    cite: 'Bhagavad Gita 2.47 · Selfless Action',
  },
  {
    ch: 2,
    vs: 20,
    sanskrit: 'न जायते म्रियते वा कदाचिन्नायं भूत्वा भविता वा न भूयः।\nअजो नित्यः शाश्वतोऽयं पुराणो न हन्यते हन्यमाने शरीरे॥',
    english:
      'For the soul there is neither birth nor death at any time. Unborn, eternal, everlasting, and primeval, it is not slain when the body is slain.',
    cite: 'Bhagavad Gita 2.20 · The Eternal Self',
  },
  {
    ch: 4,
    vs: 7,
    sanskrit: 'यदा यदा हि धर्मस्य ग्लानिर्भवति भारत।\nअभ्युत्थानमधर्मस्य तदात्मानं सृजाम्यहम्॥',
    english:
      'Whenever righteousness declines and unrighteousness rises, O descendant of Bharata, at that time I manifest Myself.',
    cite: 'Bhagavad Gita 4.7 · Cosmic Dharma',
  },
  {
    ch: 18,
    vs: 66,
    sanskrit: 'सर्वधर्मान्परित्यज्य मामेकं शरणं व्रज।\nअहं त्वां सर्वपापेभ्यो मोक्षयिष्यामि मा शुचः॥',
    english:
      'Abandoning all lesser duties, take refuge in Me alone. I shall liberate you from all sorrow and sin; do not grieve.',
    cite: 'Bhagavad Gita 18.66 · Supreme Surrender',
  },
];

export const SEARCH_TOPICS = [
  { key: 'karma', label: 'Karma (Action)', aliases: ['action', 'duty', 'work', 'deed'], verses: [[2, 47], [3, 19], [3, 27], [4, 17], [18, 23]] },
  { key: 'dharma', label: 'Dharma (Righteousness)', aliases: ['righteousness', 'duty', 'law', 'justice'], verses: [[4, 7], [3, 35], [18, 47], [11, 33]] },
  { key: 'atma', label: 'Atma (Eternal Soul)', aliases: ['soul', 'self', 'spirit', 'eternal'], verses: [[2, 19], [2, 20], [2, 23], [13, 31], [6, 5]] },
  { key: 'moksha', label: 'Moksha (Liberation)', aliases: ['liberation', 'freedom', 'salvation'], verses: [[18, 66], [9, 28], [5, 29], [18, 56]] },
  { key: 'bhakti', label: 'Bhakti (Devotion)', aliases: ['devotion', 'love', 'worship', 'faith'], verses: [[12, 2], [12, 8], [9, 22], [18, 65], [9, 14]] },
  { key: 'yoga', label: 'Yoga (Union)', aliases: ['meditation', 'union', 'discipline', 'balance'], verses: [[2, 50], [6, 17], [6, 35], [8, 8], [2, 48]] },
  { key: 'jnana', label: 'Jnana (Wisdom)', aliases: ['gyan', 'knowledge', 'wisdom', 'truth'], verses: [[4, 38], [4, 33], [7, 2], [10, 10], [5, 16]] },
  { key: 'anger', label: 'Krodha (Anger)', aliases: ['krodha', 'anger', 'desire', 'wrath'], verses: [[2, 62], [2, 63], [3, 37], [16, 21], [5, 23]] },
  { key: 'maya', label: 'Maya (Illusion)', aliases: ['illusion', 'nature', 'delusion'], verses: [[7, 14], [18, 61], [3, 27], [7, 25]] },
  { key: 'peace', label: 'Shanti (Inner Peace)', aliases: ['shanti', 'peace', 'calm', 'serenity'], verses: [[2, 66], [2, 70], [4, 39], [5, 29], [6, 7]] },
  { key: 'surrender', label: 'Ishvara (Surrender)', aliases: ['ishvara', 'god', 'surrender', 'refuge'], verses: [[18, 61], [18, 62], [9, 18], [10, 3]] },
  { key: 'ahimsa', label: 'Ahimsa (Non-Violence)', aliases: ['nonviolence', 'compassion', 'kindness'], verses: [[10, 5], [13, 7], [16, 2], [17, 14]] },
  { key: 'mind', label: 'Mind Mastery', aliases: ['mana', 'mind', 'focus', 'control'], verses: [[6, 26], [6, 34], [6, 35], [12, 14]] },
  { key: 'equanimity', label: 'Steady Wisdom', aliases: ['sthitpragya', 'equanimity', 'steady'], verses: [[2, 54], [2, 55], [2, 56], [2, 57]] },
];

export const TRANSLATION_SCHOLARS = [
  { id: 'siva', label: 'Swami Sivananda' },
  { id: 'prabhu', label: 'Swami Prabhupada' },
  { id: 'purohit', label: 'Shri Purohit Swami' },
  { id: 'adi', label: 'Swami Adidevananda' },
  { id: 'gambir', label: 'Swami Gambhirananda' },
  { id: 'san', label: 'Dr. S. Sankaranarayan' },
  { id: 'raman', label: 'Sri Ramanuja' },
  { id: 'sankar', label: 'Sri Shankaracharya' },
  { id: 'abhinav', label: 'Sri Abhinav Gupta' },
];

export function formatSpeaker(rawSpeaker) {
  if (!rawSpeaker) return 'Lord Sri Krishna';
  const s = rawSpeaker.trim();
  if (s.includes('भगवान्') || s.includes('कृष्ण') || s.toLowerCase().includes('krishna')) {
    return 'Lord Sri Krishna';
  }
  if (s.includes('अर्जुन') || s.toLowerCase().includes('arjuna')) {
    return 'Arjuna';
  }
  if (s.includes('संजय') || s.toLowerCase().includes('sanjaya')) {
    return 'Sanjaya';
  }
  if (s.includes('धृतराष्ट्र') || s.toLowerCase().includes('dhritarashtra')) {
    return 'Dhritarashtra';
  }
  return s;
}
