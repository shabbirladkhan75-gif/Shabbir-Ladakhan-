import { ClassLevel, TopicItem } from '../types';

export const CURRICULUM_DATA: Record<ClassLevel, TopicItem[]> = {
  1: [
    {
      id: 'c1-1',
      titleUrdu: '1. اعداد 1 تا 100',
      titleEnglish: 'Numbers 1–100',
      descriptionUrdu: 'ایک سے سو تک اعداد پڑھنا، لکھنا اور پہچاننا سکھیں۔',
      classLevel: 1,
      subtopics: ['1 تا 20 اعداد', '21 تا 50 اعداد', '51 تا 100 اعداد'],
      icon: 'Hash',
      visualType: 'blocks',
      basicFormulaUrdu: '1, 2, 3, 4, 5... (ترتیب وار گنتی)'
    },
    {
      id: 'c1-2',
      titleUrdu: '2. گنتی',
      titleEnglish: 'Counting',
      descriptionUrdu: 'اشیاء کو دیکھ کر درست عدد بتائیں۔',
      classLevel: 1,
      subtopics: ['تصاویر گننا', 'اشیاء کا شمار', 'مجموعی تعداد'],
      icon: 'Binary',
      visualType: 'blocks'
    },
    {
      id: 'c1-3',
      titleUrdu: '3. عدد کے نام',
      titleEnglish: 'Number Names',
      descriptionUrdu: 'اعداد کے الفاظ میں نام سیکھیں (جیسے One, Two, Three)۔',
      classLevel: 1,
      subtopics: ['One to Ten', 'Eleven to Twenty', 'Tens names'],
      icon: 'BookOpen',
      visualType: 'blocks'
    },
    {
      id: 'c1-4',
      titleUrdu: '4. پہلے، بعد اور درمیان',
      titleEnglish: 'Before, After, Between',
      descriptionUrdu: 'کسی عدد سے پہلے، بعد اور درمیان میں آنے والے اعداد بتائیں۔',
      classLevel: 1,
      subtopics: ['پہلے کا عدد (Before)', 'بعد کا عدد (After)', 'درمیان کا عدد (Between)'],
      icon: 'ArrowLeftRight',
      visualType: 'numberLine'
    },
    {
      id: 'c1-5',
      titleUrdu: '5. بڑا، چھوٹا اور برابر',
      titleEnglish: 'Greater / Less Than / Equal',
      descriptionUrdu: 'علامتوں (> , < , =) کے ذریعے اعداد کا موازنہ کریں۔',
      classLevel: 1,
      subtopics: ['بڑا عدد (>)', 'چھوٹا عدد (<)', 'برابر عدد (=)'],
      icon: 'Scale',
      visualType: 'balance'
    },
    {
      id: 'c1-6',
      titleUrdu: '6. جمع (Addition)',
      titleEnglish: 'Addition',
      descriptionUrdu: 'اشیاء اور اعداد کو ملا کر کل تعداد معلوم کرنا۔',
      classLevel: 1,
      subtopics: ['تصویری جمع', 'ایک ہندسے کی جمع', '2 + 3 = 5'],
      icon: 'Plus',
      visualType: 'blocks',
      basicFormulaUrdu: 'عدد 1 + عدد 2 = کل حاصل'
    },
    {
      id: 'c1-7',
      titleUrdu: '7. تفریق (Subtraction)',
      titleEnglish: 'Subtraction',
      descriptionUrdu: 'کل اشیاء میں سے کچھ نکال کر باقاصل معلوم کرنا۔',
      classLevel: 1,
      subtopics: ['تصویری تفریق', 'ایک ہندسے کی تفریق', '5 - 2 = 3'],
      icon: 'Minus',
      visualType: 'blocks',
      basicFormulaUrdu: 'کل تعداد - نکالی گئی تعداد = باقی'
    },
    {
      id: 'c1-8',
      titleUrdu: '8. اشکال (Shapes)',
      titleEnglish: 'Shapes',
      descriptionUrdu: 'مربع، مستطیل، دائرہ اور مثلث کی پہچان۔',
      classLevel: 1,
      subtopics: ['دائرہ (Circle)', 'مربع (Square)', 'مثلث (Triangle)', 'مستطیل (Rectangle)'],
      icon: 'Shapes',
      visualType: 'shapes'
    },
    {
      id: 'c1-9',
      titleUrdu: '9. پیٹرن (Patterns)',
      titleEnglish: 'Patterns',
      descriptionUrdu: 'ترتیب وار پیٹرن کو پورا کریں۔',
      classLevel: 1,
      subtopics: ['اشکال کے پیٹرن', 'اعداد کے پیٹرن'],
      icon: 'Puzzle',
      visualType: 'shapes'
    },
    {
      id: 'c1-10',
      titleUrdu: '10. پیمائش (Measurement)',
      titleEnglish: 'Measurement',
      descriptionUrdu: 'لمبی، چھوٹی، بھاری اور ہلکی چیزوں کی شناخت۔',
      classLevel: 1,
      subtopics: ['لمبا اور چھوٹا', 'بھاری اور ہلکا'],
      icon: 'Ruler',
      visualType: 'balance'
    },
    {
      id: 'c1-11',
      titleUrdu: '11. وقت (Time)',
      titleEnglish: 'Time',
      descriptionUrdu: 'گھڑی دیکھنا اور گھنٹے پہچاننا۔',
      classLevel: 1,
      subtopics: ['دن اور رات', 'گھڑی کے گھنٹے'],
      icon: 'Clock',
      visualType: 'clock'
    },
    {
      id: 'c1-12',
      titleUrdu: '12. روپے پیسے (Money)',
      titleEnglish: 'Money',
      descriptionUrdu: 'سکوں اور نوٹوں کی پہچان (1, 2, 5, 10 روپے)۔',
      classLevel: 1,
      subtopics: ['سکے', 'کرنسی نوٹ'],
      icon: 'Coins',
      visualType: 'money'
    },
    {
      id: 'c1-13',
      titleUrdu: '13. لفظی سوالات',
      titleEnglish: 'Word Problems',
      descriptionUrdu: 'روزمرہ کی زندگی کے آسان ریاضیاتی سوالات۔',
      classLevel: 1,
      subtopics: ['جمع کے لفظی سوالات', 'تفریق کے لفظی سوالات'],
      icon: 'HelpCircle',
      visualType: 'blocks'
    }
  ],
  2: [
    {
      id: 'c2-1',
      titleUrdu: '1. اعداد 1000 تک',
      titleEnglish: 'Numbers up to 1000',
      descriptionUrdu: 'سیکڑوں کے اعداد (100 تا 1000) کی شناخت اور گنتی۔',
      classLevel: 2,
      subtopics: ['100 تا 500', '501 تا 1000', 'توسیعی صورت (Expanded form)'],
      icon: 'Hash',
      visualType: 'placeValue'
    },
    {
      id: 'c2-2',
      titleUrdu: '2. مقام کی قیمت (Place Value)',
      titleEnglish: 'Place Value',
      descriptionUrdu: 'اکائی، دہائی اور سینکڑہ کی قدر۔',
      classLevel: 2,
      subtopics: ['اکائی (Ones)', 'دہائی (Tens)', 'سینکڑہ (Hundreds)'],
      icon: 'Layers',
      visualType: 'placeValue',
      basicFormulaUrdu: '123 = 1 سینکڑہ + 2 دہائی + 3 اکائی'
    },
    {
      id: 'c2-3',
      titleUrdu: '3. حاصل والی جمع',
      titleEnglish: 'Addition',
      descriptionUrdu: '2 اور 3 ہندسوں کے اعداد کی جمع حاصل لے کر۔',
      classLevel: 2,
      subtopics: ['بغیر حاصل کی جمع', 'حاصل والی جمع'],
      icon: 'Plus',
      visualType: 'placeValue'
    },
    {
      id: 'c2-4',
      titleUrdu: '4. ادھار والی تفریق',
      titleEnglish: 'Subtraction',
      descriptionUrdu: 'دہائی یا سینکڑہ سے ادھار لے کر تفریق کرنا۔',
      classLevel: 2,
      subtopics: ['بغیر ادھار تفریق', 'ادھار لے کر تفریق'],
      icon: 'Minus',
      visualType: 'placeValue'
    },
    {
      id: 'c2-5',
      titleUrdu: '5. ضرب کی شروعات',
      titleEnglish: 'Multiplication Basics',
      descriptionUrdu: 'بار بار جمع کرنا یعنی ضرب! (پہاڑے 1 تا 10)۔',
      classLevel: 2,
      subtopics: ['بار بار جمع', 'پہاڑے 1 تا 10', 'سادہ ضرب'],
      icon: 'X',
      visualType: 'grid',
      basicFormulaUrdu: '3 × 4 = 3 + 3 + 3 + 3 = 12'
    },
    {
      id: 'c2-6',
      titleUrdu: '6. تقسیم کی شروعات',
      titleEnglish: 'Division Basics',
      descriptionUrdu: 'برابر حصوں میں بانٹنا یعنی تقسیم۔',
      classLevel: 2,
      subtopics: ['برابر کی تقسیم', 'تقسیم کا عمل'],
      icon: 'Divide',
      visualType: 'grid',
      basicFormulaUrdu: '12 ÷ 3 = 4'
    },
    {
      id: 'c2-7',
      titleUrdu: '7. کسر کی شروعات (Fractions)',
      titleEnglish: 'Fractions Basics',
      descriptionUrdu: 'آدھا (1/2)، ایک چوتھائی (1/4) اور تین چوتھائی (3/4)۔',
      classLevel: 2,
      subtopics: ['آدھا (Half 1/2)', 'چوتھائی (Quarter 1/4)'],
      icon: 'PieChart',
      visualType: 'fraction'
    },
    {
      id: 'c2-8',
      titleUrdu: '8. 2D اور 3D اشکال',
      titleEnglish: '2D & 3D Shapes',
      descriptionUrdu: 'مکعب، استوانہ، کرہ اور مخروط کی شناخت۔',
      classLevel: 2,
      subtopics: ['2D اشکال', '3D مجسم اشکال (Cube, Cylinder, Sphere)'],
      icon: 'Box',
      visualType: 'shapes'
    },
    {
      id: 'c2-9',
      titleUrdu: '9. لمبائی، وزن اور گنجائش',
      titleEnglish: 'Length, Weight, Capacity',
      descriptionUrdu: 'میٹر، کلوگرام اور لیٹر کی بنیادی اکائیاں۔',
      classLevel: 2,
      subtopics: ['میٹر (m) اور سینٹی میٹر (cm)', 'کلوگرام (kg) اور گرام (g)', 'لیٹر (L) اور ملی لیٹر (mL)'],
      icon: 'Ruler',
      visualType: 'balance'
    },
    {
      id: 'c2-10',
      titleUrdu: '10. وقت اور کلینڈر',
      titleEnglish: 'Time & Calendar',
      descriptionUrdu: 'گھڑی کے منٹ، دن اور مہینے۔',
      classLevel: 2,
      subtopics: ['آدھا گھنٹہ (30 منٹ)', 'ہفتے کے دن', 'سال کے مہینے'],
      icon: 'Calendar',
      visualType: 'clock'
    },
    {
      id: 'c2-11',
      titleUrdu: '11. روپے اور پیسے',
      titleEnglish: 'Money',
      descriptionUrdu: 'روپوں کا حساب اور خریداری۔',
      classLevel: 2,
      subtopics: ['روپے جمع کرنا', 'بقایا پیسے کا حساب'],
      icon: 'Banknote',
      visualType: 'money'
    },
    {
      id: 'c2-12',
      titleUrdu: '12. پیٹرن اور نمونے',
      titleEnglish: 'Patterns',
      descriptionUrdu: 'عددی چھلانگ والے پیٹرن (Skip counting)۔',
      classLevel: 2,
      subtopics: ['2، 5 اور 10 کی چھلانگ'],
      icon: 'TrendingUp',
      visualType: 'numberLine'
    },
    {
      id: 'c2-13',
      titleUrdu: '13. لفظی سوالات',
      titleEnglish: 'Word Problems',
      descriptionUrdu: 'جمع، تفریق، ضرب اور تقسیم کے لفظی مسائل۔',
      classLevel: 2,
      subtopics: ['خریداری کے سوالات', 'تقسیم کے مسائل'],
      icon: 'HelpCircle',
      visualType: 'blocks'
    }
  ],
  3: [
    {
      id: 'c3-1',
      titleUrdu: '1. اعداد 10,000 تک',
      titleEnglish: 'Numbers up to 10,000',
      descriptionUrdu: 'چار ہندسوں والے اعداد کا مطالعہ۔',
      classLevel: 3,
      subtopics: ['ہزار کا مقام (Thousands)', 'اعداد کی موازنہ اور ترتیب'],
      icon: 'Hash',
      visualType: 'placeValue'
    },
    {
      id: 'c3-2',
      titleUrdu: '2. مقام کی قیمت (Place Value)',
      titleEnglish: 'Place Value',
      descriptionUrdu: 'اکائی، دہائی، سینکڑہ اور ہزار۔',
      classLevel: 3,
      subtopics: ['مقام کی قیمت (Place value)', 'ظاہری قیمت (Face value)'],
      icon: 'Layers',
      visualType: 'placeValue'
    },
    {
      id: 'c3-3',
      titleUrdu: '3. 4-ہندسوں کی جمع و تفریق',
      titleEnglish: 'Addition & Subtraction',
      descriptionUrdu: 'بڑے اعداد کی حاصل اور ادھار والی جمع و تفریق۔',
      classLevel: 3,
      subtopics: ['حاصل والی جمع', 'ادھار والی تفریق'],
      icon: 'Calculator',
      visualType: 'placeValue'
    },
    {
      id: 'c3-4',
      titleUrdu: '4. ضرب (Multiplication)',
      titleEnglish: 'Multiplication',
      descriptionUrdu: '2 اور 3 ہندسوں والے اعداد کو 1 ہندسے سے ضرب دینا۔',
      classLevel: 3,
      subtopics: ['پہاڑے 1 تا 15', '2-ہندسوں کی ضرب'],
      icon: 'X',
      visualType: 'grid'
    },
    {
      id: 'c3-5',
      titleUrdu: '5. تقسیم (Division)',
      titleEnglish: 'Division',
      descriptionUrdu: 'خارجِ قسمت (Quotient) اور باقی (Remainder) معلوم کرنا۔',
      classLevel: 3,
      subtopics: ['مفرد تقسیم', 'باقی والی تقسیم'],
      icon: 'Divide',
      visualType: 'grid',
      basicFormulaUrdu: 'مقسوم = (مقسوم علیہ × خارج قسمت) + باقی'
    },
    {
      id: 'c3-6',
      titleUrdu: '6. کسور (Fractions)',
      titleEnglish: 'Fractions',
      descriptionUrdu: 'شمار کنندہ (Numerator) اور نسب نما (Denominator)۔',
      classLevel: 3,
      subtopics: ['ہم نسب کسور', 'کسور کی جمع'],
      icon: 'PieChart',
      visualType: 'fraction',
      basicFormulaUrdu: 'کسر = شمار کنندہ / نسب نما'
    },
    {
      id: 'c3-7',
      titleUrdu: '7. جیومیٹری (Geometry)',
      titleEnglish: 'Geometry',
      descriptionUrdu: 'نقطہ، خط، خطی قطعہ اور زاویہ۔',
      classLevel: 3,
      subtopics: ['نقطہ اور خط', 'ضلع اور رأس (Vertex)'],
      icon: 'Compass',
      visualType: 'shapes'
    },
    {
      id: 'c3-8',
      titleUrdu: '8. احاطہ (Perimeter)',
      titleEnglish: 'Perimeter',
      descriptionUrdu: 'کسی شکل کے تمام اضلاع کا مجموعہ۔',
      classLevel: 3,
      subtopics: ['مربع کا احاطہ', 'مستطیل کا احاطہ'],
      icon: 'Square',
      visualType: 'shapes',
      basicFormulaUrdu: 'مستطیل کا احاطہ = 2 × (لمبائی + چوڑائی)'
    },
    {
      id: 'c3-9',
      titleUrdu: '9. پیمائش کی تبدیلی',
      titleEnglish: 'Measurement',
      descriptionUrdu: '1km = 1000m, 1m = 100cm, 1kg = 1000g.',
      classLevel: 3,
      subtopics: ['لمبائی کی تبدیلی', 'وزن اور گنجائش'],
      icon: 'Ruler',
      visualType: 'balance'
    },
    {
      id: 'c3-10',
      titleUrdu: '10. وقت (Time)',
      titleEnglish: 'Time',
      descriptionUrdu: 'ای ایم (AM) اور پی ایم (PM)، منٹ پڑھنا۔',
      classLevel: 3,
      subtopics: ['AM / PM', 'گھنٹے اور منٹ'],
      icon: 'Clock',
      visualType: 'clock'
    },
    {
      id: 'c3-11',
      titleUrdu: '11. پیسے کا حساب',
      titleEnglish: 'Money',
      descriptionUrdu: 'روپوں اور پیسوں کو اعشاریہ میں لکھنا۔',
      classLevel: 3,
      subtopics: ['روپے اور پیسے', 'خریداری کا بل'],
      icon: 'Coins',
      visualType: 'money'
    },
    {
      id: 'c3-12',
      titleUrdu: '12. معلومات کاری (Data Handling)',
      titleEnglish: 'Data Handling',
      descriptionUrdu: 'تصویری گراف (Pictograph) اور ٹیلی مارکس۔',
      classLevel: 3,
      subtopics: ['پکٹوگراف', 'ٹیلی مارک'],
      icon: 'BarChart2',
      visualType: 'grid'
    },
    {
      id: 'c3-13',
      titleUrdu: '13. لفظی مسائل',
      titleEnglish: 'Word Problems',
      descriptionUrdu: 'تعدد عمل والے مسائل۔',
      classLevel: 3,
      subtopics: ['مخلوط عملی سوالات'],
      icon: 'HelpCircle',
      visualType: 'blocks'
    },
    {
      id: 'c3-14',
      titleUrdu: '14. ذہنی ریاضی (Mental Maths)',
      titleEnglish: 'Mental Maths',
      descriptionUrdu: 'بغیر کاغذ قلم تیز رفتاری سے حل کرنا۔',
      classLevel: 3,
      subtopics: ['تیز رفتار جمع', 'موقع پر جواب'],
      icon: 'Zap',
      visualType: 'numberLine'
    }
  ],
  4: [
    {
      id: 'c4-1',
      titleUrdu: '1. بڑے اعداد (100,000 تک)',
      titleEnglish: 'Large Numbers',
      descriptionUrdu: 'لاکھ تک اعداد پڑھنا اور لکھنا۔',
      classLevel: 4,
      subtopics: ['دس ہزار اور لاکھ', 'ہندوستانی نظامِ اعداد'],
      icon: 'Hash',
      visualType: 'placeValue'
    },
    {
      id: 'c4-2',
      titleUrdu: '2. مقام کی قیمت اور توسیعی شکل',
      titleEnglish: 'Place Value',
      descriptionUrdu: 'اعداد کو توسیعی صورت اور معیاری صورت میں لکھنا۔',
      classLevel: 4,
      subtopics: ['توسیعی صورت', 'موازنہ'],
      icon: 'Layers',
      visualType: 'placeValue'
    },
    {
      id: 'c4-3',
      titleUrdu: '3. بڑے اعداد کی جمع و تفریق',
      titleEnglish: 'Addition & Subtraction',
      descriptionUrdu: '5 اور 6 ہندسوں کی جمع و تفریق۔',
      classLevel: 4,
      subtopics: ['6-ہندسوں کے اعداد'],
      icon: 'Calculator',
      visualType: 'placeValue'
    },
    {
      id: 'c4-4',
      titleUrdu: '4. ضرب (Multiplication)',
      titleEnglish: 'Multiplication',
      descriptionUrdu: '2-ہندسوں اور 3-ہندسوں سے ضرب۔',
      classLevel: 4,
      subtopics: ['دو ہندسوں کی ضرب', '10، 100 سے ضرب'],
      icon: 'X',
      visualType: 'grid'
    },
    {
      id: 'c4-5',
      titleUrdu: '5. تقسیم (Division)',
      titleEnglish: 'Division',
      descriptionUrdu: 'بڑے اعداد کی تقسیم اور تصدیق۔',
      classLevel: 4,
      subtopics: ['دو ہندسوں سے تقسیم', 'پڑتال کرنا'],
      icon: 'Divide',
      visualType: 'grid'
    },
    {
      id: 'c4-6',
      titleUrdu: '6. عوامل اور اضعاف (Factors & Multiples)',
      titleEnglish: 'Factors & Multiples',
      descriptionUrdu: 'عامل (Factors)، اضعاف (Multiples) اور جفت/طاق اعداد۔',
      classLevel: 4,
      subtopics: ['عوامل (Factors)', 'اضعاف (Multiples)', 'مفرد اعداد (Prime)'],
      icon: 'Grid',
      visualType: 'grid'
    },
    {
      id: 'c4-7',
      titleUrdu: '7. کسور (Fractions)',
      titleEnglish: 'Fractions',
      descriptionUrdu: 'مساوی کسور، واجب اور غیر واجب کسور۔',
      classLevel: 4,
      subtopics: ['مساوی کسور (Equivalent)', 'واجب اور غیر واجب'],
      icon: 'PieChart',
      visualType: 'fraction'
    },
    {
      id: 'c4-8',
      titleUrdu: '8. اعشاریہ (Decimals)',
      titleEnglish: 'Decimals',
      descriptionUrdu: 'دسواں (Tenths) اور سوواں (Hundredths) حصہ۔',
      classLevel: 4,
      subtopics: ['اعشاریہ نقطہ (.)', 'اعشاریہ کی جمع'],
      icon: 'Percent',
      visualType: 'placeValue',
      basicFormulaUrdu: '0.5 = 5/10 = 1/2'
    },
    {
      id: 'c4-9',
      titleUrdu: '9. جیومیٹری اور زاویے',
      titleEnglish: 'Geometry',
      descriptionUrdu: 'قائمہ، حادہ اور منفرجہ زاویے۔',
      classLevel: 4,
      subtopics: ['شعاع اور زاویہ', 'زاویے کی قسمیں'],
      icon: 'Compass',
      visualType: 'angle'
    },
    {
      id: 'c4-10',
      titleUrdu: '10. احاطہ اور رقبہ',
      titleEnglish: 'Perimeter & Area',
      descriptionUrdu: 'مربع اور مستطیل کا رقبہ (Sq units)۔',
      classLevel: 4,
      subtopics: ['مربع کا رقبہ', 'مستطیل کا رقبہ'],
      icon: 'Maximize2',
      visualType: 'shapes',
      basicFormulaUrdu: 'مستطیل کا رقبہ = لمبائی × چوڑائی'
    },
    {
      id: 'c4-11',
      titleUrdu: '11. پیمائش',
      titleEnglish: 'Measurement',
      descriptionUrdu: 'میٹرک نظام میں تبدیلیاں۔',
      classLevel: 4,
      subtopics: ['کلو، ہیٹو، ڈیکا، گرام'],
      icon: 'Ruler',
      visualType: 'balance'
    },
    {
      id: 'c4-12',
      titleUrdu: '12. وقت اور 24-گھنٹے کا وقت',
      titleEnglish: 'Time',
      descriptionUrdu: '12 گھنٹے اور 24 گھنٹے کے گھڑی کا فرق۔',
      classLevel: 4,
      subtopics: ['24-Hour clock format'],
      icon: 'Clock',
      visualType: 'clock'
    },
    {
      id: 'c4-13',
      titleUrdu: '13. روپے کا حسابی عمل',
      titleEnglish: 'Money',
      descriptionUrdu: 'اعشاریہ میں روپوں کی جمع اور تفریق۔',
      classLevel: 4,
      subtopics: ['بلنگ اور خرچ'],
      icon: 'Coins',
      visualType: 'money'
    },
    {
      id: 'c4-14',
      titleUrdu: '14. معلومات کاری (Bar Graphs)',
      titleEnglish: 'Data Handling',
      descriptionUrdu: 'بار گراف (ستون نما خاکہ) پڑھنا۔',
      classLevel: 4,
      subtopics: ['بار گراف'],
      icon: 'BarChart2',
      visualType: 'grid'
    },
    {
      id: 'c4-15',
      titleUrdu: '15. مسائل کا حل',
      titleEnglish: 'Problem Solving',
      descriptionUrdu: 'منطقی اور کثیر المرحلہ مسائل۔',
      classLevel: 4,
      subtopics: ['منطقی مسائل'],
      icon: 'Brain',
      visualType: 'blocks'
    }
  ],
  5: [
    {
      id: 'c5-1',
      titleUrdu: '1. بڑے اعداد (کرور تک)',
      titleEnglish: 'Large Numbers',
      descriptionUrdu: 'دس لاکھ اور کرور تک اعداد، بین الاقوامی نظام۔',
      classLevel: 5,
      subtopics: ['بین الاقوامی نظام (Millions)', 'ہندوستانی نظام (Crores)'],
      icon: 'Hash',
      visualType: 'placeValue'
    },
    {
      id: 'c5-2',
      titleUrdu: '2. چار بنیادی عملیات',
      titleEnglish: 'Operations',
      descriptionUrdu: 'بڑے اعداد کی جمع، تفریق، ضرب اور تقسیم۔',
      classLevel: 5,
      subtopics: ['BODMAS اصول کی شروعات'],
      icon: 'Calculator',
      visualType: 'placeValue'
    },
    {
      id: 'c5-3',
      titleUrdu: '3. ع-اعظم اور ذ-اضعاف-اقل (HCF & LCM)',
      titleEnglish: 'Factors & Multiples',
      descriptionUrdu: 'عادِ اعظم (HCF) اور ذواضعافِ اقل (LCM) معلوم کرنا۔',
      classLevel: 5,
      subtopics: ['HCF (عادِ اعظم)', 'LCM (ذواضعافِ اقل)'],
      icon: 'Grid',
      visualType: 'grid',
      basicFormulaUrdu: 'دو اعداد کا حاصل ضرب = HCF × LCM'
    },
    {
      id: 'c5-4',
      titleUrdu: '4. کسور کا حسابی عمل',
      titleEnglish: 'Fractions Operations',
      descriptionUrdu: 'غیر ہم نسب کسور کی جمع، تفریق، ضرب اور تقسیم۔',
      classLevel: 5,
      subtopics: ['كسور کی ضرب', 'کسور کی تقسیم'],
      icon: 'PieChart',
      visualType: 'fraction'
    },
    {
      id: 'c5-5',
      titleUrdu: '5. اعشاریہ کا عمل',
      titleEnglish: 'Decimals Operations',
      descriptionUrdu: 'اعشاری اعداد کی ضرب اور تقسیم۔',
      classLevel: 5,
      subtopics: ['اعشاریہ کی ضرب', 'اعشاریہ کی تقسیم'],
      icon: 'Percent',
      visualType: 'placeValue'
    },
    {
      id: 'c5-6',
      titleUrdu: '6. فیصد کی شروعات (Percentage)',
      titleEnglish: 'Percentage Basics',
      descriptionUrdu: 'فیصد (%) کی تعریف اور کسر سے فیصد میں تبدیلی۔',
      classLevel: 5,
      subtopics: ['فیصد کی علامت (%)', 'کسر کو فیصد میں بدلنا'],
      icon: 'Percent',
      visualType: 'fraction',
      basicFormulaUrdu: 'فیصد = (حاصل کردہ / کل) × 100'
    },
    {
      id: 'c5-7',
      titleUrdu: '7. جیومیٹری اور خطوط',
      titleEnglish: 'Geometry',
      descriptionUrdu: 'متوازی اور عمودی خطوط، متوازی الاضلاع۔',
      classLevel: 5,
      subtopics: ['متوازی خطوط', 'عمودی خطوط'],
      icon: 'Compass',
      visualType: 'angle'
    },
    {
      id: 'c5-8',
      titleUrdu: '8. احاطہ اور رقبہ',
      titleEnglish: 'Perimeter & Area',
      descriptionUrdu: 'مثلث، مربع اور مستطیل کا احاطہ و رقبہ۔',
      classLevel: 5,
      subtopics: ['مثلث کا رقبہ = 1/2 × قاعدہ × بلندی'],
      icon: 'Maximize2',
      visualType: 'shapes',
      basicFormulaUrdu: 'مثلث کا رقبہ = 1/2 × قاعدہ × بلندی'
    },
    {
      id: 'c5-9',
      titleUrdu: '9. حجم (Volume)',
      titleEnglish: 'Volume',
      descriptionUrdu: 'مکعب (Cube) اور مکعب نما (Cuboid) کا حجم۔',
      classLevel: 5,
      subtopics: ['مکعب نما کا حجم = لمبائی × چوڑائی × اونچائی'],
      icon: 'Box',
      visualType: 'shapes',
      basicFormulaUrdu: 'حجم = L × W × H'
    },
    {
      id: 'c5-10',
      titleUrdu: '10. پیمائش اور اکائیاں',
      titleEnglish: 'Measurement',
      descriptionUrdu: 'مکمل میٹرک نظام کی تبدیلیاں۔',
      classLevel: 5,
      subtopics: ['اکائیوں کا تبادلہ'],
      icon: 'Ruler',
      visualType: 'balance'
    },
    {
      id: 'c5-11',
      titleUrdu: '11. معلومات کاری (Data Handling)',
      titleEnglish: 'Data Handling',
      descriptionUrdu: 'دائرہ نما خاکہ (Pie Chart) اور پڑھنا۔',
      classLevel: 5,
      subtopics: ['پائی چارٹ'],
      icon: 'PieChart',
      visualType: 'grid'
    },
    {
      id: 'c5-12',
      titleUrdu: '12. اوسط (Average)',
      titleEnglish: 'Average Basics',
      descriptionUrdu: 'مقداروں کا اوسط معلوم کرنا۔',
      classLevel: 5,
      subtopics: ['اوسط = تمام ارکان کا مجموعہ / ارکان کی تعداد'],
      icon: 'TrendingUp',
      visualType: 'balance',
      basicFormulaUrdu: 'اوسط = (کل مجموعہ) ÷ (کل تعداد)'
    },
    {
      id: 'c5-13',
      titleUrdu: '13. لفظی سوالات',
      titleEnglish: 'Word Problems',
      descriptionUrdu: 'روزمرہ کی ریاضی کے پچیدہ سوالات۔',
      classLevel: 5,
      subtopics: ['کاروباری اور خریداری کے مسائل'],
      icon: 'HelpCircle',
      visualType: 'blocks'
    },
    {
      id: 'c5-14',
      titleUrdu: '14. ذہنی ریاضی',
      titleEnglish: 'Mental Maths',
      descriptionUrdu: 'ضرب و تقسیم کی شارٹ کٹ تکنیک۔',
      classLevel: 5,
      subtopics: ['تیز رفتار حساب'],
      icon: 'Zap',
      visualType: 'numberLine'
    }
  ],
  6: [
    {
      id: 'c6-1',
      titleUrdu: '1. ہمارے اعداد کی شناخت',
      titleEnglish: 'Knowing Our Numbers',
      descriptionUrdu: 'اعداد کی ساخت، اندازہ لگانا (Estimation) اور بریکٹ کا استعمال۔',
      classLevel: 6,
      subtopics: ['تخمینہ لگانا (Estimation)', 'رومن اعداد (Roman Numerals)'],
      icon: 'Hash',
      visualType: 'placeValue'
    },
    {
      id: 'c6-2',
      titleUrdu: '2. مکمل اعداد (Whole Numbers)',
      titleEnglish: 'Whole Numbers',
      descriptionUrdu: 'عددی خط پر جمع، تفریق اور ضرب کی خصوصیات۔',
      classLevel: 6,
      subtopics: ['تبدیلیِ مکانی خصوصیت (Commutative)', 'تلازمی خصوصیت (Associative)'],
      icon: 'Circle',
      visualType: 'numberLine'
    },
    {
      id: 'c6-3',
      titleUrdu: '3. صحیح اعداد (Integers)',
      titleEnglish: 'Integers',
      descriptionUrdu: 'مثبت (+) اور منفی (-) اعداد کا تعارف اور عددی خط۔',
      classLevel: 6,
      subtopics: ['مثبت اعداد', 'منفی اعداد', 'صحیح اعداد کی جمع و تفریق'],
      icon: 'PlusMinus',
      visualType: 'numberLine',
      basicFormulaUrdu: '(-3) + (+5) = +2'
    },
    {
      id: 'c6-4',
      titleUrdu: '4. کسور (Fractions)',
      titleEnglish: 'Fractions',
      descriptionUrdu: 'کسور کو مختصر ترین صورت میں لکھنا اور عددی خط پر دکھانا۔',
      classLevel: 6,
      subtopics: ['مختصر ترین صورت (Lowest Terms)'],
      icon: 'PieChart',
      visualType: 'fraction'
    },
    {
      id: 'c6-5',
      titleUrdu: '5. اعشاریہ (Decimals)',
      titleEnglish: 'Decimals',
      descriptionUrdu: 'اعشاری اعداد کو کسور میں اور کسور کو اعشاریہ میں بدلنا۔',
      classLevel: 6,
      subtopics: ['اعشاریہ کی تبدیلی'],
      icon: 'Percent',
      visualType: 'placeValue'
    },
    {
      id: 'c6-6',
      titleUrdu: '6. نسبت اور تناسب (Ratio & Proportion)',
      titleEnglish: 'Ratio & Proportion',
      descriptionUrdu: 'نسبت (Ratio) اور مفرد طریقہ (Unitary Method)۔',
      classLevel: 6,
      subtopics: ['نسبت (a : b)', 'تناسب (a : b :: c : d)', 'مفرد طریقہ'],
      icon: 'Scale',
      visualType: 'balance',
      basicFormulaUrdu: 'نسبت a : b = a/b'
    },
    {
      id: 'c6-7',
      titleUrdu: '7. الجبرا کی شروعات',
      titleEnglish: 'Algebra Basics',
      descriptionUrdu: 'متغیرات (Variables) جیسے x, y, z اور مستقلات (Constants)۔',
      classLevel: 6,
      subtopics: ['متغیر (Variable)', 'مستقل (Constant)', 'الجبرائی جملہ'],
      icon: 'Variable',
      visualType: 'algebra',
      basicFormulaUrdu: '2x + 5 = 15'
    },
    {
      id: 'c6-8',
      titleUrdu: '8. سادہ مساوات (Simple Equations)',
      titleEnglish: 'Simple Equations',
      descriptionUrdu: 'مساوات کو حل کرنا اور متغیر کی قیمت معلوم کرنا۔',
      classLevel: 6,
      subtopics: ['مساوات کا حل'],
      icon: 'Equal',
      visualType: 'algebra'
    },
    {
      id: 'c6-9',
      titleUrdu: '9. بنیادی جیومیٹری',
      titleEnglish: 'Basic Geometry',
      descriptionUrdu: 'کھلی اور بند اشکال، کثیر الاضلاع (Polygons)، دائرہ کے اجزاء۔',
      classLevel: 6,
      subtopics: ['نصف قطر (Radius)', 'قلم (Diameter)', 'محیط (Circumference)'],
      icon: 'Compass',
      visualType: 'shapes'
    },
    {
      id: 'c6-10',
      titleUrdu: '10. خطوط اور زاویے',
      titleEnglish: 'Lines & Angles',
      descriptionUrdu: 'متقاطع خطوط، متوازی خطوط اور زاویوں کی پیمائش (Protractor)۔',
      classLevel: 6,
      subtopics: ['زاویہ پیما (Degrees °)'],
      icon: 'Spline',
      visualType: 'angle'
    },
    {
      id: 'c6-11',
      titleUrdu: '11. تثلیث (Triangles)',
      titleEnglish: 'Triangles',
      descriptionUrdu: 'اضلاع اور زاویوں کے لحاظ سے مثلث کی اقسام۔',
      classLevel: 6,
      subtopics: ['متساوی الاضلاع', 'متساوی الساقین', 'مختلف الاضلاع'],
      icon: 'Triangle',
      visualType: 'shapes'
    },
    {
      id: 'c6-12',
      titleUrdu: '12. احاطہ اور رقبہ',
      titleEnglish: 'Perimeter & Area',
      descriptionUrdu: 'غیر منظم اشکال کا رقبہ اور احاطہ۔',
      classLevel: 6,
      subtopics: ['گرڈ پیپر پر رقبہ'],
      icon: 'Maximize2',
      visualType: 'shapes'
    },
    {
      id: 'c6-13',
      titleUrdu: '13. معلومات کاری (Data Handling)',
      titleEnglish: 'Data Handling',
      descriptionUrdu: 'فریسی ڈسٹریبیوشن ٹیبل اور ڈبل بار گراف۔',
      classLevel: 6,
      subtopics: ['تعدد کا جدول'],
      icon: 'BarChart2',
      visualType: 'grid'
    },
    {
      id: 'c6-14',
      titleUrdu: '14. پیمائش کار (Mensuration)',
      titleEnglish: 'Mensuration',
      descriptionUrdu: 'مجسم اشکال کا سطحی رقبہ۔',
      classLevel: 6,
      subtopics: ['سطحی رقبہ'],
      icon: 'Box',
      visualType: 'shapes'
    },
    {
      id: 'c6-15',
      titleUrdu: '15. عملی ریاضی (Practical Math)',
      titleEnglish: 'Practical Math',
      descriptionUrdu: 'روزمرہ زندگی میں ریاضی کا اطلاق۔',
      classLevel: 6,
      subtopics: ['عملی مسائل'],
      icon: 'ShoppingBag',
      visualType: 'money'
    }
  ],
  7: [
    {
      id: 'c7-1',
      titleUrdu: '1. صحیح اعداد (Integers)',
      titleEnglish: 'Integers',
      descriptionUrdu: 'صحیح اعداد کی ضرب اور تقسیم کے قوانین: (-) × (-) = (+).',
      classLevel: 7,
      subtopics: ['صحیح اعداد کی ضرب', 'صحیح اعداد کی تقسیم', 'علامتوں کے قوانین'],
      icon: 'PlusMinus',
      visualType: 'numberLine',
      basicFormulaUrdu: '(-a) × (-b) = +(a × b)'
    },
    {
      id: 'c7-2',
      titleUrdu: '2. کسور اور اعشاریہ',
      titleEnglish: 'Fractions & Decimals',
      descriptionUrdu: 'مخلوط کسور، اعشاریہ کی ضرب و تقسیم کا مکمل مطالعہ۔',
      classLevel: 7,
      subtopics: ['مخلوط کسور (Mixed Fractions)', 'اعشاریہ کی تقسیم'],
      icon: 'PieChart',
      visualType: 'fraction'
    },
    {
      id: 'c7-3',
      titleUrdu: '3. ناطق اعداد (Rational Numbers)',
      titleEnglish: 'Rational Numbers',
      descriptionUrdu: 'p/q کی صورت میں اعداد جہاں q ≠ 0 ہو۔',
      classLevel: 7,
      subtopics: ['معیاری صورت (Standard Form)', 'عددی خط پر ناطق اعداد'],
      icon: 'Divide',
      visualType: 'numberLine',
      basicFormulaUrdu: 'ناطق عدد = p/q (q ≠ 0)'
    },
    {
      id: 'c7-4',
      titleUrdu: '4. قوت نما اور طاقت (Exponents)',
      titleEnglish: 'Exponents & Powers',
      descriptionUrdu: 'قوت نما کے قوانین: a^m × a^n = a^(m+n)۔',
      classLevel: 7,
      subtopics: ['قوت نما کے قوانین', 'سائنس دانانہ صورت (Scientific notation)'],
      icon: 'Zap',
      visualType: 'grid',
      basicFormulaUrdu: 'a^m × a^n = a^(m+n)'
    },
    {
      id: 'c7-5',
      titleUrdu: '5. الجبرائی جملے (Algebraic Expressions)',
      titleEnglish: 'Algebraic Expressions',
      descriptionUrdu: 'الجبرائی جملوں کی جمع اور تفریق، ضریب (Coefficient)۔',
      classLevel: 7,
      subtopics: ['یک رکنی، دو رکنی جملے', 'الجبرائی جمع و تفریق'],
      icon: 'Variable',
      visualType: 'algebra',
      basicFormulaUrdu: '3x^2 + 5x - 2'
    },
    {
      id: 'c7-6',
      titleUrdu: '6. سادہ مساوات (Simple Equations)',
      titleEnglish: 'Simple Equations',
      descriptionUrdu: 'عبارتی مساوات بنانا اور حل کرنا۔',
      classLevel: 7,
      subtopics: ['مساوات بنانا', 'مساوات کا حل'],
      icon: 'Equal',
      visualType: 'algebra'
    },
    {
      id: 'c7-7',
      titleUrdu: '7. نسبت اور تناسب',
      titleEnglish: 'Ratio & Proportion',
      descriptionUrdu: 'مستقیم اور معکوس تناسب (Direct & Inverse Proportion)۔',
      classLevel: 7,
      subtopics: ['راست تناسب', 'معکوس تناسب'],
      icon: 'Scale',
      visualType: 'balance'
    },
    {
      id: 'c7-8',
      titleUrdu: '8. فیصد (Percentage)',
      titleEnglish: 'Percentage Applications',
      descriptionUrdu: 'فیصد کا اضافہ اور کمی، شرح کا حساب۔',
      classLevel: 7,
      subtopics: ['فیصد اضافہ/کمی', 'مفرد سود (Simple Interest)'],
      icon: 'Percent',
      visualType: 'fraction',
      basicFormulaUrdu: 'مفرد سود I = (P × R × T) / 100'
    },
    {
      id: 'c7-9',
      titleUrdu: '9. نفع اور نقصان (Profit & Loss)',
      titleEnglish: 'Profit & Loss',
      descriptionUrdu: 'قیمتِ خرید (CP) اور قیمتِ فروخت (SP)، نفع فیصد۔',
      classLevel: 7,
      subtopics: ['نفع = SP - CP', 'نقصان = CP - SP', 'نفع/نقصان فیصد'],
      icon: 'TrendingUp',
      visualType: 'money',
      basicFormulaUrdu: 'نفع % = (نفع / قیمت خرید) × 100'
    },
    {
      id: 'c7-10',
      titleUrdu: '10. خطوط اور زاویے',
      titleEnglish: 'Lines & Angles',
      descriptionUrdu: 'متمم زاویے (Complementary)، متکامل زاویے (Supplementary)۔',
      classLevel: 7,
      subtopics: ['متمم زاویے (مجموعہ 90°)', 'متکامل زاویے (مجموعہ 180°)'],
      icon: 'Spline',
      visualType: 'angle',
      basicFormulaUrdu: 'متمم زاویے = 90° , متکامل زاویے = 180°'
    },
    {
      id: 'c7-11',
      titleUrdu: '11. تثلیث اور اس کی خصوصیات',
      titleEnglish: 'Triangles & Properties',
      descriptionUrdu: 'مثلث کا خارجي زاویہ اور فیثا غورث کا مسئلہ (Pythagoras Theorem)۔',
      classLevel: 7,
      subtopics: ['مثلث کے زوایوں کا مجموعہ 180°', 'فیثا غورث کا مسئلہ'],
      icon: 'Triangle',
      visualType: 'shapes',
      basicFormulaUrdu: 'وتر^2 = قاعدہ^2 + عمود^2'
    },
    {
      id: 'c7-12',
      titleUrdu: '12. تماثل (Congruence)',
      titleEnglish: 'Congruence',
      descriptionUrdu: 'مثلثوں کی متماثلیت کی شرائط (SSS, SAS, ASA, RHS)۔',
      classLevel: 7,
      subtopics: ['SSS, SAS, ASA, RHS شرائط'],
      icon: 'Copy',
      visualType: 'shapes'
    },
    {
      id: 'c7-13',
      titleUrdu: '13. احاطہ اور رقبہ',
      titleEnglish: 'Perimeter & Area',
      descriptionUrdu: 'متوازی الاضلاع، مثلث اور دائرے کا رقبہ (Area of Circle = πr²)۔',
      classLevel: 7,
      subtopics: ['دائرے کا رقبہ = πr²', 'دائرے کا محیط = 2πr'],
      icon: 'Maximize2',
      visualType: 'shapes',
      basicFormulaUrdu: 'دائرے کا رقبہ = πr² (π ≈ 22/7)'
    },
    {
      id: 'c7-14',
      titleUrdu: '14. معلومات کاری اور اوسط',
      titleEnglish: 'Data Handling',
      descriptionUrdu: 'حسابی اوسط (Mean)، وسعت (Range)، موڈ (Mode) اور میڈین (Median)۔',
      classLevel: 7,
      subtopics: ['حسابی اوسط (Mean)', 'میڈین (Median)', 'موڈ (Mode)'],
      icon: 'BarChart2',
      visualType: 'grid',
      basicFormulaUrdu: 'وسعت = سب سے بڑا عدد - سب سے چھوٹا عدد'
    },
    {
      id: 'c7-15',
      titleUrdu: '15. احتمال کی شروعات (Probability)',
      titleEnglish: 'Probability Basics',
      descriptionUrdu: 'واقعات کا امکان (Chance & Probability)۔',
      classLevel: 7,
      subtopics: ['امکان = مطلوبہ نتائج / کل ممکنہ نتائج'],
      icon: 'HelpCircle',
      visualType: 'grid',
      basicFormulaUrdu: 'امکان = مطلوبہ نتائج / کل ممکنہ نتائج'
    },
    {
      id: 'c7-16',
      titleUrdu: '16. متماثلیت (Symmetry)',
      titleEnglish: 'Symmetry',
      descriptionUrdu: 'خطی تضاد اور گردشی متماثلیت (Rotational Symmetry)۔',
      classLevel: 7,
      subtopics: ['خطِ متماثلیت', 'گردشی متماثلیت'],
      icon: 'RefreshCw',
      visualType: 'shapes'
    },
    {
      id: 'c7-17',
      titleUrdu: '17. پیمائش کار (Mensuration)',
      titleEnglish: 'Mensuration',
      descriptionUrdu: 'راستے اور راہداریوں کا رقبہ معلوم کرنا۔',
      classLevel: 7,
      subtopics: ['مستطیل راہداری کا رقبہ'],
      icon: 'Box',
      visualType: 'shapes'
    },
    {
      id: 'c7-18',
      titleUrdu: '18. اعلیٰ لفظی سوالات',
      titleEnglish: 'Advanced Word Problems',
      descriptionUrdu: 'اولمپیاڈ اور این ایم ایم ایس (NMMS) لیول کے سوالات۔',
      classLevel: 7,
      subtopics: ['اولمپیاڈ سٹائل سوالات'],
      icon: 'Award',
      visualType: 'blocks'
    }
  ]
};

