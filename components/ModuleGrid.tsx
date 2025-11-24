import React from 'react';
import { BookOpen, Calculator, PieChart, Brain, Scale, MessageSquare, Zap } from 'lucide-react';
import { MODULES } from '../constants';
import { ModuleType } from '../types';

const ICON_MAP: Record<string, React.ReactNode> = {
  [ModuleType.POLITICS]: <Scale size={32} />,
  [ModuleType.COMMON]: <BookOpen size={32} />,
  [ModuleType.SPEECH]: <MessageSquare size={32} />,
  [ModuleType.QUANTITY]: <Calculator size={32} />,
  [ModuleType.LOGIC]: <Brain size={32} />,
  [ModuleType.DATA]: <PieChart size={32} />,
};

interface Props {
  onModuleClick: (moduleId: ModuleType) => void;
}

export const ModuleGrid: React.FC<Props> = ({ onModuleClick }) => {
  return (
    <div className="py-16 bg-white" id="modules">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">行测六大核心模块</h2>
          <p className="mt-4 text-slate-600">全覆盖知识体系，逐个击破薄弱环节</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {MODULES.map((module) => (
            <div 
              key={module.id}
              onClick={() => onModuleClick(module.id)}
              className="group relative bg-slate-50 rounded-xl p-6 border border-slate-100 hover:border-brand-300 hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer"
            >
              <div className="flex items-center justify-between mb-4">
                <div className="p-3 bg-white rounded-lg shadow-sm text-brand-600 group-hover:bg-brand-600 group-hover:text-white transition-colors">
                  {ICON_MAP[module.id]}
                </div>
                <span className="text-xs font-semibold text-slate-400 bg-slate-100 px-2 py-1 rounded">
                   {module.examData.split('，')[1] || '重点'}
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-900 mb-2">{module.name}</h3>
              <p className="text-slate-600 text-sm mb-4">{module.desc}</p>
              
              <div className="flex items-center text-brand-600 text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity">
                进入学习 <Zap size={16} className="ml-1" />
              </div>
            </div>
          ))}
        </div>

        {/* Ad Strip */}
        <div className="mt-12 bg-slate-900 rounded-xl p-6 sm:p-8 flex flex-col sm:flex-row items-center justify-between shadow-lg" onClick={() => document.getElementById('courses')?.scrollIntoView({behavior:'smooth'})}>
          <div className="mb-4 sm:mb-0">
             <h4 className="text-white text-xl font-bold">行测全科五合一刷题营</h4>
             <p className="text-slate-400 text-sm mt-1">覆盖1000+高频真题，名师视频解析</p>
          </div>
          <button className="px-6 py-2 bg-accent-500 text-white font-bold rounded-lg hover:bg-accent-600 transition-colors">
            仅需 ￥99 去抢购
          </button>
        </div>
      </div>
    </div>
  );
};