// بيانات الفروع
const DEFAULT_GRADE = 4;
const categories = [
  { key: 'grammar', label: 'النحو', hint: 'قواعد تركيب الجملة' },
  { key: 'spelling', label: 'الإملاء', hint: 'كتابة الهمزات والتنوين' },
  { key: 'reading', label: 'الفهم القرائي', hint: 'استيعاب الفكرة الرئيسة' },
  { key: 'vocabulary', label: 'المفردات', hint: 'معاني وكلمات مترادفة' },
  { key: 'writing', label: 'التعبير', hint: 'اختيار جمل مناسبة' }
];

// توليد مجموعة أسئلة مبسطة لكل صف وفـرع (نموذجية ويمكن توسعتها)
function createQuestionSet(grade) {
  const gradeLabel = `للصف ${grade}`;
  return {
    grammar: [
      {
        type: 'mcq',
        prompt: `اختر الفاعل في الجملة: "يحبُّ أحمدُ القراءةَ" (${gradeLabel})`,
        options: ['يحبُّ', 'أحمدُ', 'القراءةَ'],
        answer: 'أحمدُ'
      },
      {
        type: 'truefalse',
        prompt: 'الجملة الاسمية تبدأ باسم.',
        answer: true
      },
      {
        type: 'fill',
        prompt: 'الكلمة التي تُعرب مفعولًا به في جملة "قرأ الطالبُ الدرسَ" هي: _____.',
        answer: 'الدرس'
      }
    ],
    spelling: [
      {
        type: 'mcq',
        prompt: `اختر التهجئة الصحيحة: (${gradeLabel})`,
        options: ['مسؤول', 'مسئول', 'مسوؤل'],
        answer: 'مسؤول'
      },
      {
        type: 'truefalse',
        prompt: 'تُكتب الهمزة المتوسطة على نبرة إذا سُبقت بياء ساكنة.',
        answer: true
      },
      {
        type: 'fill',
        prompt: 'أكمل: مساء/مسا الخير → الكلمة الصحيحة هي _____.',
        answer: 'مساء'
      }
    ],
    reading: [
      {
        type: 'mcq',
        prompt:
          'قرأ سليم قصة عن التعاون بين الأصدقاء. ما الفكرة الرئيسة؟',
        options: ['أهمية التعاون', 'شراء الهدايا', 'السفر إلى الشاطئ'],
        answer: 'أهمية التعاون'
      },
      {
        type: 'truefalse',
        prompt: 'الشخصيات في القصة لم تساعد بعضها البعض.',
        answer: false
      },
      {
        type: 'fill',
        prompt: 'اكتب كلمة تلخص القصة في كلمة واحدة (مثل: تعاون، صدق).',
        answer: 'تعاون'
      }
    ],
    vocabulary: [
      {
        type: 'mcq',
        prompt: 'اختر مرادف كلمة "سعيد":',
        options: ['فرِح', 'حزين', 'غاضب'],
        answer: 'فرِح'
      },
      {
        type: 'truefalse',
        prompt: 'عكس كلمة "كبير" هو "ضخم".',
        answer: false
      },
      {
        type: 'fill',
        prompt: 'أكمل الفراغ بكلمة مناسبة: "الطالبُ _____ الدرسَ جيدًا".',
        answer: 'فهم'
      }
    ],
    writing: [
      {
        type: 'mcq',
        prompt: 'أيُّ الجمل الآتية تصلح بداية لفقرة عن "البيئة"؟',
        options: [
          'البيئة بيتُنا الكبير ويجب أن نحافظ عليه.',
          'أحبُّ مشاهدة التلفاز كل يوم.',
          'اشتريتُ لعبة جديدة أمس.'
        ],
        answer: 'البيئة بيتُنا الكبير ويجب أن نحافظ عليه.'
      },
      {
        type: 'truefalse',
        prompt: 'تحتاج الفقرة إلى جملة ختامية تلخص الفكرة.',
        answer: true
      },
      {
        type: 'fill',
        prompt: 'اكتب كلمة مناسبة لإكمال الجملة: "يجب أن _____ الأشجار".',
        answer: 'نحافظ'
      }
    ]
  };
}

// إنشاء بنك الأسئلة للصف الرابع
const questionBank = {};
questionBank[DEFAULT_GRADE] = createQuestionSet(DEFAULT_GRADE);

