import { useState } from 'react';
import {
  Calculator,
  Zap,
  FlaskConical,
  Microscope,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  FileText,
  Check,
  CircleMinus,
  CirclePlus,
  Download,
  Printer,
  Save,
} from 'lucide-react';

const gradeSubjects = {
  'Grade 3': ['Maths', 'General Science'],
  'Grade 4': ['Maths', 'General Science'],
  'Grade 5': ['Maths', 'General Science'],
  'Grade 6': ['Maths', 'General Science'],
  'Grade 7': ['Maths', 'General Science'],
  'Grade 8': ['Maths', 'General Science'],
  'Grade 9': ['Maths', 'General Science'],
  'Grade 10': ['Maths', 'Physics', 'Chemistry'],
  'Grade 11': ['Maths', 'Physics', 'Chemistry'],
  'Grade 12': ['Maths', 'Physics', 'Chemistry'],
};

const topicsBySubject = {
  Maths: ['Algebra', 'Trigonometry', 'Geometry', 'Statistics', 'Calculus', 'Number Systems', 'Probability'],
  Physics: ['Laws of Motion', 'Thermodynamics', 'Optics', 'Electricity', 'Magnetism', 'Modern Physics'],
  Chemistry: ['Periodic Table', 'Chemical Bonding', 'Organic Chemistry', 'Acids and Bases', 'Electrochemistry'],
  'General Science': ['Living World', 'Matter', 'Force and Energy', 'Earth and Space', 'Human Body'],
};

const subjectIcons = {
  Maths: { icon: Calculator, color: '#4F46E5', bg: '#EEF2FF' },
  Physics: { icon: Zap, color: '#F59E0B', bg: '#FFFBEB' },
  Chemistry: { icon: FlaskConical, color: '#10B981', bg: '#ECFDF5' },
  'General Science': { icon: Microscope, color: '#3B82F6', bg: '#EFF6FF' },
};

