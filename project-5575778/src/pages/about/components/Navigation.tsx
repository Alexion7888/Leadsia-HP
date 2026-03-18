import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface NavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function Navigation({ activeTab, onTabChange }: NavigationProps) {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleMenuEnter = (menuName: string) => {
    setHoveredMenu(menuName);
  };

  const handleMenuLeave = () => {
    setHoveredMenu(null);
  };

  return (
    <>
      {/* Main Navigation */}
      <nav className={`fixed top-0 left-0 right-0 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-white shadow-sm'}`} style={{ zIndex: 9999 }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="cursor-pointer">
              <img src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/5fdf64e644d8b51de2ce4c43302384e9.jpeg" alt="Leadsia" className="h-10 sm:h-12" />
            </Link>
          </div>
          
          <div className="hidden lg:flex items-center gap-8">
            <Link to="/sophia" className="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap flex flex-col items-center">
              <span>SOPHIA</span>
              <span className="text-xs text-gray-500 font-semibold">AI受付エージェント</span>
            </Link>
            <Link to="/alice" className="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap flex flex-col items-center">
              <span>ALICE</span>
              <span className="text-xs text-gray-500 font-semibold">AI営業エージェント</span>
            </Link>
            <Link to="/lydia" className="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap flex flex-col items-center">
              <span>LYDIA</span>
              <span className="text-xs text-gray-500 font-semibold">AI営業統括エージェント</span>
            </Link>
            <Link to="/about" className="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap flex flex-col items-center">
              <span>ABOUT</span>
              <span className="text-xs text-gray-500 font-semibold">私たちについて</span>
            </Link>
            <Link to="/blog" className="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap flex flex-col items-center">
              <span>BLOG</span>
              <span className="text-xs text-gray-500 font-semibold">ブログ</span>
            </Link>
          </div>

          <div className="flex items-center gap-3 sm:gap-4">
            <a href="tel:03-3333-5555" className="text-sm font-extrabold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap hidden sm:block">
              03-3333-5555
            </a>
            <button
              onClick={() => window.REACT_APP_NAVIGATE('/mypage/login')}
              className="px-4 sm:px-6 py-2 sm:py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-full hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap"
            >
              マイページ
            </button>
            
            <button 
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-gray-800 hover:text-blue-600 transition-colors cursor-pointer"
            >
              <i className={`${isMobileMenuOpen ? 'ri-close-line' : 'ri-menu-line'} text-2xl`}></i>
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-t border-gray-200 shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4">
              <div className="flex flex-col gap-3">
                <div className="border-b border-gray-100 pb-3">
                  <Link to="/sophia" className="block text-sm font-medium text-gray-800 hover:text-blue-600 transition-colors cursor-pointer">
                    <div>SOPHIA</div>
                    <div className="text-xs text-gray-500 mt-1">AI受付エージェント</div>
                  </Link>
                  <div className="pl-3 mt-2 space-y-2">
                    <Link to="/sophia?tab=overview" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">概要</Link>
                    <Link to="/sophia?tab=features" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">機能詳細</Link>
                    <Link to="/sophia?tab=pricing" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">料金プラン</Link>
                    <Link to="/sophia?tab=cases" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">導入事例</Link>
                  </div>
                </div>

                <div className="border-b border-gray-100 pb-3">
                  <Link to="/alice" className="block text-sm font-medium text-gray-800 hover:text-blue-600 transition-colors cursor-pointer">
                    <div>ALICE</div>
                    <div className="text-xs text-gray-500 mt-1">AI営業エージェント</div>
                  </Link>
                  <div className="pl-3 mt-2 space-y-2">
                    <Link to="/alice?tab=overview" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">概要</Link>
                    <Link to="/alice?tab=features" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">機能詳細</Link>
                    <Link to="/alice?tab=pricing" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">料金プラン</Link>
                    <Link to="/alice?tab=cases" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">導入事例</Link>
                  </div>
                </div>

                <div className="border-b border-gray-100 pb-3">
                  <Link to="/lydia" className="block text-sm font-medium text-gray-800 hover:text-blue-600 transition-colors cursor-pointer">
                    <div>LYDIA</div>
                    <div className="text-xs text-gray-500 mt-1">AI営業統括エージェント</div>
                  </Link>
                  <div className="pl-3 mt-2 space-y-2">
                    <Link to="/lydia?tab=overview" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">概要</Link>
                    <Link to="/lydia?tab=features" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">機能詳細</Link>
                    <Link to="/lydia?tab=pricing" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">料金プラン</Link>
                    <Link to="/lydia?tab=cases" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">導入事例</Link>
                  </div>
                </div>

                <div className="border-b border-gray-100 pb-3">
                  <div className="text-sm font-medium text-gray-800 mb-2">私たちについて</div>
                  <div className="pl-3 space-y-2">
                    <Link to="/about?tab=philosophy" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">フィロソフィ</Link>
                    <Link to="/about?tab=brand" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">ブランド</Link>
                    <Link to="/about?tab=company" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">企業情報</Link>
                    <Link to="/about?tab=careers" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">採用情報</Link>
                  </div>
                </div>

                <div className="border-b border-gray-100 pb-3">
                  <div className="text-sm font-medium text-gray-800 mb-2">ブログ</div>
                  <div className="pl-3 space-y-2">
                    <a href="#blog-basics" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">AI導入の基礎知識</a>
                    <a href="#blog-comparison" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">導入検討・比較</a>
                    <a href="#blog-cases" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">導入事例・成功事例</a>
                    <a href="#blog-operations" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">運用・活用ノウハウ</a>
                    <a href="#blog-trends" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">業界動向・最新情報</a>
                  </div>
                </div>

                <div className="pt-2 space-y-3">
                  <a href="tel:03-3333-5555" className="block text-sm font-medium text-gray-800 hover:text-blue-600 transition-colors cursor-pointer">
                    <i className="ri-phone-fill mr-2"></i>03-3333-5555
                  </a>
                  <button
                    onClick={() => window.REACT_APP_NAVIGATE('/mypage/login')}
                    className="w-full px-5 py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-full hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap"
                  >
                    マイページ
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </nav>

      {/* Secondary Navigation - Fixed */}
      <div className="fixed top-[88px] left-0 right-0 bg-white border-b border-gray-200 shadow-sm" style={{ zIndex: 9998 }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-center gap-8 py-3">
            <button
              onClick={() => onTabChange('philosophy')}
              className={`text-sm font-bold transition-colors cursor-pointer whitespace-nowrap pb-2 border-b-2 ${
                activeTab === 'philosophy' 
                  ? 'text-blue-600 border-blue-600' 
                  : 'text-gray-600 border-transparent hover:text-blue-600'
              }`}
            >
              フィロソフィ
            </button>
            <button
              onClick={() => onTabChange('brand')}
              className={`text-sm font-bold transition-colors cursor-pointer whitespace-nowrap pb-2 border-b-2 ${
                activeTab === 'brand' 
                  ? 'text-blue-600 border-blue-600' 
                  : 'text-gray-600 border-transparent hover:text-blue-600'
              }`}
            >
              ブランド
            </button>
            <button
              onClick={() => onTabChange('company')}
              className={`text-sm font-bold transition-colors cursor-pointer whitespace-nowrap pb-2 border-b-2 ${
                activeTab === 'company' 
                  ? 'text-blue-600 border-blue-600' 
                  : 'text-gray-600 border-transparent hover:text-blue-600'
              }`}
            >
              企業情報
            </button>
            <button
              onClick={() => onTabChange('careers')}
              className={`text-sm font-bold transition-colors cursor-pointer whitespace-nowrap pb-2 border-b-2 ${
                activeTab === 'careers' 
                  ? 'text-blue-600 border-blue-600' 
                  : 'text-gray-600 border-transparent hover:text-blue-600'
              }`}
            >
              採用情報
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