export const INITIAL_BADGES = [
  {
    id: 'b-bronze-1',
    titleUrdu: 'برونز لیول میڈل',
    titleEnglish: 'Bronze Level Badge',
    icon: '🥉',
    tier: 'BRONZE' as const,
    descriptionUrdu: 'ابتدائی سطح (Basic Level) کے سوالات کامیابی سے مکمل کرنے پر ملام۔'
  },
  {
    id: 'b-silver-1',
    titleUrdu: 'سلور لیول میڈل',
    titleEnglish: 'Silver Level Badge',
    icon: '🥈',
    tier: 'SILVER' as const,
    descriptionUrdu: 'درمیانی سطح (Intermediate Level) پر شاندار کارکردگی دکھانے پر۔'
  },
  {
    id: 'b-gold-1',
    titleUrdu: 'گولڈ لیول چیمپئن',
    titleEnglish: 'Gold Champion Badge',
    icon: '🥇',
    tier: 'GOLD' as const,
    descriptionUrdu: 'اعلیٰ سطح (Advanced Level) فتح کرکے گولڈ میڈلسٹ بننے پر مبارکباد!'
  },
  {
    id: 'b-star-master',
    titleUrdu: 'ستارہ ماسٹر (100 Stars)',
    titleEnglish: '100 Stars Master',
    icon: '⭐',
    tier: 'GOLD' as const,
    descriptionUrdu: 'کل 100 ستارے جمع کرنے کا شاندار کارنامہ!'
  },
  {
    id: 'b-quiz-hero',
    titleUrdu: 'کوئز ہیرو',
    titleEnglish: 'Quiz Hero',
    icon: '🎯',
    tier: 'SILVER' as const,
    descriptionUrdu: 'کوئز میں 100% نشانات حاصل کرنے پر!'
  }
];
