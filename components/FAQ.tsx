import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQS = [
  { q: "行测应该怎么开始学？", a: "建议先了解六大模块考情，从自己最擅长的模块入手建立信心，再攻克数量关系等难点。前期重质量，后期重速度。" },
  { q: "小白适合报什么课程？", a: "建议先选择99元的全科通关班，对整体考试流程和知识体系有个全面认知，再根据薄弱项选择39元的专项刷题营。" },
  { q: "行测题量大怎么做时间管理？", a: "遵循“舍九取一”原则，对于数量关系等耗时长的题目，如果1分钟没思路果断跳过。常识和言语要快准狠。" },
  { q: "资料领取后怎么使用？", a: "PDF资料支持打印，建议每天早读背诵常识和公式，利用碎片时间查看思维导图。" }
];

export const FAQ: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="bg-slate-50 py-16 border-t border-slate-200">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-2xl font-bold text-center text-slate-900 mb-8">常见备考疑问</h2>
        
        <div className="space-y-4">
          {FAQS.map((item, idx) => (
            <div key={idx} className="bg-white rounded-lg border border-slate-200 overflow-hidden">
              <button 
                className="w-full flex items-center justify-between p-4 text-left focus:outline-none"
                onClick={() => setOpenIndex(openIndex === idx ? null : idx)}
              >
                <span className="font-semibold text-slate-800">{item.q}</span>
                {openIndex === idx ? <Minus size={20} className="text-brand-500"/> : <Plus size={20} className="text-slate-400"/>}
              </button>
              {openIndex === idx && (
                <div className="px-4 pb-4 text-slate-600 text-sm leading-relaxed border-t border-slate-50 pt-3">
                  {item.a}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="mt-16 text-center border-t border-slate-200 pt-8">
           <p className="text-slate-400 text-sm">© 2025 优路公考 版权所有</p>
           <p className="text-slate-400 text-xs mt-2">京ICP备XXXXXXXX号-1 | 课程内容仅供参考</p>
        </div>
      </div>
    </div>
  );
};