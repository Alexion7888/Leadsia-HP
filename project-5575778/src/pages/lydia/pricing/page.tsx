import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../../home/components/Footer';
import MiraSection from '../../home/components/MiraSection';

export default function LydiaPricingPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  const [scrolled, setScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const menuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [showSimulator, setShowSimulator] = useState(false);
  const [simulatorStep, setSimulatorStep] = useState(1);
  const [simulatorData, setSimulatorData] = useState({ cost: '', services: [] as string[], employees: '' });
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const pricingCanvasRef = useRef<HTMLCanvasElement>(null);

  const calculateSavings = () => {
    let currentCost = 0;
    if (simulatorData.cost === 'under50') currentCost = 40;
    else if (simulatorData.cost === '50-100') currentCost = 75;
    else if (simulatorData.cost === '100-300') currentCost = 200;
    else if (simulatorData.cost === 'over300') currentCost = 400;

    let leadsiaBaseCost = 0;
    if (simulatorData.services.includes('sophia')) leadsiaBaseCost += 7.98;
    if (simulatorData.services.includes('alice')) leadsiaBaseCost += 9.98;
    if (simulatorData.services.includes('lydia')) leadsiaBaseCost += 29.8;

    const monthlySavings = currentCost - leadsiaBaseCost;
    const yearlySavings = monthlySavings * 12;
    const roi = leadsiaBaseCost / monthlySavings;

    return {
      currentCost,
      leadsiaBaseCost,
      monthlySavings: monthlySavings.toFixed(1),
      yearlySavings: yearlySavings.toFixed(1),
      roi
    };
  };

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

  const openSimulator = () => {
    setShowSimulator(true);
    setSimulatorStep(1);
    setSimulatorData({ cost: '', services: [], employees: '' });
  };

  const closeSimulator = () => {
    setShowSimulator(false);
    setSimulatorStep(1);
    setSimulatorData({ cost: '', services: [], employees: '' });
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    
    // Golden Coin Rain Animation
    const canvas = pricingCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    canvas.width = window.innerWidth;
    canvas.height = 800;

    const coins: Array<{
      x: number;
      y: number;
      speed: number;
      size: number;
      rotation: number;
      rotationSpeed: number;
    }> = [];

    // 最初から画面全体にコインを配置（0から800の範囲に均等に配置）
    for (let i = 0; i < 30; i++) {
      coins.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height, // 最初から画面全体に配置
        speed: 1 + Math.random() * 2,
        size: 20 + Math.random() * 15,
        rotation: Math.random() * Math.PI * 2,
        rotationSpeed: (Math.random() - 0.5) * 0.1
      });
    }

    function animate() {
      if (!canvas || !ctx) return;
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      coins.forEach((coin) => {
        ctx.save();
        ctx.translate(coin.x, coin.y);
        ctx.rotate(coin.rotation);

        ctx.fillStyle = '#FFD700';
        ctx.beginPath();
        ctx.ellipse(0, 0, coin.size, coin.size * 0.3, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#FFA500';
        ctx.lineWidth = 2;
        ctx.stroke();

        ctx.restore();

        coin.y += coin.speed;
        coin.rotation += coin.rotationSpeed;

        if (coin.y > canvas.height) {
          coin.y = -50;
          coin.x = Math.random() * canvas.width;
        }
      });

      requestAnimationFrame(animate);
    }

    animate();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      if (menuTimeoutRef.current) {
        clearTimeout(menuTimeoutRef.current);
      }
    };
  }, []);

  return (
    <div className="min-h-screen bg-white">
      {/* Navigation */}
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
                  <Link to="/lydia?tab=cases" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">導入事例</Link>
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
                className="text-sm font-bold transition-colors cursor-pointer whitespace-nowrap pb-2 border-b-2 text-blue-600 border-blue-600"
              >
                料金プラン
              </Link>
              <Link
                to="/lydia?tab=cases"
                className="text-sm font-bold transition-colors cursor-pointer whitespace-nowrap pb-2 border-b-2 text-gray-600 border-transparent hover:text-blue-600"
              >
                導入事例
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-40 pb-20 overflow-hidden bg-white">
        {/* Golden Coin Rain Canvas Background */}
        <canvas
          ref={pricingCanvasRef}
          className="absolute top-0 left-1/2 transform -translate-x-1/2 pointer-events-none opacity-60"
          style={{ zIndex: 100 }}
        />
        
        {/* Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6" style={{ zIndex: 50 }}>
          <div className="text-center mb-12">
            <div className="flex justify-center mb-6">
              <img 
                src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/d0703a8c0bf027980835b5dd8380aade.png" 
                alt="LYDIA" 
                className="h-32"
              />
            </div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">料金プラン</h1>
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-[14px] p-8 max-w-4xl mx-auto mb-12">
              <h4 className="text-2xl font-bold text-[#1a1a2e] mb-4">
                営業人員を最大90%削減、営業マン15人分の働きをAIが実現
              </h4>
              <p className="text-lg text-[#2563EB] font-bold mb-2">
                メール×電話×クロージング完全自動化で月額¥298,000から
              </p>
              <p className="text-base text-[#6B7280] font-semibold">
                人件費を最大90%削減。平均投資回収期間はたった1.5ヶ月
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 現在のコストと比較 */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            今の営業コスト、見直してみませんか？
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">従来の営業体制</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-gray-700 font-semibold">営業体制</span>
                  <span className="text-gray-900 font-bold">営業5名体制</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-gray-700 font-semibold">月額人件費</span>
                  <span className="text-gray-900 font-bold">250万円〜</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-gray-700 font-semibold">採用・教育コスト</span>
                  <span className="text-gray-900 font-bold">年間200万円</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-gray-200">
                  <span className="text-gray-700 font-semibold">リスク</span>
                  <span className="text-gray-900 font-bold">離職・属人化</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-gray-700 font-semibold">月間アプローチ数</span>
                  <span className="text-gray-900 font-bold">500件程度</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg border-2 border-blue-200">
              <h3 className="text-2xl font-bold text-blue-600 mb-6 text-center">LYDIAなら</h3>
              <div className="space-y-4">
                <div className="flex justify-between items-center py-3 border-b border-blue-200">
                  <span className="text-gray-700 font-semibold">営業体制</span>
                  <span className="text-blue-600 font-bold">AI営業エージェント</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-blue-200">
                  <span className="text-gray-700 font-semibold">月額費用</span>
                  <span className="text-blue-600 font-bold">29.8万円〜</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-blue-200">
                  <span className="text-gray-700 font-semibold">採用・教育コスト</span>
                  <span className="text-blue-600 font-bold">設定5分、教育不要</span>
                </div>
                <div className="flex justify-between items-center py-3 border-b border-blue-200">
                  <span className="text-gray-700 font-semibold">リスク</span>
                  <span className="text-blue-600 font-bold">24時間365日安定稼働</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-gray-700 font-semibold">月間アプローチ数</span>
                  <span className="text-blue-600 font-bold">最大15,000件</span>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center">
            <div className="inline-block bg-blue-600 text-white rounded-2xl px-12 py-6 shadow-xl">
              <p className="text-3xl font-bold">LYDIAなら、年間約2,400万円のコスト削減が可能</p>
            </div>
          </div>
        </div>
      </section>

      {/* シンプル3プラン */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            シンプルな3プラン、すべて24時間365日対応
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            初期費用無料・最低契約期間1ヶ月
          </p>

          <div className="overflow-x-auto mb-12">
            <table className="w-full bg-white rounded-2xl shadow-xl overflow-hidden">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="py-6 px-6 text-left font-bold text-lg">項目</th>
                  <th className="py-6 px-6 text-center font-bold text-lg">ベーシック</th>
                  <th className="py-6 px-6 text-center font-bold text-lg relative">
                    <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                      <span className="inline-block px-4 py-1 bg-blue-500 text-white rounded-full text-xs font-bold shadow-lg">
                        人気No.1
                      </span>
                    </div>
                    スタンダード
                  </th>
                  <th className="py-6 px-6 text-center font-bold text-lg">エンタープライズ</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200 bg-blue-50">
                  <td className="py-6 px-6 font-bold text-gray-900">月額料金</td>
                  <td className="py-6 px-6 text-center">
                    <div className="text-3xl font-bold text-blue-600">¥298,000</div>
                  </td>
                  <td className="py-6 px-6 text-center bg-blue-100">
                    <div className="text-3xl font-bold text-blue-600">¥598,000</div>
                  </td>
                  <td className="py-6 px-6 text-center">
                    <div className="text-3xl font-bold text-blue-600">¥998,000</div>
                  </td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-4 px-6 font-semibold text-gray-900">同時回線数</td>
                  <td className="py-4 px-6 text-center text-gray-700">5回線</td>
                  <td className="py-4 px-6 text-center text-gray-700 bg-gray-50">10回線</td>
                  <td className="py-4 px-6 text-center text-gray-700">20回線</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-4 px-6 font-semibold text-gray-900">月間架電数</td>
                  <td className="py-4 px-6 text-center text-gray-700">3,500件</td>
                  <td className="py-4 px-6 text-center text-gray-700 bg-gray-50">8,000件</td>
                  <td className="py-4 px-6 text-center text-gray-700">15,000件</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-4 px-6 font-semibold text-gray-900">月間メール送信数</td>
                  <td className="py-4 px-6 text-center text-gray-700">20,000通</td>
                  <td className="py-4 px-6 text-center text-gray-700 bg-gray-50">40,000通</td>
                  <td className="py-4 px-6 text-center text-gray-700">80,000通</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-4 px-6 font-semibold text-gray-900">営業人員換算</td>
                  <td className="py-4 px-6 text-center text-gray-700">2〜4名分</td>
                  <td className="py-4 px-6 text-center text-gray-700 bg-gray-50">6〜8名分</td>
                  <td className="py-4 px-6 text-center text-gray-700">12〜15名分</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-gray-900">サポート</td>
                  <td className="py-4 px-6 text-center text-gray-700">メールサポート</td>
                  <td className="py-4 px-6 text-center text-gray-700 bg-gray-50">優先サポート</td>
                  <td className="py-4 px-6 text-center text-gray-700">専任サポート</td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            <div className="text-center">
              <p className="text-gray-700 mb-4">営業に力を入れている会社と同等のアウトプット</p>
              <button 
                onClick={() => window.REACT_APP_NAVIGATE('/lydia/signup')}
                className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap shadow-lg"
              >
                今すぐ始める
              </button>
            </div>
            <div className="text-center">
              <p className="text-gray-700 mb-4">スタンダードを超える中規模営業チームの実力</p>
              <button 
                onClick={() => window.REACT_APP_NAVIGATE('/lydia/signup')}
                className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap shadow-lg"
              >
                今すぐ始める
              </button>
            </div>
            <div className="text-center">
              <p className="text-gray-700 mb-4">大企業の営業部門レベルを完全カバー</p>
              <button 
                onClick={() => window.REACT_APP_NAVIGATE('/lydia/signup')}
                className="px-8 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap shadow-lg"
              >
                今すぐ始める
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 全プラン共通機能 */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            全プラン共通の標準機能
          </h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <i className="ri-brain-fill text-white text-2xl"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">AIによる自動学習・最適化</h3>
              <p className="text-gray-600 text-sm">使うほど賢くなる自己学習機能</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <i className="ri-file-text-fill text-white text-2xl"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">業界別トークスクリプト</h3>
              <p className="text-gray-600 text-sm">200業種以上の専門知識を搭載</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <i className="ri-dashboard-fill text-white text-2xl"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">リアルタイムダッシュボード</h3>
              <p className="text-gray-600 text-sm">営業活動を一目で把握</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <i className="ri-record-circle-fill text-white text-2xl"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">通話録音・文字起こし</h3>
              <p className="text-gray-600 text-sm">全通話を自動記録・テキスト化</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <i className="ri-links-fill text-white text-2xl"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">CRM連携</h3>
              <p className="text-gray-600 text-sm">Salesforce、HubSpot等に対応</p>
            </div>

            <div className="bg-white rounded-xl p-6 shadow-md">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                <i className="ri-shield-check-fill text-white text-2xl"></i>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">セキュリティ</h3>
              <p className="text-gray-600 text-sm">SSL/TLS暗号化・ISO27001準拠</p>
            </div>
          </div>
        </div>
      </section>

      {/* 同時回線数別の運用イメージ */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            回線数別の運用イメージ
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg border-2 border-blue-100">
              <div className="text-center mb-6">
                <div className="text-5xl font-bold text-blue-600 mb-2">5回線</div>
                <p className="text-gray-700 font-semibold">小規模チーム向け</p>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                  <span className="text-gray-700">1日約150件の架電</span>
                </div>
                <div className="flex items-start gap-2">
                  <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                  <span className="text-gray-700">新規開拓スタートに最適</span>
                </div>
                <div className="flex items-start gap-2">
                  <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                  <span className="text-gray-700">営業2〜4名分の働き</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-100 to-blue-50 rounded-2xl p-8 shadow-lg border-2 border-blue-200">
              <div className="text-center mb-6">
                <div className="text-5xl font-bold text-blue-600 mb-2">10回線</div>
                <p className="text-gray-700 font-semibold">中規模チーム向け</p>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                  <span className="text-gray-700">1日約350件の架電</span>
                </div>
                <div className="flex items-start gap-2">
                  <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                  <span className="text-gray-700">複数キャンペーン同時運用</span>
                </div>
                <div className="flex items-start gap-2">
                  <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                  <span className="text-gray-700">営業6〜8名分の働き</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg border-2 border-blue-100">
              <div className="text-center mb-6">
                <div className="text-5xl font-bold text-blue-600 mb-2">20回線</div>
                <p className="text-gray-700 font-semibold">大規模チーム向け</p>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                  <span className="text-gray-700">1日約700件の架電</span>
                </div>
                <div className="flex items-start gap-2">
                  <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                  <span className="text-gray-700">全国規模の営業展開</span>
                </div>
                <div className="flex items-start gap-2">
                  <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                  <span className="text-gray-700">営業12〜15名分の働き</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Phone Number Support Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              対応電話番号
            </h2>
            <p className="text-xl text-gray-600">
              あらゆる電話番号に対応。既存の番号をそのまま利用可能
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* 市外局番 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4">📞</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                市外局番
              </h3>
              <p className="text-gray-600 text-lg">
                03/06など
              </p>
            </div>

            {/* IP電話 */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4">🌐</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                IP電話
              </h3>
              <p className="text-gray-600 text-lg">
                050番号
              </p>
            </div>

            {/* フリーダイヤル */}
            <div className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-xl transition-shadow">
              <div className="text-5xl mb-4">📲</div>
              <h3 className="text-2xl font-bold text-gray-900 mb-3">
                フリーダイヤル
              </h3>
              <p className="text-gray-600 text-lg">
                0120/0800
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 同時通話について */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            1つの電話番号で複数同時発信が可能
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            SIPトランク技術により、1つの電話番号でプランの回線数分、同時に発信できます。
          </p>

          <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-12 shadow-xl border-2 border-blue-100">
            <div className="flex flex-col md:flex-row items-center justify-center gap-8">
              <div className="text-center">
                <div className="w-32 h-32 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <i className="ri-phone-fill text-white text-5xl"></i>
                </div>
                <p className="text-xl font-bold text-gray-900">1つの電話番号</p>
              </div>

              <div className="text-5xl text-blue-600">→</div>

              <div className="text-center">
                <div className="grid grid-cols-2 gap-4 mb-4">
                  <div className="w-20 h-20 bg-blue-500 rounded-lg flex items-center justify-center">
                    <i className="ri-phone-line text-white text-2xl"></i>
                  </div>
                  <div className="w-20 h-20 bg-blue-500 rounded-lg flex items-center justify-center">
                    <i className="ri-phone-line text-white text-2xl"></i>
                  </div>
                  <div className="w-20 h-20 bg-blue-500 rounded-lg flex items-center justify-center">
                    <i className="ri-phone-line text-white text-2xl"></i>
                  </div>
                  <div className="w-20 h-20 bg-blue-500 rounded-lg flex items-center justify-center">
                    <i className="ri-phone-line text-white text-2xl"></i>
                  </div>
                </div>
                <p className="text-xl font-bold text-gray-900">5/10/20回線<br />同時発信</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 料金詳細 */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            料金詳細
          </h2>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">初期費用</h3>
              <div className="text-center">
                <div className="text-6xl font-bold text-blue-600 mb-2">¥0</div>
                <p className="text-gray-600">初期費用は一切かかりません</p>
              </div>
            </div>

            <div className="bg-white rounded-2xl p-8 shadow-lg">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">超過料金</h3>
              <div className="space-y-3">
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-700 font-semibold">ベーシック</span>
                  <span className="text-blue-600 font-bold">¥100/件</span>
                </div>
                <div className="flex justify-between items-center py-2 border-b border-gray-200">
                  <span className="text-gray-700 font-semibold">スタンダード</span>
                  <span className="text-blue-600 font-bold">¥80/件</span>
                </div>
                <div className="flex justify-between items-center py-2">
                  <span className="text-gray-700 font-semibold">エンタープライズ</span>
                  <span className="text-blue-600 font-bold">¥60/件</span>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">オプション</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center py-3 border-b border-gray-200">
                <span className="text-gray-700 font-semibold">追加回線</span>
                <span className="text-blue-600 font-bold">¥30,000/回線/月</span>
              </div>
              <div className="flex justify-between items-center py-3">
                <span className="text-gray-700 font-semibold">API連携カスタマイズ</span>
                <span className="text-blue-600 font-bold">別途見積</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 年間契約特典 */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
            年間契約で2ヶ月分お得
          </h2>
          <p className="text-center text-gray-600 mb-12 text-lg">
            年間一括払いで、2ヶ月分の料金が無料になります。
          </p>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-2xl shadow-xl overflow-hidden">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="py-6 px-6 text-left font-bold text-lg">プラン</th>
                  <th className="py-6 px-6 text-center font-bold text-lg">月額払い（年間）</th>
                  <th className="py-6 px-6 text-center font-bold text-lg">年間一括払い</th>
                  <th className="py-6 px-6 text-center font-bold text-lg">お得額</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200">
                  <td className="py-6 px-6 font-bold text-gray-900">ベーシック</td>
                  <td className="py-6 px-6 text-center text-gray-700">¥3,576,000</td>
                  <td className="py-6 px-6 text-center text-blue-600 font-bold">¥2,980,000</td>
                  <td className="py-6 px-6 text-center text-teal-600 font-bold">¥596,000お得</td>
                </tr>
                <tr className="border-b border-gray-200 bg-blue-50">
                  <td className="py-6 px-6 font-bold text-gray-900">スタンダード</td>
                  <td className="py-6 px-6 text-center text-gray-700">¥7,176,000</td>
                  <td className="py-6 px-6 text-center text-blue-600 font-bold">¥5,980,000</td>
                  <td className="py-6 px-6 text-center text-teal-600 font-bold">¥1,196,000お得</td>
                </tr>
                <tr>
                  <td className="py-6 px-6 font-bold text-gray-900">エンタープライズ</td>
                  <td className="py-6 px-6 text-center text-gray-700">¥11,976,000</td>
                  <td className="py-6 px-6 text-center text-blue-600 font-bold">¥9,980,000</td>
                  <td className="py-6 px-6 text-center text-teal-600 font-bold">¥1,996,000お得</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* ご注意事項 */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            ご注意事項
          </h2>

          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <i className="ri-information-fill text-blue-600 text-xl mt-0.5"></i>
                <span className="text-gray-700">表示価格はすべて税抜きです</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-information-fill text-blue-600 text-xl mt-0.5"></i>
                <span className="text-gray-700">最低契約期間は1ヶ月です</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-information-fill text-blue-600 text-xl mt-0.5"></i>
                <span className="text-gray-700">解約は月末締め、翌月末での解約となります</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-information-fill text-blue-600 text-xl mt-0.5"></i>
                <span className="text-gray-700">年間契約の途中解約の場合、残月分の返金はございません</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* 業界別推奨プラン */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            業界別おすすめプラン
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-2xl shadow-xl overflow-hidden">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="py-6 px-6 text-left font-bold text-lg">業界</th>
                  <th className="py-6 px-6 text-center font-bold text-lg">推奨プラン</th>
                  <th className="py-6 px-6 text-left font-bold text-lg">理由</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200">
                  <td className="py-4 px-6 font-semibold text-gray-900">IT・SaaS</td>
                  <td className="py-4 px-6 text-center text-blue-600 font-bold">スタンダード</td>
                  <td className="py-4 px-6 text-gray-700">複数サービスの同時営業に対応</td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <td className="py-4 px-6 font-semibold text-gray-900">不動産</td>
                  <td className="py-4 px-6 text-center text-blue-600 font-bold">ベーシック</td>
                  <td className="py-4 px-6 text-gray-700">物件ごとの丁寧なフォローに最適</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-4 px-6 font-semibold text-gray-900">人材</td>
                  <td className="py-4 px-6 text-center text-blue-600 font-bold">エンタープライズ</td>
                  <td className="py-4 px-6 text-gray-700">大量の求職者・企業へのアプローチ</td>
                </tr>
                <tr className="border-b border-gray-200 bg-gray-50">
                  <td className="py-4 px-6 font-semibold text-gray-900">保険</td>
                  <td className="py-4 px-6 text-center text-blue-600 font-bold">スタンダード</td>
                  <td className="py-4 px-6 text-gray-700">法人開拓と個人フォローの両立</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-gray-900">建設</td>
                  <td className="py-4 px-6 text-center text-blue-600 font-bold">ベーシック</td>
                  <td className="py-4 px-6 text-gray-700">元請け開拓に集中した運用</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 競合サービス比較表 */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            他社サービスとの比較
          </h2>

          <div className="overflow-x-auto">
            <table className="w-full bg-white rounded-2xl shadow-xl overflow-hidden">
              <thead>
                <tr className="bg-blue-600 text-white">
                  <th className="py-6 px-6 text-left font-bold text-lg">項目</th>
                  <th className="py-6 px-6 text-center font-bold text-lg">LYDIA</th>
                  <th className="py-6 px-6 text-center font-bold text-lg">A社</th>
                  <th className="py-6 px-6 text-center font-bold text-lg">B社</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200">
                  <td className="py-4 px-6 font-semibold text-gray-900">初期費用</td>
                  <td className="py-4 px-6 text-center text-blue-600 font-bold">¥0</td>
                  <td className="py-4 px-6 text-center text-gray-700">¥500,000〜</td>
                  <td className="py-4 px-6 text-center text-gray-700">¥300,000〜</td>
                </tr>
                <tr className="border-b border-gray-200 bg-blue-50">
                  <td className="py-4 px-6 font-semibold text-gray-900">月額料金</td>
                  <td className="py-4 px-6 text-center text-blue-600 font-bold">¥298,000〜</td>
                  <td className="py-4 px-6 text-center text-gray-700">¥400,000〜</td>
                  <td className="py-4 px-6 text-center text-gray-700">¥350,000〜</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-4 px-6 font-semibold text-gray-900">AI自動学習</td>
                  <td className="py-4 px-6 text-center text-blue-600 font-bold">◎</td>
                  <td className="py-4 px-6 text-center text-gray-700">△</td>
                  <td className="py-4 px-6 text-center text-gray-700">○</td>
                </tr>
                <tr className="border-b border-gray-200 bg-blue-50">
                  <td className="py-4 px-6 font-semibold text-gray-900">メール+電話統合</td>
                  <td className="py-4 px-6 text-center text-blue-600 font-bold">◎</td>
                  <td className="py-4 px-6 text-center text-gray-700">×</td>
                  <td className="py-4 px-6 text-center text-gray-700">△</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-4 px-6 font-semibold text-gray-900">設定時間</td>
                  <td className="py-4 px-6 text-center text-blue-600 font-bold">5分</td>
                  <td className="py-4 px-6 text-center text-gray-700">2週間</td>
                  <td className="py-4 px-6 text-center text-gray-700">1週間</td>
                </tr>
                <tr>
                  <td className="py-4 px-6 font-semibold text-gray-900">24時間対応</td>
                  <td className="py-4 px-6 text-center text-blue-600 font-bold">◎</td>
                  <td className="py-4 px-6 text-center text-gray-700">○</td>
                  <td className="py-4 px-6 text-center text-gray-700">○</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* よくあるご質問 */}
      <section className="py-20 bg-white">
        <div className="max-w-5xl mx-auto px-4 sm:px-6">
          <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
            よくあるご質問
          </h2>

          <div className="space-y-4">
            {[
              {
                q: '初期費用はかかりますか？',
                a: 'いいえ、初期費用は一切かかりません。月額料金のみでご利用いただけます。'
              },
              {
                q: '契約期間の縛りはありますか？',
                a: '最低契約期間は1ヶ月です。いつでも解約可能です。'
              },
              {
                q: 'プラン変更は可能ですか？',
                a: 'はい、いつでもプラン変更可能です。変更は翌月1日から適用されます。'
              },
              {
                q: '成果が出るまでどのくらいかかりますか？',
                a: '通常1-2週間でAIが貴社の営業スタイルを学習し、成果が安定します。'
              },
              {
                q: '架電数を超過した場合は？',
                a: '超過分は1件あたりの超過料金が発生します。ベーシック¥100/件、スタンダード¥80/件、エンタープライズ¥60/件です。'
              },
              {
                q: '既存の電話番号は使えますか？',
                a: 'はい、番号ポータビリティ対応で、お使いの電話番号をそのままご利用いただけます。'
              },
              {
                q: '年間契約の途中解約はできますか？',
                a: '途中解約は可能ですが、残月分のご返金はございません。'
              },
              {
                q: 'どのプランから始めればいいですか？',
                a: '迷われた場合は、まずベーシックプランから始めて、必要に応じてアップグレードすることをおすすめします。'
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md border border-gray-200 overflow-hidden">
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-5 flex justify-between items-center hover:bg-gray-50 transition-colors cursor-pointer"
                >
                  <span className="font-bold text-gray-900 text-left">Q: {faq.q}</span>
                  <i className={`ri-arrow-${openFaq === index ? 'up' : 'down'}-s-line text-2xl text-blue-600`}></i>
                </button>
                {openFaq === index && (
                  <div className="px-6 py-4 bg-blue-50 border-t border-gray-200">
                    <p className="text-gray-700">A: {faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MIRA Section */}
      <MiraSection />

      {/* 今すぐ営業を自動化する（CTAセクション） */}
      <section className="relative py-20 overflow-hidden rounded-2xl mx-4 sm:mx-6 mb-20">
        <div className="absolute inset-0 rounded-2xl overflow-hidden">
          <img 
            src="https://readdy.ai/api/search-image?query=professional%20business%20team%20working%20together%20in%20modern%20office%20with%20technology%20screens%20and%20data%20analytics%20displays%2C%20corporate%20environment%2C%20confident%20professionals%2C%20high%20quality%20photography&width=1200&height=400&seq=lydia-pricing-cta-bg&orientation=landscape" 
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
              className="px-8 py-3 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap shadow-lg"
            >
              5分でAI営業を始める
            </button>
            <button 
              onClick={openSimulator}
              className="px-8 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap"
            >
              削減効果シミュレーター
            </button>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
            <Link 
              to="/lydia?tab=cases"
              className="px-6 py-3 bg-transparent text-white font-semibold hover:underline cursor-pointer whitespace-nowrap"
            >
              導入事例をもっと見る →
            </Link>
          </div>

          <p className="text-lg">
            お電話でのご相談: <a href="tel:03-3333-5555" className="font-bold underline hover:text-gray-200">03-3333-5555</a><br />
            <span className="text-sm opacity-90">（SOPHIAが対応いたします）</span>
          </p>
        </div>
      </section>

      {/* Simulator Modal */}
      {showSimulator && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4" 
          style={{ zIndex: 99999 }} 
          onClick={closeSimulator}
        >
          <div 
            className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8" 
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">削減効果シミュレーター</h3>
              <button onClick={closeSimulator} className="text-gray-500 hover:text-gray-700 cursor-pointer">
                <i className="ri-close-line text-2xl"></i>
              </button>
            </div>

            {simulatorStep === 1 && (
              <div>
                <p className="text-lg font-semibold text-gray-900 mb-4">Q1: 現在の営業コストは月いくらですか？</p>
                <div className="space-y-3">
                  {[
                    { value: 'under50', label: '50万円未満' },
                    { value: '50-100', label: '50-100万円' },
                    { value: '100-300', label: '100-300万円' },
                    { value: 'over300', label: '300万円以上' }
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setSimulatorData({ ...simulatorData, cost: option.value });
                        setSimulatorStep(2);
                      }}
                      className="w-full px-6 py-4 bg-gray-50 hover:bg-blue-50 border-2 border-gray-200 hover:border-blue-600 rounded-xl text-left transition-all cursor-pointer"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {simulatorStep === 2 && (
              <div>
                <p className="text-lg font-semibold text-gray-900 mb-4">Q2: どの業務を自動化したいですか？</p>
                <div className="space-y-3 mb-6">
                  {[
                    { value: 'sophia', label: '受付電話対応（SOPHIA）' },
                    { value: 'alice', label: '電話営業（ALICE）' },
                    { value: 'lydia', label: 'メール&電話営業（LYDIA）' }
                  ].map((option) => (
                    <label key={option.value} className="flex items-center gap-3 px-6 py-4 bg-gray-50 hover:bg-blue-50 border-2 border-gray-200 hover:border-blue-600 rounded-xl cursor-pointer">
                      <input
                        type="checkbox"
                        checked={simulatorData.services.includes(option.value)}
                        onChange={(e) => {
                          if (e.target.checked) {
                            setSimulatorData({ ...simulatorData, services: [...simulatorData.services, option.value] });
                          } else {
                            setSimulatorData({ ...simulatorData, services: simulatorData.services.filter(s => s !== option.value) });
                          }
                        }}
                        className="w-5 h-5"
                      />
                      <span className="text-gray-900">{option.label}</span>
                    </label>
                  ))}
                </div>
                <button
                  onClick={() => setSimulatorStep(3)}
                  disabled={simulatorData.services.length === 0}
                  className="w-full px-6 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap disabled:bg-gray-300 disabled:cursor-not-allowed"
                >
                  次へ
                </button>
              </div>
            )}

            {simulatorStep === 3 && (
              <div>
                <p className="text-lg font-semibold text-gray-900 mb-4">Q3: 従業員数は？</p>
                <div className="space-y-3">
                  {[
                    { value: 'under10', label: '10名未満' },
                    { value: '10-50', label: '10-50名' },
                    { value: '50-200', label: '50-200名' },
                    { value: 'over200', label: '200名以上' }
                  ].map((option) => (
                    <button
                      key={option.value}
                      onClick={() => {
                        setSimulatorData({ ...simulatorData, employees: option.value });
                        setSimulatorStep(4);
                      }}
                      className="w-full px-6 py-4 bg-gray-50 hover:bg-blue-50 border-2 border-gray-200 hover:border-blue-600 rounded-xl text-left transition-all cursor-pointer"
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {simulatorStep === 4 && (
              <div>
                <div className="text-center mb-8">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <i className="ri-robot-2-fill text-5xl text-white"></i>
                  </div>
                  <h4 className="text-2xl font-bold text-gray-900 mb-6">あなたの削減効果予測</h4>
                </div>

                <div className="space-y-4 mb-8">
                  <div className="flex justify-between items-center p-4 bg-gray-50 rounded-xl">
                    <span className="text-gray-700">現在のコスト:</span>
                    <span className="text-xl font-bold text-gray-900">月{calculateSavings().currentCost}万円</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-blue-50 rounded-xl">
                    <span className="text-gray-700">Leadsia導入後:</span>
                    <span className="text-xl font-bold text-blue-600">月{calculateSavings().leadsiaBaseCost.toFixed(1)}万円</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-teal-50 rounded-xl">
                    <span className="text-gray-700 font-semibold">月間削減効果:</span>
                    <span className="text-2xl font-bold text-teal-600">¥{calculateSavings().monthlySavings}万円</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-teal-50 rounded-xl">
                    <span className="text-gray-700 font-semibold">年間削減効果:</span>
                    <span className="text-2xl font-bold text-teal-600">¥{calculateSavings().yearlySavings}万円</span>
                  </div>
                  <div className="flex justify-between items-center p-4 bg-purple-50 rounded-xl">
                    <span className="text-gray-700">投資回収期間:</span>
                    <span className="text-xl font-bold text-purple-600">{calculateSavings().roi.toFixed(1)}ヶ月</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    closeSimulator();
                    window.REACT_APP_NAVIGATE('/lydia/signup');
                  }}
                  className="w-full px-6 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap"
                >
                  5分で営業自動化を始める
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
