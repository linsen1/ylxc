import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const NAV_ITEMS = [
  { label: '行测总览', id: 'hero' },
  { label: '六大模块', id: 'modules' },
  { label: '知识库', id: 'knowledge' },
  { label: '真题小测', id: 'quiz' },
  { label: '学习路径', id: 'path' },
  { label: '资料领取', id: 'lead' },
];

export const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      setIsOpen(false);
    }
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white shadow-md py-2' : 'bg-white/90 backdrop-blur-md py-4'}`}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center">
          <div className="flex items-center cursor-pointer" onClick={() => scrollTo('hero')}>
            <span className="text-2xl font-bold text-brand-600">优路公考</span>
            <span className="ml-2 text-sm text-slate-500 hidden sm:block">行测知识库专题</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex space-x-8">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="text-slate-600 hover:text-brand-600 font-medium transition-colors"
              >
                {item.label}
              </button>
            ))}
            <button
               onClick={() => scrollTo('courses')}
               className="bg-accent-500 text-white px-4 py-1.5 rounded-full hover:bg-accent-600 transition-colors font-medium text-sm"
            >
              课程专区
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 p-2">
              {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 absolute w-full shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="block w-full text-left px-3 py-3 text-base font-medium text-slate-700 hover:text-brand-600 hover:bg-brand-50 rounded-md"
              >
                {item.label}
              </button>
            ))}
             <button
                onClick={() => scrollTo('courses')}
                className="block w-full text-left px-3 py-3 text-base font-bold text-accent-600 hover:bg-accent-50 rounded-md"
              >
                课程专区
              </button>
          </div>
        </div>
      )}
    </nav>
  );
};