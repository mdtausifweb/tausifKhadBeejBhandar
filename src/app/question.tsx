// app/questions/page.tsx
'use client';

import React, { useState, useEffect, useRef } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

// Types
interface Question {
  id: string;
  question: {
    hi: string;
    en: string;
  };
  options_hi: string[];
  options_en: string[];
  correct_answer_hi: string;
  correct_answer_en: string;
  topic_hi: string;
  topic_en: string;
  subject: string;
  difficulty: string;
  marks: number;
}

// Default questions
const defaultQuestions: Question[] = [
  {
    "id": "SCI_10_CHEM_001",
    "question": {
      "hi": "रासायनिक अभिक्रिया में द्रव्यमान संरक्षण का नियम किसने प्रस्तावित किया?",
      "en": "Who proposed the law of conservation of mass in a chemical reaction?"
    },
    "options_hi": ["लैवॉइज़ियर", "डाल्टन", "आवोगाद्रो", "प्राउस्ट"],
    "options_en": ["Lavoisier", "Dalton", "Avogadro", "Proust"],
    "correct_answer_hi": "लैवॉइज़ियर",
    "correct_answer_en": "Lavoisier",
    "topic_hi": "रासायनिक अभिक्रियाएँ एवं समीकरण",
    "topic_en": "Chemical Reactions and Equations",
    "subject": "chemistry",
    "difficulty": "easy",
    "marks": 1
  },
  {
    "id": "SCI_10_CHEM_002",
    "question": {
      "hi": "निम्नलिखित में से कौन सा संयोजन अभिक्रिया का उदाहरण है?",
      "en": "Which of the following is an example of a combination reaction?"
    },
    "options_hi": ["2H₂ + O₂ → 2H₂O", "CaCO₃ → CaO + CO₂", "Zn + H₂SO₄ → ZnSO₄ + H₂", "AgNO₃ + NaCl → AgCl + NaNO₃"],
    "options_en": ["2H₂ + O₂ → 2H₂O", "CaCO₃ → CaO + CO₂", "Zn + H₂SO₄ → ZnSO₄ + H₂", "AgNO₃ + NaCl → AgCl + NaNO₃"],
    "correct_answer_hi": "2H₂ + O₂ → 2H₂O",
    "correct_answer_en": "2H₂ + O₂ → 2H₂O",
    "topic_hi": "रासायनिक अभिक्रियाएँ एवं समीकरण",
    "topic_en": "Chemical Reactions and Equations",
    "subject": "chemistry",
    "difficulty": "easy",
    "marks": 1
  },
  {
    "id": "SCI_10_PHY_021",
    "question": {
      "hi": "प्रकाश का वेग निर्वात में कितना होता है?",
      "en": "What is the speed of light in vacuum?"
    },
    "options_hi": ["3 × 10⁸ m/s", "3 × 10⁵ km/s", "3 × 10⁶ m/s", "3 × 10¹⁰ cm/s"],
    "options_en": ["3 × 10⁸ m/s", "3 × 10⁵ km/s", "3 × 10⁶ m/s", "3 × 10¹⁰ cm/s"],
    "correct_answer_hi": "3 × 10⁸ m/s",
    "correct_answer_en": "3 × 10⁸ m/s",
    "topic_hi": "प्रकाश-परावर्तन तथा अपवर्तन",
    "topic_en": "Light - Reflection and Refraction",
    "subject": "physics",
    "difficulty": "easy",
    "marks": 1
  },
  {
    "id": "SCI_10_BIO_041",
    "question": {
      "hi": "प्रकाश संश्लेषण में कौन सी गैस मुक्त होती है?",
      "en": "Which gas is released during photosynthesis?"
    },
    "options_hi": ["कार्बन डाइऑक्साइड", "ऑक्सीजन", "नाइट्रोजन", "हाइड्रोजन"],
    "options_en": ["Carbon dioxide", "Oxygen", "Nitrogen", "Hydrogen"],
    "correct_answer_hi": "ऑक्सीजन",
    "correct_answer_en": "Oxygen",
    "topic_hi": "जीवन प्रक्रियाएँ",
    "topic_en": "Life Processes",
    "subject": "biology",
    "difficulty": "easy",
    "marks": 1
  }
];

