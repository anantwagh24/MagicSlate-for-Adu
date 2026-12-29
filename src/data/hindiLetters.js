// संपूर्ण हिंदी वर्णमाला (५२ वर्ण)
// ११ स्वर + २ अयोगवाह + ३३ व्यंजन + ४ संयुक्त व्यंजन + २ अतिरिक्त वर्ण = ५२ वर्ण

export const hindiVowels = [
  { char: 'अ', word: 'अनार', emoji: '🍎', phonetic: 'अ से अनार' },
  { char: 'आ', word: 'आम', emoji: '🥭', phonetic: 'आ से आम' },
  { char: 'इ', word: 'इमली', emoji: '🍬', phonetic: 'इ से इमली' },
  { char: 'ई', word: 'ईख', emoji: '🎋', phonetic: 'ई से ईख' },
  { char: 'उ', word: 'उल्लू', emoji: '🦉', phonetic: 'उ से उल्लू' },
  { char: 'ऊ', word: 'ऊन', emoji: '🧶', phonetic: 'ऊ से ऊन' },
  { char: 'ऋ', word: 'ऋषि', emoji: '🧘', phonetic: 'ऋ से ऋषि' },
  { char: 'ए', word: 'एड़ी', emoji: '🦶', phonetic: 'ए से एड़ी' },
  { char: 'ऐ', word: 'ऐनक', emoji: '👓', phonetic: 'ऐ से ऐनक' },
  { char: 'ओ', word: 'ओखली', emoji: '🥣', phonetic: 'ओ से ओखली' },
  { char: 'औ', word: 'औरत', emoji: '👩', phonetic: 'औ से औरत' },
];

export const hindiAyogvah = [
  { char: 'अं', word: 'अंगूर', emoji: '🍇', phonetic: 'अं से अंगूर' },
  { char: 'अः', word: 'प्रातः', emoji: '🌅', phonetic: 'अः खाली, प्रातः' },
];

export const hindiConsonants = [
  { char: 'क', word: 'कमल', emoji: '🪷', phonetic: 'क से कमल' },
  { char: 'ख', word: 'खरगोश', emoji: '🐇', phonetic: 'ख से खरगोश' },
  { char: 'ग', word: 'गमला', emoji: '🪴', phonetic: 'ग से गमला' },
  { char: 'घ', word: 'घर', emoji: '🏠', phonetic: 'घ से घर' },
  { char: 'ङ', word: 'ङ खाली', emoji: '✨', phonetic: 'ङ खाली', skipQuiz: true },
  { char: 'च', word: 'चम्मच', emoji: '🥄', phonetic: 'च से चम्मच' },
  { char: 'छ', word: 'छतरी', emoji: '☂️', phonetic: 'छ से छतरी' },
  { char: 'ज', word: 'जहाज', emoji: '🚢', phonetic: 'ज से जहाज' },
  { char: 'झ', word: 'झंडा', emoji: '🇮🇳', phonetic: 'झ से झंडा' },
  { char: 'ञ', word: 'ञ खाली', emoji: '✨', phonetic: 'ञ खाली', skipQuiz: true },
  { char: 'ट', word: 'टमाटर', emoji: '🍅', phonetic: 'ट से टमाटर' },
  { char: 'ठ', word: 'ठठेरा', emoji: '🔨', phonetic: 'ठ से ठठेरा' },
  { char: 'ड', word: 'डमरू', emoji: '🥁', phonetic: 'ड से डमरू' },
  { char: 'ढ', word: 'ढक्कन', emoji: '🍲', phonetic: 'ढ से ढक्कन' },
  { char: 'ण', word: 'बाण', emoji: '🏹', phonetic: 'ण से बाण' },
  { char: 'त', word: 'तरबूज', emoji: '🍉', phonetic: 'त से तरबूज' },
  { char: 'थ', word: 'थर्मस', emoji: '🧴', phonetic: 'थ से थर्मस' },
  { char: 'द', word: 'दवात', emoji: '🖋️', phonetic: 'द से दवात' },
  { char: 'ध', word: 'धनुष', emoji: '🏹', phonetic: 'ध से धनुष' },
  { char: 'न', word: 'नल', emoji: '🚰', phonetic: 'न से नल' },
  { char: 'प', word: 'पतंग', emoji: '🪁', phonetic: 'प से पतंग' },
  { char: 'फ', word: 'फल', emoji: '🍓', phonetic: 'फ से फल' },
  { char: 'ब', word: 'बतख', emoji: '🦆', phonetic: 'ब से बतख' },
  { char: 'भ', word: 'भालू', emoji: '🐻', phonetic: 'भ से भालू' },
  { char: 'म', word: 'मछली', emoji: '🐟', phonetic: 'म से मछली' },
  { char: 'य', word: 'यज्ञ', emoji: '🔥', phonetic: 'य से यज्ञ' },
  { char: 'र', word: 'रथ', emoji: '🏛️', phonetic: 'र से रथ' },
  { char: 'ल', word: 'लट्टू', emoji: '🪀', phonetic: 'ल से लट्टू' },
  { char: 'व', word: 'वन', emoji: '🌳', phonetic: 'व से वन' },
  { char: 'श', word: 'शलजम', emoji: '🥕', phonetic: 'श से शलजम' },
  { char: 'ष', word: 'षट्कोण', emoji: '⬡', phonetic: 'ष से षट्कोण' },
  { char: 'स', word: 'सेब', emoji: '🍎', phonetic: 'स से सेब' },
  { char: 'ह', word: 'हाथी', emoji: '🐘', phonetic: 'ह से हाथी' },
];

