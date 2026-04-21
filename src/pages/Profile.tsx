import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Pet } from '../data/pets';
import { api } from '../services/api';

export function Profile() {
  const [favoritePets, setFavoritePets] = useState<Pet[]>([]);
  const [applications, setApplications] = useState<any[]>([]);
  const [loadingFavs, setLoadingFavs] = useState(true);

  // Profile state (stays in localStorage as it's user-specific display data)
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: '林依晨',
    bio: '资深宠物爱好者，希望给流浪的毛孩子们一个温暖的家。目前正在准备迎接新成员。',
    location: '上海市',
    joinYear: '2023年'
  });

  useEffect(() => {
    // Load profile from localStorage
    const storedProfile = localStorage.getItem('userProfile');
    if (storedProfile) {
      setProfileData(JSON.parse(storedProfile));
    }

    // Load favorites: fetch all pets then filter by saved IDs
    const storedFavs = localStorage.getItem('favorites');
    const favIds: string[] = storedFavs ? JSON.parse(storedFavs) : [];

    if (favIds.length > 0) {
      api.getPets()
        .then(allPets => {
          setFavoritePets(allPets.filter(p => favIds.includes(p.id)));
        })
        .finally(() => setLoadingFavs(false));
    } else {
      setLoadingFavs(false);
    }

    // Load applications from API
    api.getApplications()
      .then(data => setApplications(data))
      .catch(() => {}); // silently ignore if fails
  }, []);

  const removeFavorite = (e: React.MouseEvent, petId: string) => {
    e.preventDefault();
    e.stopPropagation();
    const storedFavs = localStorage.getItem('favorites');
    if (storedFavs) {
      const favIds = JSON.parse(storedFavs).filter((id: string) => id !== petId);
      localStorage.setItem('favorites', JSON.stringify(favIds));
      setFavoritePets(prev => prev.filter(p => p.id !== petId));
    }
  };

  const handleSaveProfile = () => {
    localStorage.setItem('userProfile', JSON.stringify(profileData));
    setIsEditing(false);
  };

  return (
    <main className="max-w-3xl mx-auto px-4 py-8 space-y-12 pb-32 md:pb-12 pt-24 md:pt-28 font-body">
      {/* 1. 用户基本信息 */}
      <section className="bg-surface-container-lowest rounded-[2rem] p-6 md:p-8 flex flex-col md:flex-row items-center md:items-start gap-8 shadow-[0_12px_32px_rgba(26,28,26,0.06)] relative">
        
        {/* Mobile edit button */}
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="md:hidden absolute top-6 right-6 text-primary p-2 bg-surface-container-low rounded-full hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-[20px]">edit</span>
          </button>
        )}

        <div className="relative group shrink-0">
          <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuBuUw7xHAVu4y0tbqgjb4gewhm4Hvl3Ae6mwux1pgzAXbkNQZqLiznairOTqBEit0keROubwVlLLEGnM2a9jWa1GeG0Rf6Ym69ji_jHRuSDQJl3GpnbN4SCZzSvHN7dIyRGMFGHCG0zUqFuiZhOsqTSrKJaVVBnJcYjja50qfwrIf_2MZge_TMcOyK2Cu1rHNxcR2d4px3zaaFxa0piWUclFgVlGfpievDr5cKvjGw1ozIVpPj57JtXzOsKKKQPOAyBXn1tRcCY" alt="User profile" className="w-28 h-28 md:w-32 md:h-32 rounded-full object-cover border-4 border-surface shadow-sm" />
          <button className="absolute bottom-0 right-0 bg-primary text-on-primary p-2 rounded-full shadow-md hover:bg-primary-container transition-colors">
            <span className="material-symbols-outlined text-sm">photo_camera</span>
          </button>
        </div>

        <div className="flex-1 w-full flex flex-col items-center md:items-start text-center md:text-left">
          {isEditing ? (
            <div className="w-full max-w-md space-y-4">
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant font-label mb-1">名字</label>
                <input
                  type="text"
                  value={profileData.name}
                  onChange={e => setProfileData({...profileData, name: e.target.value})}
                  className="w-full text-xl md:text-2xl font-headline font-bold text-on-surface bg-surface-container border-0 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-primary transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant font-label mb-1">个人简介</label>
                <textarea
                  rows={3}
                  value={profileData.bio}
                  onChange={e => setProfileData({...profileData, bio: e.target.value})}
                  className="w-full text-on-surface-variant font-body bg-surface-container border-0 rounded-xl px-4 py-3 outline-none focus:ring-2 focus:ring-primary text-sm md:text-base resize-none transition-colors"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-on-surface-variant font-label mb-1">城市</label>
                <div className="flex items-center gap-2">
                  <span className="material-symbols-outlined text-on-surface-variant">location_on</span>
                  <input
                    type="text"
                    value={profileData.location}
                    onChange={e => setProfileData({...profileData, location: e.target.value})}
                    className="flex-1 bg-surface-container border-0 rounded-xl px-4 py-2 outline-none focus:ring-2 focus:ring-primary text-sm font-label transition-colors"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-3 pt-2">
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-5 py-2 rounded-full text-sm font-label text-on-surface bg-surface-container-high hover:bg-surface-dim transition-colors"
                >
                  取消
                </button>
                <button
                  onClick={handleSaveProfile}
                  className="px-5 py-2 rounded-full text-sm font-label text-on-primary bg-primary hover:bg-primary-container transition-colors shadow-sm"
                >
                  保存资料
                </button>
              </div>
            </div>
          ) : (
            <>
              <h1 className="text-2xl md:text-3xl font-headline font-bold text-on-surface mb-2">{profileData.name}</h1>
              <p className="text-on-surface-variant font-body mb-6 max-w-md text-sm md:text-base">{profileData.bio}</p>
              <div className="flex flex-wrap justify-center md:justify-start gap-3">
                <span className="bg-surface-container px-4 py-1.5 rounded-full text-xs md:text-sm font-label text-on-surface flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base">location_on</span> {profileData.location}
                </span>
                <span className="bg-surface-container px-4 py-1.5 rounded-full text-xs md:text-sm font-label text-on-surface flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-base">calendar_today</span> 加入于 {profileData.joinYear}
                </span>
              </div>
            </>
          )}
        </div>

        {/* Desktop edit button */}
        {!isEditing && (
          <button
            onClick={() => setIsEditing(true)}
            className="bg-surface-container-high hover:bg-surface-dim text-on-surface px-6 py-2.5 rounded-full font-label text-sm transition-colors hidden md:flex items-center gap-2"
          >
            <span className="material-symbols-outlined text-[18px]">edit</span>
            编辑资料
          </button>
        )}
      </section>

      {/* 2. 我的领养申请 */}
      <section>
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-headline font-bold text-on-surface">我的领养申请</h2>
          <span className="text-on-surface-variant font-label text-sm">共 {applications.length} 条</span>
        </div>
        <div className="space-y-4">
          {applications.length === 0 ? (
            <div className="text-center py-12 bg-surface-container-low rounded-[2rem] border-2 border-dashed border-surface-container-highest">
              <span className="material-symbols-outlined text-4xl text-on-surface-variant/50 mb-3 block">inbox</span>
              <p className="text-on-surface-variant font-body">暂无领养申请记录</p>
            </div>
          ) : (
            applications.map(app => (
              <div key={app.id} className="bg-surface-container-low rounded-xl p-6 hover:bg-surface-container-high transition-colors cursor-pointer group">
                <div className="flex items-center gap-6">
                  <div className="flex-1">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-headline font-bold text-lg text-on-surface group-hover:text-primary transition-colors">
                          申请领养宠物
                        </h3>
                        <p className="text-sm font-body text-on-surface-variant">
                          申请日期：{new Date(app.created_at).toLocaleDateString('zh-CN')}
                        </p>
                      </div>
                      <span className={`px-3 py-1 rounded-full text-xs font-bold font-label ${
                        app.status === 'approved'
                          ? 'bg-tertiary-container text-on-tertiary-container'
                          : app.status === 'rejected'
                          ? 'bg-error-container text-on-error-container'
                          : 'bg-secondary-container text-on-secondary-container'
                      }`}>
                        {app.status === 'approved' ? '已通过' : app.status === 'rejected' ? '已拒绝' : '审核中'}
                      </span>
                    </div>
                    <div className="mt-4">
                      <div className="flex justify-between text-xs font-label text-on-surface-variant mb-1">
                        <span>提交申请</span>
                        <span>家访安排</span>
                        <span>签署协议</span>
                        <span>带它回家</span>
                      </div>
                      <div className="w-full bg-surface-container-highest rounded-full h-2">
                        <div className="bg-primary h-2 rounded-full transition-all" style={{ width: app.status === 'approved' ? '100%' : '25%' }}></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>

      {/* 3. 我的收藏 */}
      <section>
        <div className="flex justify-between items-end mb-6">
          <h2 className="text-2xl font-headline font-bold text-on-surface">我的收藏</h2>
          <span className="text-on-surface-variant font-label text-sm">共 {favoritePets.length} 只宠物</span>
        </div>
        
        {loadingFavs ? (
          <div className="flex justify-center py-12">
            <span className="material-symbols-outlined text-4xl text-primary animate-spin">progress_activity</span>
          </div>
        ) : favoritePets.length === 0 ? (
          <div className="text-center py-16 bg-surface-container-low rounded-[2rem] border-2 border-dashed border-surface-container-highest">
            <span className="material-symbols-outlined text-4xl text-on-surface-variant/50 mb-3 block">heart_plus</span>
            <p className="text-on-surface-variant font-body mb-4">暂无收藏的宠物，快去首页看看吧</p>
            <Link to="/" className="inline-block bg-primary text-on-primary px-6 py-2 rounded-full font-label text-sm hover:shadow-md transition-all active:scale-95 duration-200">
              去首页寻找
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {favoritePets.map(pet => (
              <Link key={pet.id} to={`/pet/${pet.id}`} className="block bg-surface-container-lowest rounded-xl rounded-t-[3rem] overflow-hidden group cursor-pointer shadow-sm hover:-translate-y-1 hover:shadow-[0_12px_32px_rgba(26,28,26,0.08)] transition-all relative">
                <div className="relative h-48 overflow-hidden">
                  <img src={pet.imageUrl} alt={pet.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                </div>
                <button
                  onClick={(e) => removeFavorite(e, pet.id)}
                  className="absolute top-4 right-4 bg-surface-container-lowest/80 backdrop-blur-md p-2 rounded-full text-error hover:bg-surface-container-lowest transition-colors shadow-sm z-10 hover:scale-110"
                >
                  <span className="material-symbols-outlined icon-fill">favorite</span>
                </button>
                <div className="p-5">
                  <div className="flex justify-between items-center mb-2">
                    <h3 className="text-xl font-headline font-bold text-on-surface">{pet.name}</h3>
                    <span className="text-sm font-label text-on-surface-variant">{pet.age} · {pet.gender}</span>
                  </div>
                  <p className="text-on-surface-variant font-body text-sm line-clamp-2">{pet.story}</p>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
