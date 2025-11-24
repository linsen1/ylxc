import React from 'react';
import { COURSES } from '../constants';
import { ShoppingCart, Star } from 'lucide-react';

export const CourseSection: React.FC = () => {
  return (
    <div className="py-16 bg-white" id="courses">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-slate-900">优路精选·提分好课</h2>
          <p className="mt-4 text-slate-600">从入门到精通，满足不同阶段备考需求</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {COURSES.map((course, idx) => (
            <div key={course.id} className={`flex flex-col rounded-2xl border transition-all duration-300 hover:shadow-2xl overflow-hidden relative ${idx === 1 ? 'border-accent-200 shadow-xl scale-105 z-10' : 'border-slate-200 hover:-translate-y-2'}`}>
              
              {idx === 1 && (
                <div className="absolute top-0 inset-x-0 bg-accent-500 text-white text-xs font-bold text-center py-1 uppercase tracking-widest">
                  超值推荐 · 销量 TOP1
                </div>
              )}
              
              <div className={`p-6 ${idx === 1 ? 'pt-8' : ''}`}>
                <div className="flex justify-between items-start mb-4">
                  <div className="space-y-1">
                    {course.tags.map(tag => (
                      <span key={tag} className="inline-block bg-brand-50 text-brand-700 text-xs px-2 py-1 rounded mr-2 font-medium">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 mb-2">{course.name}</h3>
                <p className="text-slate-500 text-sm mb-6 h-10">{course.desc}</p>
                
                <div className="flex items-baseline mb-6">
                  <span className="text-3xl font-extrabold text-red-600">¥{course.price}</span>
                  <span className="ml-2 text-sm text-slate-400 line-through">¥{course.price * 5}</span>
                </div>

                <ul className="space-y-3 mb-8">
                   <li className="flex items-center text-sm text-slate-600"><Star size={14} className="text-yellow-400 mr-2" fill="currentColor"/> 资深讲师授课</li>
                   <li className="flex items-center text-sm text-slate-600"><Star size={14} className="text-yellow-400 mr-2" fill="currentColor"/> 配套电子讲义</li>
                   <li className="flex items-center text-sm text-slate-600"><Star size={14} className="text-yellow-400 mr-2" fill="currentColor"/> 手机/电脑多端学习</li>
                </ul>
                
                <button className={`w-full py-3 rounded-lg font-bold flex items-center justify-center transition-colors ${idx === 1 ? 'bg-accent-500 text-white hover:bg-accent-600' : 'bg-slate-900 text-white hover:bg-slate-800'}`}>
                  <ShoppingCart size={18} className="mr-2" /> 立即抢购
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};