// عناصر DOM
const categoryButtonsContainer = document.getElementById('categoryButtons');
const categoriesPanel = document.getElementById('categoriesPanel');
const quizSection = document.getElementById('quizSection');
const resultsSection = document.getElementById('resultsSection');
const selectedGradeLabel = document.getElementById('selectedGradeLabel');
const quizTitle = document.getElementById('quizTitle');
const quizSubtitle = document.getElementById('quizSubtitle');
const progressText = document.getElementById('progressText');
const progressFill = document.getElementById('progressFill');
const questionPrompt = document.getElementById('questionPrompt');
const questionType = document.getElementById('questionType');
const questionCategory = document.getElementById('questionCategory');
const optionsContainer = document.getElementById('optionsContainer');
const prevBtn = document.getElementById('prevBtn');
const nextBtn = document.getElementById('nextBtn');
const submitBtn = document.getElementById('submitBtn');
const backToCategoriesBtn = document.getElementById('backToCategories');
const startBtn = document.getElementById('startBtn');
const answersReview = document.getElementById('answersReview');
const scoreSummary = document.getElementById('scoreSummary');
const scoreMessage = document.getElementById('scoreMessage');
const retryBtn = document.getElementById('retryBtn');
const newTestBtn = document.getElementById('newTestBtn');
const sendEmailBtn = document.getElementById('sendEmailBtn');
const studentNameInput = document.getElementById('studentNameInput');
const gradeInput = document.getElementById('gradeInput');
const parentEmailInput = document.getElementById('parentEmailInput');
const studentInfoChip = document.getElementById('studentInfoChip');
const passageCard = document.getElementById('passageCard');
const passageTitle = document.getElementById('passageTitle');
const passageText = document.getElementById('passageText');
const downloadTextBtn = document.getElementById('downloadTextBtn');
const printBtn = document.getElementById('printBtn');
const copyResultBtn = document.getElementById('copyResultBtn');
const whatsappShareBtn = document.getElementById('whatsappShareBtn');

// حالة التطبيق
let selectedGrade = DEFAULT_GRADE;
let selectedCategory = null;
let currentQuestions = [];
let userAnswers = [];
let currentIndex = 0;
let studentName = '';
let lastScore = 0;
let lastTotal = 0;
let lastPercent = 0;

// فقرة قرائية وفق معايير PIRLS (نموذجية قابلة للتبديل)
const readingPassage = {
  title: 'رحلة إلى المكتبة',
  text: `في صباحٍ مشمسٍ من أيام الربيع، قررت مدرسة الأمل تنظيم رحلةٍ تعليمية إلى محمية الطبيعة القريبة من المدينة. كان التلاميذ متحمسين جدًا، فقد سمعوا كثيرًا عن جمال المكان وتنوع الكائنات التي تعيش فيه. انطلقوا بالحافلة مع معلمتهم سارة، التي طلبت منهم الانتباه وكتابة ملاحظات عن كل ما يشاهدونه.

عند وصولهم، استقبلهم دليل المحمية بابتسامةٍ واسعة، وبدأ يشرح لهم أهمية الحفاظ على البيئة. سار التلاميذ في ممراتٍ خشبية تحيط بها الأشجار العالية، ولاحظوا الطيور الملونة وهي تطير بين الأغصان. شاهدوا أيضًا غزالًا يشرب الماء من الجدول، وسلحفاةً بطيئة الحركة تختبئ بين الأعشاب.

توقفت المجموعة عند بحيرةٍ صغيرة، فشرح الدليل كيف تعيش الأسماك والضفادع فيها، ولماذا يجب عدم رمي النفايات في الماء. فهم التلاميذ أن التلوث يؤذي الكائنات الحية ويُفسد جمال الطبيعة. بعد ذلك، شاركوا في نشاطٍ ممتع، حيث قاموا بجمع بعض النفايات ووضعها في أكياس مخصصة لإعادة التدوير.

قبل العودة، جلست المعلمة سارة مع التلاميذ وسألتهم عما تعلموه. أجابوا بأن الطبيعة نعمةٌ يجب حمايتها، وأن لكل كائنٍ حي دورًا مهمًا في البيئة. عاد التلاميذ إلى مدرستهم وهم يشعرون بالفخر، وقرروا أن يكونوا أصدقاء للطبيعة في كل مكان`,
questions: [
    {
      type: 'mcq',
      prompt: 'إلى أين ذهبت مدرسة الأمل في الرحلة التعليمية؟',
      options: ['إلى المكتبة', 'إلى محمية طبيعية', 'إلى المتحف'],
      answer: 'إلى محمية طبيعية'
    },
    {
      type: 'truefalse',
      prompt: 'شارك التلاميذ في جمع النفايات ووضعها في أكياس لإعادة التدوير.',
      answer: true
    },
    {
      type: 'truefalse',
      prompt: 'الطبيعة تحتاج إلى حمايتها من التلوث.',
      answer: true
    }
  ]
};

