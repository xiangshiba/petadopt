import { Link, useLocation } from 'react-router-dom';

export function Navigation() {
  const location = useLocation();

  // On PetDetail or Apply pages, we might want a different top bar (transactional)
  // Let's keep a standard main navigation for simplicity on Home and Profile, and special for others.
  const isSpecialPage = location.pathname.startsWith('/pet/') || location.pathname.startsWith('/apply/');

  if (isSpecialPage) {
    return null; // Special pages handle their own headers
  }

  return (
    <>
      <header className="hidden md:flex fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl shadow-[0_12px_32px_rgba(26,28,26,0.06)]">
        <div className="flex justify-between items-center px-6 py-4 max-w-7xl mx-auto w-full">
          <Link to="/" className="text-2xl font-bold text-primary font-headline tracking-tight">PetAdopt</Link>
          <nav className="flex space-x-8 items-center">
            <Link to="/" className={`font-bold transition-colors px-3 py-2 rounded-lg active:scale-95 duration-200 ${location.pathname === '/' ? 'text-primary bg-surface-container-low' : 'text-on-surface/60 hover:bg-surface-container-low hover:text-primary'}`}>首页</Link>
            <Link to="/post" className={`font-bold transition-colors px-3 py-2 rounded-lg active:scale-95 duration-200 ${location.pathname === '/post' ? 'text-primary bg-surface-container-low' : 'text-on-surface/60 hover:bg-surface-container-low hover:text-primary'}`}>发布待领养</Link>
            <Link to="/profile" className={`font-bold transition-colors px-3 py-2 rounded-lg active:scale-95 duration-200 ${location.pathname === '/profile' ? 'text-primary bg-surface-container-low' : 'text-on-surface/60 hover:bg-surface-container-low hover:text-primary'}`}>我的信息</Link>
          </nav>
          <div className="flex items-center space-x-4">
            <button className="text-primary hover:bg-surface-container-low p-2 rounded-full transition-colors active:scale-95 duration-200">
              <span className="material-symbols-outlined">notifications</span>
            </button>
            <Link to="/profile">
              <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD265WUnVNMnZ355fFC-R7te_CuNbDqvf3P7glCcUaV8kmHJqInVqiMVRrRi2ihd-xapzPxlacED1R7UHp5P6TTsQZCSA0GvTjNDpuwFISirhBqp1XOJUg3U-mpLSoMzykNRd1Q4kjT4ikRNwXYNUxzHqrfDbAuArZsoPTem2Tq8CFSoD9Vzua6UloV19EQ82GaOfwsVjlCUCmlxRxAQg7W64PtXJRXSEJ7ekaNWp9MFAdWsX7k0mLMrVcCAJ7jOyyLaLxyM92F" alt="User profile" className="w-10 h-10 rounded-full object-cover shadow-sm"/>
            </Link>
          </div>
        </div>
      </header>

      <header className="md:hidden fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl shadow-[0_12px_32px_rgba(26,28,26,0.06)] px-6 py-4 flex justify-between items-center">
        <div className="w-10"></div>
        <Link to="/" className="text-2xl font-bold text-primary font-headline tracking-tight">PetAdopt</Link>
        <div className="flex items-center">
            <Link to="/profile">
                <img src="https://lh3.googleusercontent.com/aida-public/AB6AXuD265WUnVNMnZ355fFC-R7te_CuNbDqvf3P7glCcUaV8kmHJqInVqiMVRrRi2ihd-xapzPxlacED1R7UHp5P6TTsQZCSA0GvTjNDpuwFISirhBqp1XOJUg3U-mpLSoMzykNRd1Q4kjT4ikRNwXYNUxzHqrfDbAuArZsoPTem2Tq8CFSoD9Vzua6UloV19EQ82GaOfwsVjlCUCmlxRxAQg7W64PtXJRXSEJ7ekaNWp9MFAdWsX7k0mLMrVcCAJ7jOyyLaLxyM92F" alt="User profile" className="w-8 h-8 rounded-full object-cover shadow-sm"/>
            </Link>
        </div>
      </header>

      <nav className="md:hidden fixed bottom-0 left-0 w-full flex justify-around items-center px-4 pb-6 pt-3 bg-surface/80 backdrop-blur-xl z-50 rounded-t-[3rem] shadow-[0_-12px_32px_rgba(26,28,26,0.06)] font-label text-[11px] font-semibold">
        <Link to="/" className={`flex flex-col items-center justify-center rounded-full px-5 py-2 active:scale-90 duration-200 transition-all ${location.pathname === '/' ? 'text-primary bg-surface-container-low' : 'text-on-surface/40 hover:text-primary'}`}>
            <span className={`material-symbols-outlined mb-1 ${location.pathname === '/' ? 'icon-fill' : ''}`}>home</span>
            首页
        </Link>
        <Link to="/post" className={`flex flex-col items-center justify-center rounded-full px-5 py-2 active:scale-90 duration-200 transition-all ${location.pathname === '/post' ? 'text-primary bg-surface-container-low' : 'text-on-surface/40 hover:text-primary'}`}>
            <span className={`material-symbols-outlined mb-1 ${location.pathname === '/post' ? 'icon-fill' : ''}`}>add_circle</span>
            发布
        </Link>
        <Link to="/profile" className={`flex flex-col items-center justify-center rounded-full px-5 py-2 active:scale-90 duration-200 transition-all ${location.pathname === '/profile' ? 'text-primary bg-surface-container-low' : 'text-on-surface/40 hover:text-primary'}`}>
            <span className={`material-symbols-outlined mb-1 ${location.pathname === '/profile' ? 'icon-fill' : ''}`}>assignment</span>
            我的
        </Link>
      </nav>
    </>
  );
}
