// import React, { useState } from 'react';
// import { FileText, BookOpen, Settings, Loader2, Download, Copy, Check, Users, Plus, Trash2 } from 'lucide-react';

// export default function ExamPaperGenerator() {
//   const [formData, setFormData] = useState({
//     courseName: '',
//     courseCode: '',
//     instructorName: '',
//     semester: '',
//     courseDescription: '',
//     modules: '',
//     includeMCQs: true,
//     mcqCount: 20,
//     includeShortQuestions: true,
//     shortQCount: 5,
//     includeLongQuestions: true,
//     longQCount: 2,
//     totalMarks: '',
//     examDuration: '3',
//     includeEasy: true,
//     includeMedium: true,
//     includeHard: true,
//     includeAnswerKey: false,
//     numberOfPapers: 1
//   });

//   const [apiKey, setApiKey] = useState('');
//   const [generatedPapers, setGeneratedPapers] = useState([]);
//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState('');
//   const [copied, setCopied] = useState(false);
//   const [batchProgress, setBatchProgress] = useState({ current: 0, total: 0 });

//   const handleInputChange = (e) => {
//     const { name, value, type, checked } = e.target;
//     setFormData(prev => ({
//       ...prev,
//       [name]: type === 'checkbox' ? checked : value
//     }));
//   };

//   const calculateTotalMarks = () => {
//     if (formData.totalMarks) return formData.totalMarks;
    
//     let total = 0;
//     if (formData.includeMCQs) total += parseInt(formData.mcqCount);
//     if (formData.includeShortQuestions) total += parseInt(formData.shortQCount) * 5;
//     if (formData.includeLongQuestions) total += parseInt(formData.longQCount) * 10;
    
//     return total;
//   };

//   const generatePrompt = (paperNumber, totalPapers) => {
//     const difficultyLevels = [];
//     if (formData.includeEasy) difficultyLevels.push('easy');
//     if (formData.includeMedium) difficultyLevels.push('medium');
//     if (formData.includeHard) difficultyLevels.push('hard');

//     const totalMarks = calculateTotalMarks();

//     let prompt = `Create a professional university exam paper (Paper ${paperNumber} of ${totalPapers}) with the following specifications:

// **COURSE INFORMATION:**
// - Course Title: ${formData.courseName}
// - Course Code: ${formData.courseCode}
// - Instructor: ${formData.instructorName}
// - Semester: ${formData.semester || 'Not Specified'}
// - Course Description: ${formData.courseDescription || 'N/A'}
// - Course Modules/Topics: ${formData.modules || 'General topics'}

// **EXAM STRUCTURE:**\n`;

//     // Add sections based on what's included
//     if (formData.includeMCQs) {
//       prompt += `
// Section A: Multiple Choice Questions (MCQs)
// - Total Questions: ${formData.mcqCount}
// - Marks per question: 1 mark
// - Total marks for this section: ${formData.mcqCount}
// - Difficulty distribution: ${difficultyLevels.join(', ')} levels
// - Each MCQ should have 4 options (A, B, C, D)
// ${formData.includeAnswerKey ? '- Mark the correct answer with an asterisk (*)' : '- Do not mark correct answers'}\n`;
//     }

//     if (formData.includeShortQuestions) {
//       prompt += `
// Section B: Short Questions
// - Total Questions: ${formData.shortQCount}
// - Marks per question: 5 marks
// - Total marks for this section: ${parseInt(formData.shortQCount) * 5}
// - Require brief explanations (3-5 sentences or 50-100 words)
// - Medium to hard difficulty\n`;
//     }

//     if (formData.includeLongQuestions) {
//       prompt += `
// Section C: Long Questions
// - Total Questions: ${formData.longQCount}
// - Marks per question: 10 marks
// - Total marks for this section: ${parseInt(formData.longQCount) * 10}
// - Require detailed answers with examples, diagrams descriptions, and thorough explanations
// - Hard difficulty level\n`;
//     }

//     prompt += `
// **PAPER FORMAT REQUIREMENTS:**
// - Start with a professional header including:
//   * University/Institution name placeholder
//   * Course Name and Code
//   * Instructor Name
//   * Semester
//   * Total Marks: ${totalMarks}
//   * Time Allowed: ${formData.examDuration} hours
//   * Date: ____________
//   * Paper Number: ${paperNumber} of ${totalPapers}
// - Include fields for:
//   * Student Name: ___________________________
//   * Student ID/Roll No: ______________________
// - Add general instructions section
// - Clearly separate sections with headers
// - Number all questions sequentially within each section
// - Ensure questions cover all mentioned modules/topics
// - Make questions challenging, relevant, and test understanding not just memorization
// - Use proper academic language and formatting
// - Ensure this paper is unique and different from other papers in the set`;