function init() {
  selectedGradeLabel.textContent = `الصف ${DEFAULT_GRADE}`;
  attachGlobalEvents();
}

function showCategories() {
  const gradeVal = parseInt(gradeInput?.value, 10);
  selectedGrade = !Number.isNaN(gradeVal) && gradeVal > 0 ? gradeVal : DEFAULT_GRADE;
  if (!questionBank[selectedGrade]) {
    questionBank[selectedGrade] = createQuestionSet(selectedGrade);
  }
  selectedGradeLabel.textContent = `الصف ${selectedGrade}`;
  studentName = studentNameInput.value.trim();
  updateStudentChip();

  const homeSection = document.getElementById('home');
  homeSection.classList.add('hidden');
  categoriesPanel.classList.remove('hidden');
  quizSection.classList.add('hidden');
  resultsSection.classList.add('hidden');
  renderCategoryButtons();
}


function selectGrade(grade) {
  selectedGrade = grade || DEFAULT_GRADE;
  selectedGradeLabel.textContent = `الصف ${selectedGrade}`;
  categoriesPanel.classList.remove('hidden');
  quizSection.classList.add('hidden');
  resultsSection.classList.add('hidden');
  renderCategoryButtons();
}

function renderCategoryButtons() {
  categoryButtonsContainer.innerHTML = '';
  categories.forEach((cat) => {
    const btn = document.createElement('button');
    btn.className = 'category-btn';
    btn.innerHTML = `<div class="label">${cat.label}</div><div class="hint">${cat.hint}</div>`;
    btn.addEventListener('click', () => startQuiz(cat.key));
    categoryButtonsContainer.appendChild(btn);
  });
}

function startQuiz(categoryKey) {
  studentName = studentNameInput.value.trim();
  selectedCategory = categoryKey;
  currentQuestions = questionBank[selectedGrade][categoryKey];

  // إذا كان الفرع هو الفهم القرائي، ندمج أسئلة الفقرة وفق PIRLS
  if (categoryKey === 'reading') {
    currentQuestions = [...readingPassage.questions];
  }

  userAnswers = Array(currentQuestions.length).fill(null);
  currentIndex = 0;

  const categoryLabel = categories.find((c) => c.key === categoryKey)?.label || '';
  quizTitle.textContent = `اختبار ${categoryLabel}`;
  quizSubtitle.textContent = `الصف ${selectedGrade} • ${categoryLabel}`;
  questionCategory.textContent = categoryLabel;
  updateStudentChip();

  categoriesPanel.classList.add('hidden');
  resultsSection.classList.add('hidden');
  quizSection.classList.remove('hidden');

  togglePassageCard(categoryKey === 'reading');
  renderQuestion();
  updateNavigation();
}

function renderQuestion() {
  const q = currentQuestions[currentIndex];
  if (!q) return;

  questionPrompt.textContent = q.prompt;
  questionType.textContent = formatType(q.type);
  questionCategory.textContent = categories.find((c) => c.key === selectedCategory)?.label || '';
  progressText.textContent = `سؤال ${currentIndex + 1} من ${currentQuestions.length}`;
  progressFill.style.width = `${((currentIndex + 1) / currentQuestions.length) * 100}%`;

  optionsContainer.innerHTML = '';

  if (q.type === 'mcq' || q.type === 'truefalse') {
    const options = q.type === 'truefalse' ? ['صحيح', 'خطأ'] : q.options;
    options.forEach((optionText) => {
      const option = document.createElement('label');
      option.className = 'option';
      const input = document.createElement('input');
      input.type = 'radio';
      input.name = 'option';
      input.value = optionText;
      input.checked = userAnswers[currentIndex] === optionText;
      input.addEventListener('change', (e) => {
        userAnswers[currentIndex] = e.target.value;
        updateNavigation();
      });
      const span = document.createElement('span');
      span.textContent = optionText;
      option.appendChild(input);
      option.appendChild(span);
      optionsContainer.appendChild(option);
    });
  } else if (q.type === 'fill') {
    const input = document.createElement('input');
    input.type = 'text';
    input.className = 'text-input';
    input.placeholder = 'اكتب الإجابة هنا';
    input.value = userAnswers[currentIndex] || '';
    input.addEventListener('input', (e) => {
      userAnswers[currentIndex] = e.target.value;
      updateNavigation();
    });
    optionsContainer.appendChild(input);
  }
}

