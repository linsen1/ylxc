import React from 'react';
import { ChevronRight, Award, Zap } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="pt-24 pb-12 bg-gradient-to-br from-brand-50 via-white to-blue-50" id="hero">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 lg:gap-8 items-center">
          
          <div className="mb-8 lg:mb-0">
            <div className="inline-flex items-center px-3 py-1 rounded-full bg-brand-100 text-brand-700 text-xs font-semibold uppercase tracking-wide mb-4">
              <Award className="w-4 h-4 mr-1" />
              2025 国考/省考备考必看
            </div>
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight mb-4">
              行测<span className="text-brand-600">百科级</span>知识库<br />
              <span className="text-2xl md:text-3xl font-medium text-slate-600 mt-2 block">结构化备考，一站式通关</span>
            </h1>
            <p className="mt-4 text-lg text-slate-600 max-w-xl">
              行测（行政职业能力测验）是公考必考科目。本专题为您拆解六大核心模块，提供权威考情、必背考点与真题演练。
            </p>
            
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button onClick={() => document.getElementById('knowledge')?.scrollIntoView({behavior:'smooth'})} className="flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-brand-600 hover:bg-brand-700 md:text-lg shadow-lg hover:shadow-xl transition-all">
                开始学习
                <ChevronRight className="ml-2 w-5 h-5" />
              </button>
              <button onClick={() => document.getElementById('lead')?.scrollIntoView({behavior:'smooth'})} className="flex items-center justify-center px-8 py-3 border border-brand-200 text-base font-medium rounded-md text-brand-700 bg-white hover:bg-brand-50 md:text-lg shadow-sm transition-all">
                领取必背100题
              </button>
            </div>

            <div className="mt-6 flex items-center space-x-4 text-sm text-slate-500">
               <span className="flex items-center"><Zap className="w-4 h-4 text-yellow-500 mr-1"/> 累计服务 50w+ 考生</span>
               <span className="w-1 h-1 bg-slate-300 rounded-full"></span>
               <span>内容持续更新 V1.0</span>
            </div>
          </div>

          <div className="relative">
             {/* Simple Illustration Simulation */}
             <div className="bg-white rounded-2xl shadow-xl p-6 border border-slate-100 relative z-10">
                <div className="space-y-4">
                   <div className="flex items-center justify-between p-4 bg-brand-50 rounded-lg">
                      <div className="font-bold text-brand-800">行政职业能力测验</div>
                      <div className="text-brand-600 font-mono">100%</div>
                   </div>
                   <div className="grid grid-cols-2 gap-3">
                      {['言语理解', '数量关系', '判断推理', '资料分析', '常识判断', '政治理论'].map((m) => (
                        <div key={m} className="p-3 bg-slate-50 rounded border border-slate-100 text-center text-slate-700 font-medium text-sm">
                           {m}
                        </div>
                      ))}
                   </div>
                </div>
                
                {/* Ad Space within Hero */}
                <div className="mt-6 bg-gradient-to-r from-accent-500 to-red-500 rounded-lg p-4 text-white shadow-lg transform hover:-translate-y-1 transition-transform cursor-pointer" onClick={() => document.getElementById('courses')?.scrollIntoView({behavior:'smooth'})}>
                   <div className="flex justify-between items-center">
                      <div>
                        <div className="font-bold text-lg">9.9元 技巧突击课</div>
                        <div className="text-xs text-white/90">限时特惠 · 3小时掌握秒杀技</div>
                      </div>
                      <div className="bg-white text-accent-600 px-3 py-1 rounded-full text-xs font-bold">
                        立即抢购
                      </div>
                   </div>
                </div>
             </div>
             
             {/* Decorative blob */}
             <div className="absolute -top-10 -right-10 w-64 h-64 bg-blue-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 z-0"></div>
             <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-purple-100 rounded-full mix-blend-multiply filter blur-3xl opacity-70 z-0"></div>
          </div>

        </div>
      </div>
    </div>
  );
};