//     if (formData.includeAnswerKey) {
//       prompt += `\n\n**ANSWER KEY:**
// At the end of the paper, include a separate answer key section with:
// - Correct answers for all MCQs
// - Brief answer guidelines for short questions
// - Detailed answer outlines for long questions`;
//     }

//     prompt += `\n\nGenerate the complete, professional exam paper now.`;

//     return prompt;
//   };

//   const generateExamPapers = async () => {
//     if (!apiKey.trim()) {
//       setError('Please enter your OpenAI API key');
//       return;
//     }

//     if (!formData.courseName || !formData.courseCode || !formData.instructorName) {
//       setError('Please fill in all required fields (Course Name, Code, and Instructor)');
//       return;
//     }

//     // Check if at least one question type is selected
//     if (!formData.includeMCQs && !formData.includeShortQuestions && !formData.includeLongQuestions) {
//       setError('Please select at least one question type (MCQs, Short Questions, or Long Questions)');
//       return;
//     }

//     const difficultyCount = [formData.includeEasy, formData.includeMedium, formData.includeHard].filter(Boolean).length;
//     if (difficultyCount === 0) {
//       setError('Please select at least one difficulty level');
//       return;
//     }

//     setLoading(true);
//     setError('');
//     setGeneratedPapers([]);
//     setBatchProgress({ current: 0, total: formData.numberOfPapers });

//     try {
//       const papers = [];
      
//       for (let i = 0; i < formData.numberOfPapers; i++) {
//         setBatchProgress({ current: i + 1, total: formData.numberOfPapers });
        
//         const response = await fetch('https://api.openai.com/v1/chat/completions', {
//           method: 'POST',
//           headers: {
//             'Content-Type': 'application/json',
//             'Authorization': `Bearer ${apiKey}`
//           },
//           body: JSON.stringify({
//             model: 'gpt-4o-mini',
//             messages: [
//               {
//                 role: 'system',
//                 content: 'You are an experienced university professor and exam specialist who creates comprehensive, well-structured, and academically rigorous exam papers. You ensure proper formatting, clear instructions, and questions that test deep understanding. Each paper should be unique while maintaining the same difficulty level.'
//               },
//               {
//                 role: 'user',
//                 content: generatePrompt(i + 1, formData.numberOfPapers)
//               }
//             ],
//             temperature: 0.8, // Higher temperature for more variety between papers
//             max_tokens: 4000
//           })
//         });

//         if (!response.ok) {
//           const errorData = await response.json();
//           throw new Error(errorData.error?.message || `API Error: ${response.status} ${response.statusText}`);
//         }

//         const data = await response.json();
        
//         papers.push({
//           id: i + 1,
//           content: data.choices[0].message.content,
//           timestamp: new Date().toISOString(),
//           courseCode: formData.courseCode
//         });

//         // Add delay between requests to avoid rate limiting
//         if (i < formData.numberOfPapers - 1) {
//           await new Promise(resolve => setTimeout(resolve, 1000));
//         }
//       }

//       setGeneratedPapers(papers);
//     } catch (err) {
//       setError(err.message || 'An error occurred while generating the exam papers. Please check your API key and try again.');
//     } finally {
//       setLoading(false);
//       setBatchProgress({ current: 0, total: 0 });
//     }
//   };

//   const downloadPaper = (paper) => {
//     const blob = new Blob([paper.content], { type: 'text/plain' });
//     const url = URL.createObjectURL(blob);
//     const a = document.createElement('a');
//     a.href = url;
//     a.download = `${paper.courseCode || 'Exam'}_Paper_${paper.id}_${new Date().toISOString().split('T')[0]}.txt`;
//     document.body.appendChild(a);
//     a.click();
//     document.body.removeChild(a);
//     URL.revokeObjectURL(url);
//   };

//   const downloadAllPapers = () => {
//     generatedPapers.forEach(paper => {
//       downloadPaper(paper);
//     });
//   };

//   const copyToClipboard = async (paperContent) => {
//     try {
//       await navigator.clipboard.writeText(paperContent);
//       setCopied(true);
//       setTimeout(() => setCopied(false), 2000);
//     } catch (err) {
//       console.error('Failed to copy:', err);
//     }
//   };

