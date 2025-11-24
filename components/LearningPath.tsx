import React, { useState } from 'react';
import { LEARNING_PATHS } from '../constants';
import { Calendar, CheckSquare } from 'lucide-react';

export const LearningPath: React.FC = () => {
  const [activePlan, setActivePlan] = useState<'30days' | '60days'>('30days');

  return (
    <div className="py-16 bg-slate-50" id="path">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900">科学备考规划</h2>
          <p className="mt-2 text-slate-600">不走弯路，根据你的备考周期选择最佳路径</p>
        </div>

        <div className="flex justify-center mb-10">
          <div className="bg-white p-1 rounded-full border border-slate-200 inline-flex shadow-sm">
            <button 
              onClick={() => setActivePlan('30days')}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activePlan === '30days' ? 'bg-brand-600 text-white shadow' : 'text-slate-600 hover:text-brand-600'}`}
            >
              30天冲刺版
            </button>
            <button 
              onClick={() => setActivePlan('60days')}
              className={`px-6 py-2 rounded-full text-sm font-bold transition-all ${activePlan === '60days' ? 'bg-brand-600 text-white shadow' : 'text-slate-600 hover:text-brand-600'}`}
            >
              60天稳固版
            </button>
          </div>
        </div>

        <div className="relative">
           {/* Timeline Line */}
           <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-slate-200"></div>

           <div className="space-y-8">
             {LEARNING_PATHS[activePlan].map((item, idx) => (
               <div key={idx} className="relative flex items-start pl-16 group">
                 {/* Timeline Dot */}
                 <div className="absolute left-4 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-brand-500 bg-white group-hover:bg-brand-500 transition-colors z-10 mt-1.5"></div>
                 
                 <div className="flex-1 bg-white p-5 rounded-lg border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
                   <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-2">
                     <span className="text-brand-600 font-bold text-sm bg-brand-50 px-2 py-1 rounded inline-block w-fit mb-2 sm:mb-0">
                       <Calendar size={12} className="inline mr-1"/> 第 {item.day} 天
                     </span>
                     <span className="text-slate-400 text-xs">模块：{item.moduleName}</span>
                   </div>
                   <h4 className="text-lg font-bold text-slate-800 flex items-center">
                      <CheckSquare className="w-5 h-5 text-slate-400 mr-2" />
                      {item.task}
                   </h4>
                   <div className="mt-4 pt-4 border-t border-slate-100 flex justify-end">
                      <button className="text-sm text-brand-600 font-medium hover:underline">
                        去学习今日任务 &rarr;
                      </button>
                   </div>
                 </div>
               </div>
             ))}
             
             {/* More Indication */}
             <div className="relative flex items-start pl-16">
                 <div className="absolute left-4 -translate-x-1/2 w-4 h-4 rounded-full border-2 border-slate-300 bg-white z-10"></div>
                 <div className="text-slate-400 italic text-sm py-1">解锁完整计划，请领取备考资料包...</div>
             </div>
           </div>
        </div>
      </div>
    </div>
  );
};