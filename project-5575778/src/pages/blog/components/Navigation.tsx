import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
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
              <Link to="/sophia" className="block text-sm font-medium text-gray-800 hover:text-blue-600 transition-colors cursor-pointer py-2">
                <div>SOPHIA</div>
                <div className="text-xs text-gray-500 mt-1">AI受付エージェント</div>
              </Link>

              <Link to="/alice" className="block text-sm font-medium text-gray-800 hover:text-blue-600 transition-colors cursor-pointer py-2">
                <div>ALICE</div>
                <div className="text-xs text-gray-500 mt-1">AI営業エージェント</div>
              </Link>

              <Link to="/lydia" className="block text-sm font-medium text-gray-800 hover:text-blue-600 transition-colors cursor-pointer py-2">
                <div>LYDIA</div>
                <div className="text-xs text-gray-500 mt-1">AI営業統括エージェント</div>
              </Link>

              <Link to="/about" className="block text-sm font-medium text-gray-800 hover:text-blue-600 transition-colors cursor-pointer py-2">
                <div>ABOUT</div>
                <div className="text-xs text-gray-500 mt-1">私たちについて</div>
              </Link>

              <Link to="/blog" className="block text-sm font-medium text-gray-800 hover:text-blue-600 transition-colors cursor-pointer py-2">
                <div>BLOG</div>
                <div className="text-xs text-gray-500 mt-1">ブログ</div>
              </Link>

              <div className="pt-2 space-y-3 border-t border-gray-200 mt-2">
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
  );
}