const questionBank = {
  Maths: {
    Algebra: [
      { text: 'Solve for x: 2x² + 5x - 3 = 0', type: 'Short Answer' },
      { text: 'If f(x) = 3x + 7, find f(2).', type: 'MCQ', options: ['10', '13', '14', '11'] },
      { text: 'Factorize: x² - 9x + 20', type: 'Short Answer' },
    ],
    Trigonometry: [
      { text: 'Find the value of sin²θ + cos²θ.', type: 'MCQ', options: ['0', '1', '2', 'sin2θ'] },
      { text: 'If tan A = 3/4, find sin A and cos A.', type: 'Short Answer' },
      { text: 'Prove that (1 + tan²θ) = sec²θ.', type: 'Long Answer' },
    ],
    Geometry: [
      { text: 'Find the area of a circle with radius 7 cm.', type: 'MCQ', options: ['154 cm²', '44 cm²', '22 cm²', '308 cm²'] },
      { text: 'State and prove the Pythagoras theorem.', type: 'Long Answer' },
      { text: 'The angles of a triangle are in ratio 2:3:4. Find each angle.', type: 'Short Answer' },
    ],
    Statistics: [
      { text: 'Find the mean of: 12, 15, 18, 22, 28.', type: 'MCQ', options: ['19', '18', '20', '21'] },
      { text: 'Calculate the median of the dataset: 3, 7, 8, 5, 12, 14, 21.', type: 'Short Answer' },
      { text: 'Explain the difference between mean, median, and mode with examples.', type: 'Long Answer' },
    ],
    Calculus: [
      { text: 'Find the derivative of f(x) = 3x³ + 2x² - x + 5.', type: 'Short Answer' },
      { text: 'Evaluate ∫(2x + 3) dx.', type: 'MCQ', options: ['x² + 3x + C', '2x² + 3x + C', 'x² + 3 + C', '2x + C'] },
      { text: 'Find the maximum and minimum values of f(x) = x³ - 3x + 2 in [-2, 2].', type: 'Long Answer' },
    ],
    'Number Systems': [
      { text: 'Express 0.6̄ as a fraction in the form p/q.', type: 'Short Answer' },
      { text: 'Is √2 a rational or irrational number? Justify your answer.', type: 'MCQ', options: ['Rational', 'Irrational', 'Integer', 'Whole number'] },
      { text: 'Represent √3 on the number line and explain the procedure.', type: 'Long Answer' },
    ],
    Probability: [
      { text: 'A coin is tossed twice. What is the probability of getting at least one head?', type: 'MCQ', options: ['1/4', '1/2', '3/4', '1'] },
      { text: 'A bag contains 5 red and 3 blue balls. Find the probability of drawing a blue ball.', type: 'Short Answer' },
      { text: 'Define mutually exclusive events and give two examples.', type: 'Long Answer' },
    ],
  },
  Physics: {
    'Laws of Motion': [
      { text: "State Newton's First Law of Motion and give two examples.", type: 'Short Answer' },
      { text: 'A body of mass 5 kg is acted upon by a force of 20 N. Find the acceleration.', type: 'MCQ', options: ['2 m/s²', '4 m/s²', '10 m/s²', '100 m/s²'] },
      { text: 'Derive the equation F = ma from Newton\'s Second Law.', type: 'Long Answer' },
    ],
    Thermodynamics: [
      { text: 'Define the First Law of Thermodynamics.', type: 'Short Answer' },
      { text: 'The efficiency of a Carnot engine operating between 500K and 300K is:', type: 'MCQ', options: ['20%', '40%', '60%', '80%'] },
      { text: 'Explain the concept of entropy and its significance in irreversible processes.', type: 'Long Answer' },
    ],
    Optics: [
      { text: 'What is the angle of refraction when light passes from air to glass at an angle of incidence of 30°?', type: 'Short Answer' },
      { text: 'The focal length of a concave mirror is 15 cm. Its radius of curvature is:', type: 'MCQ', options: ['7.5 cm', '15 cm', '30 cm', '45 cm'] },
      { text: 'Derive the mirror formula 1/f = 1/v + 1/u with a ray diagram.', type: 'Long Answer' },
    ],
    Electricity: [
      { text: "State Ohm's Law and define each term.", type: 'Short Answer' },
      { text: 'The resistance of a wire is 10Ω. If the current through it is 2A, the voltage across it is:', type: 'MCQ', options: ['5V', '10V', '20V', '40V'] },
      { text: 'Derive the expression for equivalent resistance in series and parallel combinations.', type: 'Long Answer' },
    ],
    Magnetism: [
      { text: 'What is the SI unit of magnetic flux?', type: 'MCQ', options: ['Tesla', 'Weber', 'Gauss', 'Henry'] },
      { text: "State Faraday's Law of electromagnetic induction.", type: 'Short Answer' },
      { text: 'Explain the working principle of an electric motor with a labeled diagram.', type: 'Long Answer' },
    ],
    'Modern Physics': [
      { text: 'What is the photoelectric effect?', type: 'Short Answer' },
      { text: 'The energy of a photon with frequency 5 × 10¹⁴ Hz is (h = 6.63 × 10⁻³⁴ Js):', type: 'MCQ', options: ['3.3 × 10⁻¹⁹ J', '3.3 × 10⁻²⁰ J', '6.6 × 10⁻¹⁹ J', '6.6 × 10⁻²⁰ J'] },
      { text: "Explain de Broglie's hypothesis and derive the expression for the wavelength of a matter wave.", type: 'Long Answer' },
    ],
  },
  Chemistry: {
    'Periodic Table': [
      { text: 'Write the electronic configuration of Carbon (atomic number 6).', type: 'MCQ', options: ['1s² 2s² 2p²', '1s² 2s² 2p⁴', '1s² 2s¹ 2p³', '1s² 2p⁴'] },
      { text: 'Why are noble gases chemically inert?', type: 'Short Answer' },
      { text: "Explain Mendeleev's Periodic Law and describe two anomalies in his periodic table.", type: 'Long Answer' },
    ],
    'Chemical Bonding': [
      { text: 'Define ionic bond and covalent bond with one example each.', type: 'Short Answer' },
      { text: 'Which of the following is a covalent compound?', type: 'MCQ', options: ['NaCl', 'H₂O', 'KBr', 'MgO'] },
      { text: 'Explain the VSEPR theory and predict the shape of NH₃ and H₂O molecules.', type: 'Long Answer' },
    ],
    'Organic Chemistry': [
      { text: 'What is the general formula of alkanes?', type: 'MCQ', options: ['CₙH₂ₙ', 'CₙH₂ₙ₊₂', 'CₙH₂ₙ₋₂', 'CₙHₙ'] },
      { text: 'Define isomerism and give an example of structural isomerism.', type: 'Short Answer' },
      { text: 'Explain the mechanism of SN1 and SN2 reactions with suitable examples.', type: 'Long Answer' },
    ],
    'Acids and Bases': [
      { text: 'What is the pH of a neutral solution?', type: 'MCQ', options: ['0', '7', '14', '1'] },
      { text: 'Differentiate between strong acids and weak acids with examples.', type: 'Short Answer' },
      { text: 'Derive the Henderson-Hasselbalch equation and explain its applications in buffer solutions.', type: 'Long Answer' },
    ],
    Electrochemistry: [
      { text: 'Define electrochemical cell. Name its two types.', type: 'Short Answer' },
      { text: 'The standard electrode potential of Zn²⁺/Zn is -0.76V. This means:', type: 'MCQ', options: ['Zn is a good oxidizing agent', 'Zn is a good reducing agent', 'Zn is noble metal', 'Zn does not react'] },
      { text: "State and explain Faraday's first and second laws of electrolysis.", type: 'Long Answer' },
    ],
  },
  'General Science': {
    'Living World': [
      { text: 'What is photosynthesis? Write the balanced equation.', type: 'Short Answer' },
      { text: 'Which organelle is called the powerhouse of the cell?', type: 'MCQ', options: ['Nucleus', 'Mitochondria', 'Ribosome', 'Golgi body'] },
      { text: 'Describe the five-kingdom classification system proposed by Whittaker.', type: 'Long Answer' },
    ],
    Matter: [
      { text: 'Define evaporation and list two factors that affect the rate of evaporation.', type: 'Short Answer' },
      { text: 'Which state of matter has a definite shape and volume?', type: 'MCQ', options: ['Solid', 'Liquid', 'Gas', 'Plasma'] },
      { text: 'Explain the arrangement and motion of particles in solids, liquids, and gases.', type: 'Long Answer' },
    ],
    'Force and Energy': [
      { text: 'Define kinetic energy and write its formula.', type: 'Short Answer' },
      { text: 'A ball of mass 2 kg is moving at 3 m/s. Its kinetic energy is:', type: 'MCQ', options: ['6 J', '9 J', '18 J', '3 J'] },
      { text: 'Explain the law of conservation of energy with a real-world example.', type: 'Long Answer' },
    ],
    'Earth and Space': [
      { text: 'Name the parts of a plant cell.', type: 'Short Answer' },
      { text: 'Which planet is known as the Red Planet?', type: 'MCQ', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'] },
      { text: 'Explain the formation of seasons on Earth with a diagram.', type: 'Long Answer' },
    ],
    'Human Body': [
      { text: 'Name the largest organ in the human body.', type: 'MCQ', options: ['Heart', 'Liver', 'Skin', 'Brain'] },
      { text: 'What is the function of white blood cells?', type: 'Short Answer' },
      { text: 'Describe the human digestive system and the role of each organ involved.', type: 'Long Answer' },
    ],
  },
};

function generateQuestions(subject, topics, config) {
  const questions = [];
  let qNum = 1;
  const perTopic = Math.max(1, Math.ceil(config.numQuestions / topics.length));

  for (const topic of topics) {
    const bank = questionBank[subject]?.[topic] || [];
    let added = 0;
    for (let i = 0; i < bank.length && added < perTopic && qNum <= config.numQuestions; i++) {
      const q = bank[i];
      if (config.questionTypes.length > 0 && !config.questionTypes.includes(q.type)) continue;
      questions.push({ ...q, num: qNum, topic, marks: config.marksPerQuestion });
      qNum++;
      added++;
    }
    // Fill remaining with generic questions if bank is too small
    while (added < perTopic && qNum <= config.numQuestions) {
      const type = config.questionTypes[added % config.questionTypes.length] || 'MCQ';
      questions.push({
        text: `Explain the key concepts of ${topic} in ${subject}.`,
        type,
        num: qNum,
        topic,
        marks: config.marksPerQuestion,
        ...(type === 'MCQ' ? { options: ['Option A', 'Option B', 'Option C', 'Option D'] } : {}),
      });
      qNum++;
      added++;
    }
  }
  return questions.slice(0, config.numQuestions);
}

const stepLabels = ['Select Grade', 'Select Subject', 'Choose Topics', 'Configure'];

export default function PaperGenerator() {
  const [currentStep, setCurrentStep] = useState(1);
  const [selectedGrade, setSelectedGrade] = useState(null);
  const [selectedSubject, setSelectedSubject] = useState(null);
  const [selectedTopics, setSelectedTopics] = useState([]);
  const [config, setConfig] = useState({
    numQuestions: 20,
    difficulty: 'Medium',
    questionTypes: ['MCQ'],
    marksPerQuestion: 2,
  });
  const [showPreview, setShowPreview] = useState(false);

  const grades = Object.keys(gradeSubjects);
  const subjects = selectedGrade ? gradeSubjects[selectedGrade] : [];
  const topics = selectedSubject ? topicsBySubject[selectedSubject] : [];

  const canProceed = () => {
    if (currentStep === 1) return !!selectedGrade;
    if (currentStep === 2) return !!selectedSubject;
    if (currentStep === 3) return selectedTopics.length > 0;
    return true;
  };

  const handleNext = () => {
    if (currentStep < 4 && canProceed()) setCurrentStep(currentStep + 1);
  };

  const handleBack = () => {
    if (currentStep > 1) setCurrentStep(currentStep - 1);
  };

  const handleGradeSelect = (grade) => {
    setSelectedGrade(grade);
    setSelectedSubject(null);
    setSelectedTopics([]);
  };

  const handleSubjectSelect = (subject) => {
    setSelectedSubject(subject);
    setSelectedTopics([]);
  };

  const toggleTopic = (topic) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((t) => t !== topic) : [...prev, topic]
    );
  };

  const selectAllTopics = () => setSelectedTopics([...topics]);
  const clearAllTopics = () => setSelectedTopics([]);

  const toggleQuestionType = (type) => {
    setConfig((prev) => {
      const types = prev.questionTypes.includes(type)
        ? prev.questionTypes.filter((t) => t !== type)
        : [...prev.questionTypes, type];
      if (types.length === 0) return prev;
      return { ...prev, questionTypes: types };
    });
  };

  const totalMarks = config.numQuestions * config.marksPerQuestion;

  /* ─── STEP INDICATOR ─── */
  const renderStepIndicator = () => (
    <div className="flex items-start justify-center mb-10">
      {stepLabels.map((label, i) => {
        const stepNum = i + 1;
        const isCompleted = currentStep > stepNum;
        const isActive = currentStep === stepNum;
        return (
          <div key={label} className="flex items-center flex-1 last:flex-initial">
            <div className="flex flex-col items-center">
              {/* Circle */}
              <div
                className="flex items-center justify-center rounded-full font-bold text-sm"
                style={{
                  width: 36,
                  height: 36,
                  ...(isCompleted
                    ? { backgroundColor: '#10B981', color: '#fff' }
                    : isActive
                    ? {
                        backgroundColor: '#4F46E5',
                        color: '#fff',
                        boxShadow: '0 0 0 4px rgba(79,70,229,0.2)',
                      }
                    : {
                        backgroundColor: '#F0EDFF',
                        color: '#9CA3AF',
                        border: '2px solid #E5E7EB',
                      }),
                }}
              >
                {isCompleted ? <CheckCircle size={18} /> : stepNum}
              </div>
              {/* Label */}
              <span
                className="mt-2 font-semibold whitespace-nowrap"
                style={{
                  fontSize: 11,
                  color: isActive ? '#4F46E5' : '#9CA3AF',
                }}
              >
                {label}
              </span>
            </div>
            {/* Connecting line */}
            {i < stepLabels.length - 1 && (
              <div
                className="flex-1 mx-2 mb-5"
                style={{
                  height: 2,
                  minWidth: 32,
                  backgroundColor: currentStep > stepNum + 1 || (currentStep > stepNum) ? '#10B981' : '#E5E7EB',
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );

  /* ─── STEP 1: SELECT GRADE ─── */
  const renderStep1 = () => (
    <div>
      <h2 className="font-bold text-[#1E1B4B]" style={{ fontSize: 18 }}>
        Select Your Grade
      </h2>
      <p className="text-[#6B7280] mt-1" style={{ fontSize: 14 }}>
        Choose the grade for which you want to generate the question paper.
      </p>
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 mt-6">
        {grades.map((grade) => {
          const num = grade.replace('Grade ', '');
          const isSelected = selectedGrade === grade;
          return (
            <button
              key={grade}
              onClick={() => handleGradeSelect(grade)}
              className={`relative flex flex-col items-center rounded-2xl border-2 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-md active:scale-95 cursor-pointer`}
              style={{
                padding: '20px 12px',
                borderColor: isSelected ? '#4F46E5' : '#E5E7EB',
                backgroundColor: isSelected ? '#EEF2FF' : '#fff',
                boxShadow: isSelected ? '0 4px 12px rgba(79,70,229,0.15)' : 'none',
              }}
            >
              {isSelected && (
                <CheckCircle
                  size={16}
                  className="absolute top-2 right-2 text-[#4F46E5]"
                />
              )}
              <span
                className="font-extrabold"
                style={{ fontSize: 22, color: isSelected ? '#4F46E5' : '#1E1B4B' }}
              >
                {num}
              </span>
              <span className="text-[#6B7280]" style={{ fontSize: 12 }}>
                Grade
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );

  /* ─── STEP 2: SELECT SUBJECT ─── */
  const renderStep2 = () => (
    <div>
      <h2 className="font-bold text-[#1E1B4B]" style={{ fontSize: 18 }}>
        Select Subject
      </h2>
      <p className="text-[#6B7280] mt-1" style={{ fontSize: 14 }}>
        Choose a subject for <span className="font-semibold text-[#4F46E5]">{selectedGrade}</span>.
      </p>
      <div className="flex flex-wrap gap-3 mt-6">
        {subjects.map((subject) => {
          const info = subjectIcons[subject];
          const Icon = info.icon;
          const isSelected = selectedSubject === subject;
          return (
            <button
              key={subject}
              onClick={() => handleSubjectSelect(subject)}
              className="flex items-center gap-2.5 bg-white cursor-pointer hover:scale-105 active:scale-95 hover:shadow-md transition-all duration-200"
              style={{
                padding: '16px 28px',
                borderRadius: 14,
                border: `2px solid ${isSelected ? info.color : '#E5E7EB'}`,
                backgroundColor: isSelected ? info.bg : '#fff',
              }}
            >
              <Icon size={20} style={{ color: info.color }} />
              <span
                className="font-semibold"
                style={{ fontSize: 15, color: isSelected ? info.color : '#1E1B4B' }}
              >
                {subject}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );

  /* ─── STEP 3: CHOOSE TOPICS ─── */
  const renderStep3 = () => (
    <div>
      <div className="flex items-center justify-between flex-wrap gap-2">
        <div>
          <h2 className="font-bold text-[#1E1B4B]" style={{ fontSize: 18 }}>
            Choose Topics
          </h2>
          <p className="text-[#6B7280] mt-1" style={{ fontSize: 14 }}>
            Select the topics to include in the question paper.
          </p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={selectAllTopics}
            className="font-semibold text-[#4F46E5] cursor-pointer bg-transparent border-none"
            style={{ fontSize: 13 }}
          >
            Select All
          </button>
          <button
            onClick={clearAllTopics}
            className="font-semibold text-[#4F46E5] cursor-pointer bg-transparent border-none"
            style={{ fontSize: 13 }}
          >
            Clear All
          </button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5 mt-5">
        {topics.map((topic) => {
          const isChecked = selectedTopics.includes(topic);
          return (
            <button
              key={topic}
              onClick={() => toggleTopic(topic)}
              className="flex items-center gap-3 bg-white cursor-pointer hover:scale-102 hover:-translate-y-0.5 active:scale-98 transition-all duration-200"
              style={{
                padding: '14px 16px',
                borderRadius: 12,
                border: `1.5px solid ${isChecked ? '#4F46E5' : '#E5E7EB'}`,
                backgroundColor: isChecked ? '#EEF2FF' : '#fff',
              }}
            >
              {/* Custom checkbox */}
              <div
                className="flex items-center justify-center rounded-md flex-shrink-0"
                style={{
                  width: 20,
                  height: 20,
                  backgroundColor: isChecked ? '#4F46E5' : '#fff',
                  border: isChecked ? 'none' : '2px solid #D1D5DB',
                }}
              >
                {isChecked && <Check size={14} color="#fff" strokeWidth={3} />}
              </div>
              <span
                className="font-medium"
                style={{ fontSize: 14, color: '#1E1B4B' }}
              >
                {topic}
              </span>
            </button>
          );
        })}
      </div>
      {selectedTopics.length > 0 && (
        <p className="mt-4 font-semibold text-[#4F46E5]" style={{ fontSize: 13 }}>
          {selectedTopics.length} topic{selectedTopics.length > 1 ? 's' : ''} selected
        </p>
      )}
    </div>
  );

  /* ─── STEP 4: CONFIGURE ─── */
  const renderStep4 = () => {
    const difficultyOptions = [
      { label: 'Easy', color: '#10B981', bg: '#ECFDF5' },
      { label: 'Medium', color: '#F59E0B', bg: '#FFFBEB' },
      { label: 'Hard', color: '#EF4444', bg: '#FEF2F2' },
    ];
    const questionTypeOptions = ['MCQ', 'Short Answer', 'Long Answer'];

    return (
      <div>
        <h2 className="font-bold text-[#1E1B4B]" style={{ fontSize: 18 }}>
          Configure Paper
        </h2>
        <p className="text-[#6B7280] mt-1 mb-6" style={{ fontSize: 14 }}>
          Customize the question paper settings.
        </p>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* LEFT */}
          <div className="space-y-6">
            {/* Number of Questions */}
            <div>
              <label className="font-semibold text-[#1E1B4B] block mb-3" style={{ fontSize: 14 }}>
                Number of Questions
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() =>
                    setConfig((p) => ({ ...p, numQuestions: Math.max(5, p.numQuestions - 1) }))
                  }
                  className="text-[#4F46E5] cursor-pointer bg-transparent border-none p-0 hover:scale-110 active:scale-90 transition-all duration-150"
                >
                  <CircleMinus size={28} />
                </button>
                <span className="font-extrabold text-[#1E1B4B]" style={{ fontSize: 28, minWidth: 40, textAlign: 'center' }}>
                  {config.numQuestions}
                </span>
                <button
                  onClick={() =>
                    setConfig((p) => ({ ...p, numQuestions: Math.min(50, p.numQuestions + 1) }))
                  }
                  className="text-[#4F46E5] cursor-pointer bg-transparent border-none p-0 hover:scale-110 active:scale-90 transition-all duration-150"
                >
                  <CirclePlus size={28} />
                </button>
              </div>
            </div>

            {/* Difficulty */}
            <div>
              <label className="font-semibold text-[#1E1B4B] block mb-3" style={{ fontSize: 14 }}>
                Difficulty Level
              </label>
              <div className="flex gap-3 flex-wrap">
                {difficultyOptions.map((d) => {
                  const isSelected = config.difficulty === d.label;
                  return (
                    <button
                      key={d.label}
                      onClick={() => setConfig((p) => ({ ...p, difficulty: d.label }))}
                      className="rounded-full font-semibold cursor-pointer transition-all duration-200 border-2 hover:scale-105 active:scale-95"
                      style={{
                        padding: '8px 22px',
                        fontSize: 13,
                        color: isSelected ? '#fff' : d.color,
                        backgroundColor: isSelected ? d.color : d.bg,
                        borderColor: isSelected ? d.color : 'transparent',
                      }}
                    >
                      {d.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Marks Per Question */}
            <div>
              <label className="font-semibold text-[#1E1B4B] block mb-3" style={{ fontSize: 14 }}>
                Marks Per Question
              </label>
              <div className="flex items-center gap-4">
                <button
                  onClick={() =>
                    setConfig((p) => ({ ...p, marksPerQuestion: Math.max(1, p.marksPerQuestion - 1) }))
                  }
                  className="text-[#4F46E5] cursor-pointer bg-transparent border-none p-0 hover:scale-110 active:scale-90 transition-all duration-150"
                >
                  <CircleMinus size={28} />
                </button>
                <span className="font-extrabold text-[#1E1B4B]" style={{ fontSize: 28, minWidth: 40, textAlign: 'center' }}>
                  {config.marksPerQuestion}
                </span>
                <button
                  onClick={() =>
                    setConfig((p) => ({ ...p, marksPerQuestion: Math.min(10, p.marksPerQuestion + 1) }))
                  }
                  className="text-[#4F46E5] cursor-pointer bg-transparent border-none p-0 hover:scale-110 active:scale-90 transition-all duration-150"
                >
                  <CirclePlus size={28} />
                </button>
              </div>
            </div>

            {/* Total Marks */}
            <div
              className="rounded-xl flex items-center gap-3"
              style={{ padding: '14px 20px', backgroundColor: '#EEF2FF', border: '1px solid #C7D2FE' }}
            >
              <span className="font-semibold text-[#4F46E5]" style={{ fontSize: 14 }}>
                Total Marks:
              </span>
              <span className="font-extrabold text-[#4F46E5]" style={{ fontSize: 22 }}>
                {totalMarks}
              </span>
            </div>
          </div>

          {/* RIGHT */}
          <div className="space-y-6">
            {/* Question Types */}
            <div>
              <label className="font-semibold text-[#1E1B4B] block mb-3" style={{ fontSize: 14 }}>
                Question Types
              </label>
              <div className="space-y-2.5">
                {questionTypeOptions.map((type) => {
                  const isChecked = config.questionTypes.includes(type);
                  return (
                    <button
                      key={type}
                      onClick={() => toggleQuestionType(type)}
                      className="flex items-center gap-3 w-full bg-white cursor-pointer hover:-translate-y-0.5 active:scale-98 transition-all duration-200"
                      style={{
                        padding: '12px 16px',
                        borderRadius: 12,
                        border: `1.5px solid ${isChecked ? '#4F46E5' : '#E5E7EB'}`,
                        backgroundColor: isChecked ? '#EEF2FF' : '#fff',
                      }}
                    >
                      <div
                        className="flex items-center justify-center rounded-md flex-shrink-0"
                        style={{
                          width: 20,
                          height: 20,
                          backgroundColor: isChecked ? '#4F46E5' : '#fff',
                          border: isChecked ? 'none' : '2px solid #D1D5DB',
                        }}
                      >
                        {isChecked && <Check size={14} color="#fff" strokeWidth={3} />}
                      </div>
                      <span className="font-medium" style={{ fontSize: 14, color: '#1E1B4B' }}>
                        {type}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Paper Summary */}
            <div
              className="rounded-2xl"
              style={{
                padding: 20,
                backgroundColor: '#F8F7FF',
                border: '1px solid #F0EDFF',
              }}
            >
              <h3 className="font-bold text-[#1E1B4B] mb-4" style={{ fontSize: 15 }}>
                Paper Summary
              </h3>
              <div className="space-y-3">
                {[
                  { label: 'Grade', value: selectedGrade },
                  { label: 'Subject', value: selectedSubject },
                  { label: 'Topics', value: selectedTopics.join(', ') },
                  { label: 'Questions', value: config.numQuestions },
                  { label: 'Difficulty', value: config.difficulty },
                  { label: 'Marks/Question', value: config.marksPerQuestion },
                  { label: 'Total Marks', value: totalMarks },
                  { label: 'Types', value: config.questionTypes.join(', ') },
                ].map((item) => (
                  <div key={item.label} className="flex justify-between">
                    <span className="text-[#6B7280]" style={{ fontSize: 13 }}>
                      {item.label}
                    </span>
                    <span className="font-semibold text-[#1E1B4B] text-right max-w-[60%]" style={{ fontSize: 13 }}>
                      {item.value}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  };

  /* ─── NAVIGATION BUTTONS ─── */
  const renderNavigation = () => (
    <div className="flex justify-between mt-8">
      {currentStep > 1 ? (
        <button
          onClick={handleBack}
          className="flex items-center gap-2 rounded-xl font-semibold cursor-pointer transition-all duration-200 hover:bg-[#EEF2FF] hover:scale-105 active:scale-95"
          style={{
            padding: '10px 24px',
            fontSize: 14,
            color: '#4F46E5',
            backgroundColor: '#fff',
            border: '2px solid #4F46E5',
          }}
        >
          <ChevronLeft size={18} />
          Back
        </button>
      ) : (
        <div />
      )}

      {currentStep < 4 ? (
        <button
          onClick={handleNext}
          disabled={!canProceed()}
          className="flex items-center gap-2 rounded-xl font-semibold cursor-pointer transition-all duration-200 hover:scale-105 active:scale-95 disabled:hover:scale-100 disabled:active:scale-100"
          style={{
            padding: '10px 28px',
            fontSize: 14,
            color: '#fff',
            backgroundColor: canProceed() ? '#4F46E5' : '#C7D2FE',
            border: 'none',
            cursor: canProceed() ? 'pointer' : 'not-allowed',
          }}
        >
          Next
          <ChevronRight size={18} />
        </button>
      ) : (
        <button
          onClick={() => setShowPreview(true)}
          className="flex items-center justify-center gap-2 rounded-xl font-semibold cursor-pointer transition-all duration-200 hover:bg-[#D97706] hover:scale-102 active:scale-98 w-full shadow-[0_4px_14px_rgba(245,158,11,0.3)]"
          style={{
            padding: '14px 28px',
            fontSize: 15,
            color: '#fff',
            backgroundColor: '#F59E0B',
            border: 'none',
          }}
        >
          <FileText size={18} />
          Generate Paper
        </button>
      )}
    </div>
  );

  /* ─── PAPER PREVIEW ─── */
  const renderPaperPreview = () => {
    const questions = generateQuestions(selectedSubject, selectedTopics, config);
    const today = new Date();
    const formattedDate = today.toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
    });
    const timeMinutes = config.numQuestions * 3;

    return (
      <div
        className="mt-6 bg-white"
        style={{
          border: '1px solid #F0EDFF',
          borderRadius: 20,
          padding: 40,
        }}
      >
        {/* Header */}
        <div className="text-center mb-8">
          <p
            className="uppercase tracking-[3px] text-[#6B7280] font-semibold"
            style={{ fontSize: 13 }}
          >
            Project1 Learning Platform
          </p>
          <h1 className="font-extrabold text-[#1E1B4B] mt-2" style={{ fontSize: 24 }}>
            Question Paper
          </h1>
          <div className="mx-auto mt-4" style={{ width: 60, height: 3, backgroundColor: '#4F46E5', borderRadius: 2 }} />
        </div>

        {/* Info Grid */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 mb-8 rounded-xl"
          style={{ padding: '20px 24px', backgroundColor: '#F8F7FF', border: '1px solid #F0EDFF' }}
        >
          {[
            { label: 'Subject', value: selectedSubject },
            { label: 'Grade', value: selectedGrade },
            { label: 'Total Marks', value: totalMarks },
            { label: 'Time', value: `${timeMinutes} minutes` },
            { label: 'Difficulty', value: config.difficulty },
            { label: 'Date', value: formattedDate },
          ].map((item) => (
            <div key={item.label} className="flex justify-between py-1">
              <span className="font-semibold text-[#6B7280]" style={{ fontSize: 13 }}>
                {item.label}:
              </span>
              <span className="font-bold text-[#1E1B4B]" style={{ fontSize: 13 }}>
                {item.value}
              </span>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="w-full mb-6" style={{ height: 1, backgroundColor: '#F0EDFF' }} />

        {/* Questions */}
        <div className="space-y-6">
          {questions.map((q) => (
            <div key={q.num} className="flex gap-3">
              <span className="font-bold text-[#4F46E5] flex-shrink-0" style={{ fontSize: 14, minWidth: 28 }}>
                Q{q.num}.
              </span>
              <div className="flex-1">
                <div className="flex justify-between items-start gap-4">
                  <p className="text-[#1E1B4B] font-medium" style={{ fontSize: 14, lineHeight: 1.6 }}>
                    {q.text}
                  </p>
                  <span
                    className="flex-shrink-0 text-[#6B7280] font-semibold whitespace-nowrap"
                    style={{ fontSize: 12 }}
                  >
                    [{q.marks} marks]
                  </span>
                </div>
                {q.type === 'MCQ' && q.options && (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mt-3">
                    {q.options.map((opt, idx) => (
                      <span
                        key={idx}
                        className="text-[#6B7280]"
                        style={{ fontSize: 13 }}
                      >
                        ({String.fromCharCode(97 + idx)}) {opt}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex items-center gap-2 mt-2">
                  <span
                    className="rounded-full font-medium"
                    style={{
                      fontSize: 11,
                      padding: '2px 10px',
                      backgroundColor:
                        q.type === 'MCQ' ? '#EEF2FF' : q.type === 'Short Answer' ? '#FFFBEB' : '#ECFDF5',
                      color:
                        q.type === 'MCQ' ? '#4F46E5' : q.type === 'Short Answer' ? '#F59E0B' : '#10B981',
                    }}
                  >
                    {q.type}
                  </span>
                  <span
                    className="rounded-full font-medium text-[#6B7280]"
                    style={{ fontSize: 11, padding: '2px 10px', backgroundColor: '#F3F4F6' }}
                  >
                    {q.topic}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Divider */}
        <div className="w-full mt-8 mb-6" style={{ height: 1, backgroundColor: '#F0EDFF' }} />

        {/* Action Buttons */}
        <div className="flex flex-wrap gap-3">
          <button
            className="flex items-center gap-2 rounded-xl font-semibold cursor-pointer hover:bg-[#4338CA] hover:scale-105 active:scale-95 hover:shadow-md transition-all duration-200"
            style={{
              padding: '12px 24px',
              fontSize: 14,
              color: '#fff',
              backgroundColor: '#4F46E5',
              border: 'none',
            }}
          >
            <Download size={18} />
            Download PDF
          </button>
          <button
            className="flex items-center gap-2 rounded-xl font-semibold cursor-pointer hover:bg-[#F8F7FF] hover:scale-105 active:scale-95 hover:shadow-md transition-all duration-200"
            style={{
              padding: '12px 24px',
              fontSize: 14,
              color: '#4F46E5',
              backgroundColor: '#fff',
              border: '2px solid #4F46E5',
            }}
          >
            <Printer size={18} />
            Print Paper
          </button>
          <button
            className="flex items-center gap-2 rounded-xl font-semibold cursor-pointer hover:bg-[#ECFDF5] hover:scale-105 active:scale-95 hover:shadow-md transition-all duration-200"
            style={{
              padding: '12px 24px',
              fontSize: 14,
              color: '#10B981',
              backgroundColor: '#fff',
              border: '2px solid #10B981',
            }}
          >
            <Save size={18} />
            Save to My Papers
          </button>
        </div>
      </div>
    );
  };

  /* ─── MAIN RENDER ─── */
  return (
    <div>
      <div
        className="bg-white"
        style={{
          border: '1px solid #F0EDFF',
          borderRadius: 20,
          padding: 28,
        }}
      >
        {renderStepIndicator()}

        <div key={currentStep} className="fade-in-up">
          {currentStep === 1 && renderStep1()}
          {currentStep === 2 && renderStep2()}
          {currentStep === 3 && renderStep3()}
          {currentStep === 4 && renderStep4()}
        </div>

        {renderNavigation()}
      </div>

      {showPreview && (
        <div className="fade-in-up">
          {renderPaperPreview()}
        </div>
      )}
    </div>
  );
}
