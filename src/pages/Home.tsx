import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Pet } from '../data/pets';
import { api } from '../services/api';

export function Home() {
  const [pets, setPets] = useState<Pet[]>([]);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    // Load pets from API
    api.getPets()
      .then(data => setPets(data))
      .catch(err => setError(err.message))
      .finally(() => setLoading(false));

    // Favorites remain in localStorage (client-side preference)
    const storedFavs = localStorage.getItem('favorites');
    if (storedFavs) {
      setFavorites(JSON.parse(storedFavs));
    }
  }, []);

  const toggleFavorite = (e: React.MouseEvent, petId: string) => {
    e.preventDefault();
    e.stopPropagation();
    setFavorites(prev => {
      const newFavs = prev.includes(petId)
        ? prev.filter(id => id !== petId)
        : [...prev, petId];
      localStorage.setItem('favorites', JSON.stringify(newFavs));
      return newFavs;
    });
  };

  return (
    <main className="max-w-7xl mx-auto px-4 md:px-6 py-8 pb-32 md:pb-8 pt-24 md:pt-28">
      {/* Category Section */}
      <section className="mb-12">
        <h2 className="text-2xl md:text-3xl font-headline font-bold mb-6 text-on-surface">按类别浏览</h2>
        <div className="flex space-x-4 overflow-x-auto pb-4 snap-x no-scrollbar">
          <Link to="#" className="flex-none snap-start flex flex-col items-center justify-center bg-surface-container-low rounded-xl p-6 w-28 hover:bg-surface-container-high transition-colors group">
            <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-4xl text-primary icon-fill">pets</span>
            </div>
            <span className="font-medium text-sm text-on-surface">狗</span>
          </Link>
          <Link to="#" className="flex-none snap-start flex flex-col items-center justify-center bg-surface-container-low rounded-xl p-6 w-28 hover:bg-surface-container-high transition-colors group">
            <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <span className="text-4xl">🐱</span>
            </div>
            <span className="font-medium text-sm text-on-surface">猫</span>
          </Link>
          <Link to="#" className="flex-none snap-start flex flex-col items-center justify-center bg-surface-container-low rounded-xl p-6 w-28 hover:bg-surface-container-high transition-colors group">
            <div className="w-16 h-16 bg-surface rounded-full flex items-center justify-center mb-3 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-4xl text-primary icon-fill">eco</span>
            </div>
            <span className="font-medium text-sm text-on-surface">小动物</span>
          </Link>
        </div>
      </section>

      {/* Pet List Section */}
      <section>
        <h2 className="text-2xl md:text-3xl font-headline font-bold mb-6 text-on-surface">最新待领养</h2>

        {loading && (
          <div className="flex justify-center py-16">
            <span className="material-symbols-outlined text-5xl text-primary animate-spin">progress_activity</span>
          </div>
        )}

        {error && (
          <div className="text-center py-16 bg-error-container rounded-2xl text-on-error-container">
            <span className="material-symbols-outlined text-4xl mb-2 block">error</span>
            <p>加载失败：{error}</p>
          </div>
        )}

        {!loading && !error && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pets.map(pet => (
              <Link key={pet.id} to={`/pet/${pet.id}`} className="block bg-surface-container-low rounded-t-[3rem] rounded-b-xl overflow-hidden hover:bg-surface-container-high transition-all hover:shadow-[0_12px_32px_rgba(26,28,26,0.06)] group relative">
                <div className="aspect-[4/3] w-full overflow-hidden relative">
                  <img src={pet.imageUrl} alt={pet.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <button
                  onClick={(e) => toggleFavorite(e, pet.id)}
                  className={`absolute top-4 right-4 bg-surface/80 backdrop-blur-sm p-2 rounded-full transition-all duration-300 z-10 hover:scale-110 shadow-sm ${favorites.includes(pet.id) ? 'text-error opacity-100' : 'text-on-surface-variant opacity-0 flex group-hover:opacity-100'}`}
                >
                  <span className={`material-symbols-outlined ${favorites.includes(pet.id) ? 'icon-fill' : ''}`}>favorite</span>
                </button>
                <div className="p-5">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-xl font-headline font-bold text-on-surface">{pet.name}</h3>
                    <span className="bg-secondary-container text-on-secondary-container text-xs font-bold px-2 py-1 rounded-full">待领养</span>
                  </div>
                  <div className="flex flex-col space-y-1 text-on-surface-variant text-sm font-body">
                    <div className="flex items-center">
                      <span className="material-symbols-outlined text-sm mr-1">schedule</span>
                      <span>{pet.age} · {pet.breed}</span>
                    </div>
                    <div className="flex items-center">
                      <span className="material-symbols-outlined text-sm mr-1">location_on</span>
                      <span>{pet.location}</span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