//   const deletePaper = (paperId) => {
//     setGeneratedPapers(prev => prev.filter(paper => paper.id !== paperId));
//   };

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 p-4 sm:p-6">
//       <div className="max-w-6xl mx-auto">
//         {/* Header */}
//         <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 mb-6">
//           <div className="flex items-center gap-3 mb-2">
//             <div className="bg-indigo-100 p-2 rounded-lg">
//               <FileText className="w-8 h-8 text-indigo-600" />
//             </div>
//             <div>
//               <h1 className="text-2xl sm:text-3xl font-bold text-gray-800">AI Exam Paper Generator</h1>
//               <p className="text-sm text-gray-600">Create multiple unique exam papers in seconds</p>
//             </div>
//           </div>
//         </div>

//         {/* Main Form */}
//         <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8 mb-6">
//           {/* API Key Input */}
//           <div className="mb-8 p-4 bg-amber-50 border-l-4 border-amber-400 rounded-lg">
//             <label className="block text-sm font-semibold text-gray-800 mb-2">
//                OpenAI API Key (Required)
//             </label>
//             <input
//               type="password"
//               value={apiKey}
//               onChange={(e) => setApiKey(e.target.value)}
//               placeholder="sk-proj-..."
//               className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent outline-none transition"
//             />
//             <p className="text-xs text-gray-600 mt-2">
//               Your API key is only used for this session and is never stored. Get your key from <a href="https://platform.openai.com/api-keys" target="_blank" rel="noopener noreferrer" className="text-indigo-600 hover:underline">OpenAI Platform</a>.
//             </p>
//           </div>

//           {/* Course Information */}
//           <div className="mb-8">
//             <div className="flex items-center gap-2 mb-4">
//               <BookOpen className="w-5 h-5 text-indigo-600" />
//               <h2 className="text-xl font-semibold text-gray-800">Course Information</h2>
//             </div>
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Course Name <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   name="courseName"
//                   value={formData.courseName}
//                   onChange={handleInputChange}
//                   placeholder="e.g., Operating Systems"
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Course Code <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   name="courseCode"
//                   value={formData.courseCode}
//                   onChange={handleInputChange}
//                   placeholder="e.g., CS-304"
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Instructor Name <span className="text-red-500">*</span>
//                 </label>
//                 <input
//                   type="text"
//                   name="instructorName"
//                   value={formData.instructorName}
//                   onChange={handleInputChange}
//                   placeholder="e.g., Dr. Sarah Johnson"
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
//                 />
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Semester
//                 </label>
//                 <input
//                   type="text"
//                   name="semester"
//                   value={formData.semester}
//                   onChange={handleInputChange}
//                   placeholder="e.g., Spring 2025"
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
//                 />
//               </div>
//             </div>

//             <div className="mt-4">
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Course Description
//               </label>
//               <textarea
//                 name="courseDescription"
//                 value={formData.courseDescription}
//                 onChange={handleInputChange}
//                 placeholder="Brief description of the course objectives and content..."
//                 rows="3"
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition resize-none"
//               />
//             </div>

//             <div className="mt-4">
//               <label className="block text-sm font-medium text-gray-700 mb-2">
//                 Course Modules/Topics (comma-separated)
//               </label>
//               <textarea
//                 name="modules"
//                 value={formData.modules}
//                 onChange={handleInputChange}
//                 placeholder="e.g., Process Management, Memory Management, File Systems, CPU Scheduling, Deadlocks"
//                 rows="3"
//                 className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition resize-none"
//               />
//             </div>
//           </div>

//           {/* Paper Generation Settings */}
//           <div className="mb-8">
//             <div className="flex items-center gap-2 mb-4">
//               <Users className="w-5 h-5 text-indigo-600" />
//               <h2 className="text-xl font-semibold text-gray-800">Paper Generation</h2>
//             </div>
            
//             <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Number of Different Papers
//                 </label>
//                 <input
//                   type="number"
//                   name="numberOfPapers"
//                   value={formData.numberOfPapers}
//                   onChange={handleInputChange}
//                   min="1"
//                   max="20"
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
//                 />
//                 <p className="text-xs text-gray-600 mt-1">
//                   Create multiple unique papers for the same course
//                 </p>
//               </div>
//               <div>
//                 <label className="block text-sm font-medium text-gray-700 mb-2">
//                   Exam Duration (hours)
//                 </label>
//                 <input
//                   type="number"
//                   name="examDuration"
//                   value={formData.examDuration}
//                   onChange={handleInputChange}
//                   min="1"
//                   max="6"
//                   step="0.5"
//                   className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 outline-none transition"
//                 />
//               </div>
//             </div>
//           </div>

