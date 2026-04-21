import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../services/api';

export function PostPet() {
  const navigate = useNavigate();
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [formData, setFormData] = useState({
    name: '',
    type: '狗',
    breed: '',
    age: '',
    gender: '公',
    location: '',
    health: '已免疫/绝育',
    story: '',
    imageUrl: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&q=80',
    tags: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const newPet = await api.createPet({
        ...formData,
        tags: formData.tags.split(',').map(t => t.trim()).filter(Boolean)
      });
      navigate(`/pet/${newPet.id}`);
    } catch (err: any) {
      setError(err.message || '发布失败，请稍后重试');
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-surface text-on-surface min-h-screen pb-24 md:pb-8 pt-24 font-body">
      <main className="max-w-3xl mx-auto px-4 md:px-8 py-8">
        <div className="mb-12 text-center md:text-left">
          <h1 className="text-4xl md:text-5xl font-headline font-bold text-on-surface mb-4 tracking-tight">发布待领养宠物</h1>
          <p className="text-lg text-on-surface-variant max-w-xl font-body">请填写您要送养的宠物信息，这会自动为其生成专属的领养申请主页。</p>
        </div>

        {error && (
          <div className="mb-6 bg-error-container text-on-error-container px-6 py-4 rounded-xl flex items-center gap-3">
            <span className="material-symbols-outlined">error</span>
            <span>{error}</span>
          </div>
        )}

        <div className="bg-surface-container-lowest rounded-[2rem] p-6 md:p-10 shadow-[0_12px_32px_rgba(26,28,26,0.06)] relative">
          <form className="space-y-6" onSubmit={handleSubmit}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-on-surface font-label">宠物昵称</label>
                <input required type="text" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="w-full bg-surface-container border-0 rounded-xl px-4 py-4 text-on-surface focus:ring-2 focus:ring-primary outline-none" placeholder="例如：小白" />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-on-surface font-label">种类</label>
                <select value={formData.type} onChange={e => setFormData({...formData, type: e.target.value})} className="w-full bg-surface-container border-0 rounded-xl px-4 py-4 text-on-surface focus:ring-2 focus:ring-primary outline-none">
                  <option value="狗">狗</option>
                  <option value="猫">猫</option>
                  <option value="小动物">小动物</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-on-surface font-label">品种</label>
                <input required type="text" value={formData.breed} onChange={e => setFormData({...formData, breed: e.target.value})} className="w-full bg-surface-container border-0 rounded-xl px-4 py-4 text-on-surface focus:ring-2 focus:ring-primary outline-none" placeholder="例如：金毛" />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-on-surface font-label">年龄</label>
                <input required type="text" value={formData.age} onChange={e => setFormData({...formData, age: e.target.value})} className="w-full bg-surface-container border-0 rounded-xl px-4 py-4 text-on-surface focus:ring-2 focus:ring-primary outline-none" placeholder="例如：2岁" />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-on-surface font-label">性别</label>
                <select value={formData.gender} onChange={e => setFormData({...formData, gender: e.target.value})} className="w-full bg-surface-container border-0 rounded-xl px-4 py-4 text-on-surface focus:ring-2 focus:ring-primary outline-none">
                  <option value="公">公</option>
                  <option value="母">母</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-on-surface font-label">所在城市/区域</label>
                <input required type="text" value={formData.location} onChange={e => setFormData({...formData, location: e.target.value})} className="w-full bg-surface-container border-0 rounded-xl px-4 py-4 text-on-surface focus:ring-2 focus:ring-primary outline-none" placeholder="例如：上海市徐汇区" />
              </div>
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-on-surface font-label">健康状态</label>
                <select value={formData.health} onChange={e => setFormData({...formData, health: e.target.value})} className="w-full bg-surface-container border-0 rounded-xl px-4 py-4 text-on-surface focus:ring-2 focus:ring-primary outline-none">
                  <option value="已免疫/绝育">已免疫/绝育</option>
                  <option value="已免疫">已免疫</option>
                  <option value="已绝育">已绝育</option>
                  <option value="未免疫/暂未绝育">未免疫/暂未绝育</option>
                </select>
              </div>
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-on-surface font-label">宠物照片 (URL)</label>
              <input required type="text" value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} className="w-full bg-surface-container border-0 rounded-xl px-4 py-4 text-on-surface focus:ring-2 focus:ring-primary outline-none" placeholder="输入图片链接" />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-on-surface font-label">标签 (用逗号分隔)</label>
              <input type="text" value={formData.tags} onChange={e => setFormData({...formData, tags: e.target.value})} className="w-full bg-surface-container border-0 rounded-xl px-4 py-4 text-on-surface focus:ring-2 focus:ring-primary outline-none" placeholder="亲人, 活泼, 安静" />
            </div>

            <div className="space-y-2">
              <label className="block text-sm font-semibold text-on-surface font-label">宠物故事/描述</label>
              <textarea required rows={4} value={formData.story} onChange={e => setFormData({...formData, story: e.target.value})} className="w-full bg-surface-container border-0 rounded-xl px-4 py-4 text-on-surface focus:ring-2 focus:ring-primary outline-none resize-none" placeholder="描述一下它的性格、习惯和过往经历..."></textarea>
            </div>

            <div className="pt-8 flex justify-end gap-4 relative">
              <button type="button" onClick={() => navigate(-1)} className="px-8 py-4 rounded-full text-primary hover:bg-surface-container transition-colors font-label font-bold text-sm" disabled={submitting}>取消</button>
              <button
                type="submit"
                disabled={submitting}
                className="px-8 py-4 rounded-full bg-gradient-to-r from-primary to-primary-container text-on-primary hover:-translate-y-0.5 shadow-sm transition-all active:scale-95 duration-200 font-label font-bold text-sm flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {submitting ? (
                  <>
                    <span className="material-symbols-outlined animate-spin text-[18px]">progress_activity</span>
                    发布中...
                  </>
                ) : (
                  <>
                    发布并生成申请表
                    <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>send</span>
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
