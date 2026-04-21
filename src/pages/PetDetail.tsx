import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Pet } from '../data/pets';
import { api } from '../services/api';

export function PetDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const [pet, setPet] = useState<Pet | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!id) return;
    api.getPet(id)
      .then(data => setPet(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <span className="material-symbols-outlined text-5xl text-primary animate-spin">progress_activity</span>
      </div>
    );
  }

  if (error || !pet) {
    return (
      <div className="pt-24 text-center">
        <p className="text-on-surface-variant">{error || '未找到该宠物'}</p>
        <button onClick={() => navigate(-1)} className="mt-4 text-primary underline">返回</button>
      </div>
    );
  }

  return (
    <div className="bg-surface min-h-screen text-on-surface pb-32">
      {/* Transactional Top Bar */}
      <header className="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl shadow-[0_12px_32px_rgba(26,28,26,0.06)]">
        <div className="flex justify-between items-center px-4 md:px-6 py-4 max-w-7xl mx-auto">
          <button onClick={() => navigate(-1)} className="text-on-surface/60 hover:text-primary transition-colors active:scale-95 duration-200">
            <span className="material-symbols-outlined">arrow_back</span>
          </button>
          <div className="text-2xl font-bold text-primary font-headline tracking-tight">
            PetAdopt
          </div>
          <button className="text-on-surface/60 hover:text-primary transition-colors active:scale-95 duration-200">
            <span className="material-symbols-outlined">share</span>
          </button>
        </div>
      </header>

      <main className="pt-20 md:pt-24 max-w-3xl mx-auto px-4 sm:px-6">
        {/* Pet Hero Image */}
        <section className="mt-4 mb-8 relative rounded-[2rem] overflow-hidden shadow-[0_12px_32px_rgba(26,28,26,0.06)] bg-surface-container-low h-[500px] md:h-[614px]">
          <img src={pet.imageUrl} alt={pet.name} className="w-full h-full object-cover" />
          <div className="absolute top-6 left-6 bg-secondary-container text-on-secondary-container px-4 py-2 rounded-full font-label font-bold text-sm flex items-center gap-2 backdrop-blur-md bg-opacity-90">
            <span className="material-symbols-outlined text-[18px] icon-fill">check_circle</span>
            可领养
          </div>
        </section>

        {/* Pet Basic Info */}
        <section className="mb-10">
          <div className="flex justify-between items-end mb-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-headline font-extrabold text-on-surface mb-2">{pet.name}</h1>
              <p className="text-on-surface-variant font-body text-lg">寻找永远的家</p>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-surface-container-low rounded-[1.5rem] p-5 flex flex-col items-center justify-center text-center">
              <span className="material-symbols-outlined text-primary mb-2 text-3xl">pets</span>
              <span className="text-on-surface-variant font-label text-sm mb-1">品种</span>
              <span className="font-body font-bold text-on-surface">{pet.breed}</span>
            </div>
            <div className="bg-surface-container-low rounded-[1.5rem] p-5 flex flex-col items-center justify-center text-center">
              <span className="material-symbols-outlined text-primary mb-2 text-3xl">cake</span>
              <span className="text-on-surface-variant font-label text-sm mb-1">年龄</span>
              <span className="font-body font-bold text-on-surface">{pet.age}</span>
            </div>
            <div className="bg-surface-container-low rounded-[1.5rem] p-5 flex flex-col items-center justify-center text-center">
              <span className="material-symbols-outlined text-primary mb-2 text-3xl">{pet.gender === '公' ? 'male' : 'female'}</span>
              <span className="text-on-surface-variant font-label text-sm mb-1">性别</span>
              <span className="font-body font-bold text-on-surface">{pet.gender}</span>
            </div>
            <div className="bg-surface-container-low rounded-[1.5rem] p-5 flex flex-col items-center justify-center text-center">
              <span className="material-symbols-outlined text-primary mb-2 text-3xl">health_and_safety</span>
              <span className="text-on-surface-variant font-label text-sm mb-1">健康状况</span>
              <span className="font-body font-bold text-on-surface">{pet.health}</span>
            </div>
          </div>
        </section>

        {/* Pet Story / Description */}
        <section className="mb-12">
          <h2 className="text-2xl font-headline font-bold text-on-surface mb-6 flex items-center gap-3">
            <span className="material-symbols-outlined text-primary icon-fill">auto_stories</span>
            关于 {pet.name} 的故事
          </h2>
          <div className="bg-surface-container-lowest rounded-[2rem] p-6 md:p-8 shadow-[0_12px_32px_rgba(26,28,26,0.03)] text-on-surface-variant font-body leading-relaxed text-lg space-y-4 whitespace-pre-wrap">
            <p>{pet.story}</p>
            <div className="flex flex-wrap gap-3 mt-6 pt-4 border-t border-surface-container">
              {pet.tags.map((tag, i) => (
                <div key={i} className="bg-surface-container-high px-4 py-2 rounded-full font-label text-sm text-on-surface">{tag}</div>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* Fixed Bottom CTA */}
      <div className="fixed bottom-0 left-0 w-full bg-surface/90 backdrop-blur-xl pb-8 pt-4 px-6 z-50">
        <div className="max-w-3xl mx-auto flex justify-center">
          <button
            onClick={() => navigate(`/apply/${pet.id}`)}
            className="w-full md:w-2/3 bg-gradient-to-r from-primary to-primary-container text-on-primary font-headline font-bold text-xl py-5 rounded-full shadow-[0_12px_32px_rgba(26,28,26,0.1)] hover:-translate-y-1 hover:shadow-[0_16px_40px_rgba(26,28,26,0.15)] transition-all active:scale-95 duration-200 flex justify-center items-center gap-2"
          >
            <span className="material-symbols-outlined icon-fill">favorite</span>
            我要领养
          </button>
        </div>
      </div>
    </div>
  );
}