//           {/* Question Type Settings */}
//           <div className="mb-8">
//             <div className="flex items-center gap-2 mb-4">
//               <Settings className="w-5 h-5 text-indigo-600" />
//               <h2 className="text-xl font-semibold text-gray-800">Question Types</h2>
//             </div>

//             <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
//               {/* MCQs Section */}
//               <div className="border border-gray-200 rounded-lg p-4">
//                 <label className="flex items-center gap-2 cursor-pointer mb-3">
//                   <input
//                     type="checkbox"
//                     name="includeMCQs"
//                     checked={formData.includeMCQs}
//                     onChange={handleInputChange}
//                     className="w-4 h-4 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500"
//                   />
//                   <span className="text-sm font-medium text-gray-700">Include MCQs</span>
//                 </label>
//                 {formData.includeMCQs && (
//                   <div>
//                     <label className="block text-sm text-gray-600 mb-2">
//                       Number of MCQs
//                     </label>
//                     <input
//                       type="number"
//                       name="mcqCount"
//                       value={formData.mcqCount}
//                       onChange={handleInputChange}
//                       min="1"
//                       max="50"
//                       className="w-full px-3 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
//                     />
//                   </div>
//                 )}
//               </div>

//               {/* Short Questions Section */}
//               <div className="border border-gray-200 rounded-lg p-4">
//                 <label className="flex items-center gap-2 cursor-pointer mb-3">
//                   <input
//                     type="checkbox"
//                     name="includeShortQuestions"
//                     checked={formData.includeShortQuestions}
//                     onChange={handleInputChange}
//                     className="w-4 h-4 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500"
//                   />
//                   <span className="text-sm font-medium text-gray-700">Include Short Questions</span>
//                 </label>
//                 {formData.includeShortQuestions && (
//                   <div>
//                     <label className="block text-sm text-gray-600 mb-2">
//                       Number of Short Questions
//                     </label>
//                     <input
//                       type="number"
//                       name="shortQCount"
//                       value={formData.shortQCount}
//                       onChange={handleInputChange}
//                       min="1"
//                       max="20"
//                       className="w-full px-3 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
//                     />
//                   </div>
//                 )}
//               </div>

//               {/* Long Questions Section */}
//               <div className="border border-gray-200 rounded-lg p-4">
//                 <label className="flex items-center gap-2 cursor-pointer mb-3">
//                   <input
//                     type="checkbox"
//                     name="includeLongQuestions"
//                     checked={formData.includeLongQuestions}
//                     onChange={handleInputChange}
//                     className="w-4 h-4 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500"
//                   />
//                   <span className="text-sm font-medium text-gray-700">Include Long Questions</span>
//                 </label>
//                 {formData.includeLongQuestions && (
//                   <div>
//                     <label className="block text-sm text-gray-600 mb-2">
//                       Number of Long Questions
//                     </label>
//                     <input
//                       type="number"
//                       name="longQCount"
//                       value={formData.longQCount}
//                       onChange={handleInputChange}
//                       min="1"
//                       max="10"
//                       className="w-full px-3 py-1 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500"
//                     />
//                   </div>
//                 )}
//               </div>
//             </div>

//             <div className="p-4 bg-blue-50 rounded-lg">
//               <p className="text-sm text-gray-700">
//                 <span className="font-semibold">Estimated Total Marks per Paper:</span> {calculateTotalMarks()} marks
//               </p>
//             </div>
//           </div>

//           {/* Difficulty & Options */}
//           <div className="mb-8">
//             <label className="block text-sm font-medium text-gray-700 mb-3">
//               Difficulty Levels to Include
//             </label>
//             <div className="flex flex-wrap gap-4 mb-4">
//               <label className="flex items-center gap-2 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   name="includeEasy"
//                   checked={formData.includeEasy}
//                   onChange={handleInputChange}
//                   className="w-4 h-4 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500"
//                 />
//                 <span className="text-sm text-gray-700 font-medium">Easy</span>
//               </label>
//               <label className="flex items-center gap-2 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   name="includeMedium"
//                   checked={formData.includeMedium}
//                   onChange={handleInputChange}
//                   className="w-4 h-4 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500"
//                 />
//                 <span className="text-sm text-gray-700 font-medium">Medium</span>
//               </label>
//               <label className="flex items-center gap-2 cursor-pointer">
//                 <input
//                   type="checkbox"
//                   name="includeHard"
//                   checked={formData.includeHard}
//                   onChange={handleInputChange}
//                   className="w-4 h-4 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500"
//                 />
//                 <span className="text-sm text-gray-700 font-medium">Hard</span>
//               </label>
//             </div>