export default function QuestionPdfViewer() {
  const [questions, setQuestions] = useState<Question[]>(defaultQuestions);
  const [filteredQuestions, setFilteredQuestions] = useState<Question[]>(defaultQuestions);
  const [selectedSubject, setSelectedSubject] = useState<string>('all');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('all');
  const [selectedLanguage, setSelectedLanguage] = useState<'hi' | 'en'>('en');
  const [showAnswerKey, setShowAnswerKey] = useState<boolean>(false);
  const [isGeneratingPDF, setIsGeneratingPDF] = useState<boolean>(false);
  const pdfRef = useRef<HTMLDivElement>(null);

  // Filter questions
  useEffect(() => {
    let filtered = [...questions];
    
    if (selectedSubject !== 'all') {
      filtered = filtered.filter(q => q.subject === selectedSubject);
    }
    
    if (selectedDifficulty !== 'all') {
      filtered = filtered.filter(q => q.difficulty === selectedDifficulty);
    }
    
    setFilteredQuestions(filtered);
  }, [selectedSubject, selectedDifficulty, questions]);

  // Generate PDF using html2canvas
  const generatePDF = async () => {
    if (!pdfRef.current) return;
    
    setIsGeneratingPDF(true);
    try {
      // Create a hidden container for PDF generation
      const pdfContainer = document.createElement('div');
      pdfContainer.style.position = 'absolute';
      pdfContainer.style.left = '-9999px';
      pdfContainer.style.width = '794px'; // A4 width in pixels at 96 DPI
      pdfContainer.style.padding = '40px';
      pdfContainer.style.backgroundColor = 'white';
      document.body.appendChild(pdfContainer);

      // Clone and style content for PDF
      const content = pdfRef.current.cloneNode(true) as HTMLDivElement;
      content.style.width = '100%';
      content.style.padding = '0';
      pdfContainer.appendChild(content);

      // Convert to canvas
      const canvas = await html2canvas(pdfContainer, {
        scale: 2,
        useCORS: true,
        logging: false,
        backgroundColor: '#ffffff',
      });

      // Clean up
      document.body.removeChild(pdfContainer);

      // Create PDF
      const imgData = canvas.toDataURL('image/png');
      const pdf = new jsPDF({
        orientation: 'portrait',
        unit: 'mm',
        format: 'a4',
      });

      const imgWidth = 210; // A4 width in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save(`10th_Science_Questions_${Date.now()}.pdf`);

    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  // Simple text-based PDF generation (alternative)
  const generateSimplePDF = () => {
    setIsGeneratingPDF(true);
    try {
      const pdf = new jsPDF();
      let yPos = 20;
      let page = 1;

      // Add header
      pdf.setFontSize(20);
      pdf.setTextColor(40, 40, 40);
      pdf.text(
        selectedLanguage === 'hi' ? '10वीं बोर्ड विज्ञान प्रश्न पत्र' : '10th Board Science Question Paper',
        105,
        yPos,
        { align: 'center' }
      );
      yPos += 15;

      pdf.setFontSize(12);
      pdf.setTextColor(100, 100, 100);
      pdf.text(
        `${selectedLanguage === 'hi' ? 'कुल प्रश्न: ' : 'Total Questions: '}${filteredQuestions.length} | ${
          selectedLanguage === 'hi' ? 'कुल अंक: ' : 'Total Marks: '
        }${filteredQuestions.reduce((sum, q) => sum + q.marks, 0)}`,
        105,
        yPos,
        { align: 'center' }
      );
      yPos += 20;

      // Add questions
      pdf.setFontSize(14);
      pdf.setTextColor(0, 0, 0);

      filteredQuestions.forEach((question, index) => {
        // Check if we need a new page
        if (yPos > 270) {
          pdf.addPage();
          yPos = 20;
          page++;
        }

        // Question number and topic
        pdf.setFontSize(12);
        pdf.setTextColor(60, 60, 60);
        const topicText = `${index + 1}. ${selectedLanguage === 'hi' ? question.topic_hi : question.topic_en} (${question.marks} ${selectedLanguage === 'hi' ? 'अंक' : 'marks'})`;
        pdf.text(topicText, 20, yPos);
        yPos += 8;

        // Question text
        pdf.setFontSize(14);
        pdf.setTextColor(0, 0, 0);
        const questionText = selectedLanguage === 'hi' ? question.question.hi : question.question.en;
        const splitQuestion = pdf.splitTextToSize(questionText, 170);
        pdf.text(splitQuestion, 20, yPos);
        yPos += splitQuestion.length * 7 + 5;

        // Options
        pdf.setFontSize(12);
        question.options_hi.forEach((option, optIndex) => {
          const optionText = `${String.fromCharCode(97 + optIndex)}) ${
            selectedLanguage === 'hi' ? option : question.options_en[optIndex]
          }`;
          const splitOption = pdf.splitTextToSize(optionText, 160);
          pdf.text(splitOption, 30, yPos);
          yPos += splitOption.length * 6 + 3;
        });

        // Answer if shown
        if (showAnswerKey) {
          pdf.setFontSize(12);
          pdf.setTextColor(0, 150, 0);
          const answerText = `${selectedLanguage === 'hi' ? 'सही उत्तर: ' : 'Correct Answer: '}${
            selectedLanguage === 'hi' ? question.correct_answer_hi : question.correct_answer_en
          }`;
          pdf.text(answerText, 30, yPos);
          yPos += 8;
        }

        yPos += 10;
      });

      // Add page numbers
      for (let i = 1; i <= page; i++) {
        pdf.setPage(i);
        pdf.setFontSize(10);
        pdf.setTextColor(150, 150, 150);
        pdf.text(`Page ${i} of ${page}`, 105, 287, { align: 'center' });
      }

      pdf.save(`10th_Science_Questions_${Date.now()}.pdf`);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  // Get unique subjects and difficulties
  const subjects = ['all', ...Array.from(new Set(questions.map(q => q.subject)))];
  const difficulties = ['all', ...Array.from(new Set(questions.map(q => q.difficulty)))];

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-gray-100 p-4 md:p-8">
      {/* Header */}
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">
            10th Board Science Questions
          </h1>
          <p className="text-gray-600 text-lg">
            Practice and download question papers with answers
          </p>
        </div>

        {/* Controls */}
        <div className="bg-white rounded-2xl shadow-xl p-6 mb-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* Language Selector */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Language
              </label>
              <div className="flex space-x-2">
                <button
                  onClick={() => setSelectedLanguage('en')}
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                    selectedLanguage === 'en'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  English
                </button>
                <button
                  onClick={() => setSelectedLanguage('hi')}
                  className={`flex-1 py-2 px-4 rounded-lg font-medium transition-colors ${
                    selectedLanguage === 'hi'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  हिंदी
                </button>
              </div>
            </div>

            {/* Subject Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Subject
              </label>
              <select
                value={selectedSubject}
                onChange={(e) => setSelectedSubject(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                {subjects.map((subject) => (
                  <option key={subject} value={subject}>
                    {subject === 'all' ? 'All Subjects' : 
                     subject === 'chemistry' ? 'Chemistry' :
                     subject === 'physics' ? 'Physics' : 
                     'Biology'}
                  </option>
                ))}
              </select>
            </div>

            {/* Difficulty Filter */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Difficulty
              </label>
              <select
                value={selectedDifficulty}
                onChange={(e) => setSelectedDifficulty(e.target.value)}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-colors"
              >
                {difficulties.map((difficulty) => (
                  <option key={difficulty} value={difficulty}>
                    {difficulty === 'all' ? 'All Levels' : 
                     difficulty.charAt(0).toUpperCase() + difficulty.slice(1)}
                  </option>
                ))}
              </select>
            </div>

            {/* Toggles */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-3">
                Options
              </label>
              <div className="space-y-2">
                <label className="flex items-center">
                  <input
                    type="checkbox"
                    checked={showAnswerKey}
                    onChange={(e) => setShowAnswerKey(e.target.checked)}
                    className="h-4 w-4 text-blue-600 rounded focus:ring-blue-500"
                  />
                  <span className="ml-2 text-gray-700">Show Answers</span>
                </label>
              </div>
            </div>
          </div>

          {/* Stats and Actions */}
          <div className="mt-8 pt-6 border-t border-gray-200">
            <div className="flex flex-col sm:flex-row justify-between items-center">
              <div className="mb-4 sm:mb-0">
                <div className="flex flex-wrap gap-4">
                  <div className="bg-blue-50 px-4 py-2 rounded-lg">
                    <span className="text-sm text-blue-700 font-medium">
                      Questions: {filteredQuestions.length}
                    </span>
                  </div>
                  <div className="bg-green-50 px-4 py-2 rounded-lg">
                    <span className="text-sm text-green-700 font-medium">
                      Marks: {filteredQuestions.reduce((sum, q) => sum + q.marks, 0)}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={generateSimplePDF}
                  disabled={isGeneratingPDF}
                  className="px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center"
                >
                  {isGeneratingPDF ? (
                    <>
                      <svg className="animate-spin -ml-1 mr-2 h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                      </svg>
                      Generating PDF...
                    </>
                  ) : (
                    <>
                      <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                      </svg>
                      Download PDF
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Hidden content for PDF generation */}
        <div ref={pdfRef} style={{ display: 'none' }}>
          <div className="p-8 bg-white">
            <h1 className="text-3xl font-bold text-center mb-4">
              {selectedLanguage === 'hi' ? '10वीं बोर्ड विज्ञान प्रश्न पत्र' : '10th Board Science Question Paper'}
            </h1>
            <div className="text-center text-gray-600 mb-8">
              <p>{selectedLanguage === 'hi' ? 'कुल प्रश्न: ' : 'Total Questions: '}{filteredQuestions.length}</p>
              <p>{selectedLanguage === 'hi' ? 'कुल अंक: ' : 'Total Marks: '}{filteredQuestions.reduce((sum, q) => sum + q.marks, 0)}</p>
            </div>
            
            {filteredQuestions.map((question, index) => (
              <div key={question.id} className="mb-8">
                <div className="mb-2">
                  <span className="font-bold text-lg">
                    Q{index + 1}. {selectedLanguage === 'hi' ? question.topic_hi : question.topic_en}
                  </span>
                  <span className="ml-2 text-green-600">
                    ({question.marks} {selectedLanguage === 'hi' ? 'अंक' : 'marks'})
                  </span>
                </div>
                <p className="text-lg mb-4">{selectedLanguage === 'hi' ? question.question.hi : question.question.en}</p>
                <div className="ml-4 space-y-2">
                  {question.options_hi.map((option, optIndex) => (
                    <div key={optIndex} className="flex">
                      <span className="font-medium mr-2">{String.fromCharCode(97 + optIndex)})</span>
                      <span>{selectedLanguage === 'hi' ? option : question.options_en[optIndex]}</span>
                    </div>
                  ))}
                </div>
                {showAnswerKey && (
                  <div className="mt-4 p-3 bg-green-50 rounded-lg">
                    <span className="font-medium text-green-700">
                      {selectedLanguage === 'hi' ? 'सही उत्तर: ' : 'Correct Answer: '}
                    </span>
                    <span className="ml-2">{selectedLanguage === 'hi' ? question.correct_answer_hi : question.correct_answer_en}</span>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* Questions Display */}
        <div className="grid grid-cols-1 gap-6">
          {filteredQuestions.map((question, index) => (
            <div
              key={question.id}
              className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
            >
              {/* Question Header */}
              <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-blue-100">
                <div className="flex flex-wrap items-center gap-3">
                  <span className="px-3 py-1 bg-blue-600 text-white text-sm font-bold rounded-full">
                    Q{index + 1}
                  </span>
                  <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-sm font-medium rounded-full">
                    {question.marks} {selectedLanguage === 'hi' ? 'अंक' : 'marks'}
                  </span>
                  <span className={`px-3 py-1 text-sm font-medium rounded-full ${
                    question.difficulty === 'easy' ? 'bg-green-100 text-green-800' :
                    question.difficulty === 'medium' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-red-100 text-red-800'
                  }`}>
                    {question.difficulty}
                  </span>
                  <span className="px-3 py-1 bg-purple-100 text-purple-800 text-sm font-medium rounded-full">
                    {question.subject}
                  </span>
                  <span className="text-sm text-gray-600 ml-auto">
                    {selectedLanguage === 'hi' ? question.topic_hi : question.topic_en}
                  </span>
                </div>
              </div>

              {/* Question Body */}
              <div className="p-6">
                {/* Question Text */}
                <div className="mb-8">
                  <p className="text-xl text-gray-800 leading-relaxed font-medium">
                    {selectedLanguage === 'hi' ? question.question.hi : question.question.en}
                  </p>
                </div>

                {/* Options */}
                <div className="space-y-4 mb-8">
                  {question.options_hi.map((option, optIndex) => (
                    <div
                      key={optIndex}
                      className="flex items-start p-4 rounded-lg border border-gray-200 hover:border-blue-400 hover:bg-blue-50 transition-all duration-200 group"
                    >
                      <span className="mr-4 mt-1 flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-blue-100 text-blue-700 font-bold group-hover:bg-blue-200">
                        {String.fromCharCode(65 + optIndex)}
                      </span>
                      <span className="text-gray-700 text-lg">
                        {selectedLanguage === 'hi' ? option : question.options_en[optIndex]}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Answer Section */}
                {showAnswerKey && (
                  <div className="mt-6 pt-6 border-t border-gray-200">
                    <div className="inline-flex items-center px-6 py-3 bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 text-green-800 rounded-xl">
                      <svg className="w-6 h-6 mr-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <div>
                        <span className="font-bold">
                          {selectedLanguage === 'hi' ? 'सही उत्तर: ' : 'Correct Answer: '}
                        </span>
                        <span className="ml-2 text-lg">
                          {selectedLanguage === 'hi' ? question.correct_answer_hi : question.correct_answer_en}
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* No Results */}
        {filteredQuestions.length === 0 && (
          <div className="text-center py-16">
            <div className="text-gray-400 mb-4">
              <svg className="w-16 h-16 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">No questions found</h3>
            <p className="text-gray-500">Try changing your filters to see more questions</p>
          </div>
        )}
      </div>
    </div>
  );
}