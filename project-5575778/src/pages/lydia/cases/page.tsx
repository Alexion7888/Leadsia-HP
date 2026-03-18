import { useEffect, useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../../home/components/Footer';
import MiraSection from '../../home/components/MiraSection';

export default function LydiaCasesPage() {
  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const menuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const heroCanvasRef = useRef<HTMLCanvasElement>(null);

  const handleMenuEnter = (menuName: string) => {
    if (menuTimeoutRef.current) {
      clearTimeout(menuTimeoutRef.current);
    }
    setHoveredMenu(menuName);
  };

  const handleMenuLeave = () => {
    menuTimeoutRef.current = setTimeout(() => {
      setHoveredMenu(null);
    }, 300);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;

    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (menuTimeoutRef.current) {
        clearTimeout(menuTimeoutRef.current);
      }
    };
  }, []);

  // 3D Bar Chart Animation for Hero Section
  useEffect(() => {
    const canvas = heroCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = 600;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Bar configuration
    const bars = [
      { height: 0, targetHeight: 120, delay: 0 },
      { height: 0, targetHeight: 180, delay: 0.3 },
      { height: 0, targetHeight: 240, delay: 0.6 },
      { height: 0, targetHeight: 300, delay: 0.9 },
      { height: 0, targetHeight: 380, delay: 1.2 }
    ];

    const barWidth = 80;
    const barDepth = 40;
    const barGap = 100;
    const startTime = Date.now();
    const animationDuration = 2500;

    let animationId: number;

    const animate = () => {
      const elapsed = Date.now() - startTime;
      
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const centerX = canvas.width / 2;
      const baseY = canvas.height * 0.7;

      bars.forEach((bar, index) => {
        const delayMs = bar.delay * 1000;
        const progress = Math.min(1, Math.max(0, (elapsed - delayMs) / (animationDuration - delayMs)));
        
        // Ease-out function
        const easeOut = 1 - Math.pow(1 - progress, 3);
        const currentHeight = bar.targetHeight * easeOut;

        const x = centerX - (bars.length * (barWidth + barGap)) / 2 + index * (barWidth + barGap);

        // Draw 3D bar
        // Front face
        const gradient = ctx.createLinearGradient(x, baseY - currentHeight, x, baseY);
        gradient.addColorStop(0, 'rgba(59, 130, 246, 0.7)');
        gradient.addColorStop(1, 'rgba(59, 130, 246, 0.5)');
        
        ctx.fillStyle = gradient;
        ctx.fillRect(x, baseY - currentHeight, barWidth, currentHeight);

        // Top face (isometric)
        ctx.fillStyle = 'rgba(96, 165, 250, 0.6)';
        ctx.beginPath();
        ctx.moveTo(x, baseY - currentHeight);
        ctx.lineTo(x + barWidth, baseY - currentHeight);
        ctx.lineTo(x + barWidth + barDepth * 0.5, baseY - currentHeight - barDepth * 0.5);
        ctx.lineTo(x + barDepth * 0.5, baseY - currentHeight - barDepth * 0.5);
        ctx.closePath();
        ctx.fill();

        // Right face (darker)
        ctx.fillStyle = 'rgba(37, 99, 235, 0.4)';
        ctx.beginPath();
        ctx.moveTo(x + barWidth, baseY - currentHeight);
        ctx.lineTo(x + barWidth + barDepth * 0.5, baseY - currentHeight - barDepth * 0.5);
        ctx.lineTo(x + barWidth + barDepth * 0.5, baseY - barDepth * 0.5);
        ctx.lineTo(x + barWidth, baseY);
        ctx.closePath();
        ctx.fill();

        // Add subtle glow
        ctx.shadowBlur = 15;
        ctx.shadowColor = 'rgba(59, 130, 246, 0.3)';
        ctx.strokeStyle = 'rgba(147, 197, 253, 0.5)';
        ctx.lineWidth = 2;
        ctx.strokeRect(x, baseY - currentHeight, barWidth, currentHeight);
        ctx.shadowBlur = 0;
      });

      if (elapsed < animationDuration + 1000) {
        animationId = requestAnimationFrame(animate);
      }
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <div className="min-h-screen bg-white font-['Inter','Noto_Sans_JP',sans-serif]">
      {/* Main Navigation */}
      <nav className={`fixed top-0 left-0 right-0 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-white shadow-sm'}`} style={{ zIndex: 9999 }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Link to="/" className="cursor-pointer">
              <img src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/5fdf64e644d8b51de2ce4c43302384e9.jpeg" alt="Leadsia" className="h-10 sm:h-12" />
            </Link>
          </div>
          
          <div className="hidden lg:flex items-center gap-8">
            <div 
              className="relative"
              onMouseEnter={() => handleMenuEnter('sophia')}
              onMouseLeave={handleMenuLeave}
            >
              <Link to="/sophia" className="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap flex flex-col items-center">
                <span>SOPHIA</span>
                <span className="text-xs text-gray-500 font-semibold">AI受付エージェント</span>
              </Link>
              {hoveredMenu === 'sophia' && (
                <div 
                  className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg py-2 min-w-[180px]" 
                  style={{ zIndex: 10000 }}
                  onMouseEnter={() => handleMenuEnter('sophia')}
                  onMouseLeave={handleMenuLeave}
                >
                  <Link to="/sophia?tab=overview" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">概要</Link>
                  <Link to="/sophia?tab=features" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">機能詳細</Link>
                  <Link to="/sophia?tab=pricing" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">料金プラン</Link>
                  <Link to="/sophia?tab=cases" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">導入事例</Link>
                </div>
              )}
            </div>

            <div 
              className="relative"
              onMouseEnter={() => handleMenuEnter('alice')}
              onMouseLeave={handleMenuLeave}
            >
              <Link to="/alice" className="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap flex flex-col items-center">
                <span>ALICE</span>
                <span className="text-xs text-gray-500 font-semibold">AI営業エージェント</span>
              </Link>
              {hoveredMenu === 'alice' && (
                <div 
                  className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg py-2 min-w-[180px]" 
                  style={{ zIndex: 10000 }}
                  onMouseEnter={() => handleMenuEnter('alice')}
                  onMouseLeave={handleMenuLeave}
                >
                  <Link to="/alice?tab=overview" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">概要</Link>
                  <Link to="/alice?tab=features" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">機能詳細</Link>
                  <Link to="/alice?tab=pricing" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">料金プラン</Link>
                  <Link to="/alice?tab=cases" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">導入事例</Link>
                </div>
              )}
            </div>

            <div 
              className="relative"
              onMouseEnter={() => handleMenuEnter('lydia')}
              onMouseLeave={handleMenuLeave}
            >
              <Link to="/lydia" className="text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer whitespace-nowrap flex flex-col items-center">
                <span>LYDIA</span>
                <span className="text-xs text-gray-500 font-semibold">AI営業統括エージェント</span>
              </Link>
              {hoveredMenu === 'lydia' && (
                <div 
                  className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg py-2 min-w-[180px]" 
                  style={{ zIndex: 10000 }}
                  onMouseEnter={() => handleMenuEnter('lydia')}
                  onMouseLeave={handleMenuLeave}
                >
                  <Link to="/lydia?tab=overview" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">概要</Link>
                  <Link to="/lydia?tab=features" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">機能詳細</Link>
                  <Link to="/lydia/pricing" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">料金プラン</Link>
                  <Link to="/lydia/cases" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">導入事例</Link>
                </div>
              )}
            </div>

            <div 
              className="relative"
              onMouseEnter={() => handleMenuEnter('about')}
              onMouseLeave={handleMenuLeave}
            >
              <Link to="/about" className="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap flex flex-col items-center">
                <span>ABOUT</span>
                <span className="text-xs text-gray-500 font-semibold">私たちについて</span>
              </Link>
              {hoveredMenu === 'about' && (
                <div 
                  className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg py-2 min-w-[180px]" 
                  style={{ zIndex: 10000 }}
                  onMouseEnter={() => handleMenuEnter('about')}
                  onMouseLeave={handleMenuLeave}
                >
                  <Link to="/about?tab=philosophy" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">フィロソフィ</Link>
                  <Link to="/about?tab=brand" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">ブランド</Link>
                  <Link to="/about?tab=company" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">会社概要</Link>
                  <Link to="/about?tab=careers" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">採用情報</Link>
                </div>
              )}
            </div>

            <div 
              className="relative"
              onMouseEnter={() => handleMenuEnter('blog')}
              onMouseLeave={handleMenuLeave}
            >
              <Link to="/blog" className="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap flex flex-col items-center">
                <span>BLOG</span>
                <span className="text-xs text-gray-500 font-semibold">ブログ</span>
              </Link>
              {hoveredMenu === 'blog' && (
                <div 
                  className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg py-2 min-w-[200px]" 
                  style={{ zIndex: 10000 }}
                  onMouseEnter={() => handleMenuEnter('blog')}
                  onMouseLeave={handleMenuLeave}
                >
                  <Link to="/blog" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">AI導入の基礎知識</Link>
                  <Link to="/blog" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">導入検討・比較</Link>
                  <Link to="/blog" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">導入事例・成功事例</Link>
                  <Link to="/blog" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">運用・活用ノウハウ</Link>
                  <Link to="/blog" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">業界動向・最新情報</Link>
                </div>
              )}
            </div>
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
          <div className="lg:hidden bg-white border-t border-gray-200">
            <div className="px-4 py-4 space-y-4">
              <Link to="/sophia" className="block text-sm font-bold text-gray-800 hover:text-blue-600 py-2" onClick={() => setIsMobileMenuOpen(false)}>
                SOPHIA - AI受付エージェント
              </Link>
              <Link to="/alice" className="block text-sm font-bold text-gray-800 hover:text-blue-600 py-2" onClick={() => setIsMobileMenuOpen(false)}>
                ALICE - AI営業エージェント
              </Link>
              <Link to="/lydia" className="block text-sm font-bold text-blue-600 py-2" onClick={() => setIsMobileMenuOpen(false)}>
                LYDIA - AI営業統括エージェント
              </Link>
              <Link to="/about" className="block text-sm font-bold text-gray-800 hover:text-blue-600 py-2" onClick={() => setIsMobileMenuOpen(false)}>
                ABOUT - 私たちについて
              </Link>
              <Link to="/blog" className="block text-sm font-bold text-gray-800 hover:text-blue-600 py-2" onClick={() => setIsMobileMenuOpen(false)}>
                BLOG - ブログ
              </Link>
              <a href="tel:03-3333-5555" className="block text-sm font-bold text-gray-800 hover:text-blue-600 py-2">
                📞 03-3333-5555
              </a>
            </div>
          </div>
        )}

        {/* Secondary Navigation */}
        <div className="border-t border-gray-200 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="flex items-center justify-center gap-8 py-3">
              <Link
                to="/lydia?tab=overview"
                className="text-sm font-bold transition-colors cursor-pointer whitespace-nowrap pb-2 border-b-2 text-gray-600 border-transparent hover:text-blue-600"
              >
                概要
              </Link>
              <Link
                to="/lydia?tab=features"
                className="text-sm font-bold transition-colors cursor-pointer whitespace-nowrap pb-2 border-b-2 text-gray-600 border-transparent hover:text-blue-600"
              >
                機能詳細
              </Link>
              <Link
                to="/lydia/pricing"
                className="text-sm font-bold transition-colors cursor-pointer whitespace-nowrap pb-2 border-b-2 text-gray-600 border-transparent hover:text-blue-600"
              >
                料金プラン
              </Link>
              <Link
                to="/lydia/cases"
                className="text-sm font-bold transition-colors cursor-pointer whitespace-nowrap pb-2 border-b-2 text-blue-600 border-blue-600"
              >
                導入事例
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12 relative mt-10">
            {/* 3D Bar Chart Canvas Background */}
            <canvas
              ref={heroCanvasRef}
              className="absolute top-0 left-1/2 transform -translate-x-1/2 pointer-events-none opacity-30"
              style={{ zIndex: 0, maxHeight: '200px' }}
            />
            
            {/* Content */}
            <div className="relative z-10">
              <div className="flex justify-center mb-6">
                <img 
                  src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/d0703a8c0bf027980835b5dd8380aade.png" 
                  alt="LYDIA" 
                  className="h-32 w-auto drop-shadow-lg"
                />
              </div>
              <h1 className="text-5xl font-bold text-gray-900 mb-6">導入事例</h1>
              <p className="text-lg text-blue-600 font-bold">
                92%が初月から成果を実感、導入企業の声をご覧ください
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Navigation */}
      <section className="py-12 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          {/* 詳細事例 */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 mb-8 border-2 border-blue-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">🏆 注目の業界TOP8</h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <a 
                href="#it-system" 
                className="px-6 py-3 bg-white hover:bg-blue-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-blue-300 hover:border-blue-600 transition-all cursor-pointer text-center whitespace-nowrap shadow-md hover:shadow-lg"
              >
                💻 IT・システム開発
              </a>
              <a 
                href="#construction" 
                className="px-6 py-3 bg-white hover:bg-blue-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-blue-300 hover:border-blue-600 transition-all cursor-pointer text-center whitespace-nowrap shadow-md hover:shadow-lg"
              >
                🏗 建設業
              </a>
              <a 
                href="#insurance" 
                className="px-6 py-3 bg-white hover:bg-blue-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-blue-300 hover:border-blue-600 transition-all cursor-pointer text-center whitespace-nowrap shadow-md hover:shadow-lg"
              >
                🛡 保険代理店
              </a>
              <a 
                href="#realestate" 
                className="px-6 py-3 bg-white hover:bg-blue-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-blue-300 hover:border-blue-600 transition-all cursor-pointer text-center whitespace-nowrap shadow-md hover:shadow-lg"
              >
                🏠 不動産営業
              </a>
              <a 
                href="#medical" 
                className="px-6 py-3 bg-white hover:bg-blue-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-blue-300 hover:border-blue-600 transition-all cursor-pointer text-center whitespace-nowrap shadow-md hover:shadow-lg"
              >
                🏥 医療・クリニック
              </a>
              <a 
                href="#manufacturing" 
                className="px-6 py-3 bg-white hover:bg-blue-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-blue-300 hover:border-blue-600 transition-all cursor-pointer text-center whitespace-nowrap shadow-md hover:shadow-lg"
              >
                🏭 製造業
              </a>
              <a 
                href="#ec" 
                className="px-6 py-3 bg-white hover:bg-blue-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-blue-300 hover:border-blue-600 transition-all cursor-pointer text-center whitespace-nowrap shadow-md hover:shadow-lg"
              >
                🛒 EC・通販
              </a>
              <a 
                href="#education" 
                className="px-6 py-3 bg-white hover:bg-blue-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-blue-300 hover:border-blue-600 transition-all cursor-pointer text-center whitespace-nowrap shadow-md hover:shadow-lg"
              >
                🎓 教育・スクール
              </a>
            </div>
          </div>

          {/* その他の業界 */}
          <div className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl p-8 border-2 border-pink-200">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">📈 こちらの業界でも成果続出</h3>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <a 
                href="#recruitment" 
                className="px-6 py-3 bg-white hover:bg-pink-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-pink-300 hover:border-pink-600 transition-all cursor-pointer text-center whitespace-nowrap shadow-md hover:shadow-lg"
              >
                👥 人材派遣
              </a>
              <a 
                href="#marketing" 
                className="px-6 py-3 bg-white hover:bg-pink-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-pink-300 hover:border-pink-600 transition-all cursor-pointer text-center whitespace-nowrap shadow-md hover:shadow-lg"
              >
                📢 広告代理店
              </a>
              <a 
                href="#consulting" 
                className="px-6 py-3 bg-white hover:bg-pink-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-pink-300 hover:border-pink-600 transition-all cursor-pointer text-center whitespace-nowrap shadow-md hover:shadow-lg"
              >
                🎯 コンサルティング
              </a>
              <a 
                href="#professional" 
                className="px-6 py-3 bg-white hover:bg-pink-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-pink-300 hover:border-pink-600 transition-all cursor-pointer text-center whitespace-nowrap shadow-md hover:shadow-lg"
              >
                ⚖ 士業
              </a>
              <a 
                href="#telecom" 
                className="px-6 py-3 bg-white hover:bg-pink-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-pink-300 hover:border-pink-600 transition-all cursor-pointer text-center whitespace-nowrap shadow-md hover:shadow-lg"
              >
                📡 通信・回線
              </a>
              <a 
                href="#office" 
                className="px-6 py-3 bg-white hover:bg-pink-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-pink-300 hover:border-pink-600 transition-all cursor-pointer text-center whitespace-nowrap shadow-md hover:shadow-lg"
              >
                🖥 オフィス機器
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* IT・システム開発業界 */}
      <section id="it-system" className="py-16 bg-gray-50 scroll-mt-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md">
                  <span className="text-4xl">💻</span>
                </div>
                <div>
                  <h2 className="text-3xl font-bold">IT・システム開発業界の導入事例</h2>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 space-y-8">
              {/* 概要 */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">概要</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-building-line text-blue-600 text-sm"></i>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">テック系企業</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-team-line text-blue-600 text-sm"></i>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">規模: 従業員50名、SaaS開発・販売</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-lightbulb-line text-blue-600 text-sm"></i>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">導入理由: 新規開拓の効率化、営業コスト削減</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-star-line text-blue-600 text-sm"></i>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">導入プラン: プロフェッショナルプラン</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 導入前の状況 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">導入前の状況</h3>
                <div className="bg-red-50 rounded-2xl p-6 space-y-4 border border-red-100">
                  <div className="flex items-start gap-3">
                    <i className="ri-close-circle-fill text-red-500 text-xl flex-shrink-0 mt-1"></i>
                    <p className="text-gray-700">営業5名体制で月200件しかアプローチできない</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="ri-close-circle-fill text-red-500 text-xl flex-shrink-0 mt-1"></i>
                    <p className="text-gray-700">新規開拓の成約率が2%程度で低迷</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="ri-close-circle-fill text-red-500 text-xl flex-shrink-0 mt-1"></i>
                    <p className="text-gray-700">営業代行会社に月250万円の高額費用</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="ri-close-circle-fill text-red-500 text-xl flex-shrink-0 mt-1"></i>
                    <p className="text-gray-700">優秀な営業マンが退職するたびに売上減少</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="ri-close-circle-fill text-red-500 text-xl flex-shrink-0 mt-1"></i>
                    <p className="text-gray-700">営業ノウハウが属人化し標準化できない</p>
                  </div>
                  <div className="mt-6 p-4 bg-white rounded-xl border-l-4 border-red-400">
                    <p className="text-gray-700 italic">「毎月の営業コストが重く、かといって営業を減らすと売上が落ちる。このジレンマに悩んでいました」</p>
                    <p className="text-sm text-gray-600 mt-2">（営業部長）</p>
                  </div>
                </div>
              </div>

              {/* 営業統括インテリジェンス『LYDIA』を導入した結果 */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
                <h3 className="text-3xl font-bold mb-2 text-center">営業統括インテリジェンス『LYDIA』を導入した結果</h3>
              </div>

              {/* 実際の営業フロー例 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">📞</span>
                  実際の営業フロー例
                </h3>
                <div className="space-y-6">
                  <div className="bg-blue-50 rounded-xl p-6 border-l-4 border-blue-500">
                    <p className="font-bold text-blue-900 mb-3 text-lg">法人への新規アプローチ</p>
                    <div className="space-y-3">
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span> 「突然のお電話失礼いたします。実は同じ地域の製造業様で、年間300万円の保険料削減に成功した事例がございまして」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-gray-600">社長:</span>「300万円も！うちも保険料高くて困ってるんだよ」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span>「承知いたしました。ただ、弊社の新工法で工期を30%短縮した実績がございます。参考資料だけでもご覧いただけますか？」</p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg p-4 font-bold text-center">
                        → 商談アポイント獲得
                      </div>
                    </div>
                  </div>

                  <div className="bg-indigo-50 rounded-xl p-6 border-l-4 border-indigo-500">
                    <p className="font-bold text-indigo-900 mb-3 text-lg">既存顧客への追加提案</p>
                    <div className="space-y-3">
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span>「○○様、火災保険にご加入いただいて3年になりますね。実は最近の自然災害の状況を踏まえて、補償内容の見直しをお勧めしています」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-gray-600">お客様:</span>「実はちょうど検討してたところで」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span>「それは良いタイミングです！今月中のご契約なら、初回保険料が20%OFFになるキャンペーンがございます」</p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg p-4 font-bold text-center">
                        → 既存顧客の単価アップ
                      </div>
                    </div>
                  </div>

                  <div className="bg-purple-50 rounded-xl p-6 border-l-4 border-purple-500">
                    <p className="font-bold text-purple-900 mb-3 text-lg">見込み客の育成</p>
                    <div className="space-y-3">
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span>「以前お話しした健康保険の件、その後いかがでしょうか？」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-gray-600">見込み客:</span>「実はちょうど検討してたところで」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span>「それは良いタイミングです！今月中のご契約なら、初回保険料が20%OFFになるキャンペーンがございます」</p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg p-4 font-bold text-center">
                        → 長期見込み客のクロージング成功
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* LYDIA（AIエージェント）の役割 */}
              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-8 border border-indigo-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">🤖</span>
                  LYDIA（AIエージェント）の役割
                </h3>
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <p className="text-xl font-bold text-blue-600 mb-4">IT業界特化の営業機能</p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">技術用語を正確に理解し適切に使用</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">競合サービスとの差別化ポイントを的確に訴求</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">ROIや投資回収期間を具体的に提示</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">デモ環境への誘導を自然に実施</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 建設業界 */}
      <section id="construction" className="py-16 bg-gray-50 scroll-mt-32">
        <div className="max-w-7xl mx-auto px-6">
          <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
              <div className="flex items-center gap-4">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-md">
                  <span className="text-4xl">🏗</span>
                </div>
                <div>
                  <h2 className="text-3xl font-bold">建設業界の導入事例</h2>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 space-y-8">
              {/* 概要 */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">概要</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-building-line text-blue-600 text-sm"></i>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">建設会社</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-team-line text-blue-600 text-sm"></i>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">規模: 従業員200名、総合建設業</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-lightbulb-line text-blue-600 text-sm"></i>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">導入理由: 元請け開拓、大型案件の獲得</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                      <i className="ri-star-line text-blue-600 text-sm"></i>
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">導入プラン: エンタープライズプラン</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 導入前の状況 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">導入前の状況</h3>
                <div className="bg-red-50 rounded-2xl p-6 space-y-4 border border-red-100">
                  <div className="flex items-start gap-3">
                    <i className="ri-close-circle-fill text-red-500 text-xl flex-shrink-0 mt-1"></i>
                    <p className="text-gray-700">下請け依存で利益率が低い</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="ri-close-circle-fill text-red-500 text-xl flex-shrink-0 mt-1"></i>
                    <p className="text-gray-700">元請け開拓のノウハウがない</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="ri-close-circle-fill text-red-500 text-xl flex-shrink-0 mt-1"></i>
                    <p className="text-gray-700">営業10名体制でも新規開拓が進まない</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="ri-close-circle-fill text-red-500 text-xl flex-shrink-0 mt-1"></i>
                    <p className="text-gray-700">大手ゼネコンとのコネクションが作れない</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="ri-close-circle-fill text-red-500 text-xl flex-shrink-0 mt-1"></i>
                    <p className="text-gray-700">提案書作成に時間がかかり機会損失</p>
                  </div>
                  <div className="mt-6 p-4 bg-white rounded-xl border-l-4 border-red-400">
                    <p className="text-gray-700 italic">「下請けから脱却したいが、元請け開拓の方法がわからず苦戦していました」</p>
                    <p className="text-sm text-gray-600 mt-2">（営業本部長）</p>
                  </div>
                </div>
              </div>

              {/* 営業統括インテリジェンス『LYDIA』を導入した結果 */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
                <h3 className="text-3xl font-bold mb-2 text-center">営業統括インテリジェンス『LYDIA』を導入した結果</h3>
              </div>

              {/* 実際の営業フロー例 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">📞</span>
                  実際の営業フロー例
                </h3>
                <div className="space-y-6">
                  <div className="bg-blue-50 rounded-xl p-6 border-l-4 border-blue-500">
                    <p className="font-bold text-blue-900 mb-3 text-lg">法人への新規アプローチ</p>
                    <div className="space-y-3">
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span> メール「開業おめでとうございます。医療機器の初期費用を最大40%削減できるプランをご用意しました」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-gray-600">ドクター:</span>「朝早くすみません、どういった内容でしょうか？」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span>「お忙しいところ恐れ入ります。2分だけお時間をいただけますか。昨夜メールした医療機器のリースプランの件です。CTやMRIの初期投資を大幅に削減できます」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-gray-600">ドクター:</span>「初期投資を抑えられるのは助かりますね」</p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg p-4 font-bold text-center">
                        → 詳細商談のアポイント獲得
                      </div>
                    </div>
                  </div>

                  <div className="bg-indigo-50 rounded-xl p-6 border-l-4 border-indigo-500">
                    <p className="font-bold text-indigo-900 mb-3 text-lg">翌朝の架電（診療前の時間帯）</p>
                    <div className="space-y-3">
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-gray-600">ドクター:</span>「朝早くすみません、どういった内容でしょうか？」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span>「お忙しいところ恐れ入ります。2分だけお時間をいただけますか。昨夜メールした医療機器のリースプランの件です。CTやMRIの初期投資を大幅に削減できます」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-gray-600">ドクター:</span>「初期投資を抑えられるのは助かりますね」</p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg p-4 font-bold text-center">
                        → 詳細商談のアポイント獲得
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* LYDIA（AIエージェント）の役割 */}
              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-8 border border-indigo-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">🤖</span>
                  LYDIA（AIエージェント）の役割
                </h3>
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <p className="text-xl font-bold text-blue-600 mb-4">建設業界特化の営業機能</p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">工事実績や技術力を的確にアピール</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">工期短縮・コスト削減の具体例を提示</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">安全管理体制の説明を適切に組み込み</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">見積もり提出のタイミングを最適化</span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 保険代理店の導入事例 */}
      <section id="insurance" className="py-20 bg-white scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                  <span className="text-4xl">🛡</span>
                </div>
                <div>
                  <h2 className="text-3xl font-bold">保険代理店の導入事例</h2>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 space-y-8">
              {/* 企業概要 */}
              <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">企業概要</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">企業名</p>
                    <p className="text-lg font-semibold text-gray-900">株式会社ライフプロテクト</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">規模</p>
                    <p className="text-lg font-semibold text-gray-900">従業員30名、生損保代理店</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">導入理由</p>
                    <p className="text-lg font-semibold text-gray-900">法人開拓の強化、成約率向上</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">導入プラン</p>
                    <p className="text-lg font-semibold text-blue-600">プロフェッショナルプラン</p>
                  </div>
                </div>
              </div>

              {/* 導入前の状況 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">❌</span>
                  導入前の状況
                </h3>
                <div className="bg-red-50 rounded-2xl p-6 border border-red-100 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">テレアポ会社に月150万円払うも成果が不安定</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">個人営業に偏り法人開拓ができない</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">営業マンによって成績に大きな差</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">見込み客の管理が属人的</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">フォローが不十分で失注多数</p>
                  </div>
                </div>
                <div className="mt-6 bg-gray-100 rounded-xl p-6 border-l-4 border-gray-400">
                  <p className="text-lg text-gray-700 italic flex items-start gap-3">
                    <span className="text-2xl">💬</span>
                    <span>「保険は信頼関係が大事。でもまず会ってもらえないと始まらない」（営業部長）</span>
                  </p>
                </div>
              </div>

              {/* 営業統括インテリジェンス『LYDIA』を導入した結果 */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
                <h3 className="text-3xl font-bold mb-2 text-center">営業統括インテリジェンス『LYDIA』を導入した結果</h3>
              </div>

              {/* 実際の営業フロー例 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">📞</span>
                  実際の営業フロー例
                </h3>
                <div className="space-y-6">
                  <div className="bg-blue-50 rounded-xl p-6 border-l-4 border-blue-500">
                    <p className="font-bold text-blue-900 mb-3 text-lg">新規開業情報入手後（当日深夜）</p>
                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span> メール「開業おめでとうございます。医療機器の初期費用を最大40%削減できるプランをご用意しました」</p>
                    </div>
                  </div>

                  <div className="bg-indigo-50 rounded-xl p-6 border-l-4 border-indigo-500">
                    <p className="font-bold text-indigo-900 mb-3 text-lg">翌朝の架電（診療前の時間帯）</p>
                    <div className="space-y-3">
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-gray-600">ドクター:</span>「朝早くすみません、どういった内容でしょうか？」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span>「お忙しいところ恐れ入ります。2分だけお時間をいただけますか。昨夜メールした医療機器のリースプランの件です。CTやMRIの初期投資を大幅に削減できます」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-gray-600">ドクター:</span>「初期投資を抑えられるのは助かりますね」</p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg p-4 font-bold text-center">
                        → 詳細商談のアポイント獲得
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* LYDIA（AIエージェント）の役割 */}
              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-8 border border-indigo-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">🤖</span>
                  LYDIA（AIエージェント）の役割
                </h3>
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <p className="text-xl font-bold text-blue-600 mb-4">保険業界特化の営業機能</p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">医療専門用語を正確に理解・使用</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">診療時間外の最適なタイミングで接触</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">開業準備の段階に応じた提案</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">薬事法に準拠した適切な表現</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* 導入後の成果 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">📊</span>
                  導入後の成果
                </h3>
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                  <p className="text-xl font-bold text-blue-600 mb-6">数値で見る改善効果</p>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-blue-600 text-white">
                          <th className="px-6 py-4 text-left text-lg font-bold rounded-tl-xl">指標</th>
                          <th className="px-6 py-4 text-center text-lg font-bold">導入前</th>
                          <th className="px-6 py-4 text-center text-lg font-bold">導入後</th>
                          <th className="px-6 py-4 text-center text-lg font-bold rounded-tr-xl">改善率</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white">
                        <tr className="border-b border-gray-200">
                          <td className="px-6 py-4 font-semibold text-gray-900">月間アプローチ数</td>
                          <td className="px-6 py-4 text-center text-gray-700">50件</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">1,200件</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">2,300%</td>
                        </tr>
                        <tr className="border-b border-gray-200 bg-blue-50">
                          <td className="px-6 py-4 font-semibold text-gray-900">アポイント獲得率</td>
                          <td className="px-6 py-4 text-center text-gray-700">4%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">22%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">450%</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="px-6 py-4 font-semibold text-gray-900">新規開業医シェア</td>
                          <td className="px-6 py-4 text-center text-gray-700">8%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">35%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">338%</td>
                        </tr>
                        <tr className="border-b border-gray-200 bg-blue-50">
                          <td className="px-6 py-4 font-semibold text-gray-900">平均受注単価</td>
                          <td className="px-6 py-4 text-center text-gray-700">800万円</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">1,500万円</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">88%</td>
                        </tr>
                        <tr className="bg-blue-50">
                          <td className="px-6 py-4 font-semibold text-gray-900 rounded-bl-xl">営業効率</td>
                          <td className="px-6 py-4 text-center text-gray-700">8名体制</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">LYDIA+2名</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg rounded-br-xl">人員75%削減</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="mt-6 bg-blue-100 rounded-xl p-6 border-l-4 border-blue-500">
                  <p className="text-lg text-gray-800 italic flex items-start gap-3">
                    <span className="text-2xl">💬</span>
                    <span>「開業医へのファーストコンタクトで圧倒的な差がつきました」（代表取締役）</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 不動産営業の導入事例 */}
      <section id="realestate" className="py-20 bg-gray-50 scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                  <span className="text-4xl">🏠</span>
                </div>
                <div>
                  <h2 className="text-3xl font-bold">不動産営業の導入事例</h2>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 space-y-8">
              {/* 企業概要 */}
              <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">企業概要</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">企業名</p>
                    <p className="text-lg font-semibold text-gray-900">関西不動産販売株式会社</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">規模</p>
                    <p className="text-lg font-semibold text-gray-900">従業員80名、投資用不動産販売</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">導入理由</p>
                    <p className="text-lg font-semibold text-gray-900">反響営業の効率化、アポ率向上</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">導入プラン</p>
                    <p className="text-lg font-semibold text-blue-600">プロフェッショナルプラン</p>
                  </div>
                </div>
              </div>

              {/* 導入前の状況 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">❌</span>
                  導入前の状況
                </h3>
                <div className="bg-red-50 rounded-2xl p-6 border border-red-100 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">Web問い合わせへの初動が遅く、半数以上が失注</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">営業20名体制でも月300件の反響に対応しきれない</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">土日の問い合わせ対応が翌週になり機会損失</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">追客が属人的で、優良顧客を見逃すケース多発</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">営業マンによって成約率に5倍の差</p>
                  </div>
                </div>
                <div className="mt-6 bg-gray-100 rounded-xl p-6 border-l-4 border-gray-400">
                  <p className="text-lg text-gray-700 italic flex items-start gap-3">
                    <span className="text-2xl">💬</span>
                    <span>「投資用不動産は初動が命。でも人力では限界がありました」（営業部長）</span>
                  </p>
                </div>
              </div>

              {/* 営業統括インテリジェンス『LYDIA』を導入した結果 */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
                <h3 className="text-3xl font-bold mb-2 text-center">営業統括インテリジェンス『LYDIA』を導入した結果</h3>
              </div>

              {/* 実際の営業フロー例 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">📞</span>
                  実際の営業フロー例
                </h3>
                <div className="space-y-6">
                  <div className="bg-blue-50 rounded-xl p-6 border-l-4 border-blue-500">
                    <p className="font-bold text-blue-900 mb-3 text-lg">物件問い合わせへの即時対応</p>
                    <div className="space-y-3">
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-gray-600">お客様:</span>「サイトで見た渋谷の物件、まだありますか？」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span>「お問い合わせありがとうございます！渋谷の物件ですね。大変人気のエリアですので、すぐに担当者から詳細をご案内させていただきます。ご希望の価格帯はおいくらぐらいでしょうか？」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-gray-600">お客様:</span>「5,000万円前後で探しています」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span>「承知いたしました。そのご予算ですと、渋谷以外にも表参道や恵比寿にも良い物件がある可能性があります。まとめてご案内させていただくことも可能ですが、ご興味ございますか？」</p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg p-4 font-bold text-center">
                        → 複数エリアの内覧意向を確認
                      </div>
                    </div>
                  </div>

                  <div className="bg-indigo-50 rounded-xl p-6 border-l-4 border-indigo-500">
                    <p className="font-bold text-indigo-900 mb-3 text-lg">価格交渉への対応</p>
                    <div className="space-y-3">
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-gray-600">お客様:</span>「もう少し安くなりませんか？」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span>「価格のご相談ですね。大切なことですので、担当者から詳しくご相談させていただきます。ちなみに、現金一括でのご購入でしょうか？それともローンをご利用予定でしょうか？」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-gray-600">お客様:</span>「ローンを組む予定です」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span>「承知いたしました。ローンの事前審査はお済みでしょうか？審査がお済みですと、交渉もスムーズに進められることが多いんです」</p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg p-4 font-bold text-center">
                        → 購入意欲と準備状況を確認
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* LYDIA（AIエージェント）の役割 */}
              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-8 border border-indigo-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">🤖</span>
                  LYDIA（AIエージェント）の役割
                </h3>
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <p className="text-xl font-bold text-blue-600 mb-4">不動産業界特化の営業機能</p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">エリアや価格帯など基本的な要望をヒアリング</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">「詳細は担当者から」と適切にバトンタッチ</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">「他の方も検討中」など緊急性を適切に演出</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">内覧希望日時の聞き取りと記録</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">長期検討客への定期的なフォロー</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* 導入後の成果 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">📊</span>
                  導入後の成果
                </h3>
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                  <p className="text-xl font-bold text-blue-600 mb-6">数値で見る改善効果</p>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-blue-600 text-white">
                          <th className="px-6 py-4 text-left text-lg font-bold rounded-tl-xl">指標</th>
                          <th className="px-6 py-4 text-center text-lg font-bold">導入前</th>
                          <th className="px-6 py-4 text-center text-lg font-bold">導入後</th>
                          <th className="px-6 py-4 text-center text-lg font-bold rounded-tr-xl">改善率</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white">
                        <tr className="border-b border-gray-200">
                          <td className="px-6 py-4 font-semibold text-gray-900">初動対応率（1時間以内）</td>
                          <td className="px-6 py-4 text-center text-gray-700">25%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">100%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">300%</td>
                        </tr>
                        <tr className="border-b border-gray-200 bg-blue-50">
                          <td className="px-6 py-4 font-semibold text-gray-900">内覧アポ獲得率</td>
                          <td className="px-6 py-4 text-center text-gray-700">3%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">18%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">500%</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="px-6 py-4 font-semibold text-gray-900">月間成約数</td>
                          <td className="px-6 py-4 text-center text-gray-700">15件</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">95件</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">533%</td>
                        </tr>
                        <tr className="border-b border-gray-200 bg-blue-50">
                          <td className="px-6 py-4 font-semibold text-gray-900">成約までの期間</td>
                          <td className="px-6 py-4 text-center text-gray-700">45日</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">12日</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">▲73%</td>
                        </tr>
                        <tr className="bg-blue-50">
                          <td className="px-6 py-4 font-semibold text-gray-900 rounded-bl-xl">営業一人あたり売上</td>
                          <td className="px-6 py-4 text-center text-gray-700">500万円/月</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">2,500万円/月</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg rounded-br-xl">400%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="mt-6 bg-blue-100 rounded-xl p-6 border-l-4 border-blue-500">
                  <p className="text-lg text-gray-800 italic flex items-start gap-3">
                    <span className="text-2xl">💬</span>
                    <span>「導入後、売上が5倍になりました。もう人力営業には戻れません」（代表取締役）</span>
                  </p>
                </div>
              </div>

              {/* 導入で実現した変化 */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">🎯</span>
                  導入で実現した変化
                </h3>
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-6 shadow-sm">
                    <p className="text-xl font-bold text-blue-600 mb-2">年間効果</p>
                    <p className="text-lg">営業コスト削減1,800万円 + 売上増加4.2億円</p>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-sm">
                    <p className="text-xl font-bold text-blue-600 mb-2">定性的効果</p>
                    <p className="text-lg">土日も完全対応、営業品質の標準化、新人でもベテラン級の営業が可能に</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 医療・クリニック業界の導入事例 */}
      <section id="medical" className="py-20 bg-white scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                  <span className="text-4xl">🏥</span>
                </div>
                <div>
                  <h2 className="text-3xl font-bold">医療・クリニック業界の導入事例</h2>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 space-y-8">
              {/* 企業概要 */}
              <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">企業概要</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">企業名</p>
                    <p className="text-lg font-semibold text-gray-900">メディカルマーケティング株式会社</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">規模</p>
                    <p className="text-lg font-semibold text-gray-900">従業員45名、クリニック向け医療機器販売</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">導入理由</p>
                    <p className="text-lg font-semibold text-gray-900">新規開業医の開拓、アポ獲得率向上</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">導入プラン</p>
                    <p className="text-lg font-semibold text-blue-600">プロフェッショナルプラン</p>
                  </div>
                </div>
              </div>

              {/* 導入前の状況 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">❌</span>
                  導入前の状況
                </h3>
                <div className="bg-red-50 rounded-2xl p-6 border border-red-100 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">新規開業情報を入手しても、アプローチが遅れて失注</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">医師の多忙により、電話がつながらない</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">営業8名で月50件程度しかアプローチできない</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">専門用語を理解できる営業人材の採用・教育が困難</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">競合他社に先を越されるケースが多発</p>
                  </div>
                </div>
                <div className="mt-6 bg-gray-100 rounded-xl p-6 border-l-4 border-gray-400">
                  <p className="text-lg text-gray-700 italic flex items-start gap-3">
                    <span className="text-2xl">💬</span>
                    <span>「医療業界は特殊で、営業の教育に時間がかかりすぎていました」（営業本部長）</span>
                  </p>
                </div>
              </div>

              {/* 営業統括インテリジェンス『LYDIA』を導入した結果 */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
                <h3 className="text-3xl font-bold mb-2 text-center">営業統括インテリジェンス『LYDIA』を導入した結果</h3>
              </div>

              {/* 実際の営業フロー例 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">📞</span>
                  実際の営業フロー例
                </h3>
                <div className="space-y-6">
                  <div className="bg-blue-50 rounded-xl p-6 border-l-4 border-blue-500">
                    <p className="font-bold text-blue-900 mb-3 text-lg">新規開業情報入手後（当日深夜）</p>
                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span> メール「開業おめでとうございます。医療機器の初期費用を最大40%削減できるプランをご用意しました」</p>
                    </div>
                  </div>

                  <div className="bg-indigo-50 rounded-xl p-6 border-l-4 border-indigo-500">
                    <p className="font-bold text-indigo-900 mb-3 text-lg">翌朝の架電（診療前の時間帯）</p>
                    <div className="space-y-3">
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-gray-600">ドクター:</span>「朝早くすみません、どういった内容でしょうか？」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span>「お忙しいところ恐れ入ります。2分だけお時間をいただけますか。昨夜メールした医療機器のリースプランの件です。CTやMRIの初期投資を大幅に削減できます」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-gray-600">ドクター:</span>「初期投資を抑えられるのは助かりますね」</p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg p-4 font-bold text-center">
                        → 詳細商談のアポイント獲得
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* LYDIA（AIエージェント）の役割 */}
              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-8 border border-indigo-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">🤖</span>
                  LYDIA（AIエージェント）の役割
                </h3>
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <p className="text-xl font-bold text-blue-600 mb-4">医療業界特化の営業機能</p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">医療専門用語を正確に理解・使用</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">診療時間外の最適なタイミングで接触</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">開業準備の段階に応じた提案</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">薬事法に準拠した適切な表現</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* 導入後の成果 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">📊</span>
                  導入後の成果
                </h3>
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                  <p className="text-xl font-bold text-blue-600 mb-6">数値で見る改善効果</p>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-blue-600 text-white">
                          <th className="px-6 py-4 text-left text-lg font-bold rounded-tl-xl">指標</th>
                          <th className="px-6 py-4 text-center text-lg font-bold">導入前</th>
                          <th className="px-6 py-4 text-center text-lg font-bold">導入後</th>
                          <th className="px-6 py-4 text-center text-lg font-bold rounded-tr-xl">改善率</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white">
                        <tr className="border-b border-gray-200">
                          <td className="px-6 py-4 font-semibold text-gray-900">月間アプローチ数</td>
                          <td className="px-6 py-4 text-center text-gray-700">50件</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">1,200件</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">2,300%</td>
                        </tr>
                        <tr className="border-b border-gray-200 bg-blue-50">
                          <td className="px-6 py-4 font-semibold text-gray-900">アポイント獲得率</td>
                          <td className="px-6 py-4 text-center text-gray-700">4%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">22%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">450%</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="px-6 py-4 font-semibold text-gray-900">新規開業医シェア</td>
                          <td className="px-6 py-4 text-center text-gray-700">8%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">35%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">338%</td>
                        </tr>
                        <tr className="border-b border-gray-200 bg-blue-50">
                          <td className="px-6 py-4 font-semibold text-gray-900">平均受注単価</td>
                          <td className="px-6 py-4 text-center text-gray-700">800万円</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">1,500万円</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">88%</td>
                        </tr>
                        <tr className="bg-blue-50">
                          <td className="px-6 py-4 font-semibold text-gray-900 rounded-bl-xl">営業効率</td>
                          <td className="px-6 py-4 text-center text-gray-700">8名体制</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">LYDIA+2名</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg rounded-br-xl">人員75%削減</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="mt-6 bg-blue-100 rounded-xl p-6 border-l-4 border-blue-500">
                  <p className="text-lg text-gray-800 italic flex items-start gap-3">
                    <span className="text-2xl">💬</span>
                    <span>「開業医へのファーストコンタクトで圧倒的な差がつきました」（代表取締役）</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 製造業（BtoB）の導入事例 */}
      <section id="manufacturing" className="py-20 bg-gray-50 scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                  <span className="text-4xl">🏭</span>
                </div>
                <div>
                  <h2 className="text-3xl font-bold">製造業（BtoB）の導入事例</h2>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 space-y-8">
              {/* 企業概要 */}
              <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">企業概要</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">企業名</p>
                    <p className="text-lg font-semibold text-gray-900">東海精密機械株式会社</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">規模</p>
                    <p className="text-lg font-semibold text-gray-900">従業員150名、産業用部品製造</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">導入理由</p>
                    <p className="text-lg font-semibold text-gray-900">新規取引先開拓、見積もり対応の効率化</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">導入プラン</p>
                    <p className="text-lg font-semibold text-blue-600">エンタープライズプラン</p>
                  </div>
                </div>
              </div>

              {/* 導入前の状況 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">❌</span>
                  導入前の状況
                </h3>
                <div className="bg-red-50 rounded-2xl p-6 border border-red-100 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">展示会で名刺交換した1,000社にフォローできない</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">見積もり依頼への対応が遅く、商機を逃す</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">技術営業ができる人材が不足</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">既存顧客への新商品提案ができていない</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">営業活動が属人的で、ノウハウが共有されない</p>
                  </div>
                </div>
                <div className="mt-6 bg-gray-100 rounded-xl p-6 border-l-4 border-gray-400">
                  <p className="text-lg text-gray-700 italic flex items-start gap-3">
                    <span className="text-2xl">💬</span>
                    <span>「技術と営業の両方ができる人材は本当に希少で困っていました」（取締役営業部長）</span>
                  </p>
                </div>
              </div>

              {/* 営業統括インテリジェンス『LYDIA』を導入した結果 */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
                <h3 className="text-3xl font-bold mb-2 text-center">営業統括インテリジェンス『LYDIA』を導入した結果</h3>
              </div>

              {/* 実際の営業フロー例 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">📞</span>
                  実際の営業フロー例
                </h3>
                <div className="space-y-6">
                  <div className="bg-blue-50 rounded-xl p-6 border-l-4 border-blue-500">
                    <p className="font-bold text-blue-900 mb-3 text-lg">展示会後のフォロー</p>
                    <div className="bg-white rounded-lg p-4 shadow-sm">
                      <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span> 「先日は弊社ブースにお越しいただきありがとうございました。ご興味を持たれた精密加工技術の詳細資料をお送りします」</p>
                    </div>
                  </div>

                  <div className="bg-indigo-50 rounded-xl p-6 border-l-4 border-indigo-500">
                    <p className="font-bold text-indigo-900 mb-3 text-lg">技術的な問い合わせ対応</p>
                    <div className="space-y-3">
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-gray-600">お客様:</span>「公差±0.001mmは本当に実現できるんですか？」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span>「はい、弊社の5軸加工機と独自の温度管理システムにより、安定的に実現しています。実際に自動車部品メーカーA社様では、不良率を0.01%以下に抑えています」</p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg p-4 font-bold text-center">
                        → サンプル製作の受注
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* LYDIA（AIエージェント）の役割 */}
              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-8 border border-indigo-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">🤖</span>
                  LYDIA（AIエージェント）の役割
                </h3>
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <p className="text-xl font-bold text-blue-600 mb-4">製造業特化の営業機能</p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">技術仕様を正確に理解し説明</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">見積もり依頼への迅速な一次回答</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">業界別の品質要求を把握した提案</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">納期調整の事前確認</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* 導入後の成果 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">📊</span>
                  導入後の成果
                </h3>
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                  <p className="text-xl font-bold text-blue-600 mb-6">数値で見る改善効果</p>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-blue-600 text-white">
                          <th className="px-6 py-4 text-left text-lg font-bold rounded-tl-xl">指標</th>
                          <th className="px-6 py-4 text-center text-lg font-bold">導入前</th>
                          <th className="px-6 py-4 text-center text-lg font-bold">導入後</th>
                          <th className="px-6 py-4 text-center text-lg font-bold rounded-tr-xl">改善率</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white">
                        <tr className="border-b border-gray-200">
                          <td className="px-6 py-4 font-semibold text-gray-900">展示会フォロー率</td>
                          <td className="px-6 py-4 text-center text-gray-700">10%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">100%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">900%</td>
                        </tr>
                        <tr className="border-b border-gray-200 bg-blue-50">
                          <td className="px-6 py-4 font-semibold text-gray-900">見積もり提出速度</td>
                          <td className="px-6 py-4 text-center text-gray-700">3日</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">即日</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">▲67%</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="px-6 py-4 font-semibold text-gray-900">新規取引先獲得</td>
                          <td className="px-6 py-4 text-center text-gray-700">5社/月</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">45社/月</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">800%</td>
                        </tr>
                        <tr className="border-b border-gray-200 bg-blue-50">
                          <td className="px-6 py-4 font-semibold text-gray-900">受注単価</td>
                          <td className="px-6 py-4 text-center text-gray-700">250万円</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">420万円</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">68%</td>
                        </tr>
                        <tr className="bg-blue-50">
                          <td className="px-6 py-4 font-semibold text-gray-900 rounded-bl-xl">営業利益率</td>
                          <td className="px-6 py-4 text-center text-gray-700">12%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">23%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg rounded-br-xl">92%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="mt-6 bg-blue-100 rounded-xl p-6 border-l-4 border-blue-500">
                  <p className="text-lg text-gray-800 italic flex items-start gap-3">
                    <span className="text-2xl">💬</span>
                    <span>「技術営業の属人性が解消され、組織全体の営業力が向上しました」（代表取締役）</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EC・通販事業者の導入事例 */}
      <section id="ec" className="py-20 bg-white scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                  <span className="text-4xl">🛒</span>
                </div>
                <div>
                  <h2 className="text-3xl font-bold">EC・通販事業者の導入事例</h2>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 space-y-8">
              {/* 企業概要 */}
              <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">企業概要</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">企業名</p>
                    <p className="text-lg font-semibold text-gray-900">株式会社ビューティーダイレクト</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">規模</p>
                    <p className="text-lg font-semibold text-gray-900">従業員60名、化粧品・健康食品EC</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">導入理由</p>
                    <p className="text-lg font-semibold text-gray-900">問い合わせ対応の効率化、リピート率向上</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">導入プラン</p>
                    <p className="text-lg font-semibold text-blue-600">プロフェッショナルプラン</p>
                  </div>
                </div>
              </div>

              {/* 導入前の状況 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">❌</span>
                  導入前の状況
                </h3>
                <div className="bg-red-50 rounded-2xl p-6 border border-red-100 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">問い合わせメールの返信に1-2日かかる</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">電話問い合わせの50%以上を取りこぼし</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">新規顧客へのフォローが手動で漏れが多い</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">休眠顧客3万名への再アプローチができていない</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">電話でのアップセル・クロスセルの機会損失</p>
                  </div>
                </div>
                <div className="mt-6 bg-gray-100 rounded-xl p-6 border-l-4 border-gray-400">
                  <p className="text-lg text-gray-700 italic flex items-start gap-3">
                    <span className="text-2xl">💬</span>
                    <span>「ECでも電話は重要。でも対応しきれていませんでした」（マーケティング部長）</span>
                  </p>
                </div>
              </div>

              {/* 営業統括インテリジェンス『LYDIA』を導入した結果 */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
                <h3 className="text-3xl font-bold mb-2 text-center">営業統括インテリジェンス『LYDIA』を導入した結果</h3>
              </div>

              {/* 実際の営業フロー例 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">📞</span>
                  実際の営業フロー例
                </h3>
                <div className="space-y-6">
                  <div className="bg-blue-50 rounded-xl p-6 border-l-4 border-blue-500">
                    <p className="font-bold text-blue-900 mb-3 text-lg">新規購入者リストへのアプローチ</p>
                    <div className="space-y-3">
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span> 「先月ご購入いただいた美容液、お肌に合いましたか？」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-gray-600">お客様:</span>「すごく良かったです！でも量が少なくて...」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span>「ありがとうございます！実は定期購入なら容量1.5倍の特別サイズをご用意していまして、しかも20%OFFなんです」</p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg p-4 font-bold text-center">
                        → 定期購入への切り替え成功
                      </div>
                    </div>
                  </div>

                  <div className="bg-indigo-50 rounded-xl p-6 border-l-4 border-indigo-500">
                    <p className="font-bold text-indigo-900 mb-3 text-lg">休眠顧客の掘り起こし</p>
                    <div className="space-y-3">
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span>「以前ご愛用いただいていた○○様。新しくなった商品を特別価格でお試しいただけます」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-gray-600">お客様:</span>「そういえば最近買ってなかったな」</p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg p-4 font-bold text-center">
                        → 休眠顧客の20%が再購入
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* LYDIA（AIエージェント）の役割 */}
              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-8 border border-indigo-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">🤖</span>
                  LYDIA（AIエージェント）の役割
                </h3>
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <p className="text-xl font-bold text-blue-600 mb-4">EC事業特化の営業機能</p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">購入履歴に基づいた最適なタイミングでの架電</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">商品知識を活かした的確なアドバイス</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">定期購入への自然な誘導</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">休眠顧客リストへの効率的なアプローチ</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* 導入後の成果 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">📊</span>
                  導入後の成果
                </h3>
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                  <p className="text-xl font-bold text-blue-600 mb-6">数値で見る改善効果</p>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-blue-600 text-white">
                          <th className="px-6 py-4 text-left text-lg font-bold rounded-tl-xl">指標</th>
                          <th className="px-6 py-4 text-center text-lg font-bold">導入前</th>
                          <th className="px-6 py-4 text-center text-lg font-bold">導入後</th>
                          <th className="px-6 py-4 text-center text-lg font-bold rounded-tr-xl">改善率</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white">
                        <tr className="border-b border-gray-200">
                          <td className="px-6 py-4 font-semibold text-gray-900">問い合わせ対応率</td>
                          <td className="px-6 py-4 text-center text-gray-700">45%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">95%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">111%</td>
                        </tr>
                        <tr className="border-b border-gray-200 bg-blue-50">
                          <td className="px-6 py-4 font-semibold text-gray-900">電話からの追加注文</td>
                          <td className="px-6 py-4 text-center text-gray-700">月50件</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">月680件</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">1,260%</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="px-6 py-4 font-semibold text-gray-900">リピート率（3回目）</td>
                          <td className="px-6 py-4 text-center text-gray-700">15%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">38%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">153%</td>
                        </tr>
                        <tr className="border-b border-gray-200 bg-blue-50">
                          <td className="px-6 py-4 font-semibold text-gray-900">休眠顧客復活率</td>
                          <td className="px-6 py-4 text-center text-gray-700">1%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">20%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">1,900%</td>
                        </tr>
                        <tr className="bg-blue-50">
                          <td className="px-6 py-4 font-semibold text-gray-900 rounded-bl-xl">平均LTV</td>
                          <td className="px-6 py-4 text-center text-gray-700">25,000円</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">58,000円</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg rounded-br-xl">132%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="mt-6 bg-blue-100 rounded-xl p-6 border-l-4 border-blue-500">
                  <p className="text-lg text-gray-800 italic flex items-start gap-3">
                    <span className="text-2xl">💬</span>
                    <span>「メールだけでは伝わらない価値を、電話で伝えられるようになりました」（代表取締役）</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 教育・スクール業界の導入事例 */}
      <section id="education" className="py-20 bg-gray-50 scroll-mt-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
            {/* Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                  <span className="text-4xl">🎓</span>
                </div>
                <div>
                  <h2 className="text-3xl font-bold">教育・スクール業界の導入事例</h2>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-8 space-y-8">
              {/* 企業概要 */}
              <div className="bg-blue-50 rounded-2xl p-6 border border-blue-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">企業概要</h3>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">企業名</p>
                    <p className="text-lg font-semibold text-gray-900">グローバルキャリアアカデミー株式会社</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">規模</p>
                    <p className="text-lg font-semibold text-gray-900">従業員35名、資格スクール・企業研修</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">導入理由</p>
                    <p className="text-lg font-semibold text-gray-900">資料請求後の成約率向上、法人開拓</p>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm">
                    <p className="text-sm text-gray-600 mb-1">導入プラン</p>
                    <p className="text-lg font-semibold text-blue-600">プロフェッショナルプラン</p>
                  </div>
                </div>
              </div>

              {/* 導入前の状況 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">❌</span>
                  導入前の状況
                </h3>
                <div className="bg-red-50 rounded-2xl p-6 border border-red-100 space-y-3">
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">資料請求者の70%が初回接触できずに離脱</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">説明会予約率が5%と低迷</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">法人営業ができる人材が不足</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">競合他社の積極的な営業に顧客を奪われる</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-red-500 font-bold text-xl mt-1">❌</span>
                    <p className="text-lg text-gray-800">受講生の進捗フォローが不十分で離脱率が高い</p>
                  </div>
                </div>
                <div className="mt-6 bg-gray-100 rounded-xl p-6 border-l-4 border-gray-400">
                  <p className="text-lg text-gray-700 italic flex items-start gap-3">
                    <span className="text-2xl">💬</span>
                    <span>「教育は情熱が大事。でもそれを24時間伝えることはできませんでした」（スクール長）</span>
                  </p>
                </div>
              </div>

              {/* 営業統括インテリジェンス『LYDIA』を導入した結果 */}
              <div className="bg-gradient-to-br from-blue-600 to-indigo-600 rounded-2xl p-8 text-white">
                <h3 className="text-3xl font-bold mb-2 text-center">営業統括インテリジェンス『LYDIA』を導入した結果</h3>
              </div>

              {/* 実際の営業フロー例 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">📞</span>
                  実際の営業フロー例
                </h3>
                <div className="space-y-6">
                  <div className="bg-blue-50 rounded-xl p-6 border-l-4 border-blue-500">
                    <p className="font-bold text-blue-900 mb-3 text-lg">資料請求後の営業フロー</p>
                    <div className="space-y-3">
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span> 「資料請求ありがとうございます。今なら特別に、合格者の勉強法をまとめた非売品のガイドブックもプレゼントしています」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-gray-600">見込み客:</span>「仕事しながら本当に合格できるか不安で...」</p>
                      </div>
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span>「お気持ちよく分かります。実は当校の合格者の87%が働きながら合格されています。週3時間の学習時間を確保できれば十分可能です。無料カウンセリングで、あなたに最適な学習プランをご提案いたします」</p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg p-4 font-bold text-center">
                        → 説明会予約獲得
                      </div>
                    </div>
                  </div>

                  <div className="bg-indigo-50 rounded-xl p-6 border-l-4 border-indigo-500">
                    <p className="font-bold text-indigo-900 mb-3 text-lg">法人向けアプローチ</p>
                    <div className="space-y-3">
                      <div className="bg-white rounded-lg p-4 shadow-sm">
                        <p className="text-gray-800"><span className="font-bold text-blue-600">LYDIA:</span>「御社の社員研修について、助成金を活用して実質無料で実施できるプランがございます」</p>
                      </div>
                      <div className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-lg p-4 font-bold text-center">
                        → 企業研修の商談獲得
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* LYDIA（AIエージェント）の役割 */}
              <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-8 border border-indigo-100">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">🤖</span>
                  LYDIA（AIエージェント）の役割
                </h3>
                <div className="bg-white rounded-xl p-6 shadow-sm">
                  <p className="text-xl font-bold text-blue-600 mb-4">教育業界特化の営業機能</p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">資格や講座の詳細知識を正確に説明</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">学習への不安に寄り添う共感的な対話</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">助成金や給付金の案内</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="text-blue-500 font-bold text-xl mt-1">✓</span>
                      <span className="text-lg text-gray-800">競合との差別化ポイントを的確に訴求</span>
                    </li>
                  </ul>
                </div>
              </div>

              {/* 導入後の成果 */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">📊</span>
                  導入後の成果
                </h3>
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-6 border border-blue-100">
                  <p className="text-xl font-bold text-blue-600 mb-6">数値で見る改善効果</p>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-blue-600 text-white">
                          <th className="px-6 py-4 text-left text-lg font-bold rounded-tl-xl">指標</th>
                          <th className="px-6 py-4 text-center text-lg font-bold">導入前</th>
                          <th className="px-6 py-4 text-center text-lg font-bold">導入後</th>
                          <th className="px-6 py-4 text-center text-lg font-bold rounded-tr-xl">改善率</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white">
                        <tr className="border-b border-gray-200">
                          <td className="px-6 py-4 font-semibold text-gray-900">資料請求→説明会予約率</td>
                          <td className="px-6 py-4 text-center text-gray-700">5%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">32%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">540%</td>
                        </tr>
                        <tr className="border-b border-gray-200 bg-blue-50">
                          <td className="px-6 py-4 font-semibold text-gray-900">説明会→申込率</td>
                          <td className="px-6 py-4 text-center text-gray-700">20%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">45%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">125%</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="px-6 py-4 font-semibold text-gray-900">法人契約数</td>
                          <td className="px-6 py-4 text-center text-gray-700">2社/月</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">18社/月</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">800%</td>
                        </tr>
                        <tr className="border-b border-gray-200 bg-blue-50">
                          <td className="px-6 py-4 font-semibold text-gray-900">受講継続率（6ヶ月）</td>
                          <td className="px-6 py-4 text-center text-gray-700">60%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">85%</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg">42%</td>
                        </tr>
                        <tr className="bg-blue-50">
                          <td className="px-6 py-4 font-semibold text-gray-900 rounded-bl-xl">平均単価</td>
                          <td className="px-6 py-4 text-center text-gray-700">15万円</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold">28万円</td>
                          <td className="px-6 py-4 text-center text-blue-600 font-bold text-lg rounded-br-xl">87%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="mt-6 bg-blue-100 rounded-xl p-6 border-l-4 border-blue-500">
                  <p className="text-lg text-gray-800 italic flex items-start gap-3">
                    <span className="text-2xl">💬</span>
                    <span>「AIが24時間、情熱を持って営業してくれる。これは革命です」（代表取締役）</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* その他の業界（概要） */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">その他の業界</h2>
            <p className="text-xl text-gray-600">様々な業界で圧倒的な成果を実現</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* 人材派遣業 */}
            <div id="recruitment" className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl shadow-xl p-8 border-2 border-pink-200 scroll-mt-32">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md">
                  <span className="text-3xl">👥</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">人材派遣業</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-1">企業開拓数</p>
                  <p className="text-2xl font-bold text-pink-600">50社/月 → 800社/月</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-1">稼働率</p>
                  <p className="text-2xl font-bold text-pink-600">65% → 89%</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-1">粗利益</p>
                  <p className="text-2xl font-bold text-pink-600">+340%</p>
                </div>
              </div>
            </div>

            {/* 広告代理店 */}
            <div id="marketing" className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl shadow-xl p-8 border-2 border-pink-200 scroll-mt-32">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md">
                  <span className="text-3xl">📢</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">広告代理店</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-1">新規獲得</p>
                  <p className="text-2xl font-bold text-pink-600">10件/月 → 120件/月</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-1">平均単価</p>
                  <p className="text-2xl font-bold text-pink-600">30万円 → 85万円</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-1">解約率</p>
                  <p className="text-2xl font-bold text-pink-600">15% → 3%</p>
                </div>
              </div>
            </div>

            {/* コンサルティング */}
            <div id="consulting" className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl shadow-xl p-8 border-2 border-pink-200 scroll-mt-32">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md">
                  <span className="text-3xl">🎯</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">コンサルティング</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-1">商談数</p>
                  <p className="text-2xl font-bold text-pink-600">20件/月 → 200件/月</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-1">成約率</p>
                  <p className="text-2xl font-bold text-pink-600">5% → 22%</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-1">顧客単価</p>
                  <p className="text-2xl font-bold text-pink-600">+180%</p>
                </div>
              </div>
            </div>

            {/* 士業 */}
            <div id="professional" className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl shadow-xl p-8 border-2 border-pink-200 scroll-mt-32">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md">
                  <span className="text-3xl">⚖</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">士業（税理士・社労士）</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-1">顧問先獲得</p>
                  <p className="text-2xl font-bold text-pink-600">2件/月 → 35件/月</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-1">紹介依存度</p>
                  <p className="text-2xl font-bold text-pink-600">80% → 20%</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-1">売上</p>
                  <p className="text-2xl font-bold text-pink-600">+450%</p>
                </div>
              </div>
            </div>

            {/* 通信・回線販売 */}
            <div id="telecom" className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl shadow-xl p-8 border-2 border-pink-200 scroll-mt-32">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md">
                  <span className="text-3xl">📡</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">通信・回線販売</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-1">切り替え提案数</p>
                  <p className="text-2xl font-bold text-pink-600">300件/月 → 5,000件/月</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-1">成約率</p>
                  <p className="text-2xl font-bold text-pink-600">1.5% → 8.5%</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-1">手数料収入</p>
                  <p className="text-2xl font-bold text-pink-600">+680%</p>
                </div>
              </div>
            </div>

            {/* オフィス機器販売 */}
            <div id="office" className="bg-gradient-to-br from-pink-50 to-rose-50 rounded-2xl shadow-xl p-8 border-2 border-pink-200 scroll-mt-32">
              <div className="flex items-center gap-4 mb-6">
                <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center shadow-md">
                  <span className="text-3xl">🖥</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900">オフィス機器販売</h3>
              </div>
              <div className="space-y-4">
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-1">訪問効率</p>
                  <p className="text-2xl font-bold text-pink-600">1日5件 → 商談のみ</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-1">成約率</p>
                  <p className="text-2xl font-bold text-pink-600">8% → 35%</p>
                </div>
                <div className="bg-white rounded-xl p-4 shadow-sm">
                  <p className="text-sm text-gray-600 mb-1">営業コスト</p>
                  <p className="text-2xl font-bold text-pink-600">▲75%</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* MIRA Section */}
      <MiraSection />

      {/* Final CTA */}
      <section className="relative py-20 overflow-hidden rounded-2xl mx-4 sm:mx-6">
        <div className="absolute inset-0 rounded-2xl overflow-hidden">
          <img 
            src="https://readdy.ai/api/search-image?query=professional%20business%20team%20working%20together%20in%20modern%20office%20with%20technology%20screens%20and%20data%20analytics%20displays%20corporate%20environment%20confident%20professionals%20high%20quality%20photography&width=1200&height=400&seq=lydia-cases-cta-bg&orientation=landscape" 
            alt="LYDIA Background" 
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-600/80 via-blue-600/70 to-blue-600/80"></div>
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
          <h2 className="text-4xl font-bold mb-8">今すぐ営業を自動化する</h2>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
            <button 
              onClick={() => window.REACT_APP_NAVIGATE('/lydia/signup')}
              className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap shadow-lg"
            >
              5分でAI営業を始める
            </button>
          </div>

          <p className="text-lg">
            お電話でのご相談: <a href="tel:03-3333-5555" className="font-bold underline hover:text-gray-200">03-3333-5555</a><br />
            <span className="text-sm opacity-90">（SOPHIAが対応いたします）</span>
          </p>
        </div>
      </section>

      <Footer />
    </div>
  );
}
