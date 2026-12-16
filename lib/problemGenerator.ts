import {
  Character,
  Difficulty,
  GameMode,
  HintStep,
  MathProblem,
} from './types';
import { getFriendCharacters } from './characters';

function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function uid(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

function buildTwoOperandHints(
  a: number,
  b: number,
  op: '+' | '-'
): HintStep[] {
  const tensA = Math.floor(a / 10);
  const onesA = a % 10;
  const tensB = Math.floor(b / 10);
  const onesB = b % 10;

  if (op === '+') {
    const onesSum = onesA + onesB;
    const needsCarry = onesSum >= 10;

    const hints: HintStep[] = [
      {
        title: '1. Adım: Onluklara ve Birliklere Ayır',
        explanation: `${a} sayısında ${tensA} onluk ve ${onesA} birlik var. ${b} sayısında ${tensB} onluk ve ${onesB} birlik var.`,
        tensA,
        onesA,
        tensB,
        onesB,
        operator: '+',
      },
      {
        title: '2. Adım: Önce Birlikleri Topla',
        explanation: needsCarry
          ? `Birlikleri toplayalım: ${onesA} + ${onesB} = ${onesSum}. ${onesSum} içinde 1 tane yeni onluk var! Bu 1 onluğu onlukların yanına elde olarak ekle, geriye ${onesSum % 10} birlik kalır.`
          : `Birlikleri toplayalım: ${onesA} + ${onesB} = ${onesSum} birlik eder.`,
      },
      {
        title: '3. Adım: Şimdi Onlukları Birleştir',
        explanation: needsCarry
          ? `Onlukları (${tensA * 10} + ${tensB * 10}) topla ve elde gelen 10'u ekle. Sonra kalan ${onesSum % 10} birliği yanına yaz!`
          : `Onlukları (${tensA * 10} + ${tensB * 10}) topla ve bulduğun ${onesSum} birliği ekle!`,
      },
    ];
    return hints;
  }

  // Subtraction
  const needsBorrow = onesA < onesB;
  const hints: HintStep[] = [
    {
      title: '1. Adım: Sayıları İncele',
      explanation: `${a} sayısında ${tensA} onluk ve ${onesA} birlik var. Bundan ${tensB} onluk ve ${onesB} birlik çıkaracağız.`,
      tensA,
      onesA,
      tensB,
      onesB,
      operator: '-',
    },
    {
      title: '2. Adım: Önce Birlikleri Çıkar',
      explanation: needsBorrow
        ? `${onesA} birlikten ${onesB} birlik çıkmaz! Komşudan 1 onluk alalım: ${onesA} + 10 = ${
            onesA + 10
          } birlik olur. Şimdi ${onesA + 10} - ${onesB} = ${
            onesA + 10 - onesB
          } birlik kalır.`
        : `Birlikleri çıkaralım: ${onesA} - ${onesB} = ${onesA - onesB} birlik kalır.`,
    },
    {
      title: '3. Adım: Kalan Onlukları Hesapla',
      explanation: needsBorrow
        ? `Komşudan 1 onluk aldığımız için ${tensA} onluk yerine ${
            tensA - 1
          } onluk kaldı. Şimdi ${tensA - 1} onluktan ${tensB} onluğu çıkar ve bulduğun birliklerle birleştir!`
        : `${tensA} onluktan ${tensB} onluğu çıkar, bulduğun ${
            onesA - onesB
          } birliği yanına ekle!`,
    },
  ];

  return hints;
}

function generateEasyPair(): { a: number; b: number; op: '+' | '-' } {
  const op: '+' | '-' = Math.random() < 0.5 ? '+' : '-';

  for (let i = 0; i < 100; i++) {
    if (op === '+') {
      const a = randInt(11, 86);
      const useSingleDigit = Math.random() < 0.4;
      const b = useSingleDigit ? randInt(2, 9) : randInt(10, 48);
      if ((a % 10) + (b % 10) < 10 && a + b <= 99) {
        return { a, b, op };
      }
    } else {
      const a = randInt(14, 98);
      const useSingleDigit = Math.random() < 0.4;
      const b = useSingleDigit ? randInt(2, 9) : randInt(10, 58);
      if (a > b && (a % 10) >= (b % 10) && a - b >= 2) {
        return { a, b, op };
      }
    }
  }
  return op === '+' ? { a: 23, b: 14, op: '+' } : { a: 48, b: 15, op: '-' };
}

function generateMediumPair(): { a: number; b: number; op: '+' | '-' } {
  const op: '+' | '-' = Math.random() < 0.5 ? '+' : '-';

  for (let i = 0; i < 150; i++) {
    if (op === '+') {
      const a = randInt(14, 78);
      const b = randInt(13, 69);
      if ((a % 10) + (b % 10) >= 10 && a + b <= 99) {
        return { a, b, op };
      }
    } else {
      const a = randInt(22, 96);
      const b = randInt(13, 79);
      if (a > b + 3 && (a % 10) < (b % 10)) {
        return { a, b, op };
      }
    }
  }
  return op === '+' ? { a: 37, b: 28, op: '+' } : { a: 62, b: 27, op: '-' };
}

function generateHardTwoStep(): {
  a: number;
  b: number;
  c: number;
  op1: '+' | '-';
  op2: '+' | '-';
  answer: number;
} {
  const combos: Array<['+' | '-', '+' | '-']> = [
    ['+', '-'],
    ['-', '+'],
    ['+', '+'],
    ['-', '-'],
  ];
  const [op1, op2] = combos[randInt(0, combos.length - 1)];

  for (let i = 0; i < 200; i++) {
    const a = randInt(20, 72);
    const b = randInt(11, 39);
    const c = randInt(11, 35);

    const mid = op1 === '+' ? a + b : a - b;
    if (mid < 8 || mid > 98) continue;

    const final = op2 === '+' ? mid + c : mid - c;
    if (final >= 4 && final <= 99) {
      return { a, b, c, op1, op2, answer: final };
    }
  }
  return { a: 45, b: 18, c: 12, op1: '+', op2: '-', answer: 51 };
}

function generateHardMissingOperand(): MathProblem {
  const variant = randInt(0, 3);
  let a = 34;
  let b = 27;
  let result = 61;

  for (let i = 0; i < 150; i++) {
    const x = randInt(14, 65);
    const y = randInt(13, 55);
    if (x + y <= 98 && (x % 10) + (y % 10) >= 10) {
      a = x;
      b = y;
      result = x + y;
      break;
    }
  }

  if (variant === 0) {
    // a + ? = result
    return {
      id: uid(),
      mode: 'practice',
      difficulty: 'hard',
      format: 'missing-operand',
      operands: [a, b],
      operators: ['+'],
      missingPosition: 'second',
      equalsValue: result,
      answer: b,
      equationDisplay: `${a} + ? = ${result}`,
      visualAidSeedA: result,
      visualAidSeedB: a,
      visualAidOperator: '-',
      hints: [
        {
          title: '1. Adım: Eksik Parçayı Düşün',
          explanation: `${a} sayısına kaç eklersek ${result} olur? Bunu bulmak için ters işlem yapabiliriz!`,
        },
        {
          title: '2. Adım: Çıkarma ile Bul',
          explanation: `Toplam ${result} sayısından elimizdeki ${a} sayısını çıkarırsan soru işaretini bulursun: ${result} - ${a} = ?`,
        },
      ],
    };
  }

  if (variant === 1) {
    // ? + b = result
    return {
      id: uid(),
      mode: 'practice',
      difficulty: 'hard',
      format: 'missing-operand',
      operands: [a, b],
      operators: ['+'],
      missingPosition: 'first',
      equalsValue: result,
      answer: a,
      equationDisplay: `? + ${b} = ${result}`,
      visualAidSeedA: result,
      visualAidSeedB: b,
      visualAidOperator: '-',
      hints: [
        {
          title: '1. Adım: Verilenleri Yerleştir',
          explanation: `Hangi sayıya ${b} eklersek toplam ${result} eder?`,
        },
        {
          title: '2. Adım: Geriye Doğru Çıkar',
          explanation: `Büyük sayıdan (${result}) bilinen toplananı (${b}) çıkararak kayıp sayıyı bulabilirsin: ${result} - ${b} = ?`,
        },
      ],
    };
  }

  if (variant === 2) {
    // result - ? = a  (missing = b)
    return {
      id: uid(),
      mode: 'practice',
      difficulty: 'hard',
      format: 'missing-operand',
      operands: [result, b],
      operators: ['-'],
      missingPosition: 'second',
      equalsValue: a,
      answer: b,
      equationDisplay: `${result} - ? = ${a}`,
      visualAidSeedA: result,
      visualAidSeedB: a,
      visualAidOperator: '-',
      hints: [
        {
          title: '1. Adım: Farkı İncele',
          explanation: `${result} sayısından bir miktar çıkarınca ${a} kalmış. Ne kadar eksildiğini bulmalıyız.`,
        },
        {
          title: '2. Adım: İki Sayının Farkını Bul',
          explanation: `Eksilen (${result}) ile kalan (${a}) arasındaki farkı bulmak için ${result} - ${a} işlemini yap!`,
        },
      ],
    };
  }

  // ? - b = a (missing = result)
  return {
    id: uid(),
    mode: 'practice',
    difficulty: 'hard',
    format: 'missing-operand',
    operands: [result, b],
    operators: ['-'],
    missingPosition: 'first',
    equalsValue: a,
    answer: result,
    equationDisplay: `? - ${b} = ${a}`,
    visualAidSeedA: a,
    visualAidSeedB: b,
    visualAidOperator: '+',
    hints: [
      {
        title: '1. Adım: Başlangıç Sayısını Bul',
        explanation: `Bir sayıdan ${b} çıkarınca geriye ${a} kalmış. Demek ki başlangıçtaki sayı hem ${a}'dan hem ${b}'den büyük!`,
      },
      {
        title: '2. Adım: Geri Topla',
        explanation: `Eksilen sayıyı bulmak için çıkan (${b}) ile kalanı (${a}) toplamalısın: ${a} + ${b} = ?`,
      },
    ],
  };
}

function generateStoryProblem(
  difficulty: Difficulty,
  player: Character
): MathProblem {
  const friends = getFriendCharacters(player.id, 2);
  const f1 = friends[0];
  const f2 = friends[1];

  if (difficulty === 'easy' || difficulty === 'medium') {
    const { a, b, op } =
      difficulty === 'easy' ? generateEasyPair() : generateMediumPair();
    const answer = op === '+' ? a + b : a - b;

    const additionTemplates: Array<{
      theme: MathProblem['storyThemeIcon'];
      text: string;
    }> = [
      {
        theme: 'marbles',
        text: `${player.suffixes.genitive} ${a} tane renkli bilyesi vardı. Arkadaşı ${f1.name} ona ${b} bilye daha hediye etti. ${player.suffixes.genitive} toplam kaç bilyesi oldu?`,
      },
      {
        theme: 'stickers',
        text: `${player.name} defterine ${a} tane yıldızlı çıkartma yapıştırdı. ${f1.name} da kendi çıkartmalarından ${b} tanesini ${player.suffixes.dative} verdi. Şimdi ${player.suffixes.genitive} kaç çıkartması var?`,
      },
      {
        theme: 'books',
        text: `Sınıf kitaplığında ${player.name} ${a} sayfa kitap okudu, arkadaşı ${f1.name} ise ${b} sayfa okudu. İkisi birlikte toplam kaç sayfa kitap okudular?`,
      },
      {
        theme: 'shells',
        text: `Sahilde yürüyüş yapan ${player.name} ${a} deniz kabuğu buldu. Yanına gelen ${f1.name} da ${b} tane deniz kabuğu toplayıp sepete koydu. Sepette toplam kaç deniz kabuğu oldu?`,
      },
      {
        theme: 'apples',
        text: `Piknik sepetinde ${player.suffixes.genitive} getirdiği ${a} elma ve ${f1.suffixes.genitive} getirdiği ${b} elma var. Sepette toplam kaç elma bulunuyor?`,
      },
    ];

    const subtractionTemplates: Array<{
      theme: MathProblem['storyThemeIcon'];
      text: string;
    }> = [
      {
        theme: 'cookies',
        text: `${player.suffixes.genitive} tabağında ${a} tane kurabiye vardı. ${b} tanesini arkadaşı ${f1.suffixes.dative} ikram etti. ${player.suffixes.genitive} tabağında kaç kurabiye kaldı?`,
      },
      {
        theme: 'balloons',
        text: `Doğum günü partisi için ${player.name} ${a} tane balon şişirdi. Rüzgâr çıkınca ${b} tanesi uçup gitti. Geriye kaç balon kaldı?`,
      },
      {
        theme: 'marbles',
        text: `${player.suffixes.genitive} kutusunda ${a} tane oyun taşı vardı. Kardeşi ${b} tanesini oynamak için aldı. Kutuda kaç oyun taşı kaldı?`,
      },
      {
        theme: 'stars',
        text: `${player.name} oyunda ${a} puan topladı. Arkadaşı ${f1.name} ise ${b} puan topladı. ${player.name}, ${f1.suffixes.ablative} kaç puan daha fazla toplamıştır?`,
      },
      {
        theme: 'books',
        text: `${player.suffixes.genitive} aldığı yeni boyama kitabı ${a} sayfadır. ${player.name} bugün ${b} sayfasını boyadı. Boyanacak kaç sayfa kaldı?`,
      },
    ];

    const list = op === '+' ? additionTemplates : subtractionTemplates;
    const chosen = list[randInt(0, list.length - 1)];

    return {
      id: uid(),
      mode: 'story',
      difficulty,
      format: 'story',
      operands: [a, b],
      operators: [op],
      answer,
      equationDisplay: `${a} ${op} ${b} = ?`,
      storyText: chosen.text,
      storyThemeIcon: chosen.theme,
      visualAidSeedA: a,
      visualAidSeedB: b,
      visualAidOperator: op,
      hints: [
        {
          title: '1. Adım: Hikâyedeki İşlemi Kur',
          explanation:
            op === '+'
              ? `Hikâyede sayılar birleşip çoğalıyor! Kurmamız gereken işlem: ${a} + ${b}`
              : `Hikâyede bir azalma veya fark bulma var! Kurmamız gereken işlem: ${a} - ${b}`,
        },
        ...buildTwoOperandHints(a, b, op),
      ],
    };
  }

  // Hard: 2-step word problem using player + 2 friends!
  const { a, b, c, op1, op2, answer } = generateHardTwoStep();
  let storyText = '';
  let theme: MathProblem['storyThemeIcon'] = 'marbles';

  if (op1 === '+' && op2 === '-') {
    theme = 'marbles';
    storyText = `${player.suffixes.genitive} ${a} tane renkli bilyesi vardı. ${f1.name} ona ${b} bilye daha verdi. Daha sonra ${player.name} elindeki bilyelerden ${c} tanesini ${f2.suffixes.dative} hediye etti. Son durumda ${player.suffixes.genitive} kaç bilyesi kaldı?`;
  } else if (op1 === '-' && op2 === '+') {
    theme = 'stickers';
    storyText = `${player.suffixes.genitive} albümünde ${a} çıkartma vardı. Önce ${b} tanesini arkadaşı ${f1.suffixes.dative} verdi. Ardından ${f2.name} ona ${c} yeni çıkartma getirdi. Şimdi ${player.suffixes.genitive} kaç çıkartması oldu?`;
  } else if (op1 === '+' && op2 === '+') {
    theme = 'stars';
    storyText = `Bilgi yarışmasında ${player.name} ${a} puan, ${f1.name} ${b} puan ve ${f2.name} ${c} puan kazandı. Üç arkadaş toplam kaç puan topladılar?`;
  } else {
    theme = 'cookies';
    storyText = `Fırından ${a} taze kurabiye alan ${player.name}, önce ${b} tanesini ${f1.suffixes.dative}, sonra da ${c} tanesini ${f2.suffixes.dative} verdi. ${player.suffixes.dative} geriye kaç kurabiye kaldı?`;
  }

  const mid = op1 === '+' ? a + b : a - b;

  return {
    id: uid(),
    mode: 'story',
    difficulty: 'hard',
    format: 'story',
    operands: [a, b, c],
    operators: [op1, op2],
    answer,
    equationDisplay: `${a} ${op1} ${b} ${op2} ${c} = ?`,
    storyText,
    storyThemeIcon: theme,
    visualAidSeedA: mid,
    visualAidSeedB: c,
    visualAidOperator: op2,
    hints: [
      {
        title: '1. Adım: İlk Bölümü Çöz',
        explanation: `Önce baştaki iki sayıyı hesaplayalım: ${a} ${op1} ${b} işlemini yap. Bu sonucu aklında tut!`,
        tensA: Math.floor(a / 10),
        onesA: a % 10,
        tensB: Math.floor(b / 10),
        onesB: b % 10,
        operator: op1,
      },
      {
        title: '2. Adım: İkinci İşlemi Ekle',
        explanation: `İlk adımda ${mid} sayısını bulduysan şimdi ${op2 === '+' ? 'ekleme' : 'çıkarma'} zamanı: ${mid} ${op2} ${c} işlemini yaparak sonuca ulaş!`,
      },
    ],
  };
}

export function generateProblem(
  mode: GameMode,
  difficulty: Difficulty,
  player: Character
): MathProblem {
  if (mode === 'story') {
    return generateStoryProblem(difficulty, player);
  }

  // Mode A: Hızlı Alıştırma
  if (difficulty === 'easy' || difficulty === 'medium') {
    const { a, b, op } =
      difficulty === 'easy' ? generateEasyPair() : generateMediumPair();
    const answer = op === '+' ? a + b : a - b;

    return {
      id: uid(),
      mode: 'practice',
      difficulty,
      format: 'standard-2',
      operands: [a, b],
      operators: [op],
      answer,
      equationDisplay: `${a} ${op} ${b} = ?`,
      visualAidSeedA: a,
      visualAidSeedB: b,
      visualAidOperator: op,
      hints: buildTwoOperandHints(a, b, op),
    };
  }

  // Hard Mode A: alternate between 2-step equations and missing-operand equations
  if (Math.random() < 0.5) {
    return generateHardMissingOperand();
  }

  const { a, b, c, op1, op2, answer } = generateHardTwoStep();
  const mid = op1 === '+' ? a + b : a - b;

  return {
    id: uid(),
    mode: 'practice',
    difficulty: 'hard',
    format: 'standard-3',
    operands: [a, b, c],
    operators: [op1, op2],
    answer,
    equationDisplay: `${a} ${op1} ${b} ${op2} ${c} = ?`,
    visualAidSeedA: mid,
    visualAidSeedB: c,
    visualAidOperator: op2,
    hints: [
      {
        title: '1. Adım: Soldan Başla',
        explanation: `İki adımlı işlemlerde soldan sağa ilerleriz. Önce ${a} ${op1} ${b} işlemini hesapla.`,
        tensA: Math.floor(a / 10),
        onesA: a % 10,
        tensB: Math.floor(b / 10),
        onesB: b % 10,
        operator: op1,
      },
      {
        title: '2. Adım: Son Sayı ile Tamamla',
        explanation: `İlk kısımdan ${mid} bulduysan şimdi ${mid} ${op2} ${c} işlemini çözerek cevabı bul!`,
      },
    ],
  };
}