function formatType(type) {
  switch (type) {
    case 'mcq':
      return 'اختيار من متعدد';
    case 'truefalse':
      return 'صح / خطأ';
    case 'fill':
      return 'إكمال فراغ';
    default:
      return 'سؤال';
  }
}

function updateNavigation() {
  prevBtn.disabled = currentIndex === 0;
  nextBtn.disabled = currentIndex === currentQuestions.length - 1;
  const allAnswered = userAnswers.every((ans) => ans !== null && ans !== '');
  submitBtn.disabled = !allAnswered;
}

function goNext() {
  if (currentIndex < currentQuestions.length - 1) {
    currentIndex++;
    renderQuestion();
    updateNavigation();
  }
}

function goPrev() {
  if (currentIndex > 0) {
    currentIndex--;
    renderQuestion();
    updateNavigation();
  }
}

function submitQuiz() {
  const { score, review } = gradeQuiz();
  showResults(score, review);
}

function gradeQuiz() {
  let score = 0;
  const review = currentQuestions.map((q, idx) => {
    const userAns = userAnswers[idx];
    const correctAns = q.answer;
    const isCorrect = compareAnswers(q.type, userAns, correctAns);
    if (isCorrect) score += 1;
    return {
      question: q.prompt,
      userAnswer: userAns ?? '—',
      correctAnswer: correctAns,
      isCorrect
    };
  });
  return { score, review };
}

function compareAnswers(type, userAns, correctAns) {
  if (userAns === null || userAns === undefined) return false;
  if (type === 'fill') {
    return normalize(userAns) === normalize(correctAns);
  }
  if (type === 'truefalse') {
    const normalizedUser = userAns === 'صحيح' || userAns === true;
    return normalizedUser === Boolean(correctAns);
  }
  return userAns === correctAns;
}

function normalize(text) {
  return String(text).trim().toLowerCase();
}

function showResults(score, review) {
  const total = currentQuestions.length;
  scoreSummary.textContent = `${score} / ${total}`;
  const percent = Math.round((score / total) * 100);
  lastScore = score;
  lastTotal = total;
  lastPercent = percent;
  scoreMessage.textContent = buildMessage(percent);
  updateStudentChip(true);

  answersReview.innerHTML = '';
  review.forEach((item, idx) => {
    const div = document.createElement('div');
    div.className = `answer-item ${item.isCorrect ? 'correct' : 'incorrect'}`;
    div.innerHTML = `
      <div class="label">السؤال ${idx + 1}</div>
      <div class="q">${item.question}</div>
      <div>إجابتك: <strong>${item.userAnswer}</strong></div>
      <div>الإجابة الصحيحة: <strong>${item.correctAnswer}</strong></div>
    `;
    answersReview.appendChild(div);
  });

  quizSection.classList.add('hidden');
  resultsSection.classList.remove('hidden');
}

function buildMessage(percent) {
  if (percent === 100) return 'إجابة ممتازة! استمر في هذا المستوى الرائع.';
  if (percent >= 80) return 'أحسنت! لديك فهم قوي. استمر بالمراجعة.';
  if (percent >= 60) return 'عمل جيد، حاول التركيز على النقاط التي أخطأت فيها.';
  return 'لا بأس، أعد المحاولة وستتحسن بإذن الله.';
}

function retryQuiz() {
  if (!selectedCategory) return;
  userAnswers = Array(currentQuestions.length).fill(null);
  currentIndex = 0;
  resultsSection.classList.add('hidden');
  quizSection.classList.remove('hidden');
  renderQuestion();
  updateNavigation();
}

function backToCategories() {
  quizSection.classList.add('hidden');
  resultsSection.classList.add('hidden');
  categoriesPanel.classList.remove('hidden');
  togglePassageCard(false);
}