//             <label className="flex items-center gap-2 cursor-pointer">
//               <input
//                 type="checkbox"
//                 name="includeAnswerKey"
//                 checked={formData.includeAnswerKey}
//                 onChange={handleInputChange}
//                 className="w-4 h-4 text-indigo-600 rounded focus:ring-2 focus:ring-indigo-500"
//               />
//               <span className="text-sm text-gray-700 font-medium">Include Answer Key</span>
//             </label>
//           </div>

//           {/* Error Message */}
//           {error && (
//             <div className="mb-6 p-4 bg-red-50 border-l-4 border-red-500 rounded-lg">
//               <p className="text-sm text-red-700 font-medium">{error}</p>
//             </div>
//           )}

//           {/* Generate Button */}
//           <button
//             onClick={generateExamPapers}
//             disabled={loading}
//             className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transition-all disabled:from-gray-400 disabled:to-gray-400 disabled:cursor-not-allowed flex items-center justify-center gap-2 shadow-lg hover:shadow-xl"
//           >
//             {loading ? (
//               <>
//                 <Loader2 className="w-5 h-5 animate-spin" />
//                 Generating Papers... ({batchProgress.current}/{batchProgress.total})
//               </>
//             ) : (
//               <>
//                 <Plus className="w-5 h-5" />
//                 Generate {formData.numberOfPapers} Paper{formData.numberOfPapers > 1 ? 's' : ''}
//               </>
//             )}
//           </button>
//         </div>

//         {/* Generated Papers Display */}
//         {generatedPapers.length > 0 && (
//           <div className="bg-white rounded-xl shadow-lg p-6 sm:p-8">
//             <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
//               <h2 className="text-2xl font-bold text-gray-800">
//                 Generated Exam Papers ({generatedPapers.length})
//               </h2>
//               <div className="flex gap-2">
//                 <button
//                   onClick={downloadAllPapers}
//                   className="flex items-center gap-2 bg-green-600 text-white py-2 px-4 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
//                 >
//                   <Download className="w-4 h-4" />
//                   Download All
//                 </button>
//               </div>
//             </div>

//             <div className="space-y-6">
//               {generatedPapers.map((paper) => (
//                 <div key={paper.id} className="border border-gray-200 rounded-lg p-6">
//                   <div className="flex items-center justify-between mb-4">
//                     <h3 className="text-lg font-semibold text-gray-800">
//                       Paper {paper.id} - {formData.courseCode}
//                     </h3>
//                     <div className="flex gap-2">
//                       <button
//                         onClick={() => copyToClipboard(paper.content)}
//                         className="flex items-center gap-2 bg-blue-600 text-white py-1 px-3 rounded-lg hover:bg-blue-700 transition-colors text-sm font-medium"
//                       >
//                         {copied ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
//                         {copied ? 'Copied!' : 'Copy'}
//                       </button>
//                       <button
//                         onClick={() => downloadPaper(paper)}
//                         className="flex items-center gap-2 bg-green-600 text-white py-1 px-3 rounded-lg hover:bg-green-700 transition-colors text-sm font-medium"
//                       >
//                         <Download className="w-3 h-3" />
//                         Download
//                       </button>
//                       <button
//                         onClick={() => deletePaper(paper.id)}
//                         className="flex items-center gap-2 bg-red-600 text-white py-1 px-3 rounded-lg hover:bg-red-700 transition-colors text-sm font-medium"
//                       >
//                         <Trash2 className="w-3 h-3" />
//                         Remove
//                       </button>
//                     </div>
//                   </div>
//                   <div className="bg-gray-50 rounded-lg border border-gray-200 p-4 overflow-x-auto">
//                     <pre className="whitespace-pre-wrap font-sans text-sm text-gray-800 leading-relaxed max-h-96 overflow-y-auto">
//                       {paper.content}
//                     </pre>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}
//       </div>
//     </div>
//   );
// } 