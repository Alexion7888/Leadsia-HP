import { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import Footer from '../home/components/Footer';
import MiraSection from '../home/components/MiraSection';

export default function LydiaPage() {
  // ページ読み込み時に必ずトップにスクロール
  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  const navigate = useNavigate();
  const [scrolled, setScrolled] = useState(false);
  const [searchParams] = useSearchParams();
  const [activeSection, setActiveSection] = useState('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const menuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [showSimulator, setShowSimulator] = useState(false);
  const [showVoiceDemo, setShowVoiceDemo] = useState(false);
  const [simulatorStep, setSimulatorStep] = useState(1);
  const [simulatorData, setSimulatorData] = useState({ cost: '', services: [] as string[], employees: '' });

  // 削減効果計算関数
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

  // メニューを表示する関数
  const handleMenuEnter = (menuName: string) => {
    if (menuTimeoutRef.current) {
      clearTimeout(menuTimeoutRef.current);
    }
    setHoveredMenu(menuName);
  };

  // メニューを非表示にする関数（遅延付き）
  const handleMenuLeave = () => {
    menuTimeoutRef.current = setTimeout(() => {
      setHoveredMenu(null);
    }, 300);
  };

  useEffect(() => {
    const tab = searchParams.get('tab');
    if (tab) {
      setActiveSection(tab);
    }
  }, [searchParams]);

  useEffect(() => {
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
              <a href="#blog" className="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap flex flex-col items-center">
                <span>BLOG</span>
                <span className="text-xs text-gray-500 font-semibold">ブログ</span>
              </a>
              {hoveredMenu === 'blog' && (
                <div 
                  className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg py-2 min-w-[200px]" 
                  style={{ zIndex: 10000 }}
                  onMouseEnter={() => handleMenuEnter('blog')}
                  onMouseLeave={handleMenuLeave}
                >
                  <a href="#blog-basics" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">AI導入の基礎知識</a>
                  <a href="#blog-comparison" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">導入検討・比較</a>
                  <a href="#blog-cases" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">導入事例・成功事例</a>
                  <a href="#blog-operations" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">運用・活用ノウハウ</a>
                  <a href="#blog-trends" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">業界動向・最新情報</a>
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
              <a href="#blog" className="block text-sm font-bold text-gray-800 hover:text-blue-600 py-2" onClick={() => setIsMobileMenuOpen(false)}>
                BLOG - ブログ
              </a>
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
              <button
                onClick={() => setActiveSection('overview')}
                className={`text-sm font-bold transition-colors cursor-pointer whitespace-nowrap pb-2 border-b-2 ${
                  activeSection === 'overview' 
                    ? 'text-blue-600 border-blue-600' 
                    : 'text-gray-600 border-transparent hover:text-blue-600'
                }`}
              >
                概要
              </button>
              <button
                onClick={() => setActiveSection('features')}
                className={`text-sm font-bold transition-colors cursor-pointer whitespace-nowrap pb-2 border-b-2 ${
                  activeSection === 'features' 
                    ? 'text-blue-600 border-blue-600' 
                    : 'text-gray-600 border-transparent hover:text-blue-600'
                }`}
              >
                機能詳細
              </button>
              <button
                onClick={() => window.REACT_APP_NAVIGATE('/lydia/pricing')}
                className="text-sm font-bold transition-colors cursor-pointer whitespace-nowrap pb-2 border-b-2 text-gray-600 border-transparent hover:text-blue-600"
              >
                料金プラン
              </button>
              <button
                onClick={() => navigate('/lydia/cases')}
                className="text-sm font-bold transition-colors cursor-pointer whitespace-nowrap pb-2 border-b-2 text-gray-600 border-transparent hover:text-blue-600"
              >
                導入事例
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      {activeSection === 'overview' && (
      <section className="relative pt-40 pb-20 overflow-hidden bg-white">
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6">
          {/* Logo and Title Section with Background */}
          <div className="relative mb-12 rounded-3xl overflow-hidden">
            {/* Background Image for this section only */}
            <div className="absolute inset-0">
              <img 
                src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/24eb5ab0e349cc7f7715330b497c8f58.png" 
                alt="Background" 
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/50 to-white/70"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center py-4 px-4">
              <h1 className="sr-only">LYDIA</h1>
              <div className="flex justify-center mb-4">
                <img 
                  src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/d0703a8c0bf027980835b5dd8380aade.png" 
                  alt="LYDIA" 
                  className="h-32 w-auto drop-shadow-lg"
                />
              </div>
              <p className="text-2xl text-gray-900 font-bold mb-4">
                メール×電話×クロージング、AIで営業を完全自動化
              </p>
              <p className="text-xl text-gray-900 font-bold mb-2">
                24時間365日、休まず市場を開拓するAIエージェント
              </p>
              <p className="text-lg text-gray-900 font-bold mb-2">
                ゼロタッチ運用で月額¥298,000から
              </p>
              <p className="text-lg text-blue-600 font-bold mb-8">
                セットアップ：わずか5分
              </p>
              
              <div className="max-w-4xl mx-auto mb-8">
                <p className="text-lg text-gray-900 font-semibold leading-relaxed">
                  最新セールステックSaaSテクノロジー「音声AIインテリジェンス」搭載<br />
                  AI営業統括エージェント【LYDIA】は24時間休まず市場を開拓し続けます。<br />
                  最新のセールステックSaaS技術で実現した「音声AIインテリジェンス」により、<br />
                  メール×電話×クロージングを完全自動化。<br />
                  あなたの会社専用のAI営業チームを自動構築。<br />
                  設定はわずか5分、使うほど進化します。
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <button 
              onClick={() => window.REACT_APP_NAVIGATE('/lydia/signup')}
              className="px-8 py-4 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all hover:-translate-y-1 cursor-pointer whitespace-nowrap shadow-lg"
            >
              5分で営業自動化を始める
            </button>
          </div>

          {/* Key Benefits - 4カード */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 border border-gray-100">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              LYDIAが実現する新しい営業体験
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-100">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <i className="ri-team-fill text-white text-3xl"></i>
                </div>
                <p className="text-gray-900 font-bold text-base leading-relaxed">
                  営業チーム丸ごと代替｜月額¥298,000で営業15名分の成果を実現
                </p>
              </div>
              <div className="text-center bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-100">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <i className="ri-24-hours-fill text-white text-3xl"></i>
                </div>
                <p className="text-gray-900 font-bold text-base leading-relaxed">
                  取りこぼしゼロ｜深夜も休日も、24時間365日見込み客にアプローチ
                </p>
              </div>
              <div className="text-center bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-100">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <i className="ri-line-chart-fill text-white text-3xl"></i>
                </div>
                <p className="text-gray-900 font-bold text-base leading-relaxed">
                  投資回収わずか2週間｜年間削減効果は平均1,200万円以上
                </p>
              </div>
              <div className="text-center bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-100">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <i className="ri-user-voice-fill text-white text-3xl"></i>
                </div>
                <p className="text-gray-900 font-bold text-base leading-relaxed">
                  人間と間違える自然な営業｜AI営業インテリジェンスが相手に合わせた最適トークを展開
                </p>
              </div>
            </div>
          </div>

          {/* Voice Demo CTA */}
          <div className="relative rounded-2xl p-8 text-center text-white mb-12 overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
              <img 
                src="https://readdy.ai/api/search-image?query=professional%20business%20team%20working%20together%20in%20modern%20office%20with%20technology%20screens%20and%20data%20analytics%20displays%2C%20corporate%20environment%2C%20confident%20professionals%2C%20high%20quality%20photography&width=1200&height=400&seq=lydia-voice-demo-bg&orientation=landscape" 
                alt="Business Team" 
                className="w-full h-full object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-blue-600/70"></div>
            </div>
            
            {/* Content */}
            <div className="relative z-10">
              <div className="text-4xl mb-4">🎙️</div>
              <h3 className="text-2xl font-bold mb-4">今すぐLYDIAの営業トークを聞いてみる</h3>
              <button 
                onClick={() => setShowVoiceDemo(true)}
                className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap shadow-lg"
              >
                クリックして音声体験開始
              </button>
              <p className="text-sm mt-4 opacity-90">
                ※マイク許可だけでOK・電話番号不要・ブラウザ内で完結
              </p>
            </div>
          </div>

          {/* Simulator CTA */}
          <div className="bg-white border-2 border-blue-200 rounded-2xl p-8 text-center mb-12">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">削減効果シミュレーター</h3>
            <p className="text-lg text-gray-700 mb-6">AIが瞬間計算</p>
            <p className="text-xl font-bold text-blue-600 mb-6">💡 30秒診断：あなたの削減効果は？</p>
            <button 
              onClick={() => setShowSimulator(true)}
              className="px-8 py-4 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap shadow-lg"
            >
              診断結果を見る
            </button>
          </div>
        </div>
      </section>
      )}

      {/* Content Sections */}
      {activeSection === 'overview' && (
        <>
          {/* Why LYDIA Section */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
                なぜ今、AI営業インテリジェンスが必要なのか？
              </h2>
              <div className="max-w-4xl mx-auto">
                <p className="text-lg text-gray-700 leading-relaxed mb-8">
                  現在、日本では営業人材不足が深刻化しています。優秀な営業マンの採用は困難、営業代行会社に月200〜400万円払っても成果が見えない...など経営の悩みは尽きません。
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  そこで誕生したのが、最新のセールステックSaaSを活用した「AI営業インテリジェンス」LYDIAです。従来の機械的なテレアポシステムとは一線を画す、「人間の60倍の営業効率」「メール×電話の相乗効果」「全ユーザーの成功を即学習」など、営業チームに求められる全てを一つにまとめた次世代のAI営業統括エージェントです。
                </p>
              </div>
            </div>
          </section>

          {/* Target Companies */}
          <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
                こんな企業様に選ばれています
              </h2>
              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">こんなお悩みありませんか？</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <i className="ri-check-line text-white text-sm"></i>
                      </div>
                      <span className="text-gray-700">営業代行に月100万円以上支払っている</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <i className="ri-check-line text-white text-sm"></i>
                      </div>
                      <span className="text-gray-700">営業スタッフを5名以上雇用している</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <i className="ri-check-line text-white text-sm"></i>
                      </div>
                      <span className="text-gray-700">新規開拓に苦戦している</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5">
                        <i className="ri-check-line text-white text-sm"></i>
                      </div>
                      <span className="text-gray-700">営業ノウハウを仕組み化したい</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-2xl p-8 shadow-lg border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">導入企業の共通点</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <i className="ri-building-fill text-blue-600 text-xl mt-1"></i>
                      <div>
                        <p className="font-semibold text-gray-900">現在の営業コスト</p>
                        <p className="text-gray-700">月100〜400万円</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <i className="ri-team-fill text-blue-600 text-xl mt-1"></i>
                      <div>
                        <p className="font-semibold text-gray-900">従業員数</p>
                        <p className="text-gray-700">20〜300名</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <i className="ri-store-fill text-blue-600 text-xl mt-1"></i>
                      <div>
                        <p className="font-semibold text-gray-900">業界</p>
                        <p className="text-gray-700">IT、人材、コンサル、不動産、建設、保険など</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <i className="ri-question-fill text-blue-600 text-xl mt-1"></i>
                      <div>
                        <p className="font-semibold text-gray-900">悩み</p>
                        <p className="text-gray-700">営業コストは削減したいが、売上は落としたくない</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="text-center">
                <p className="text-xl font-bold text-gray-900">
                  LeadsiaのAI営業インテリジェンス搭載のAIエージェントが、これらの課題をすべて解決します。
                </p>
              </div>
            </div>
          </section>

          {/* Industries */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
                対応業界
              </h2>
              <p className="text-center text-gray-600 mb-12">
                どんな業界でも5分で最適化されたAI営業エージェントを構築
              </p>

              <div className="mb-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">主要導入業界</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
                  {[
                    { icon: '💻', name: 'IT・システム' },
                    { icon: '👥', name: '人材・採用' },
                    { icon: '📢', name: '広告・マーケティング' },
                    { icon: '💼', name: 'コンサルティング' },
                    { icon: '🏠', name: '不動産営業' }
                  ].map((industry, index) => (
                    <div key={index} className="bg-gray-50 px-6 py-6 rounded-xl shadow-md border border-gray-200 text-center">
                      <span className="text-4xl mb-3 block">{industry.icon}</span>
                      <span className="font-semibold text-gray-900 text-lg">{industry.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">その他の対応業界</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-5xl mx-auto">
                  {[
                    { icon: '🏗️', name: '建設業営業' },
                    { icon: '🛡️', name: '保険営業' },
                    { icon: '⚖️', name: '士業' },
                    { icon: '📞', name: '通信・回線営業' },
                    { icon: '🏢', name: 'オフィスサービス' }
                  ].map((industry, index) => (
                    <div key={index} className="bg-gray-50 px-6 py-4 rounded-xl shadow-md border border-gray-200 text-center">
                      <span className="text-2xl mr-2">{industry.icon}</span>
                      <span className="font-semibold text-gray-900">{industry.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* Main Features - 4カード */}
          <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
                LYDIA主要機能
              </h2>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <i className="ri-mail-send-fill text-5xl text-white"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">メール×電話連携自動化</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">深夜メール送信→開封データ分析</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">メール開封者への即時架電フロー</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">相手の反応に応じた最適トーク展開</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">商談日程調整からカレンダー登録まで完全自動化</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="text-4xl mb-4">🧠</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">AIインテリジェンス</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">人間レベルの自然な日本語対話</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">文脈を理解した適切な応答</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">感情を込めた温かい対応</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">業界特有の表現を習得</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="text-4xl mb-4">📋</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">スマートリスト管理</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">AIによるリスト自動生成・最適化</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">成約確率スコアリング</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">業界・規模・タイミングの自動判定</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">優先順位の自動設定</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="text-4xl mb-4">🚀</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">ゼロタッチ自己学習・進化機能</h3>
                  <ul className="space-y-3 mb-4">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">成功パターンの自動学習</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">日々の対応品質向上</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">業界特有の表現を習得</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">人間の修正不要な自律進化</span>
                    </li>
                  </ul>
                  <div className="mt-6 bg-blue-50 rounded-lg p-4">
                    <p className="text-sm font-semibold text-gray-900 mb-2">ゼロタッチとは</p>
                    <p className="text-sm text-gray-700">
                      複雑な設定や管理作業が不要で、AIが自動で最適化を続ける次世代の運用体験です。
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Pricing Plans */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
                料金プラン
              </h2>
              <p className="text-center text-gray-600 mb-12">
                すべて24時間365日対応
              </p>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-blue-600 transition-all">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">ベーシック</h3>
                  <div className="text-center mb-6">
                    <div className="flex items-baseline justify-center gap-2">
                      <span className="text-4xl font-bold text-blue-600">¥298,000</span>
                      <span className="text-gray-600">/月</span>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">同時回線数: 5回線</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">月間架電数: 3,500件</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">月間メール送信数: 20,000通</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">営業人員換算: 2〜4名分</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">メールサポート</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">日本語対応</span>
                    </li>
                  </ul>
                  <button 
                    onClick={() => window.REACT_APP_NAVIGATE('/lydia/signup')}
                    className="w-full px-6 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap"
                  >
                    今すぐ始める
                  </button>
                </div>

                <div className="bg-blue-600 text-white rounded-2xl p-8 transform scale-105 shadow-2xl relative">
                  <div className="absolute -top-4 left-1/2 transform -translate-x-1/2">
                    <span className="inline-block px-6 py-2 bg-blue-500 text-white rounded-full text-sm font-bold shadow-lg">
                      人気No.1
                    </span>
                  </div>
                  <h3 className="text-2xl font-bold mb-4 text-center mt-4">スタンダード</h3>
                  <div className="text-center mb-6">
                    <div className="flex items-baseline justify-center gap-2">
                      <span className="text-4xl font-bold">¥598,000</span>
                      <span className="opacity-90">/月</span>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-white text-xl"></i>
                      <span>同時回線数: 10回線</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-white text-xl"></i>
                      <span>月間架電数: 8,000件</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-white text-xl"></i>
                      <span>月間メール送信数: 40,000通</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-white text-xl"></i>
                      <span>営業人員換算: 6〜8名分</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-white text-xl"></i>
                      <span>優先サポート</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-white text-xl"></i>
                      <span>マルチキャンペーン対応</span>
                    </li>
                  </ul>
                  <button 
                    onClick={() => window.REACT_APP_NAVIGATE('/lydia/signup')}
                    className="w-full px-6 py-3 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap"
                  >
                    今すぐ始める
                  </button>
                </div>

                <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-blue-600 transition-all">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">エンタープライズ</h3>
                  <div className="text-center mb-6">
                    <div className="flex items-baseline justify-center gap-2">
                      <span className="text-4xl font-bold text-blue-600">¥998,000</span>
                      <span className="text-gray-600">/月</span>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">同時回線数: 20回線</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">月間架電数: 15,000件</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">月間メール送信数: 80,000通</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">営業人員換算: 12〜15名分</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">専任サポート</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">API連携・完全カスタマイズ</span>
                    </li>
                  </ul>
                  <button 
                    onClick={() => window.REACT_APP_NAVIGATE('/lydia/signup')}
                    className="w-full px-6 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap"
                  >
                    今すぐ始める
                  </button>
                </div>
              </div>
            </div>
          </section>

          {/* Case Studies */}
          <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
                導入企業の例
              </h2>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="text-4xl mb-4">💻</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">IT企業</h3>
                  <p className="text-sm text-gray-600 mb-4">IT営業の成功事例</p>
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">削減コスト:</span>
                      <span className="font-bold text-blue-600">月190万円</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">営業コスト:</span>
                      <span className="font-bold text-blue-600">▲85%</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">売上:</span>
                      <span className="font-bold text-blue-600">+156%</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="text-4xl mb-4">🏗️</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">建設会社</h3>
                  <p className="text-sm text-gray-600 mb-4">元請け開拓の実績</p>
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">削減コスト:</span>
                      <span className="font-bold text-blue-600">月260万円</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">元請け比率:</span>
                      <span className="font-bold text-blue-600">3倍</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">粗利率:</span>
                      <span className="font-bold text-blue-600">+87%</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="text-4xl mb-4">🛡️</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">保険代理店</h3>
                  <p className="text-sm text-gray-600 mb-4">法人開拓の実績</p>
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">削減コスト:</span>
                      <span className="font-bold text-blue-600">月90万円</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">法人契約:</span>
                      <span className="font-bold text-blue-600">16倍</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">平均単価:</span>
                      <span className="font-bold text-blue-600">7倍</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center mt-8">
                <Link 
                  to="/lydia/cases"
                  className="px-8 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap inline-block"
                >
                  導入事例をもっと見る →
                </Link>
              </div>
            </div>
          </section>

          {/* Quick Setup - 3ステップ */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
                導入までの5分
              </h2>
              <p className="text-center text-gray-600 mb-12">
                設定後は何もする必要はありません
              </p>

              <div className="grid md:grid-cols-3 gap-8 mb-12">
                <div className="bg-gray-50 rounded-2xl p-8 shadow-lg text-center border border-gray-200">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    1
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">業界選択</h3>
                  <p className="text-sm text-gray-600 mb-4">（30秒）</p>
                  <p className="text-gray-700">10以上の業界から選ぶだけ</p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-8 shadow-lg text-center border border-gray-200">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    2
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">基本情報入力</h3>
                  <p className="text-sm text-gray-600 mb-4">（2分）</p>
                  <p className="text-gray-700">会社名、担当者名、営業時間など最小限の情報</p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-8 shadow-lg text-center border border-gray-200">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    3
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">リスト設定</h3>
                  <p className="text-sm text-gray-600 mb-4">（2分30秒）</p>
                  <p className="text-gray-700">AIリスト自動生成 or 既存リストアップロード</p>
                </div>
              </div>

              <div className="text-center bg-blue-50 rounded-xl p-6 mb-8">
                <p className="text-xl font-bold text-gray-900">→完了！AIがあなたの会社専用に最適化</p>
              </div>

              <div className="text-center">
                <button 
                  onClick={() => window.REACT_APP_NAVIGATE('/lydia/signup')}
                  className="px-8 py-4 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all hover:-translate-y-1 cursor-pointer whitespace-nowrap shadow-lg"
                >
                  5分で営業自動化を始める
                </button>
              </div>
            </div>
          </section>

          {/* MIRA Section */}
          <MiraSection />

          {/* Final CTA */}
          <section className="relative py-20 overflow-hidden rounded-2xl mx-4 sm:mx-6">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
              <img 
                src="https://readdy.ai/api/search-image?query=professional%20business%20team%20working%20together%20in%20modern%20office%20with%20technology%20screens%20and%20data%20analytics%20displays%2C%20corporate%20environment%2C%20confident%20professionals%2C%20high%20quality%20photography&width=1200&height=400&seq=lydia-cta-bg&orientation=landscape" 
                alt="LYDIA Background" 
                className="w-full h-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-blue-600/80 via-blue-600/70 to-blue-600/80"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
              <h2 className="text-4xl font-bold mb-8">今すぐ営業を自動化する</h2>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                <button 
                  onClick={() => window.REACT_APP_NAVIGATE('/lydia/signup')}
                  className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap shadow-lg"
                >
                  5分でAI営業を始める
                </button>
                <button 
                  onClick={() => setShowSimulator(true)}
                  className="px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-blue-600 transition-all cursor-pointer whitespace-nowrap"
                >
                  削減効果シミュレーター
                </button>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                <Link 
                  to="/lydia/cases"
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
        </>
      )}

      {/* Hero Section - Features Detail */}
      {activeSection === 'features' && (
        <section className="pt-40 pb-20 bg-white relative overflow-hidden">
          {/* Animation Styles */}
          <style>{`
            @keyframes floatRotate1 {
              0%, 100% { 
                transform: translate(0, 0) rotate(0deg) scale(1);
              }
              25% { 
                transform: translate(20px, -15px) rotate(90deg) scale(1.05);
              }
              50% { 
                transform: translate(0, -30px) rotate(180deg) scale(1.1);
              }
              75% { 
                transform: translate(-20px, -15px) rotate(270deg) scale(1.05);
              }
            }

            @keyframes floatRotate2 {
              0%, 100% { 
                transform: translate(0, 0) rotate(0deg) scale(1);
              }
              33% { 
                transform: translate(-25px, 20px) rotate(120deg) scale(0.95);
              }
              66% { 
                transform: translate(25px, -20px) rotate(240deg) scale(1.08);
              }
            }

            @keyframes floatRotate3 {
              0%, 100% { 
                transform: translate(0, 0) rotate(0deg) scale(1);
              }
              20% { 
                transform: translate(15px, 25px) rotate(72deg) scale(1.03);
              }
              40% { 
                transform: translate(-15px, -10px) rotate(144deg) scale(0.97);
              }
              60% { 
                transform: translate(20px, -25px) rotate(216deg) scale(1.06);
              }
              80% { 
                transform: translate(-20px, 10px) rotate(288deg) scale(1.02);
              }
            }

            @keyframes floatRotate4 {
              0%, 100% { 
                transform: translate(0, 0) rotate(0deg) scale(1);
              }
              30% { 
                transform: translate(-18px, -22px) rotate(108deg) scale(1.04);
              }
              60% { 
                transform: translate(18px, 22px) rotate(216deg) scale(0.96);
              }
            }

            @keyframes floatRotate5 {
              0%, 100% { 
                transform: translate(0, 0) rotate(0deg) scale(1);
              }
              25% { 
                transform: translate(22px, 18px) rotate(90deg) scale(1.07);
              }
              50% { 
                transform: translate(-10px, -25px) rotate(180deg) scale(0.93);
              }
              75% { 
                transform: translate(-22px, 15px) rotate(270deg) scale(1.05);
              }
            }

            @keyframes floatRotate6 {
              0%, 100% { 
                transform: translate(0, 0) rotate(0deg) scale(1);
              }
              40% { 
                transform: translate(12px, -28px) rotate(144deg) scale(1.08);
              }
              80% { 
                transform: translate(-12px, 28px) rotate(288deg) scale(0.92);
              }
            }

            .animate-float-1 {
              animation: floatRotate1 18s ease-in-out infinite;
            }
            .animate-float-2 {
              animation: floatRotate2 22s ease-in-out infinite;
            }
            .animate-float-3 {
              animation: floatRotate3 25s ease-in-out infinite;
            }
            .animate-float-4 {
              animation: floatRotate4 20s ease-in-out infinite;
            }
            .animate-float-5 {
              animation: floatRotate5 24s ease-in-out infinite;
            }
            .animate-float-6 {
              animation: floatRotate6 19s ease-in-out infinite;
            }
          `}</style>

          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            <div className="text-center relative">
              {/* Logo */}
              <div className="flex justify-center mb-6">
                <img 
                  src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/d0703a8c0bf027980835b5dd8380aade.png" 
                  alt="LYDIA Logo" 
                  className="h-32 relative z-10"
                />
              </div>

              {/* Animated Squares - Positioned higher, centered below logo */}
              <div className="absolute left-1/2 top-20 -translate-x-1/2 pointer-events-none">
                <div className="relative w-[500px] h-[500px]">
                  {/* Square 1 - Large */}
                  <div 
                    className="absolute top-[50px] left-[80px] w-[180px] h-[180px] border-4 animate-float-1"
                    style={{
                      borderImage: 'linear-gradient(135deg, #00D4FF, #8B5CF6) 1',
                      opacity: 0.25
                    }}
                  ></div>
                  
                  {/* Square 2 - Medium */}
                  <div 
                    className="absolute top-[120px] right-[100px] w-[140px] h-[140px] border-4 animate-float-2"
                    style={{
                      borderImage: 'linear-gradient(225deg, #8B5CF6, #00D4FF) 1',
                      opacity: 0.2
                    }}
                  ></div>
                  
                  {/* Square 3 - Small */}
                  <div 
                    className="absolute top-[200px] left-[200px] w-[100px] h-[100px] border-4 animate-float-3"
                    style={{
                      borderImage: 'linear-gradient(45deg, #00D4FF, #8B5CF6) 1',
                      opacity: 0.3
                    }}
                  ></div>
                  
                  {/* Square 4 - Medium-Large */}
                  <div 
                    className="absolute bottom-[100px] left-[50px] w-[160px] h-[160px] border-4 animate-float-4"
                    style={{
                      borderImage: 'linear-gradient(315deg, #8B5CF6, #00D4FF) 1',
                      opacity: 0.18
                    }}
                  ></div>
                  
                  {/* Square 5 - Small-Medium */}
                  <div 
                    className="absolute bottom-[150px] right-[80px] w-[120px] h-[120px] border-4 animate-float-5"
                    style={{
                      borderImage: 'linear-gradient(180deg, #00D4FF, #8B5CF6) 1',
                      opacity: 0.22
                    }}
                  ></div>
                  
                  {/* Square 6 - Extra Small */}
                  <div 
                    className="absolute top-[280px] right-[200px] w-[80px] h-[80px] border-4 animate-float-6"
                    style={{
                      borderImage: 'linear-gradient(90deg, #8B5CF6, #00D4FF) 1',
                      opacity: 0.28
                    }}
                  ></div>
                </div>
              </div>

              {/* Title - Moved down */}
              <h1 className="text-5xl font-bold mb-6 relative z-10 mt-32">
                機能詳細
              </h1>

              <p className="text-2xl font-semibold text-gray-600 mb-3 max-w-3xl mx-auto relative z-10">
                音声AIインテリジェンスが実現する、次世代のおまかせ営業体験
              </p>
              <p className="text-lg text-gray-500 max-w-3xl mx-auto relative z-10">
                メールと電話の営業データを一元管理。リード育成・商談化から契約獲得まで、営業プロセス全体を自動化し、最適化するAIエージェント『LYDIA』の革新的な機能をご紹介します。
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Features Content Sections */}
      {activeSection === 'features' && (
        <>
          {/* メインダッシュボード */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">📊</div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">統合営業ダッシュボード</h2>
                <p className="text-xl text-gray-600">LYDIA×SOPHIAの成果を一画面で把握</p>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 border border-gray-100">
                <p className="text-lg text-gray-700 text-center mb-8 font-semibold">
                  リアルタイムで全営業活動を可視化
                </p>

                {/* 今日の成果 - 4カラム */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
                  <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-100 text-center">
                    <div className="text-3xl mb-2">📞</div>
                    <p className="text-sm text-gray-600 mb-2">架電数</p>
                    <p className="text-3xl font-bold text-blue-600 mb-1">892</p>
                    <p className="text-xs text-gray-500">ALICE実績</p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-100 text-center">
                    <div className="text-3xl mb-2">✉️</div>
                    <p className="text-sm text-gray-600 mb-2">メール送信</p>
                    <p className="text-3xl font-bold text-blue-600 mb-1">1,247</p>
                    <p className="text-xs text-gray-500">自動送信</p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-100 text-center">
                    <div className="text-3xl mb-2">📅</div>
                    <p className="text-sm text-gray-600 mb-2">アポ獲得</p>
                    <p className="text-3xl font-bold text-blue-600 mb-1">34</p>
                    <p className="text-xs text-gray-500">本日確定</p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-100 text-center">
                    <div className="text-3xl mb-2">💰</div>
                    <p className="text-sm text-gray-600 mb-2">商談化</p>
                    <p className="text-3xl font-bold text-blue-600 mb-1">12</p>
                    <p className="text-xs text-gray-500">今週累計</p>
                  </div>
                </div>

                {/* 3カラム機能説明 */}
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                      <span className="text-2xl">🔄</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">リアルタイム統合</h3>
                    <p className="text-gray-700">ALICE・SOPHIAのデータを5秒ごとに自動更新</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                      <span className="text-2xl">🎯</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">ワンクリック詳細</h3>
                    <p className="text-gray-700">各数値をクリックで詳細画面へ即座に遷移</p>
                  </div>
                  <div className="bg-gray-50 p-6 rounded-xl">
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center mb-4">
                      <span className="text-2xl">🔔</span>
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-2">異常値アラート</h3>
                    <p className="text-gray-700">通常と異なる動きを自動検知してお知らせ</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* AI分析による次のアクション */}
          <section className="py-20 bg-gradient-to-br from-blue-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">AI分析による次のアクション</h2>
              </div>

              <div className="max-w-3xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-blue-200">
                  <div className="flex items-start gap-4 mb-6">
                    <div className="w-12 h-12 bg-blue-600 rounded-xl flex items-center justify-center flex-shrink-0">
                      <span className="text-2xl">🧠</span>
                    </div>
                    <div>
                      <h3 className="text-2xl font-bold text-gray-900 mb-4">AI分析による次のアクション</h3>
                      <ul className="space-y-3 text-gray-700">
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 font-bold">•</span>
                          <span>火曜14-16時の成約率が通常の2.3倍</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 font-bold">•</span>
                          <span>IT企業の担当者は「コスト削減」に最も反応</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <span className="text-blue-600 font-bold">•</span>
                          <span>金曜夕方は繋がりにくい（-67%）</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-4 flex items-center gap-3">
                    <span className="text-2xl">💡</span>
                    <p className="text-lg font-bold text-blue-600">予測効果：成約数 +23% 向上見込み</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ゼロタッチ自己学習システム */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">🧠</div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">ゼロタッチ自己学習システム</h2>
                <p className="text-xl text-gray-600">使えば使うほど賢くなる理由</p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                {/* AI Evolution Status */}
                <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-xl p-8 border-2 border-blue-100">
                  <div className="flex items-center gap-3 mb-6">
                    <span className="text-3xl">🚀</span>
                    <h3 className="text-2xl font-bold text-gray-900">AI Evolution Status</h3>
                  </div>
                  
                  <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-lg font-semibold text-gray-700">進化度</span>
                      <span className="text-2xl font-bold text-blue-600">92%</span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4">
                      <div className="bg-blue-600 h-4 rounded-full" style={{ width: '92%' }}></div>
                    </div>
                  </div>

                  <div className="space-y-4 font-mono text-sm">
                    <div className="flex items-start gap-2">
                      <span className="text-gray-400">├──</span>
                      <div>
                        <span className="font-semibold text-gray-900">営業パターン理解度: </span>
                        <span className="text-blue-600 font-bold">95%</span>
                        <div className="text-gray-600 text-xs mt-1">（御社の営業スタイルをマスター）</div>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-gray-400">├──</span>
                      <div>
                        <span className="font-semibold text-gray-900">成功パターン: </span>
                        <span className="text-blue-600 font-bold">156個学習済み</span>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-gray-400">└──</span>
                      <div>
                        <span className="font-semibold text-gray-900">最適化回数: </span>
                        <span className="text-blue-600 font-bold">2,847回</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 学習メカニズム */}
                <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-gray-100">
                  <h3 className="text-2xl font-bold text-gray-900 mb-6">学習メカニズム</h3>
                  
                  <div className="space-y-4">
                    <div className="border-b border-gray-200 pb-4">
                      <div className="font-semibold text-gray-900 mb-1">成功パターン分析</div>
                      <div className="text-sm text-gray-600">商談化率の高い対応を自動学習</div>
                    </div>
                    <div className="border-b border-gray-200 pb-4">
                      <div className="font-semibold text-gray-900 mb-1">失敗要因の特定</div>
                      <div className="text-sm text-gray-600">断られた理由を分析して改善</div>
                    </div>
                    <div className="border-b border-gray-200 pb-4">
                      <div className="font-semibold text-gray-900 mb-1">業界表現の習得</div>
                      <div className="text-sm text-gray-600">専門用語や言い回しを自然に習得</div>
                    </div>
                    <div className="border-b border-gray-200 pb-4">
                      <div className="font-semibold text-gray-900 mb-1">顧客傾向の把握</div>
                      <div className="text-sm text-gray-600">よくある質問や要望を先読み</div>
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900 mb-1">時間帯別最適化</div>
                      <div className="text-sm text-gray-600">最適なアプローチ時間を自動調整</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* マルチキャンペーン管理 */}
          <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">🎯</div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">マルチキャンペーン管理</h2>
                <p className="text-xl text-gray-600">複数の営業施策を一元管理</p>
              </div>

              {/* アクティブキャンペーン */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-blue-100 mb-12">
                <div className="flex items-center gap-3 mb-8">
                  <span className="text-3xl">📋</span>
                  <h3 className="text-2xl font-bold text-gray-900">アクティブキャンペーン</h3>
                </div>

                <div className="space-y-6">
                  {/* キャンペーン1 */}
                  <div className="bg-gradient-to-r from-blue-50 to-white rounded-xl p-6 border-l-4 border-blue-600">
                    <div className="font-bold text-lg text-gray-900 mb-4">キャンペーン1: IT企業向けDX提案</div>
                    <div className="space-y-2 font-mono text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">├──</span>
                        <span className="text-gray-700">ステータス: </span>
                        <span className="text-green-600 font-semibold">🟢 稼働中</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">├──</span>
                        <span className="text-gray-700">進捗: </span>
                        <span className="text-blue-600 font-semibold">2,345/5,000件（47%）</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">├──</span>
                        <span className="text-gray-700">アポ率: </span>
                        <span className="text-blue-600 font-semibold">5.2%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">└──</span>
                        <span className="text-gray-700">残り予測: </span>
                        <span className="text-gray-900 font-semibold">3日</span>
                      </div>
                    </div>
                  </div>

                  {/* キャンペーン2 */}
                  <div className="bg-gradient-to-r from-blue-50 to-white rounded-xl p-6 border-l-4 border-blue-600">
                    <div className="font-bold text-lg text-gray-900 mb-4">キャンペーン2: 製造業コスト削減</div>
                    <div className="space-y-2 font-mono text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">├──</span>
                        <span className="text-gray-700">ステータス: </span>
                        <span className="text-green-600 font-semibold">🟢 稼働中</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">├──</span>
                        <span className="text-gray-700">進捗: </span>
                        <span className="text-blue-600 font-semibold">1,892/3,000件（63%）</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">├──</span>
                        <span className="text-gray-700">アポ率: </span>
                        <span className="text-blue-600 font-semibold">4.8%</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">└──</span>
                        <span className="text-gray-700">残り予測: </span>
                        <span className="text-gray-900 font-semibold">2日</span>
                      </div>
                    </div>
                  </div>

                  {/* キャンペーン3 */}
                  <div className="bg-gradient-to-r from-yellow-50 to-white rounded-xl p-6 border-l-4 border-yellow-500">
                    <div className="font-bold text-lg text-gray-900 mb-4">キャンペーン3: 新規開拓（東京）</div>
                    <div className="space-y-2 font-mono text-sm">
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">├──</span>
                        <span className="text-gray-700">ステータス: </span>
                        <span className="text-yellow-600 font-semibold">🟡 準備中</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">├──</span>
                        <span className="text-gray-700">開始予定: </span>
                        <span className="text-gray-900 font-semibold">来週月曜</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-gray-400">└──</span>
                        <span className="text-gray-700">リスト: </span>
                        <span className="text-blue-600 font-semibold">8,000件準備完了</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* キャンペーン機能 */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
                  <div className="text-4xl mb-4">⚡</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">並行実行</h3>
                  <p className="text-gray-600">最大10キャンペーンを同時稼働</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
                  <div className="text-4xl mb-4">📊</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">個別分析</h3>
                  <p className="text-gray-600">キャンペーンごとのROIを可視化</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
                  <div className="text-4xl mb-4">🔄</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">自動最適化</h3>
                  <p className="text-gray-600">成果に応じてリソース配分を調整</p>
                </div>
              </div>
            </div>
          </section>

          {/* メール×電話 統合営業 */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">🔗</div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">メール×電話 統合営業</h2>
                <p className="text-xl text-gray-600">ALICEとの完全連携で商談化率を最大化</p>
              </div>

              {/* 統合フロー図 */}
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-xl p-8 border-2 border-blue-100 mb-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">[統合営業フロー]</h3>
                
                <div className="grid md:grid-cols-2 gap-8 mb-8">
                  <div className="text-center">
                    <div className="bg-blue-600 text-white rounded-xl p-6 mb-4">
                      <div className="text-2xl font-bold mb-2">LYDIA（メール）</div>
                    </div>
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 shadow-md border-2 border-blue-200">
                        <div className="font-semibold text-gray-900">メール開封検知</div>
                      </div>
                      <div className="text-3xl text-blue-600">▼</div>
                      <div className="bg-white rounded-lg p-4 shadow-md border-2 border-blue-200">
                        <div className="font-semibold text-gray-900">興味度スコアリング</div>
                      </div>
                    </div>
                  </div>

                  <div className="text-center">
                    <div className="bg-blue-600 text-white rounded-xl p-6 mb-4">
                      <div className="text-2xl font-bold mb-2">ALICE（電話）</div>
                    </div>
                    <div className="space-y-4">
                      <div className="bg-white rounded-lg p-4 shadow-md border-2 border-blue-200">
                        <div className="font-semibold text-gray-900">即座に架電</div>
                      </div>
                      <div className="text-3xl text-blue-600">▼</div>
                      <div className="bg-white rounded-lg p-4 shadow-md border-2 border-blue-200">
                        <div className="font-semibold text-gray-900">通話結果反映</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="flex justify-center mb-4">
                  <div className="text-3xl text-blue-600">▼</div>
                </div>

                <div className="bg-blue-600 text-white rounded-xl p-6 text-center mb-4">
                  <div className="text-2xl font-bold">【統合顧客データベース】</div>
                </div>

                <div className="flex justify-center mb-4">
                  <div className="text-3xl text-blue-600">▼</div>
                </div>

                <div className="bg-gradient-to-r from-blue-100 to-blue-50 rounded-xl p-6 text-center">
                  <div className="text-xl font-bold text-gray-900">最適タイミングで</div>
                  <div className="text-xl font-bold text-gray-900">次のアクション実行</div>
                </div>
              </div>

              {/* 連携で実現できること */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
                  <div className="text-4xl mb-4">📧→📞</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">開封→即架電</h3>
                  <p className="text-gray-600">メール開封を検知し、ALICEが最適タイミングで架電</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
                  <div className="text-4xl mb-4">📞→📧</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">通話→フォローメール</h3>
                  <p className="text-gray-600">通話終了後、内容に応じた個別メールを自動送信</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
                  <div className="text-4xl mb-4">🎯</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">興味度統合</h3>
                  <p className="text-gray-600">メール反応×通話内容から総合スコアを算出</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
                  <div className="text-4xl mb-4">🔄</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">自動リトライ</h3>
                  <p className="text-gray-600">不通→メール→再架電のシーケンスを自動実行</p>
                </div>
              </div>
            </div>
          </section>

          {/* AI営業インテリジェンス（高品質メール基盤） */}
          <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">✉️</div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">AI営業インテリジェンス（高品質メール基盤）</h2>
                <p className="text-xl text-gray-600">「営業マンが書いたと思った」その理由</p>
              </div>

              {/* メール技術仕様 */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-blue-100 mb-12">
                <div className="flex items-center gap-3 mb-8">
                  <span className="text-3xl">🎨</span>
                  <h3 className="text-2xl font-bold text-gray-900">メール技術仕様</h3>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-gray-300">
                        <th className="text-left py-4 px-4 font-bold text-gray-900">項目</th>
                        <th className="text-left py-4 px-4 font-bold text-gray-900">仕様</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr className="hover:bg-blue-50 transition-colors">
                        <td className="py-4 px-4 font-semibold text-gray-900">文章品質</td>
                        <td className="py-4 px-4 text-gray-700">人間が書いたと見分けがつかない自然な日本語</td>
                      </tr>
                      <tr className="hover:bg-blue-50 transition-colors">
                        <td className="py-4 px-4 font-semibold text-gray-900">パーソナライズ</td>
                        <td className="py-4 px-4 text-gray-700">業界・企業・担当者に応じた個別最適化</td>
                      </tr>
                      <tr className="hover:bg-blue-50 transition-colors">
                        <td className="py-4 px-4 font-semibold text-gray-900">応答速度</td>
                        <td className="py-4 px-4 text-gray-700">開封検知から0.5秒以内にアクション判断</td>
                      </tr>
                      <tr className="hover:bg-blue-50 transition-colors">
                        <td className="py-4 px-4 font-semibold text-gray-900">トーン調整</td>
                        <td className="py-4 px-4 text-gray-700">フォーマル〜カジュアルまで自動調整</td>
                      </tr>
                      <tr className="hover:bg-blue-50 transition-colors">
                        <td className="py-4 px-4 font-semibold text-gray-900">業界知識</td>
                        <td className="py-4 px-4 text-gray-700">200業種の専門用語・課題を学習済み</td>
                      </tr>
                      <tr className="hover:bg-blue-50 transition-colors">
                        <td className="py-4 px-4 font-semibold text-gray-900">送信最適化</td>
                        <td className="py-4 px-4 text-gray-700">開封率が最も高い時間帯に自動送信</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* 実際のメールフロー */}
          <section className="py-20 bg-white">
            <div className="max-w-5xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <span className="text-5xl">💬</span>
                  <h2 className="text-4xl font-bold text-gray-900">実際のメールフロー</h2>
                </div>
              </div>

              {/* 初回アプローチ */}
              <div className="mb-12">
                <div className="bg-blue-600 text-white rounded-t-xl px-6 py-3">
                  <h3 className="text-xl font-bold">【初回アプローチ】</h3>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-white rounded-b-xl shadow-xl p-8 border-2 border-blue-100">
                  <div className="mb-4">
                    <span className="font-bold text-blue-600 text-lg">LYDIA:</span>
                  </div>
                  <div className="bg-white rounded-lg p-6 border-2 border-gray-200 font-mono text-sm leading-relaxed">
                    <div className="border-b border-gray-300 pb-3 mb-4">
                      <div className="text-gray-600 mb-2">件名: 【ご参考】御社と同業のIT企業様で採用効率50%改善した事例</div>
                    </div>
                    <div className="space-y-4 text-gray-800">
                      <p>○○株式会社<br />△△様</p>
                      <p>突然のご連絡失礼いたします。<br />株式会社□□の××と申します。</p>
                      <p>御社のWebサイトを拝見し、エンジニア採用に<br />力を入れていらっしゃると存じ上げました。</p>
                      <p>実は今、同業のIT企業様で採用効率を50%改善した<br />事例がございまして、御社のお役に立てるのでは<br />ないかと思いご連絡いたしました。</p>
                      <p>ご興味ございましたら、5分程度の簡単な<br />ご説明をさせていただければ幸いです。</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 開封検知 */}
              <div className="flex justify-center mb-12">
                <div className="bg-blue-100 rounded-full px-8 py-3 border-2 border-blue-300">
                  <span className="text-blue-600 font-bold text-lg">↓ 開封検知</span>
                </div>
              </div>

              {/* フォローアップ */}
              <div>
                <div className="bg-blue-600 text-white rounded-t-xl px-6 py-3">
                  <h3 className="text-xl font-bold">【フォローアップ（開封後24時間）】</h3>
                </div>
                <div className="bg-gradient-to-br from-blue-50 to-white rounded-b-xl shadow-xl p-8 border-2 border-blue-100">
                  <div className="mb-4">
                    <span className="font-bold text-blue-600 text-lg">LYDIA:</span>
                  </div>
                  <div className="bg-white rounded-lg p-6 border-2 border-gray-200 font-mono text-sm leading-relaxed">
                    <div className="border-b border-gray-300 pb-3 mb-4">
                      <div className="text-gray-600 mb-2">件名: Re: 【ご参考】御社と同業のIT企業様で...</div>
                    </div>
                    <div className="space-y-4 text-gray-800">
                      <p>△△様</p>
                      <p>先日はメールをご確認いただき、<br />ありがとうございました。</p>
                      <p>具体的な改善事例として：<br />・採用コスト：40%削減<br />・採用期間：平均2週間短縮<br />・定着率：15%向上</p>
                      <p>お忙しいところ恐れ入りますが、<br />15分ほどお時間いただけないでしょうか。</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* AIリード育成（ナーチャリング） */}
          <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">🌱</div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">AIリード育成（ナーチャリング）</h2>
                <p className="text-xl text-gray-600">見込み客を自動で商談化</p>
              </div>

              {/* リードステージ管理（ファネル図） */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-blue-100 mb-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">[リード育成ファネル]</h3>
                
                <div className="max-w-2xl mx-auto space-y-6">
                  {/* コールド */}
                  <div className="relative">
                    <div className="bg-gradient-to-r from-gray-100 to-gray-50 rounded-xl p-6 border-2 border-gray-300">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-bold text-lg text-gray-900 mb-1">コールド（未接触）</div>
                          <div className="text-3xl font-bold text-gray-700">8,234件</div>
                        </div>
                        <div className="text-gray-400 text-sm">12,345件</div>
                      </div>
                    </div>
                    <div className="flex justify-center mt-2">
                      <div className="text-3xl text-blue-600">▼</div>
                    </div>
                  </div>

                  {/* ウォーム */}
                  <div className="relative">
                    <div className="bg-gradient-to-r from-blue-100 to-blue-50 rounded-xl p-6 border-2 border-blue-300">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-bold text-lg text-gray-900 mb-1">ウォーム（反応あり）</div>
                          <div className="text-3xl font-bold text-blue-700">2,847件</div>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-center mt-2">
                      <div className="text-3xl text-blue-600">▼</div>
                    </div>
                  </div>

                  {/* ホット */}
                  <div className="relative">
                    <div className="bg-gradient-to-r from-blue-200 to-blue-100 rounded-xl p-6 border-2 border-blue-400">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-bold text-lg text-gray-900 mb-1">ホット（商談見込み）</div>
                          <div className="text-3xl font-bold text-blue-700">892件</div>
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-center mt-2">
                      <div className="text-3xl text-blue-600">▼</div>
                    </div>
                  </div>

                  {/* 商談化 */}
                  <div>
                    <div className="bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl p-6 border-2 border-blue-700">
                      <div className="flex justify-between items-center">
                        <div>
                          <div className="font-bold text-lg text-white mb-1">商談化（成約見込み）</div>
                          <div className="text-3xl font-bold text-white">156件</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* 自動育成機能 */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
                  <div className="text-4xl mb-4">📧</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">ステップメール</h3>
                  <p className="text-gray-600">反応に応じて最適なシナリオを自動選択</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
                  <div className="text-4xl mb-4">📊</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">スコアリング</h3>
                  <p className="text-gray-600">行動履歴から商談化確度を自動算出</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
                  <div className="text-4xl mb-4">⏰</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">最適タイミング</h3>
                  <p className="text-gray-600">各リードに最適なアプローチ時期を予測</p>
                </div>
              </div>
            </div>
          </section>

          {/* 商談パイプライン管理 */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">📈</div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">商談パイプライン管理</h2>
                <p className="text-xl text-gray-600">営業プロセス全体を可視化・最適化</p>
              </div>

              {/* パイプライン状況 */}
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl shadow-xl p-8 border-2 border-blue-100 mb-12">
                <div className="flex items-center gap-3 mb-8">
                  <span className="text-3xl">📊</span>
                  <h3 className="text-2xl font-bold text-gray-900">今月のパイプライン</h3>
                </div>

                <div className="overflow-x-auto mb-6">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-gray-300">
                        <th className="text-left py-4 px-4 font-bold text-gray-900"></th>
                        <th className="text-center py-4 px-4 font-bold text-gray-900">アポ獲得</th>
                        <th className="text-center py-4 px-4 font-bold text-gray-900">初回商談</th>
                        <th className="text-center py-4 px-4 font-bold text-gray-900">提案中</th>
                        <th className="text-center py-4 px-4 font-bold text-gray-900">クロージング</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-4 font-semibold text-gray-900">件数:</td>
                        <td className="py-4 px-4 text-center text-blue-600 font-bold">89</td>
                        <td className="py-4 px-4 text-center text-blue-600 font-bold">67</td>
                        <td className="py-4 px-4 text-center text-blue-600 font-bold">34</td>
                        <td className="py-4 px-4 text-center text-blue-600 font-bold">12</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-4 font-semibold text-gray-900">金額:</td>
                        <td className="py-4 px-4 text-center text-gray-700">￥8.9M</td>
                        <td className="py-4 px-4 text-center text-gray-700">￥12.4M</td>
                        <td className="py-4 px-4 text-center text-gray-700">￥18.7M</td>
                        <td className="py-4 px-4 text-center text-gray-700">￥24.5M</td>
                      </tr>
                      <tr>
                        <td className="py-4 px-4 font-semibold text-gray-900">進捗率:</td>
                        <td className="py-4 px-4 text-center text-gray-700">100%</td>
                        <td className="py-4 px-4 text-center text-gray-700">75%</td>
                        <td className="py-4 px-4 text-center text-gray-700">38%</td>
                        <td className="py-4 px-4 text-center text-gray-700">13%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>

                <div className="bg-blue-600 text-white rounded-xl p-6 text-center">
                  <div className="flex items-center justify-center gap-3">
                    <span className="text-2xl">💰</span>
                    <div>
                      <span className="text-xl font-bold">今月予測売上: ￥15.2M</span>
                      <span className="text-lg ml-3">（達成率: 127%）</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* パイプライン機能 */}
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
                  <div className="text-4xl mb-4">🎯</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">確度予測</h3>
                  <p className="text-gray-600">AIが各商談の成約確率を自動算出</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
                  <div className="text-4xl mb-4">⚠️</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">リスク検知</h3>
                  <p className="text-gray-600">停滞・失注リスクのある案件を早期警告</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
                  <div className="text-4xl mb-4">💡</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">次のアクション提案</h3>
                  <p className="text-gray-600">商談を進めるための具体的アドバイス</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
                  <div className="text-4xl mb-4">📅</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">売上予測</h3>
                  <p className="text-gray-600">パイプラインから月次売上を自動予測</p>
                </div>
              </div>
            </div>
          </section>

          {/* ALICE / SOPHIA 連携機能 */}
          <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">🔗</div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">SOPHIA 連携機能</h2>
                <p className="text-xl text-gray-600">メール営業も受付も完全自動化</p>
              </div>

              {/* 連携ダッシュボード */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border-2 border-blue-100 mb-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">[連携ダッシュボード画面]</h3>
                
                <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 mb-8 font-mono text-sm">
                  <div className="text-gray-700 leading-relaxed">
                    ├── リアルタイム顧客情報同期<br/>
                    ├── メール・通話履歴の一元管理<br/>
                    ├── 顧客ステータス自動更新<br/>
                    └── AIによる最適な引き継ぎ
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">連携で実現できること</h4>
                  <div className="space-y-3">
                    <div className="flex items-start gap-3">
                      <span className="text-blue-600 mt-1">-</span>
                      <p className="text-gray-700">メール反応→受付の顧客情報引き継ぎ</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-blue-600 mt-1">-</span>
                      <p className="text-gray-700">商談スケジュールの自動連携</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-blue-600 mt-1">-</span>
                      <p className="text-gray-700">顧客対応履歴の完全可視化</p>
                    </div>
                    <div className="flex items-start gap-3">
                      <span className="text-blue-600 mt-1">-</span>
                      <p className="text-gray-700">KPIの統合ダッシュボード</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* 完全自動化された営業フロー */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-xl p-8 text-white mb-12">
                <h3 className="text-2xl font-bold mb-8 text-center">[完全自動化された営業フロー]</h3>
                
                <div className="space-y-6">
                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                    <div className="flex items-center gap-4 mb-2">
                      <span className="text-3xl">✉️</span>
                      <span className="text-xl font-bold">LYDIA（メール営業）</span>
                    </div>
                    <p className="text-blue-100 ml-16">「御社の業務効率化についてご案内...」</p>
                  </div>

                  <div className="text-center text-2xl">▼</div>
                  <div className="text-center text-blue-100">顧客情報を自動連携</div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                    <div className="flex items-center gap-4 mb-2">
                      <span className="text-3xl">📞</span>
                      <span className="text-xl font-bold">SOPHIA（受付）</span>
                    </div>
                    <p className="text-blue-100 ml-16">「お電話ありがとうございます。メールの件ですね」</p>
                  </div>

                  <div className="text-center text-2xl">▼</div>
                  <div className="text-center text-blue-100">対応履歴を自動連携</div>

                  <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6">
                    <div className="flex items-center gap-4 mb-2">
                      <span className="text-3xl">🎯</span>
                      <span className="text-xl font-bold">商談化・成約</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* 連携のメリット */}
              <div className="grid md:grid-cols-3 gap-6">
                <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
                  <div className="text-4xl mb-4">⚡</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">情報の断絶ゼロ</h3>
                  <p className="text-gray-600">メール営業と受付の顧客情報がリアルタイム同期</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
                  <div className="text-4xl mb-4">🎯</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">最適なタイミング</h3>
                  <p className="text-gray-600">AIが顧客の状態を判断し最適なアプローチを選択</p>
                </div>
                <div className="bg-white rounded-xl shadow-lg p-6 border-2 border-gray-100 hover:border-blue-300 transition-all">
                  <div className="text-4xl mb-4">📊</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">統合レポート</h3>
                  <p className="text-gray-600">メール営業と受付の成果を一元管理・分析</p>
                </div>
              </div>
            </div>
          </section>

          {/* 分析・レポート機能 */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">📊</div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">分析・レポート機能</h2>
                <p className="text-xl text-gray-600">経営判断に必要な情報を自動生成</p>
              </div>

              {/* 月次レポート */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-xl p-8 mb-12 border-2 border-blue-100">
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-3xl">📈</span>
                  <h3 className="text-2xl font-bold text-gray-900">今月のハイライト（3つの主要成果）</h3>
                </div>

                <div className="grid md:grid-cols-3 gap-6 mb-6">
                  <div className="bg-white rounded-xl p-6 text-center shadow-md">
                    <div className="text-sm text-gray-600 mb-2">架電数</div>
                    <div className="text-4xl font-bold text-blue-600 mb-1">12,847</div>
                    <div className="text-sm font-semibold text-gray-900">件達成</div>
                  </div>
                  <div className="bg-white rounded-xl p-6 text-center shadow-md">
                    <div className="text-sm text-gray-600 mb-2">アポ率</div>
                    <div className="text-4xl font-bold text-blue-600 mb-1">6.2%</div>
                    <div className="text-sm font-semibold text-gray-900">過去最高</div>
                  </div>
                  <div className="bg-white rounded-xl p-6 text-center shadow-md">
                    <div className="text-sm text-gray-600 mb-2">ROI</div>
                    <div className="text-4xl font-bold text-blue-600 mb-1">¥743</div>
                    <div className="text-sm font-semibold text-gray-900">/アポ</div>
                  </div>
                </div>

                <div className="border-t-2 border-blue-200 pt-4">
                  <p className="text-center text-gray-700 font-medium">
                    前月比: 架電数+18% / アポ率+0.8pt / ROI改善12%
                  </p>
                </div>
              </div>

              {/* 自動生成されるレポート */}
              <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 border border-gray-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-6">自動生成されるレポート</h3>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-gray-300">
                        <th className="text-left py-4 px-4 font-bold text-gray-900">レポート種別</th>
                        <th className="text-left py-4 px-4 font-bold text-gray-900">内容</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr className="hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-4 font-semibold text-gray-900">日次レポート</td>
                        <td className="py-4 px-4 text-gray-700">架電数、メール数、アポ数、対応時間</td>
                      </tr>
                      <tr className="hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-4 font-semibold text-gray-900">週次分析</td>
                        <td className="py-4 px-4 text-gray-700">曜日別・時間帯別の傾向分析</td>
                      </tr>
                      <tr className="hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-4 font-semibold text-gray-900">月次総括</td>
                        <td className="py-4 px-4 text-gray-700">削減効果、ROI、AI改善提案</td>
                      </tr>
                      <tr className="hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-4 font-semibold text-gray-900">キャンペーン分析</td>
                        <td className="py-4 px-4 text-gray-700">施策別の成果比較・最適化提案</td>
                      </tr>
                      <tr className="hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-4 font-semibold text-gray-900">顧客分析</td>
                        <td className="py-4 px-4 text-gray-700">業界別・規模別の反応傾向</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* ダッシュボードで確認できる指標 */}
              <div className="bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl shadow-xl p-8 text-white">
                <h3 className="text-2xl font-bold mb-6 text-center">ダッシュボードで確認できる指標</h3>
                
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="flex items-start gap-3">
                    <span className="text-blue-200 text-xl mt-1">•</span>
                    <p className="text-lg">リアルタイム稼働状況（ALICE・LYDIA・SOPHIA）</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-blue-200 text-xl mt-1">•</span>
                    <p className="text-lg">本日の成果（架電・メール・アポ・商談）</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-blue-200 text-xl mt-1">•</span>
                    <p className="text-lg">月間パフォーマンス推移</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-blue-200 text-xl mt-1">•</span>
                    <p className="text-lg">AI学習による改善効果</p>
                  </div>
                  <div className="flex items-start gap-3">
                    <span className="text-blue-200 text-xl mt-1">•</span>
                    <p className="text-lg">キャンペーン別ROI</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* セキュリティ・信頼性 */}
          <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">🛡️</div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">セキュリティ・信頼性</h2>
                <p className="text-xl text-gray-600">エンタープライズレベルのセキュリティ</p>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b-2 border-gray-300">
                        <th className="text-left py-4 px-4 font-bold text-gray-900">項目</th>
                        <th className="text-left py-4 px-4 font-bold text-gray-900">内容</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr className="hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <span className="text-xl">🔒</span>
                            <span className="font-semibold text-gray-900">データ暗号化</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-gray-700">通信・保存データともにAES-256で暗号化</td>
                      </tr>
                      <tr className="hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <span className="text-xl">🔐</span>
                            <span className="font-semibold text-gray-900">アクセス制御</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-gray-700">多要素認証・IPアドレス制限・権限管理</td>
                      </tr>
                      <tr className="hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <span className="text-xl">📋</span>
                            <span className="font-semibold text-gray-900">監査ログ</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-gray-700">全操作履歴を記録・追跡可能</td>
                      </tr>
                      <tr className="hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <span className="text-xl">⏱️</span>
                            <span className="font-semibold text-gray-900">可用性</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-gray-700">99.9%稼働保証・冗長化構成</td>
                      </tr>
                      <tr className="hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <span className="text-xl">💾</span>
                            <span className="font-semibold text-gray-900">バックアップ</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-gray-700">自動バックアップ・災害対策</td>
                      </tr>
                      <tr className="hover:bg-gray-50 transition-colors">
                        <td className="py-4 px-4">
                          <div className="flex items-center gap-2">
                            <span className="text-xl">📜</span>
                            <span className="font-semibold text-gray-900">準拠規格</span>
                          </div>
                        </td>
                        <td className="py-4 px-4 text-gray-700">ISO27001・プライバシーマーク取得済み</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* サポート不要の「ゼロタッチ仕様」 */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">🚀</div>
                <h2 className="text-4xl font-bold text-gray-900 mb-4">サポート不要の「ゼロタッチ仕様」</h2>
                <p className="text-xl text-gray-600">導入後は見ているだけ</p>
              </div>

              {/* AIのつぶやき */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl shadow-xl p-8 mb-12 border-2 border-blue-100">
                <div className="flex items-center gap-3 mb-6">
                  <span className="text-3xl">💬</span>
                  <h3 className="text-2xl font-bold text-gray-900">AIのつぶやき</h3>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <p className="text-gray-700 text-lg">「火曜日の14時は調子がいいです！」</p>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <p className="text-gray-700 text-lg">「製造業の方は数字に敏感ですね」</p>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <p className="text-gray-700 text-lg">「最近、メール開封率を0.3%上げました」</p>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <p className="text-gray-700 text-lg">「IT企業向けは午前中がベストです」</p>
                  </div>
                </div>
              </div>

              {/* ゼロタッチの仕組み */}
              <div className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200 mb-12">
                <div className="text-center mb-8">
                  <p className="text-xl text-gray-700 leading-relaxed">
                    AIが自動で学習・改善を続けるため、<br/>
                    ユーザーは成果を見守るだけでOKです。
                  </p>
                </div>

                <div className="space-y-6">
                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-2xl">🤖</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-2">24時間AIアシスタントが全自動サポート</h4>
                      <p className="text-gray-600">すべての疑問はAIエージェントが即座に解決</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-2xl">🔄</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-2">継続的な自動アップデート</h4>
                      <p className="text-gray-600">最新のAI技術を自動適用（追加費用なし）</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                      <span className="text-2xl">📈</span>
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-gray-900 mb-2">使うほど賢く、手間いらずに</h4>
                      <div className="space-y-2 text-gray-600">
                        <p>日々のデータから自動学習</p>
                        <p>お客様のパターンを理解して最適化</p>
                        <p>人間の介入なしで成果が向上し続ける</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* AIアシスタントMIRA */}
          <MiraSection />

          {/* 今すぐ始めるCTA */}
          <section className="relative py-20 overflow-hidden rounded-2xl mx-4 sm:mx-6">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
              <img 
                src="https://readdy.ai/api/search-image?query=professional%20business%20team%20working%20together%20in%20modern%20office%20with%20technology%20screens%20and%20data%20analytics%20displays%2C%20corporate%20environment%2C%20confident%20professionals%2C%20high%20quality%20photography&width=1200&height=400&seq=lydia-cta-bg&orientation=landscape" 
                alt="LYDIA Background" 
                className="w-full h-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-blue-600/80 via-blue-600/70 to-blue-600/80"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
              <h2 className="text-4xl font-bold mb-8">今すぐ営業を自動化する</h2>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                <button 
                  onClick={() => window.REACT_APP_NAVIGATE('/lydia/signup')}
                  className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap shadow-lg"
                >
                  5分でAI営業を始める
                </button>
                <button 
                  onClick={() => setShowSimulator(true)}
                  className="px-8 py-4 border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-blue-600 transition-all cursor-pointer whitespace-nowrap"
                >
                  削減効果シミュレーター
                </button>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                <Link 
                  to="/lydia/cases"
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
        </>
      )}

      {/* Simulator Modal */}
      {showSimulator && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4" style={{ zIndex: 9999 }} onClick={() => setShowSimulator(false)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">削減効果シミュレーター</h3>
              <button onClick={() => setShowSimulator(false)} className="text-gray-500 hover:text-gray-700 cursor-pointer">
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
                    <label key={option.value} className="flex items-center gap-3 px-6 py-4 bg-gray-50 hover:bg-blue-50 border-2 border-gray-200 hover:border-blue-600 cursor-pointer">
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
                    setShowSimulator(false);
                    setSimulatorStep(1);
                    setSimulatorData({ cost: '', services: [], employees: '' });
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

      {/* Voice Demo Modal */}
      {showVoiceDemo && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4" style={{ zIndex: 9999 }} onClick={() => setShowVoiceDemo(false)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full p-8" onClick={(e) => e.stopPropagation()}>
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-bold text-gray-900">AI音声体験デモ</h3>
              <button onClick={() => setShowVoiceDemo(false)} className="text-gray-500 hover:text-gray-700 cursor-pointer">
                <i className="ri-close-line text-2xl"></i>
              </button>
            </div>

            <div className="text-center mb-8">
              <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-blue-700 rounded-full flex items-center justify-center mx-auto mb-6">
                <i className="ri-mic-fill text-white text-5xl"></i>
              </div>
              <p className="text-lg text-gray-700 mb-4">
                マイクの許可をお願いします
              </p>
              <p className="text-sm text-gray-500">
                ※電話番号不要・ブラウザ内で完結
              </p>
            </div>

            <div className="bg-gray-50 rounded-xl p-6 mb-6">
              <h4 className="font-bold text-gray-900 mb-3">会話履歴</h4>
              <div className="space-y-3">
                <div className="bg-white rounded-lg p-3">
                  <p className="text-sm text-gray-500 mb-1">LYDIA</p>
                  <p className="text-gray-700">お電話ありがとうございます。LYDIAです。ご用件をお伺いいたします。</p>
                </div>
              </div>
            </div>

            <button
              onClick={() => setShowVoiceDemo(false)}
              className="w-full px-6 py-3 bg-red-600 text-white font-bold rounded-full hover:bg-red-700 transition-all cursor-pointer whitespace-nowrap"
            >
              終了
            </button>
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
