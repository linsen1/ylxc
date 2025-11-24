import React, { useState } from 'react';
import { ChevronDown, ChevronRight, CheckCircle, X, ExternalLink } from 'lucide-react';
import { MODULES } from '../constants';
import { KnowledgePoint, ModuleType } from '../types';

export const KnowledgeBase: React.FC = () => {
  const [activeModule, setActiveModule] = useState<ModuleType>(ModuleType.POLITICS);
  const [openTopics, setOpenTopics] = useState<Record<string, boolean>>({});
  const [selectedPoint, setSelectedPoint] = useState<KnowledgePoint | null>(null);

  const toggleTopic = (title: string) => {
    setOpenTopics(prev => ({ ...prev, [title]: !prev[title] }));
  };

  const currentModule = MODULES.find(m => m.id === activeModule) || MODULES[0];

  return (
    <div className="py-16 bg-slate-50" id="knowledge">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h2 className="text-3xl font-bold text-slate-900">知识点深度解析</h2>
          <p className="mt-2 text-slate-600">点击知识点查看详细解析、例题及易错点</p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Modules */}
          <div className="lg:w-1/4">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 overflow-hidden sticky top-24">
              {MODULES.map((m) => (
                <button
                  key={m.id}
                  onClick={() => setActiveModule(m.id)}
                  className={`w-full text-left px-5 py-4 flex items-center justify-between border-b border-slate-100 last:border-0 transition-colors ${
                    activeModule === m.id 
                      ? 'bg-brand-50 text-brand-700 font-bold border-l-4 border-l-brand-600' 
                      : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>{m.name}</span>
                  {activeModule === m.id && <ChevronRight size={18} />}
                </button>
              ))}
            </div>
          </div>

          {/* Main Content Area */}
          <div className="lg:w-3/4">
            <div className="bg-white rounded-xl shadow-sm border border-slate-200 p-6 min-h-[400px]">
              <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-100">
                <div>
                  <h3 className="text-2xl font-bold text-slate-900">{currentModule.name}</h3>
                  <p className="text-slate-500 text-sm mt-1">{currentModule.examData}</p>
                </div>
                <div className="text-brand-600 bg-brand-50 px-3 py-1 rounded-full text-sm font-medium">
                  共 {currentModule.topics.reduce((acc, t) => acc + t.points.length, 0)} 个核心考点
                </div>
              </div>

              {/* Accordion Topics */}
              <div className="space-y-4">
                {currentModule.topics.map((topic, idx) => (
                  <div key={idx} className="border border-slate-200 rounded-lg overflow-hidden">
                    <button 
                      onClick={() => toggleTopic(topic.title)}
                      className="w-full flex items-center justify-between px-5 py-3 bg-slate-50 hover:bg-slate-100 transition-colors"
                    >
                      <span className="font-semibold text-slate-800">{topic.title}</span>
                      {openTopics[topic.title] ? <ChevronDown size={20} className="text-slate-500"/> : <ChevronRight size={20} className="text-slate-500"/>}
                    </button>
                    
                    {/* Knowledge Points List */}
                    {openTopics[topic.title] && (
                      <div className="bg-white p-2">
                        {topic.points.map((point) => (
                          <div 
                            key={point.id}
                            onClick={() => setSelectedPoint(point)}
                            className="flex items-center p-3 hover:bg-brand-50 rounded-md cursor-pointer group transition-colors"
                          >
                            <div className="w-2 h-2 rounded-full bg-slate-300 group-hover:bg-brand-500 mr-3"></div>
                            <span className="text-slate-700 group-hover:text-brand-700 flex-1">{point.title}</span>
                            <span className="text-xs text-brand-500 border border-brand-200 px-2 py-0.5 rounded opacity-0 group-hover:opacity-100">
                              查看详情
                            </span>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Detail Modal */}
      {selectedPoint && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl animate-fade-in">
            <div className="sticky top-0 bg-white px-6 py-4 border-b border-slate-100 flex justify-between items-center">
              <h3 className="text-xl font-bold text-slate-900">{selectedPoint.title}</h3>
              <button onClick={() => setSelectedPoint(null)} className="p-1 hover:bg-slate-100 rounded-full">
                <X size={24} className="text-slate-500" />
              </button>
            </div>
            
            <div className="p-6 space-y-6">
              <div className="prose prose-blue max-w-none">
                <div className="bg-blue-50 p-4 rounded-lg border-l-4 border-blue-500">
                  <h4 className="text-blue-900 font-bold mb-1 text-sm">知识点精讲</h4>
                  <p className="text-blue-800 text-sm leading-relaxed">{selectedPoint.content}</p>
                </div>

                <div className="mt-6">
                  <h4 className="font-bold text-slate-900 mb-2 flex items-center">
                    <CheckCircle size={18} className="text-green-500 mr-2" /> 典型例题
                  </h4>
                  <div className="bg-slate-50 p-4 rounded-lg border border-slate-200">
                    <p className="text-slate-800 font-medium mb-3">{selectedPoint.exampleQuestion}</p>
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-bold text-brand-600">答案:</span>
                      <span className="font-mono bg-white px-2 border rounded">{selectedPoint.exampleAnswer}</span>
                    </div>
                    <p className="text-slate-600 text-sm">
                      <span className="font-semibold">解析:</span> {selectedPoint.exampleAnalysis}
                    </p>
                  </div>
                </div>

                {selectedPoint.commonMistakes.length > 0 && (
                  <div className="mt-6">
                    <h4 className="font-bold text-red-600 mb-2 text-sm uppercase tracking-wide">易错警示</h4>
                    <ul className="list-disc pl-5 space-y-1 text-slate-600 text-sm">
                      {selectedPoint.commonMistakes.map((mistake, i) => (
                        <li key={i}>{mistake}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Modal Ad */}
              <div className="mt-8 pt-6 border-t border-slate-100">
                 <div className="bg-gradient-to-r from-slate-900 to-slate-800 rounded-lg p-4 flex items-center justify-between text-white">
                    <div>
                       <div className="font-bold">想看更多 "{selectedPoint.title}" 专项练习？</div>
                       <div className="text-xs text-slate-400">优路专项刷题营，针对性突破</div>
                    </div>
                    <button onClick={() => { setSelectedPoint(null); document.getElementById('courses')?.scrollIntoView({behavior:'smooth'}); }} className="bg-accent-500 hover:bg-accent-600 text-white text-sm px-4 py-2 rounded font-medium flex items-center">
                       去练习 <ExternalLink size={14} className="ml-1"/>
                    </button>
                 </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};