export const hindiSanyuktAndExtra = [
  { char: 'क्ष', word: 'क्षत्रिय', emoji: '⚔️', phonetic: 'क्ष से क्षत्रिय' },
  { char: 'त्र', word: 'त्रिशूल', emoji: '🔱', phonetic: 'त्र से त्रिशूल' },
  { char: 'ज्ञ', word: 'ज्ञानी', emoji: '📖', phonetic: 'ज्ञ से ज्ञानी' },
  { char: 'श्र', word: 'श्रमिक', emoji: '👷', phonetic: 'श्र से श्रमिक' },
  { char: 'ड़', word: 'सड़क', emoji: '🛣️', phonetic: 'ड़ से सड़क' },
  { char: 'ढ़', word: 'पढ़ना', emoji: '📚', phonetic: 'ढ़ से पढ़ना' },
];

// सभी ५२ हिंदी वर्ण
export const allHindiLetters = [
  ...hindiVowels.map((v) => ({ ...v, type: 'vowel' })),
  ...hindiAyogvah.map((s) => ({ ...s, type: 'ayogvah' })),
  ...hindiConsonants.map((c) => ({ ...c, type: 'consonant' })),
  ...hindiSanyuktAndExtra.map((sc) => ({ ...sc, type: 'sanyukt' })),
];

// बारहखड़ी मात्राएँ (१२ मात्रा)
export const barakhadiMatras = [
  { key: 'a', matra: '', label: 'अ', sound: '' },
  { key: 'aa', matra: 'ा', label: 'आ (◌ा)', sound: 'आ' },
  { key: 'i', matra: 'ि', label: 'इ (◌ि)', sound: 'इ' },
  { key: 'ee', matra: 'ी', label: 'ई (◌ी)', sound: 'ई' },
  { key: 'u', matra: 'ु', label: 'उ (◌ु)', sound: 'उ' },
  { key: 'oo', matra: 'ू', label: 'ऊ (◌ू)', sound: 'ऊ' },
  { key: 'e', matra: 'े', label: 'ए (◌े)', sound: 'ए' },
  { key: 'ai', matra: 'ै', label: 'ऐ (◌ै)', sound: 'ऐ' },
  { key: 'o', matra: 'ो', label: 'ओ (◌ो)', sound: 'ओ' },
  { key: 'au', matra: 'ौ', label: 'औ (◌ौ)', sound: 'औ' },
  { key: 'an', matra: 'ं', label: 'अं (◌ं)', sound: 'अं' },
  { key: 'ah', matra: 'ः', label: 'अः (◌ः)', sound: 'अः' },
];

// मुख्य बारहखड़ी व्यंजन (क से ज्ञ)
export const barakhadiBaseConsonants = [
  ...hindiConsonants.filter((c) => !c.skipQuiz).map((c) => c.char),
  'क्ष',
  'त्र',
  'ज्ञ',
];

export const getBarakhadiForConsonant = (consonant) => {
  return barakhadiMatras.map((m) => ({
    char: `${consonant}${m.matra}`,
    base: consonant,
    matraLabel: m.label,
    phonetic: `${consonant}${m.matra}`,
  }));
};
