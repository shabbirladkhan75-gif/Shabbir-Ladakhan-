import { ClassLevel, DifficultyLevel, Question, QuestionType, VisualType } from '../types';

function getRandomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

function shuffleArray<T>(array: T[]): T[] {
  const arr = [...array];
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

export function generateQuestion(
  classLevel: ClassLevel,
  topicId: string,
  difficulty: DifficultyLevel = 'BASIC',
  preferredType?: QuestionType
): Question {
  const questionId = `q-${topicId}-${difficulty}-${Date.now()}-${getRandomInt(100, 999)}`;
  const qType: QuestionType = preferredType || (Math.random() > 0.4 ? 'mcq' : 'input');

  // Multipliers based on difficulty
  const maxFactor = difficulty === 'BASIC' ? 10 : difficulty === 'INTERMEDIATE' ? 50 : 200;

  // Class 1 - Basic Addition / Counting / Shapes / Comparison
  if (classLevel === 1) {
    if (topicId.includes('c1-6') || topicId.includes('addition')) {
      const a = getRandomInt(1, difficulty === 'BASIC' ? 5 : 12);
      const b = getRandomInt(1, difficulty === 'BASIC' ? 5 : 12);
      const ans = a + b;
      const opts = shuffleArray([
        ans.toString(),
        (ans + 1).toString(),
        (ans - 1 > 0 ? ans - 1 : ans + 2).toString(),
        (ans + 3).toString()
      ]);

      return {
        id: questionId,
        topicId,
        classLevel: 1,
        difficulty,
        questionType: qType,
        questionTextUrdu: `${a} اور ${b} کو جمع کریں:`,
        questionTextEnglish: `Add ${a} and ${b}:`,
        optionsUrdu: opts,
        correctAnswer: ans.toString(),
        explanationUrdu: `جب ہم ${a} میں ${b} ملاتے ہیں تو کل ${ans} حاصل ہوتا ہے۔ (${a} + ${b} = ${ans})`,
        hintUrdu: `تصویری بلاکس کو گن کر جمع کریں۔`,
        visualParams: { type: 'blocks', num1: a, num2: b, operator: '+' }
      };
    }

    if (topicId.includes('c1-7') || topicId.includes('subtraction')) {
      const a = getRandomInt(5, difficulty === 'BASIC' ? 10 : 20);
      const b = getRandomInt(1, a - 1);
      const ans = a - b;
      const opts = shuffleArray([
        ans.toString(),
        (ans + 1).toString(),
        (ans - 1 >= 0 ? ans - 1 : ans + 2).toString(),
        (ans + 3).toString()
      ]);

      return {
        id: questionId,
        topicId,
        classLevel: 1,
        difficulty,
        questionType: qType,
        questionTextUrdu: `${a} میں سے ${b} تفریق کریں (${a} - ${b} = ?):`,
        optionsUrdu: opts,
        correctAnswer: ans.toString(),
        explanationUrdu: `${a} اشیاء میں سے ${b} کو نکالنے پر باقی ${ans} بچتی ہیں۔`,
        hintUrdu: `${a} میں سے ${b} بلاکس کو کاٹ دیں۔`,
        visualParams: { type: 'blocks', num1: a, num2: b, operator: '-' }
      };
    }

    if (topicId.includes('c1-5') || topicId.includes('equal')) {
      const a = getRandomInt(1, 30);
      const b = Math.random() > 0.5 ? a : getRandomInt(1, 30);
      const ans = a > b ? '>' : a < b ? '<' : '=';
      return {
        id: questionId,
        topicId,
        classLevel: 1,
        difficulty,
        questionType: 'mcq',
        questionTextUrdu: `درست علامت منتخب کریں: ${a} _____ ${b}`,
        optionsUrdu: ['>', '<', '='],
        correctAnswer: ans,
        explanationUrdu: a > b ? `${a}، ${b} سے بڑا ہے (>)` : a < b ? `${a}، ${b} سے چھوٹا ہے (<)` : `${a} اور ${b} برابر ہیں (=)`,
        visualParams: { type: 'balance', num1: a, num2: b }
      };
    }

    // Default Class 1 counting
    const val = getRandomInt(1, maxFactor);
    const prev = val - 1;
    const next = val + 1;
    const opts = shuffleArray([prev.toString(), (val + 2).toString(), (val - 2 > 0 ? val - 2 : val + 3).toString()]);

    return {
      id: questionId,
      topicId,
      classLevel: 1,
      difficulty,
      questionType: 'mcq',
      questionTextUrdu: `عدد ${val} سے ٹھیک پہلے کون سا عدد آتا ہے؟`,
      optionsUrdu: shuffleArray([prev.toString(), next.toString(), (val + 2).toString()]),
      correctAnswer: prev.toString(),
      explanationUrdu: `${val} سے پہلے ${prev} آتا ہے۔ (${prev}, ${val}, ${next})`,
      visualParams: { type: 'numberLine', num1: val }
    };
  }

  // Class 2 - Numbers up to 1000, Place Value, Multiplication basics
  if (classLevel === 2) {
    if (topicId.includes('c2-5') || topicId.includes('multiplication')) {
      const a = getRandomInt(2, difficulty === 'BASIC' ? 5 : 10);
      const b = getRandomInt(2, 10);
      const ans = a * b;
      const opts = shuffleArray([ans.toString(), (ans + a).toString(), (ans - b > 0 ? ans - b : ans + 2).toString(), (ans + 5).toString()]);

      return {
        id: questionId,
        topicId,
        classLevel: 2,
        difficulty,
        questionType: qType,
        questionTextUrdu: `ضرب معلوم کریں: ${a} × ${b} = ?`,
        optionsUrdu: opts,
        correctAnswer: ans.toString(),
        explanationUrdu: `${a} کو ${b} بار جمع کرنے سے ${ans} حاصل ہوتا ہے (${a} × ${b} = ${ans})۔`,
        hintUrdu: `${a} کا پہاڑا ${b} تک دیکھیں۔`,
        visualParams: { type: 'grid', num1: a, num2: b }
      };
    }

    if (topicId.includes('c2-2') || topicId.includes('placeValue')) {
      const h = getRandomInt(1, 9);
      const t = getRandomInt(0, 9);
      const o = getRandomInt(0, 9);
      const total = h * 100 + t * 10 + o;

      return {
        id: questionId,
        topicId,
        classLevel: 2,
        difficulty,
        questionType: 'mcq',
        questionTextUrdu: `عدد ${total} میں "سینکڑہ" (Hundreds) کا ہندسہ کون سا ہے؟`,
        optionsUrdu: shuffleArray([h.toString(), t.toString(), o.toString()]),
        correctAnswer: h.toString(),
        explanationUrdu: `${total} = ${h} سینکڑہ + ${t} دہائی + ${o} اکائی۔ سینکڑہ کا مقام ${h} ہے۔`,
        visualParams: { type: 'placeValue', num1: total }
      };
    }
  }

  // Class 3 - Numbers up to 10,000, Perimeter, Fractions
  if (classLevel === 3) {
    if (topicId.includes('c3-8') || topicId.includes('perimeter')) {
      const l = getRandomInt(3, 15);
      const w = getRandomInt(2, 10);
      const ans = 2 * (l + w);
      return {
        id: questionId,
        topicId,
        classLevel: 3,
        difficulty,
        questionType: qType,
        questionTextUrdu: `ایک مستطیل (Rectangle) کی لمبائی ${l} cm اور چوڑائی ${w} cm ہے۔ اس کا احاطہ (Perimeter) کیا ہوگا؟`,
        optionsUrdu: shuffleArray([ans.toString(), (l * w).toString(), (l + w).toString(), (ans + 4).toString()]),
        correctAnswer: ans.toString(),
        explanationUrdu: `مستطیل کا احاطہ = 2 × (لمبائی + چوڑائی) = 2 × (${l} + ${w}) = 2 × ${l + w} = ${ans} cm.`,
        visualParams: { type: 'shapes', num1: l, num2: w }
      };
    }

    if (topicId.includes('c3-6') || topicId.includes('fractions')) {
      const num = getRandomInt(1, 5);
      const den = getRandomInt(num + 1, 8);
      return {
        id: questionId,
        topicId,
        classLevel: 3,
        difficulty,
        questionType: 'mcq',
        questionTextUrdu: `کسر ${num}/${den} میں "شمار کنندہ" (Numerator) کون سا عدد ہے؟`,
        optionsUrdu: shuffleArray([num.toString(), den.toString(), (num + den).toString()]),
        correctAnswer: num.toString(),
        explanationUrdu: `کسر کے اوپر والا عدد شمار کنندہ (Numerator = ${num}) اور نیچے والا نسب نما (Denominator = ${den}) کہلاتا ہے۔`,
        visualParams: { type: 'fraction', numerator: num, denominator: den }
      };
    }
  }

  // Class 4 - Decimals, Factors & Multiples, Geometry angles
  if (classLevel === 4) {
    if (topicId.includes('c4-6') || topicId.includes('factors')) {
      const num = getRandomInt(12, 40);
      const factors: number[] = [];
      for (let i = 1; i <= num; i++) {
        if (num % i === 0) factors.push(i);
      }
      const isPrime = factors.length === 2;
      return {
        id: questionId,
        topicId,
        classLevel: 4,
        difficulty,
        questionType: 'mcq',
        questionTextUrdu: `عدد ${num} کے تمام عوامل (Factors) کون سے ہیں؟`,
        optionsUrdu: shuffleArray([
          factors.join(', '),
          [1, num].join(', '),
          [1, 2, 5, num].join(', '),
          [2, 3, num].join(', ')
        ]),
        correctAnswer: factors.join(', '),
        explanationUrdu: `${num} ان تمام اعداد سے پورا تقسیم ہوتا ہے: ${factors.join(', ')}۔`,
        hintUrdu: `دیکھیں کون سے اعداد سے ${num} تقسیم ہوتا ہے۔`
      };
    }

    if (topicId.includes('c4-9') || topicId.includes('geometry')) {
      const deg = getRandomInt(10, 170);
      const isRight = deg === 90;
      const isAcute = deg < 90;
      const ans = isRight ? 'قائمہ زاویہ (Right Angle)' : isAcute ? 'حادہ زاویہ (Acute Angle)' : 'منفرجہ زاویہ (Obtuse Angle)';
      return {
        id: questionId,
        topicId,
        classLevel: 4,
        difficulty,
        questionType: 'mcq',
        questionTextUrdu: `${deg}° کے زاویے کو کیا کہتے ہیں؟`,
        optionsUrdu: ['حادہ زاویہ (Acute Angle)', 'قائمہ زاویہ (Right Angle)', 'منفرجہ زاویہ (Obtuse Angle)'],
        correctAnswer: ans,
        explanationUrdu: `90° سے کم زاویہ "حادہ"، 90° کا "قائمہ"، اور 90° سے بڑا زاویہ "منفرجہ" کہلاتا ہے۔`,
        visualParams: { type: 'angle', angleDegrees: deg }
      };
    }
  }

  // Class 5 - HCF/LCM, Volume, Percentage
  if (classLevel === 5) {
    if (topicId.includes('c5-9') || topicId.includes('volume')) {
      const l = getRandomInt(2, 8);
      const w = getRandomInt(2, 6);
      const h = getRandomInt(2, 5);
      const vol = l * w * h;

      return {
        id: questionId,
        topicId,
        classLevel: 5,
        difficulty,
        questionType: qType,
        questionTextUrdu: `ایک مکعب نما (Cuboid) کی لمبائی ${l} cm، چوڑائی ${w} cm اور اونچائی ${h} cm ہے۔ اس کا حجم (Volume) معلوم کریں:`,
        optionsUrdu: shuffleArray([vol.toString(), (l + w + h).toString(), (2 * (l + w + h)).toString(), (vol + 10).toString()]),
        correctAnswer: vol.toString(),
        explanationUrdu: `مکعب نما کا حجم = L × W × H = ${l} × ${w} × ${h} = ${vol} مکعب سینٹی میٹر (cm³).`,
        visualParams: { type: 'shapes', num1: l, num2: w }
      };
    }

    if (topicId.includes('c5-6') || topicId.includes('percentage')) {
      const total = 100;
      const part = getRandomInt(10, 90);
      return {
        id: questionId,
        topicId,
        classLevel: 5,
        difficulty,
        questionType: 'mcq',
        questionTextUrdu: `${total} میں سے ${part} نمبر حاصل کیے گئے۔ یہ کتنے فیصد (%) ہوا؟`,
        optionsUrdu: shuffleArray([`${part}%`, `${part / 2}%`, `${part + 10}%`, `${100 - part}%`]),
        correctAnswer: `${part}%`,
        explanationUrdu: `فیصد کا مطلب فی سو (per hundred) ہے۔ 100 میں سے ${part} یعنی ${part}%۔`,
        visualParams: { type: 'fraction', numerator: part, denominator: 100 }
      };
    }
  }

  // Class 6 - Integers, Algebra Basics, Ratio & Proportion
  if (classLevel === 6) {
    if (topicId.includes('c6-3') || topicId.includes('integers')) {
      const a = getRandomInt(-15, 15);
      const b = getRandomInt(-15, 15);
      const ans = a + b;
      return {
        id: questionId,
        topicId,
        classLevel: 6,
        difficulty,
        questionType: qType,
        questionTextUrdu: `حل کریں: (${a}) + (${b}) = ?`,
        optionsUrdu: shuffleArray([ans.toString(), (a - b).toString(), (-ans).toString(), (ans + 2).toString()]),
        correctAnswer: ans.toString(),
        explanationUrdu: `صحیح اعداد کی جمع: (${a}) + (${b}) = ${ans}۔`,
        visualParams: { type: 'numberLine', num1: a, num2: b }
      };
    }

    if (topicId.includes('c6-7') || topicId.includes('algebra')) {
      const xVal = getRandomInt(2, 10);
      const coef = getRandomInt(2, 5);
      const add = getRandomInt(1, 10);
      const total = coef * xVal + add;

      return {
        id: questionId,
        topicId,
        classLevel: 6,
        difficulty,
        questionType: qType,
        questionTextUrdu: `مساوات حل کریں: ${coef}x + ${add} = ${total}۔ x کی قیمت کیا ہوگی؟`,
        optionsUrdu: shuffleArray([xVal.toString(), (xVal + 1).toString(), (xVal - 1 > 0 ? xVal - 1 : xVal + 3).toString(), (xVal * 2).toString()]),
        correctAnswer: xVal.toString(),
        explanationUrdu: `${coef}x = ${total} - ${add} = ${total - add} ⇒ x = ${total - add} ÷ ${coef} = ${xVal}.`,
        visualParams: { type: 'algebra', num1: coef, num2: add }
      };
    }
  }

  // Class 7 - Exponents, Profit & Loss, Rational Numbers, Circle Area
  if (classLevel === 7) {
    if (topicId.includes('c7-9') || topicId.includes('profit')) {
      const cp = getRandomInt(100, 500);
      const profit = getRandomInt(20, 100);
      const sp = cp + profit;
      const profitPercent = Math.round((profit / cp) * 100);

      return {
        id: questionId,
        topicId,
        classLevel: 7,
        difficulty,
        questionType: qType,
        questionTextUrdu: `اگر قیمتِ خرید (Cost Price) = ₹${cp} اور قیمتِ فروخت (Selling Price) = ₹${sp} ہے، تو نفع فیصد (Profit %) معلوم کریں:`,
        optionsUrdu: shuffleArray([`${profitPercent}%`, `${profitPercent + 5}%`, `${profitPercent - 3 > 0 ? profitPercent - 3 : profitPercent + 10}%`, `${Math.round(profit / 10)}%`]),
        correctAnswer: `${profitPercent}%`,
        explanationUrdu: `نفع = SP - CP = ₹${sp} - ₹${cp} = ₹${profit}۔ نفع % = (نفع / CP) × 100 = (${profit} / ${cp}) × 100 ≈ ${profitPercent}%۔`,
        visualParams: { type: 'money', num1: cp, num2: sp }
      };
    }

    if (topicId.includes('c7-13') || topicId.includes('circle')) {
      const r = getRandomInt(2, 10) * 7; // multiple of 7 for clean division with pi=22/7
      const area = Math.round((22 / 7) * r * r);
      return {
        id: questionId,
        topicId,
        classLevel: 7,
        difficulty,
        questionType: qType,
        questionTextUrdu: `ایک دائرے کا نصف قطر (Radius r) = ${r} cm ہے۔ اس کا رقبہ (Area) معلوم کریں (π = 22/7):`,
        optionsUrdu: shuffleArray([`${area} cm²`, `${area + 44} cm²`, `${Math.round(area / 2)} cm²`, `${area + 100} cm²`]),
        correctAnswer: `${area} cm²`,
        explanationUrdu: `دائرے کا رقبہ = π × r² = (22/7) × ${r} × ${r} = ${area} مربع سینٹی میٹر (cm²)۔`,
        visualParams: { type: 'shapes', num1: r }
      };
    }

    if (topicId.includes('c7-4') || topicId.includes('exponents')) {
      const base = getRandomInt(2, 5);
      const p1 = getRandomInt(2, 4);
      const p2 = getRandomInt(2, 4);
      const totalP = p1 + p2;
      return {
        id: questionId,
        topicId,
        classLevel: 7,
        difficulty,
        questionType: 'mcq',
        questionTextUrdu: `مختصر کریں: ${base}^${p1} × ${base}^${p2} = ?`,
        optionsUrdu: shuffleArray([`${base}^${totalP}`, `${base}^${p1 * p2}`, `${base * 2}^${totalP}`, `${base}^${p1 - p2}`]),
        correctAnswer: `${base}^${totalP}`,
        explanationUrdu: `قوت نما کا قانون: a^m × a^n = a^(m+n) ⇒ ${base}^${p1} × ${base}^${p2} = ${base}^(${p1}+${p2}) = ${base}^${totalP}.`
      };
    }
  }

  // Fallback Question Generator for any general topic
  const num1 = getRandomInt(difficulty === 'BASIC' ? 2 : 10, maxFactor);
  const num2 = getRandomInt(2, difficulty === 'BASIC' ? 10 : 30);
  const sum = num1 + num2;
  const opts = shuffleArray([
    sum.toString(),
    (sum + 5).toString(),
    (sum - 3 > 0 ? sum - 3 : sum + 8).toString(),
    (sum + 10).toString()
  ]);

  return {
    id: questionId,
    topicId,
    classLevel,
    difficulty,
    questionType: qType,
    questionTextUrdu: `حل کریں: ${num1} + ${num2} = ?`,
    optionsUrdu: opts,
    correctAnswer: sum.toString(),
    explanationUrdu: `${num1} میں ${num2} جمع کرنے سے حاصل ${sum} حاصل ہوتا ہے۔`,
    visualParams: { type: 'blocks', num1, num2, operator: '+' }
  };
}

export function generateQuestionBatch(
  classLevel: ClassLevel,
  topicId: string,
  count: number = 5,
  difficulty: DifficultyLevel = 'BASIC'
): Question[] {
  const list: Question[] = [];
  for (let i = 0; i < count; i++) {
    list.push(generateQuestion(classLevel, topicId, difficulty));
  }
  return list;
}
