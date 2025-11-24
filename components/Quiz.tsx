import React, { useState } from 'react';
import { ArrowRight, RotateCcw, Award } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../constants';
import { ModuleType } from '../types';

enum QuizState {
  START,
  DOING,
  RESULT
}

export const Quiz: React.FC = () => {
  const [quizState, setQuizState] = useState<QuizState>(QuizState.START);
  const [currentQIndex, setCurrentQIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({}); // qId -> optionIndex
  const [showFeedback, setShowFeedback] = useState(false);
  
  // Shuffle logic could go here, for now taking first 5
  const questions = QUIZ_QUESTIONS.slice(0, 5);
  const currentQ = questions[currentQIndex];

  const handleStart = () => {
    setQuizState(QuizState.DOING);
    setCurrentQIndex(0);
    setAnswers({});
    setShowFeedback(false);
  };

  const handleAnswer = (optionIndex: number) => {
    if (showFeedback) return;
    setAnswers(prev => ({ ...prev, [currentQ.id]: optionIndex }));
    setShowFeedback(true);
  };

  const nextQuestion = () => {
    if (currentQIndex < questions.length - 1) {
      setCurrentQIndex(prev => prev + 1);
      setShowFeedback(false);
    } else {
      setQuizState(QuizState.RESULT);
    }
  };

  const calculateScore = () => {
    let correct = 0;
    questions.forEach(q => {
      if (answers[q.id] === q.correctIndex) correct++;
    });
    return correct;
  };

  return (
    <div className="py-16 bg-white" id="quiz">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
           <span className="text-brand-600 font-bold tracking-wide uppercase text-sm">实战演练</span>
           <h2 className="text-3xl font-bold text-slate-900 mt-2">行测真题小测</h2>
        </div>

        <div className="bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden min-h-[400px] flex flex-col">
          
          {/* Start Screen */}
          {quizState === QuizState.START && (
            <div className="flex-1 flex flex-col items-center justify-center p-8 text-center bg-gradient-to-b from-white to-slate-50">
              <div className="w-20 h-20 bg-brand-100 text-brand-600 rounded-full flex items-center justify-center mb-6">
                <Award size={40} />
              </div>
              <h3 className="text-2xl font-bold text-slate-900 mb-2">准备好了吗？</h3>
              <p className="text-slate-600 mb-8 max-w-md">
                随机抽取5道高频真题，测试你的行测基础水平。完成后生成专属能力分析报告。
              </p>
              <button 
                onClick={handleStart}
                className="px-8 py-3 bg-brand-600 text-white rounded-full font-bold text-lg hover:bg-brand-700 shadow-lg hover:shadow-xl transition-all"
              >
                开始测试
              </button>
            </div>
          )}

          {/* Question Screen */}
          {quizState === QuizState.DOING && (
             <div className="flex-1 p-6 sm:p-10 flex flex-col">
               <div className="flex justify-between text-sm text-slate-500 mb-6 font-medium">
                 <span>题目 {currentQIndex + 1} / {questions.length}</span>
                 <span>{currentQ.moduleId === ModuleType.POLITICS ? '政治' : 
                        currentQ.moduleId === ModuleType.COMMON ? '常识' :
                        currentQ.moduleId === ModuleType.SPEECH ? '言语' :
                        currentQ.moduleId === ModuleType.QUANTITY ? '数量' :
                        currentQ.moduleId === ModuleType.LOGIC ? '判断' : '资料'}
                 </span>
               </div>
               
               <h3 className="text-xl sm:text-2xl font-bold text-slate-900 mb-8 leading-relaxed">
                 {currentQ.stem}
               </h3>

               <div className="space-y-3 mb-8">
                 {currentQ.options.map((opt, idx) => {
                   let btnClass = "w-full text-left p-4 rounded-lg border-2 transition-all ";
                   const isSelected = answers[currentQ.id] === idx;
                   const isCorrect = idx === currentQ.correctIndex;
                   
                   if (showFeedback) {
                     if (isCorrect) btnClass += "border-green-500 bg-green-50 text-green-700 font-bold";
                     else if (isSelected) btnClass += "border-red-500 bg-red-50 text-red-700";
                     else btnClass += "border-slate-100 text-slate-400 opacity-60";
                   } else {
                     btnClass += "border-slate-200 hover:border-brand-500 hover:bg-brand-50 text-slate-700";
                   }

                   return (
                     <button 
                       key={idx} 
                       onClick={() => handleAnswer(idx)}
                       disabled={showFeedback}
                       className={btnClass}
                     >
                       <span className="mr-2 font-bold">{String.fromCharCode(65 + idx)}.</span> {opt}
                     </button>
                   );
                 })}
               </div>

               {showFeedback && (
                 <div className="mt-auto animate-fade-in">
                   <div className="bg-slate-50 p-4 rounded-lg mb-4 text-sm text-slate-700">
                     <span className="font-bold">解析：</span> {currentQ.analysis}
                   </div>
                   <button 
                     onClick={nextQuestion}
                     className="w-full py-3 bg-brand-600 text-white rounded-lg font-bold hover:bg-brand-700 flex items-center justify-center"
                   >
                     {currentQIndex === questions.length - 1 ? '查看结果' : '下一题'} <ArrowRight className="ml-2 w-4 h-4"/>
                   </button>
                 </div>
               )}
             </div>
          )}

          {/* Result Screen */}
          {quizState === QuizState.RESULT && (
            <div className="flex-1 p-8 text-center flex flex-col items-center justify-center bg-white">
               <div className="mb-4">
                 <div className="text-5xl font-extrabold text-brand-600 mb-2">{calculateScore()} <span className="text-2xl text-slate-400">/ 5</span></div>
                 <p className="text-slate-600 font-medium">
                   {calculateScore() === 5 ? '大神！基础非常扎实' : calculateScore() >= 3 ? '不错！继续保持' : '基础较弱，建议系统学习'}
                 </p>
               </div>

               {/* Result Ad Logic */}
               <div className="w-full max-w-sm bg-orange-50 border border-orange-200 rounded-xl p-5 mb-8">
                 <h4 className="text-orange-800 font-bold mb-1">
                   {calculateScore() < 3 ? '推荐：系统基础强化' : '推荐：高分冲刺技巧'}
                 </h4>
                 <p className="text-xs text-orange-600 mb-3">根据您的测试结果智能推荐</p>
                 <button onClick={() => document.getElementById('courses')?.scrollIntoView({behavior:'smooth'})} className="w-full py-2 bg-orange-500 text-white rounded font-bold text-sm hover:bg-orange-600">
                   查看推荐课程
                 </button>
               </div>

               <button onClick={handleStart} className="flex items-center text-slate-500 hover:text-brand-600">
                 <RotateCcw className="w-4 h-4 mr-1"/> 再测一次
               </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};