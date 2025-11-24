import React, { useState } from 'react';
import { Download, CheckCircle } from 'lucide-react';

export const LeadForm: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    examType: 'guokao'
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    // Simulate API call
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1500);
  };

  return (
    <div className="py-16 bg-brand-900" id="lead">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-2 gap-12 items-center">
          
          <div className="text-white mb-10 lg:mb-0">
             <h2 className="text-3xl font-bold mb-4">限时领取《行测必背100题》PDF</h2>
             <p className="text-blue-200 mb-8 text-lg">
               优路教研团队精心整理，覆盖2024-2025最新考点。内含：
             </p>
             <ul className="space-y-4">
               {['近3年高频真题精选', '行测六大模块思维导图', '易混淆成语辨析表', '数学运算秒杀公式集'].map((item, i) => (
                 <li key={i} className="flex items-center">
                   <CheckCircle className="text-accent-500 mr-3 w-6 h-6" />
                   <span className="text-lg">{item}</span>
                 </li>
               ))}
             </ul>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-2xl">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="text-center mb-6">
                  <h3 className="text-xl font-bold text-slate-900">免费下载资料</h3>
                  <p className="text-slate-500 text-sm">填写信息，系统自动发送至手机</p>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">您的姓名</label>
                  <input 
                    required
                    type="text" 
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                    placeholder="请输入姓名"
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">手机号码</label>
                  <input 
                    required
                    type="tel" 
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all"
                    placeholder="用于接收资料链接"
                    pattern="[0-9]{11}"
                    value={formData.phone}
                    onChange={e => setFormData({...formData, phone: e.target.value})}
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">备考方向</label>
                  <select 
                    className="w-full px-4 py-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-brand-500 focus:border-brand-500 outline-none transition-all bg-white"
                    value={formData.examType}
                    onChange={e => setFormData({...formData, examType: e.target.value})}
                  >
                    <option value="guokao">国家公务员考试</option>
                    <option value="shengkao">省公务员考试</option>
                    <option value="shiye">事业单位招聘</option>
                  </select>
                </div>

                <button 
                  type="submit" 
                  disabled={loading}
                  className={`w-full py-4 rounded-lg font-bold text-lg text-white shadow-lg transition-all ${loading ? 'bg-slate-400 cursor-not-allowed' : 'bg-accent-500 hover:bg-accent-600 hover:shadow-xl'}`}
                >
                  {loading ? '提交中...' : '立即免费领取'}
                </button>
                
                <p className="text-xs text-center text-slate-400 mt-4">
                  * 您的信息将严格保密，仅用于资料发送
                </p>
              </form>
            ) : (
              <div className="text-center py-10">
                <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Download size={40} />
                </div>
                <h3 className="text-2xl font-bold text-slate-900 mb-2">提交成功！</h3>
                <p className="text-slate-600 mb-8">
                  资料下载链接已发送至您的手机，请注意查收短信。<br/>
                  您也可以点击下方按钮直接下载。
                </p>
                <button className="px-8 py-3 bg-brand-600 text-white rounded-lg font-bold hover:bg-brand-700">
                  直接下载 PDF
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
};