import { Character } from './types';

export const CHARACTERS: Character[] = [
  // ERKEKLER (7)
  {
    id: 'hamza',
    name: 'Hamza',
    group: 'boy',
    tagline: 'Hızlı Kaşif',
    traits: {
      skinTone: '#F6C6A5',
      skinShadow: '#E2A67F',
      hairColor: '#2B1F1A',
      hairStyle: 'short-spiky',
      shirtColor: '#0EA5E9',
      shirtAccent: '#BAE6FD',
      backdropColor: '#E0F2FE',
      eyeColor: '#292524',
      accessory: 'freckles',
    },
    suffixes: {
      genitive: "Hamza'nın",
      dative: "Hamza'ya",
      ablative: "Hamza'dan",
      accusative: "Hamza'yı",
      instrumental: "Hamza'yla",
    },
  },
  {
    id: 'cengizhan',
    name: 'Cengizhan',
    group: 'boy',
    tagline: 'Cesur Kaptan',
    traits: {
      skinTone: '#F1BA93',
      skinShadow: '#DA9A6F',
      hairColor: '#3B2314',
      hairStyle: 'cap-forward',
      shirtColor: '#10B981',
      shirtAccent: '#A7F3D0',
      backdropColor: '#D1FAE5',
      eyeColor: '#1C1917',
      accessory: 'cap',
    },
    suffixes: {
      genitive: "Cengizhan'ın",
      dative: "Cengizhan'a",
      ablative: "Cengizhan'dan",
      accusative: "Cengizhan'ı",
      instrumental: "Cengizhan'la",
    },
  },
  {
    id: 'ismail',
    name: 'İsmail',
    group: 'boy',
    tagline: 'Bilge Okur',
    traits: {
      skinTone: '#F9D3B8',
      skinShadow: '#E5B494',
      hairColor: '#4A3123',
      hairStyle: 'side-part',
      shirtColor: '#F59E0B',
      shirtAccent: '#FDE68A',
      backdropColor: '#FEF3C7',
      eyeColor: '#3F2E21',
    },
    suffixes: {
      genitive: "İsmail'in",
      dative: "İsmail'e",
      ablative: "İsmail'den",
      accusative: "İsmail'i",
      instrumental: "İsmail'le",
    },
  },
  {
    id: 'muhammet',
    name: 'Muhammet',
    group: 'boy',
    tagline: 'Sayı Yıldızı',
    traits: {
      skinTone: '#E8AC82',
      skinShadow: '#CD8B60',
      hairColor: '#1F1A17',
      hairStyle: 'curly-top',
      shirtColor: '#2563EB',
      shirtAccent: '#BFDBFE',
      backdropColor: '#DBEAFE',
      eyeColor: '#1C1917',
    },
    suffixes: {
      genitive: "Muhammet'in",
      dative: "Muhammet'e",
      ablative: "Muhammet'ten",
      accusative: "Muhammet'i",
      instrumental: "Muhammet'le",
    },
  },
  {
    id: 'kemal',
    name: 'Kemal',
    group: 'boy',
    tagline: 'Dikkatli Çözer',
    traits: {
      skinTone: '#FAD8BE',
      skinShadow: '#E6B795',
      hairColor: '#7C4A27',
      hairStyle: 'swept-front',
      shirtColor: '#0D9488',
      shirtAccent: '#99F6E4',
      backdropColor: '#CCFBF1',
      eyeColor: '#365314',
      accessory: 'freckles',
    },
    suffixes: {
      genitive: "Kemal'in",
      dative: "Kemal'e",
      ablative: "Kemal'den",
      accusative: "Kemal'i",
      instrumental: "Kemal'le",
    },
  },
  {
    id: 'kaan',
    name: 'Kaan',
    group: 'boy',
    tagline: 'Neşeli Arkadaş',
    traits: {
      skinTone: '#F5C4A0',
      skinShadow: '#DF9F75',
      hairColor: '#B46929',
      hairStyle: 'messy-fluffy',
      shirtColor: '#F97316',
      shirtAccent: '#FED7AA',
      backdropColor: '#FFEDD5',
      eyeColor: '#1E3A8A',
    },
    suffixes: {
      genitive: "Kaan'ın",
      dative: "Kaan'a",
      ablative: "Kaan'dan",
      accusative: "Kaan'ı",
      instrumental: "Kaan'la",
    },
  },
  {
    id: 'furkan',
    name: 'Furkan',
    group: 'boy',
    tagline: 'Macera Lideri',
    traits: {
      skinTone: '#EDC09E',
      skinShadow: '#D49D76',
      hairColor: '#27201C',
      hairStyle: 'buzz-neat',
      shirtColor: '#E11D48',
      shirtAccent: '#FECDD3',
      backdropColor: '#FFE4E6',
      eyeColor: '#292524',
      accessory: 'glasses',
    },
    suffixes: {
      genitive: "Furkan'ın",
      dative: "Furkan'a",
      ablative: "Furkan'dan",
      accusative: "Furkan'ı",
      instrumental: "Furkan'la",
    },
  },

  // KIZLAR (8)
  {
    id: 'rosna',
    name: 'Roşna',
    group: 'girl',
    tagline: 'Parlak Zeka',
    traits: {
      skinTone: '#F3C09E',
      skinShadow: '#D99E76',
      hairColor: '#2B1D16',
      hairStyle: 'long-wavy',
      shirtColor: '#0EA5E9',
      shirtAccent: '#BAE6FD',
      backdropColor: '#E0F2FE',
      eyeColor: '#292524',
      accessory: 'star-pin',
    },
    suffixes: {
      genitive: "Roşna'nın",
      dative: "Roşna'ya",
      ablative: "Roşna'dan",
      accusative: "Roşna'yı",
      instrumental: "Roşna'yla",
    },
  },
  {
    id: 'mina',
    name: 'Mina',
    group: 'girl',
    tagline: 'Yıldız Toplayıcı',
    traits: {
      skinTone: '#FADAC1',
      skinShadow: '#E5B897',
      hairColor: '#5C3A21',
      hairStyle: 'twin-buns',
      shirtColor: '#F43F5E',
      shirtAccent: '#FECDD3',
      backdropColor: '#FFE4E6',
      eyeColor: '#422006',
      accessory: 'bow',
    },
    suffixes: {
      genitive: "Mina'nın",
      dative: "Mina'ya",
      ablative: "Mina'dan",
      accusative: "Mina'yı",
      instrumental: "Mina'yla",
    },
  },
  {
    id: 'melis',
    name: 'Melis',
    group: 'girl',
    tagline: 'Neşeli Matematikçi',
    traits: {
      skinTone: '#F8CEAE',
      skinShadow: '#E2AC85',
      hairColor: '#C27D38',
      hairStyle: 'ponytail',
      shirtColor: '#10B981',
      shirtAccent: '#A7F3D0',
      backdropColor: '#D1FAE5',
      eyeColor: '#065F46',
      accessory: 'freckles',
    },
    suffixes: {
      genitive: "Melis'in",
      dative: "Melis'e",
      ablative: "Melis'ten",
      accusative: "Melis'i",
      instrumental: "Melis'le",
    },
  },
  {
    id: 'ebrar',
    name: 'Ebrar',
    group: 'girl',
    tagline: 'Meraklı Kaşif',
    traits: {
      skinTone: '#F1BE9A',
      skinShadow: '#D69971',
      hairColor: '#231A16',
      hairStyle: 'bob-bangs',
      shirtColor: '#F59E0B',
      shirtAccent: '#FDE68A',
      backdropColor: '#FEF3C7',
      eyeColor: '#1C1917',
      accessory: 'star-pin',
    },
    suffixes: {
      genitive: "Ebrar'ın",
      dative: "Ebrar'a",
      ablative: "Ebrar'dan",
      accusative: "Ebrar'ı",
      instrumental: "Ebrar'la",
    },
  },
  {
    id: 'hale',
    name: 'Hale',
    group: 'girl',
    tagline: 'Gülümseyen Kahraman',
    traits: {
      skinTone: '#F9D6BC',
      skinShadow: '#E4B593',
      hairColor: '#6D3F22',
      hairStyle: 'braids',
      shirtColor: '#0284C7',
      shirtAccent: '#BAE6FD',
      backdropColor: '#E0F2FE',
      eyeColor: '#3B2314',
      accessory: 'headband',
    },
    suffixes: {
      genitive: "Hale'nin",
      dative: "Hale'ye",
      ablative: "Hale'den",
      accusative: "Hale'yi",
      instrumental: "Hale'yle",
    },
  },
  {
    id: 'mila',
    name: 'Mila',
    group: 'girl',
    tagline: 'Süper Hesapçı',
    traits: {
      skinTone: '#FCDDC7',
      skinShadow: '#E7BC9E',
      hairColor: '#D49A45',
      hairStyle: 'headband-straight',
      shirtColor: '#EC4899',
      shirtAccent: '#FBCFE8',
      backdropColor: '#FCE7F3',
      eyeColor: '#1D4ED8',
      accessory: 'headband',
    },
    suffixes: {
      genitive: "Mila'nın",
      dative: "Mila'ya",
      ablative: "Mila'dan",
      accusative: "Mila'yı",
      instrumental: "Mila'yla",
    },
  },
  {
    id: 'yagmur',
    name: 'Yağmur',
    group: 'girl',
    tagline: 'Buluş Ustası',
    traits: {
      skinTone: '#ECC1A1',
      skinShadow: '#D29B74',
      hairColor: '#35251D',
      hairStyle: 'curly-puff',
      shirtColor: '#0D9488',
      shirtAccent: '#99F6E4',
      backdropColor: '#CCFBF1',
      eyeColor: '#292524',
      accessory: 'glasses',
      glassesColor: '#0F766E',
    },
    suffixes: {
      genitive: "Yağmur'un",
      dative: "Yağmur'a",
      ablative: "Yağmur'dan",
      accusative: "Yağmur'u",
      instrumental: "Yağmur'la",
    },
  },
  {
    id: 'nil',
    name: 'Nil',
    group: 'girl',
    tagline: 'Hızlı Düşünür',
    traits: {
      skinTone: '#FAD5BA',
      skinShadow: '#E3B28F',
      hairColor: '#8B4513',
      hairStyle: 'short-pixie',
      shirtColor: '#F97316',
      shirtAccent: '#FED7AA',
      backdropColor: '#FFEDD5',
      eyeColor: '#047857',
      accessory: 'bow',
    },
    suffixes: {
      genitive: "Nil'in",
      dative: "Nil'e",
      ablative: "Nil'den",
      accusative: "Nil'i",
      instrumental: "Nil'le",
    },
  },
];