function newTest() {
  resultsSection.classList.add('hidden');
  quizSection.classList.add('hidden');
  categoriesPanel.classList.add('hidden');
  const homeSection = document.getElementById('home');
  homeSection.classList.remove('hidden');
  selectedCategory = null;
  currentQuestions = [];
  userAnswers = [];
  currentIndex = 0;
  studentName = '';
  lastScore = 0;
  lastTotal = 0;
  lastPercent = 0;
  studentNameInput.value = '';
  updateStudentChip(false);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function attachGlobalEvents() {
  prevBtn.addEventListener('click', goPrev);
  nextBtn.addEventListener('click', goNext);
  submitBtn.addEventListener('click', submitQuiz);
  backToCategoriesBtn.addEventListener('click', backToCategories);
  retryBtn.addEventListener('click', retryQuiz);
  newTestBtn.addEventListener('click', newTest);
  sendEmailBtn.addEventListener('click', sendEmailResult);
  downloadTextBtn.addEventListener('click', downloadResultAsText);
  printBtn.addEventListener('click', () => window.print());
  copyResultBtn.addEventListener('click', copyResultToClipboard);
  whatsappShareBtn.addEventListener('click', shareOnWhatsApp);
  startBtn.addEventListener('click', showCategories);
}

function updateStudentChip(showAlways = false) {
  if ((studentName || showAlways) && selectedGrade) {
    studentInfoChip.classList.remove('hidden');
    const namePart = studentName ? `الطالب: ${studentName}` : 'الطالب: —';
    studentInfoChip.textContent = `${namePart} • الصف ${selectedGrade}`;
  } else {
    studentInfoChip.classList.add('hidden');
    studentInfoChip.textContent = '';
  }
}

function togglePassageCard(show) {
  if (show) {
    passageCard.classList.remove('hidden');
    passageTitle.textContent = readingPassage.title;
    passageText.textContent = readingPassage.text;
  } else {
    passageCard.classList.add('hidden');
  }
}

function sendEmailResult() {
  if (!lastTotal) {
    alert('الرجاء إنهاء الاختبار أولاً.');
    return;
  }
  const recipient = parentEmailInput?.value.trim();
  if (!recipient) {
    alert('يرجى إدخال بريد ولي الأمر / المعلّم أولاً.');
    return;
  }
  const categoryLabel = categories.find((c) => c.key === selectedCategory)?.label || '—';
  const subject = `نتيجة اختبار اللغة العربية - الصف ${selectedGrade}`;
  const body = buildResultText({ categoryLabel });
  const mailto = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  window.location.href = mailto;
}

function buildResultText({ categoryLabel = '—' } = {}) {
  const name = studentName || studentNameInput.value.trim() || '—';
  const scoreLine = `${lastScore} من ${lastTotal}`;
  const percentLine = `${lastPercent}%`;
  const message = scoreMessage.textContent || buildMessage(lastPercent);
  return [
    'نتيجة اختبار الطالب',
    `اسم الطالب: ${name}`,
    `الصف: الصف ${selectedGrade}`,
    `الفرع: ${categoryLabel}`,
    `النتيجة: ${scoreLine}`,
    `النسبة المئوية: ${percentLine}`,
    `ملاحظة: ${message}`
  ].join('\n');
}

function downloadResultAsText() {
  if (!lastTotal) {
    alert('الرجاء إنهاء الاختبار أولاً.');
    return;
  }
  const categoryLabel = categories.find((c) => c.key === selectedCategory)?.label || '—';
  const content = buildResultText({ categoryLabel });
  const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const name = studentName || 'student';
  a.href = url;
  a.download = `نتيجة-${name}-صف-${selectedGrade}.txt`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

function copyResultToClipboard() {
  if (!lastTotal) {
    alert('الرجاء إنهاء الاختبار أولاً.');
    return;
  }
  const categoryLabel = categories.find((c) => c.key === selectedCategory)?.label || '—';
  const content = buildResultText({ categoryLabel });
  navigator.clipboard.writeText(content)
    .then(() => alert('تم نسخ النتيجة إلى الحافظة.'))
    .catch(() => alert('تعذر النسخ تلقائيًا، يمكنك نسخها يدويًا: \n\n' + content));
}

function shareOnWhatsApp() {
  if (!lastTotal) {
    alert('الرجاء إنهاء الاختبار أولاً.');
    return;
  }
  const categoryLabel = categories.find((c) => c.key === selectedCategory)?.label || '—';
  const content = buildResultText({ categoryLabel });
  const url = `https://wa.me/?text=${encodeURIComponent(content)}`;
  window.open(url, '_blank');
}

// بدء التشغيل
init();
