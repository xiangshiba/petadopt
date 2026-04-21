import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { api } from '../services/api';

export function AdoptionApply() {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    applicant_name: '',
    applicant_phone: '',
    applicant_email: '',
    housing: '',
    experience: '无养宠经验',
    message: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!id) return;
    setSubmitting(true);
    setError(null);
    try {
      await api.submitApplication({
        pet_id: id,
        ...formData
      });
      navigate('/profile');
    } catch (err: any) {
      setError(err.message || '提交失败，请稍后重试');
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen pb-24 md:pb-8 pt-24 font-body">
      <header className="bg-surface/80 backdrop-blur-xl fixed top-0 w-full z-50 shadow-[0_12px_32px_rgba(26,28,26,0.06)]">
        <div className="flex justify-between items-center px-4 md:px-6 py-4 max-w-7xl mx-auto">
          <div className="flex items-center gap-4">
            <button onClick={() => navigate(-1)} className="p-2 rounded-full hover:bg-surface-container-low transition-colors text-on-surface">
              <span className="material-symbols-outlined">arrow_back</span>
            </button>
            <div className="text-2xl font-bold text-primary font-headline tracking-tight">PetAdopt</div>
          </div>
          <div className="flex items-center gap-4 text-on-surface">
            <button className="p-2 rounded-full hover:bg-surface-container-low transition-colors active:scale-95 duration-200">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD8Jo2MXwBZmFnf8jtaqLDHp5J09HS5cq6OgqRZ0OKOWgiYadijczwEsQaGKO377da3DNpfPNbDVdVW_2r1k3unxTxpKEFys7D4pkWxrmUMqe0qLhwrAopG8R2XMgFtD389Gix6b1kIUh9VrizLgY3nTdrppuH3KzhrbltOyt3ufFIf3FXrse5OKjp-m4TGba8AIaNyXIpMsy3AJ-UzUpy_CdU7kIuMt4qfxZeOFzFEDJnw0zkUAOtUPl4NtuZEoS3PU_s2R7XS" alt="User profile" className="w-10 h-10 rounded-full object-cover border-2 border-surface-container-lowest shadow-sm"/>
          </div>
        </div>
      </header>

      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8">
        <div className="mb-12 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-on-surface mb-4 tracking-tight">领养申请</h1>
          <p className="text-lg text-on-surface-variant max-w-xl font-body">感谢您愿意给毛孩子们一个温暖的家。请花几分钟填写以下信息，帮助我们为您匹配最适合的宠物伙伴。</p>
        </div>

        {error && (
          <div className="mb-6 bg-error-container text-on-error-container px-6 py-4 rounded-xl flex items-center gap-3">
            <span className="material-symbols-outlined">error</span>
            <span>{error}</span>
          </div>
        )}

        <div className="bg-surface-container-lowest rounded-[2rem] p-6 md:p-10 shadow-[0_12px_32px_rgba(26,28,26,0.06)] relative overflow-hidden">
          {/* Progress Indicator */}
          <div className="flex items-center justify-between mb-12 relative px-4">
            <div className="absolute left-0 top-4 w-full h-1 bg-surface-container rounded-full z-0"></div>
            <div className="absolute left-0 top-4 w-1/3 h-1 bg-gradient-to-r from-primary to-primary-container rounded-full z-0"></div>
            
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center font-bold text-sm shadow-sm ring-4 ring-surface-container-lowest">1</div>
              <span className="text-xs font-semibold text-primary mt-3">个人信息</span>
            </div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-bold text-sm ring-4 ring-surface-container-lowest">2</div>
              <span className="text-xs font-medium text-on-surface-variant mt-3">家庭环境</span>
            </div>
            <div className="relative z-10 flex flex-col items-center">
              <div className="w-9 h-9 rounded-full bg-surface-container-high text-on-surface-variant flex items-center justify-center font-bold text-sm ring-4 ring-surface-container-lowest">3</div>
              <span className="text-xs font-medium text-on-surface-variant mt-3">养宠经验</span>
            </div>
          </div>

          <form className="space-y-8" onSubmit={handleSubmit}>
            <div className="space-y-6">
              <h2 className="text-2xl font-headline font-bold text-on-surface mb-8">1. 基本信息</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label htmlFor="fullName" className="block text-sm font-semibold text-on-surface font-label">真实姓名</label>
                  <input
                    type="text"
                    id="fullName"
                    placeholder="请输入您的姓名"
                    value={formData.applicant_name}
                    onChange={e => setFormData({...formData, applicant_name: e.target.value})}
                    className="w-full bg-surface-container border-0 rounded-xl px-4 py-4 text-on-surface focus:ring-2 focus:ring-primary focus:bg-surface transition-colors font-body outline-none"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label htmlFor="phone" className="block text-sm font-semibold text-on-surface font-label">联系电话</label>
                  <input
                    type="tel"
                    id="phone"
                    placeholder="您的手机号码"
                    value={formData.applicant_phone}
                    onChange={e => setFormData({...formData, applicant_phone: e.target.value})}
                    className="w-full bg-surface-container border-0 rounded-xl px-4 py-4 text-on-surface focus:ring-2 focus:ring-primary focus:bg-surface transition-colors font-body outline-none"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label htmlFor="email" className="block text-sm font-semibold text-on-surface font-label">电子邮箱</label>
                <input
                  type="email"
                  id="email"
                  placeholder="example@email.com"
                  value={formData.applicant_email}
                  onChange={e => setFormData({...formData, applicant_email: e.target.value})}
                  className="w-full bg-surface-container border-0 rounded-xl px-4 py-4 text-on-surface focus:ring-2 focus:ring-primary focus:bg-surface transition-colors font-body outline-none"
                  required
                />
              </div>
              
              <div className="space-y-2 pt-2">
                <label htmlFor="address" className="block text-sm font-semibold text-on-surface font-label">居住地址 (精确到小区)</label>
                <input
                  type="text"
                  id="address"
                  placeholder="例如：北京市朝阳区阳光小区"
                  value={formData.housing}
                  onChange={e => setFormData({...formData, housing: e.target.value})}
                  className="w-full bg-surface-container border-0 rounded-xl px-4 py-4 text-on-surface focus:ring-2 focus:ring-primary focus:bg-surface transition-colors font-body outline-none"
                  required
                />
              </div>
              
              <div className="space-y-3 pt-2">
                <label className="block text-sm font-semibold text-on-surface font-label mb-2">养宠经验</label>
                <div className="flex flex-wrap gap-3">
                  {['无养宠经验', '养过猫/狗', '现在有宠物', '专业经验'].map(opt => (
                    <label key={opt} className="cursor-pointer">
                      <input
                        type="radio"
                        name="experience"
                        className="peer sr-only"
                        value={opt}
                        checked={formData.experience === opt}
                        onChange={() => setFormData({...formData, experience: opt})}
                      />
                      <span className="inline-block px-6 py-3 rounded-full bg-surface-container text-on-surface-variant font-medium text-sm peer-checked:bg-secondary-container peer-checked:text-on-secondary-container transition-colors font-label">{opt}</span>
                    </label>
                  ))}
                </div>
              </div>

              <div className="space-y-2 pt-2">
                <label htmlFor="message" className="block text-sm font-semibold text-on-surface font-label">补充说明 (选填)</label>
                <textarea
                  id="message"
                  rows={3}
                  placeholder="请描述您的生活环境、为什么想领养这只宠物等..."
                  value={formData.message}
                  onChange={e => setFormData({...formData, message: e.target.value})}
                  className="w-full bg-surface-container border-0 rounded-xl px-4 py-4 text-on-surface focus:ring-2 focus:ring-primary focus:bg-surface transition-colors font-body outline-none resize-none"
                />
              </div>
            </div>

            <div className="pt-8 mt-8 flex justify-end gap-4 relative">
              <div className="absolute top-0 left-0 w-full h-px bg-surface-container"></div>
              <button type="button" onClick={() => navigate(-1)} className="px-8 py-4 rounded-full text-primary hover:bg-surface-container transition-colors font-label font-bold text-sm tracking-wide" disabled={submitting}>
                保存草稿
              </button>
              <button
                type="submit"
                disabled={submitting}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-primary to-primary-container text-on-primary hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(26,28,26,0.12)] transition-all active:scale-95 duration-200 font-label font-bold text-sm tracking-wide flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                    提交中...
                  </>
                ) : (
                  <>
                    提交申请
                    <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>arrow_forward</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