export function getCharacterById(id: string | null): Character | undefined {
  if (!id) return undefined;
  return CHARACTERS.find((c) => c.id === id);
}

export function getFriendCharacters(
  excludeId: string,
  count: number
): Character[] {
  const pool = CHARACTERS.filter((c) => c.id !== excludeId);
  const shuffled = [...pool].sort(() => Math.random() - 0.5);
  return shuffled.slice(0, count);
}

export function getCheerMessage(
  name: string,
  state: 'idle' | 'correct' | 'wrong' | 'streak'
): string {
  const idleMessages = [
    `Haydi ${name}, birlikte çözelim!`,
    `Sen bunu çok rahat yaparsın ${name}!`,
    `Hazır mısın ${name}? Başlıyoruz!`,
    `Sayılarla oyun zamanı ${name}!`,
  ];
  const correctMessages = [
    `Harikasın ${name}!`,
    `Süper gidiyorsun ${name}!`,
    `Muhteşem bir çözüm ${name}!`,
    `İşte bu kadar ${name}, tebrikler!`,
    `Çok zekice ${name}!`,
  ];
  const streakMessages = [
    `Durdurulamıyorsun ${name}! Seri devam ediyor!`,
    `Şampiyon gibisin ${name}!`,
    `Vay canına ${name}, üst üste harika yanıtlar!`,
  ];
  const wrongMessages = [
    `Üzülme ${name}, bir daha deneyelim!`,
    `Çok yaklaştın ${name}, ipucuna bakabilirsin!`,
    `Sorun değil ${name}, bloklarla saymayı dene!`,
  ];

  const list =
    state === 'correct'
      ? correctMessages
      : state === 'streak'
      ? streakMessages
      : state === 'wrong'
      ? wrongMessages
      : idleMessages;

  return list[Math.floor(Math.random() * list.length)];
}
