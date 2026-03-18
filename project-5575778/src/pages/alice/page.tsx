import { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Footer from '../home/components/Footer';
import SimulatorSection from '../home/components/SimulatorSection';
import VoiceModal from '../home/components/VoiceModal';
import SimulatorModal from '../home/components/SimulatorModal';

export default function AlicePage() {
  // ページ読み込み時に必ずトップにスクロール
  useEffect(() => {
    window.scrollTo(0, 0);
    document.documentElement.scrollTop = 0;
    document.body.scrollTop = 0;
  }, []);

  const [scrolled, setScrolled] = useState(false);
  const [searchParams] = useSearchParams();
  const [activeSection, setActiveSection] = useState('overview');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const menuTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const [isSimulatorModalOpen, setIsSimulatorModalOpen] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const pricingCanvasRef = useRef<HTMLCanvasElement>(null);
  const casesCanvasRef = useRef<HTMLCanvasElement>(null);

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

  // Golden Coin Rain Animation for Pricing Section
  useEffect(() => {
    if (activeSection !== 'pricing') return;

    const canvas = pricingCanvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = 800;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Coin class
    class Coin {
      x: number;
      y: number;
      size: number;
      speed: number;
      rotation: number;
      rotationSpeed: number;
      opacity: number;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height;
        this.size = Math.random() * 30 + 20;
        this.speed = Math.random() * 0.5 + 0.3;
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.03;
        this.opacity = Math.random() * 0.3 + 0.4;
      }

      update() {
        this.y += this.speed;
        this.rotation += this.rotationSpeed;

        if (this.y > canvas.height + 50) {
          this.y = -50;
          this.x = Math.random() * canvas.width;
        }
      }

      draw() {
        if (!ctx) return;

        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);
        ctx.globalAlpha = this.opacity;

        const perspective = Math.abs(Math.sin(this.rotation));
        const width = this.size * perspective;
        const height = this.size;

        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.beginPath();
        ctx.ellipse(2, 2, width / 2, height / 2, 0, 0, Math.PI * 2);
        ctx.fill();

        const gradient = ctx.createRadialGradient(0, -height / 4, 0, 0, 0, height / 2);
        gradient.addColorStop(0, '#FFD700');
        gradient.addColorStop(0.5, '#FFA500');
        gradient.addColorStop(1, '#B8860B');

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.ellipse(0, 0, width / 2, height / 2, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.strokeStyle = '#B8860B';
        ctx.lineWidth = 2;
        ctx.stroke();

        if (perspective > 0.3) {
          ctx.fillStyle = '#B8860B';
          ctx.font = `bold ${this.size * 0.5}px Arial`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('¥', 0, 0);
        }

        const shineGradient = ctx.createRadialGradient(-width / 4, -height / 4, 0, 0, 0, height / 2);
        shineGradient.addColorStop(0, 'rgba(255, 255, 255, 0.6)');
        shineGradient.addColorStop(0.5, 'rgba(255, 255, 255, 0.2)');
        shineGradient.addColorStop(1, 'rgba(255, 255, 255, 0)');

        ctx.fillStyle = shineGradient;
        ctx.beginPath();
        ctx.ellipse(0, 0, width / 2, height / 2, 0, 0, Math.PI * 2);
        ctx.fill();

        ctx.restore();
      }
    }

    const coinCount = Math.floor(Math.random() * 3) + 6;
    const coins: Coin[] = [];
    for (let i = 0; i < coinCount; i++) {
      coins.push(new Coin());
    }

    let animationId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      coins.forEach(coin => {
        coin.update();
        coin.draw();
      });

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [activeSection]);

  // 3D Bar Chart Animation for Cases Section
  useEffect(() => {
    if (activeSection !== 'cases') return;

    const canvas = casesCanvasRef.current;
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
  }, [activeSection]);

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
              <Link to="/alice" className="text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer whitespace-nowrap flex flex-col items-center">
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
              <Link to="/lydia" className="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap flex flex-col items-center">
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
                  <Link to="/lydia?tab=pricing" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">料金プラン</Link>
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
              <Link to="/alice" className="block text-sm font-bold text-blue-600 py-2" onClick={() => setIsMobileMenuOpen(false)}>
                ALICE - AI営業エージェント
              </Link>
              <Link to="/lydia" className="block text-sm font-bold text-gray-800 hover:text-blue-600 py-2" onClick={() => setIsMobileMenuOpen(false)}>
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
                className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap pb-2 border-b-2 ${
                  activeSection === 'overview' 
                    ? 'text-blue-600 border-blue-600' 
                    : 'text-gray-600 border-transparent hover:text-blue-600'
                }`}
              >
                概要
              </button>
              <button
                onClick={() => setActiveSection('features')}
                className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap pb-2 border-b-2 ${
                  activeSection === 'features' 
                    ? 'text-blue-600 border-blue-600' 
                    : 'text-gray-600 border-transparent hover:text-blue-600'
                }`}
              >
                機能詳細
              </button>
              <button
                onClick={() => setActiveSection('pricing')}
                className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap pb-2 border-b-2 ${
                  activeSection === 'pricing' 
                    ? 'text-blue-600 border-blue-600' 
                    : 'text-gray-600 border-transparent hover:text-blue-600'
                }`}
              >
                料金プラン
              </button>
              <button
                onClick={() => setActiveSection('cases')}
                className={`text-sm font-medium transition-colors cursor-pointer whitespace-nowrap pb-2 border-b-2 ${
                  activeSection === 'cases' 
                    ? 'text-blue-600 border-blue-600' 
                    : 'text-gray-600 border-transparent hover:text-blue-600'
                }`}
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
                src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/a2f753bfe66f42abfaab86cada7843ea.png" 
                alt="Background" 
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/50 to-white/70"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center py-4 px-4">
              <h1 className="sr-only">ALICE</h1>
              <div className="flex justify-center mb-4">
                <img 
                  src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/41cb33a8a746a8de6e6f8e99d9aa985b.png" 
                  alt="ALICE" 
                  className="h-32 w-auto drop-shadow-lg"
                />
              </div>
              <p className="text-2xl text-gray-900 font-bold mb-4">
                営業特化型音声AIインテリジェンス『ALICE』
              </p>
              <p className="text-xl text-gray-900 font-bold mb-2">
                24時間365日フル稼働のAI営業エージェント
              </p>
              <p className="text-lg text-gray-900 font-bold mb-2">
                ゼロタッチ運用で月額¥198,000から
              </p>
              <p className="text-lg text-blue-600 font-bold mb-8">
                セットアップ：わずか3分
              </p>
              
              <div className="max-w-4xl mx-auto mb-8">
                <p className="text-lg text-gray-900 font-semibold leading-relaxed">
                  音声AIエージェント【ALICE】は24時間休まず見込み客にアプローチし続けます。<br />
                  最新のセールステックSaaS技術で実現した「音声AIインテリジェンス」により、<br />
                  あなたの会社専用のAIエージェントを自動構築。<br />
                  設定はわずか3分、使うほど進化します。
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
      )}

      {/* Content Sections */}
      {activeSection === 'overview' && (
        <>
          {/* ALICEが実現する新しい営業体験 */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
                ALICEが実現する新しい営業体験
              </h2>
              <div className="grid md:grid-cols-4 gap-6">
                <div className="text-center bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-100">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <i className="ri-team-fill text-white text-3xl"></i>
                  </div>
                  <p className="text-gray-900 font-bold text-base leading-relaxed">
                    営業マン5人分の働きを1つのAIで - 月額¥198,000で月給25万円×5人分の成果を実現
                  </p>
                </div>
                <div className="text-center bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-100">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <i className="ri-moon-fill text-white text-3xl"></i>
                  </div>
                  <p className="text-gray-900 font-bold text-base leading-relaxed">
                    受取りこぼしゼロ - 深夜も休日も - 24時間365日、見込み客を逃さずアプローチ
                  </p>
                </div>
                <div className="text-center bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-100">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <i className="ri-flashlight-fill text-white text-3xl"></i>
                  </div>
                  <p className="text-gray-900 font-bold text-base leading-relaxed">
                    投資回収わずか16日 - 年間削減効果は平均1,200万円以上
                  </p>
                </div>
                <div className="text-center bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-100">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                    <i className="ri-chat-3-fill text-white text-3xl"></i>
                  </div>
                  <p className="text-gray-900 font-bold text-base leading-relaxed">
                    人間と間違える自然な会話 - 音声AIインテリジェンスが相手に合わせた最適トークを展開
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* 音声デモとシミュレーター */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-6">
              {/* 音声デモセクション */}
              <div className="relative bg-blue-600 rounded-2xl p-8 text-center text-white mb-8 overflow-hidden">
                {/* Background Image with Overlay */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                  <img 
                    src="https://readdy.ai/api/search-image?query=professional%20female%20customer%20service%20representative%20wearing%20headset%20in%20modern%20call%20center%20office%2C%20business%20professional%2C%20confident%20smile%2C%20technology%20background%2C%20high%20quality%20corporate%20photography&width=1200&height=400&seq=alice-voice-demo-bg&orientation=landscape" 
                    alt="Customer Service" 
                    className="w-full h-full object-cover opacity-30"
                  />
                  <div className="absolute inset-0 bg-blue-600/70"></div>
                </div>
                
                {/* Content */}
                <div className="relative z-10">
                  <div className="text-4xl mb-4">🎙️</div>
                  <h3 className="text-2xl font-bold mb-4">今すぐALICEの営業対応を聞いてみる</h3>
                  <button 
                    onClick={() => setIsVoiceModalOpen(true)}
                    className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap shadow-lg"
                  >
                    クリックして音声体験開始
                  </button>
                  <p className="text-sm mt-4 opacity-90">
                    ※マイク許可だけでOK・電話番号不要・ブラウザ内で完結
                  </p>
                </div>
              </div>

              {/* シミュレーターセクション */}
              <div className="bg-white border-2 border-blue-200 rounded-2xl p-8 text-center">
                <div className="text-4xl mb-4">💰</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">削減効果シミュレーター</h3>
                <p className="text-lg text-gray-700 mb-6">AIが瞬間計算</p>
                <p className="text-xl font-bold text-blue-600 mb-6">💡 30秒診断：あなたの削減効果は？</p>
                <button 
                  onClick={() => setIsSimulatorModalOpen(true)}
                  className="px-8 py-4 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap shadow-lg"
                >
                  診断結果を見る
                </button>
              </div>
            </div>
          </section>

          {/* なぜ今、AI営業インテリジェンスが必要なのか */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
                なぜ今、AI営業インテリジェンスが必要なのか？
              </h2>
              
              <div className="max-w-4xl mx-auto">
                <p className="text-lg text-gray-700 leading-relaxed mb-8">
                  現在、日本では営業人材不足が深刻化しています。<br />
                  優秀な営業マンの採用は困難、BPOに月60万円払っても成果が見えない...
                </p>
                
                <div className="bg-blue-50 p-8 rounded-2xl border border-blue-200 mb-8">
                  <p className="text-lg text-gray-800 leading-relaxed">
                    そこで誕生したのが、最新のセールステックSaaS技術を活用した<strong className="text-blue-600">「AI営業インテリジェンス」ALICE</strong>です。
                  </p>
                </div>

                <p className="text-lg text-gray-700 leading-relaxed">
                  従来の機械的なテレアポシステムとは一線を画す、次世代のAI営業エージェントです。
                </p>
              </div>

              {/* 価値提案の表 */}
              <div className="mt-16 max-w-5xl mx-auto">
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-blue-600">
                        <th className="px-6 py-4 text-left text-white font-bold text-lg">価値</th>
                        <th className="px-6 py-4 text-left text-white font-bold text-lg">詳細</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-200">
                        <td className="px-6 py-6">
                          <div className="flex items-center gap-3">
                            <span className="text-3xl">💰</span>
                            <span className="font-bold text-gray-900">営業コストが最大93%削減</span>
                          </div>
                        </td>
                        <td className="px-6 py-6 text-gray-700">
                          月給25万円の営業マン5人分の働きを、1つのAIエージェントで実現
                        </td>
                      </tr>
                      <tr className="border-b border-gray-200 bg-gray-50">
                        <td className="px-6 py-6">
                          <div className="flex items-center gap-3">
                            <span className="text-3xl">🕐</span>
                            <span className="font-bold text-gray-900">24時間営業し続ける</span>
                          </div>
                        </td>
                        <td className="px-6 py-6 text-gray-700">
                          深夜3時でも見込み客にアプローチ。寝ている間に商談予約
                        </td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="px-6 py-6">
                          <div className="flex items-center gap-3">
                            <span className="text-3xl">⚡</span>
                            <span className="font-bold text-gray-900">たった3分で即戦力</span>
                          </div>
                        </td>
                        <td className="px-6 py-6 text-gray-700">
                          ゼロタッチ設定だから、営業が苦手でも最高の結果
                        </td>
                      </tr>
                      <tr className="bg-gray-50">
                        <td className="px-6 py-6">
                          <div className="flex items-center gap-3">
                            <span className="text-3xl">🎵</span>
                            <span className="font-bold text-gray-900">「人間かと思った」の自然な営業</span>
                          </div>
                        </td>
                        <td className="px-6 py-6 text-gray-700">
                          音声AIインテリジェンスが実現する説得力ある対話
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* こんな企業様に選ばれています */}
          <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">
                こんな企業様に選ばれています
              </h2>
              
              <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
                <div className="bg-white p-8 rounded-2xl shadow-lg">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                      <i className="ri-check-line text-white text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">BPOに月50万円以上支払っている</h3>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-2xl shadow-lg">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                      <i className="ri-check-line text-white text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">営業スタッフを3名以上雇用している</h3>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-2xl shadow-lg">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                      <i className="ri-check-line text-white text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">新規開拓に苦戦している</h3>
                  </div>
                </div>

                <div className="bg-white p-8 rounded-2xl shadow-lg">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                      <i className="ri-check-line text-white text-2xl"></i>
                    </div>
                    <h3 className="text-xl font-bold text-gray-900">営業活動の効率化を図りたい</h3>
                  </div>
                </div>
              </div>

              {/* 導入企業の共通点 */}
              <div className="max-w-4xl mx-auto bg-white p-10 rounded-2xl shadow-xl border border-blue-200">
                <h3 className="text-2xl font-bold text-center text-gray-900 mb-8">
                  導入企業の共通点
                </h3>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex items-start gap-3">
                    <i className="ri-money-dollar-circle-fill text-blue-600 text-2xl mt-1"></i>
                    <div>
                      <div className="font-bold text-gray-900 mb-1">現在の営業コスト</div>
                      <div className="text-gray-600">月50〜200万円</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <i className="ri-team-fill text-blue-600 text-2xl mt-1"></i>
                    <div>
                      <div className="font-bold text-gray-900 mb-1">従業員数</div>
                      <div className="text-gray-600">20〜300名</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <i className="ri-building-2-fill text-blue-600 text-2xl mt-1"></i>
                    <div>
                      <div className="font-bold text-gray-900 mb-1">業界</div>
                      <div className="text-gray-600">IT、人材、コンサル、不動産、建設、保険など</div>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <i className="ri-error-warning-fill text-blue-600 text-2xl mt-1"></i>
                    <div>
                      <div className="font-bold text-gray-900 mb-1">悩み</div>
                      <div className="text-gray-600">営業コストは削減したいが、売上は落としたくない</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ALICE主要機能 */}
          <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
                ALICE主要機能
              </h2>

              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-blue-600">
                      <tr>
                        <th className="py-4 px-6 text-left text-white font-bold text-lg">機能</th>
                        <th className="py-4 px-6 text-left text-white font-bold text-lg">詳細</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">AI自動架電</td>
                        <td className="py-4 px-6 text-gray-700">リストに基づき24時間自動で営業電話を実施</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">インテリジェント会話</td>
                        <td className="py-4 px-6 text-gray-700">相手の反応に応じて最適な営業トークを展開</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">アポイント自動設定</td>
                        <td className="py-4 px-6 text-gray-700">商談の日程調整からカレンダー登録まで完全自動化</td>
                      </tr>
                      <tr>
                        <td className="py-4 px-6 font-semibold text-gray-900">リアルタイム分析</td>
                        <td className="py-4 px-6 text-gray-700">通話内容を即座に分析し、次回の営業戦略を最適化</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* 3分セットアップの流れ */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
                🚀 3分セットアップの流れ
              </h2>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-blue-50/50 backdrop-blur-sm rounded-2xl p-8 shadow-lg text-center border border-blue-100/60">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    1
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">業界選択（30秒）</h3>
                  <p className="text-gray-700">10以上の業界から選ぶだけ</p>
                </div>

                <div className="bg-blue-50/50 backdrop-blur-sm rounded-2xl p-8 shadow-lg text-center border border-blue-100/60">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    2
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">基本情報入力（1分）</h3>
                  <p className="text-gray-700">会社名、担当者名、営業時間など最小限の情報</p>
                </div>

                <div className="bg-blue-50/50 backdrop-blur-sm rounded-2xl p-8 shadow-lg text-center border border-blue-100/60">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    3
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">リスト設定（1分30秒）</h3>
                  <p className="text-gray-700">AIリスト自動生成 or 既存リストアップロード</p>
                </div>
              </div>

              <div className="text-center mt-8">
                <div className="inline-block bg-blue-50/50 backdrop-blur-sm border border-blue-100/60 rounded-xl px-8 py-4">
                  <p className="text-xl font-bold text-blue-600">→ 完了！AIがあなたの会社専用に最適化</p>
                </div>
              </div>
            </div>
          </section>

          {/* 業界インサイト */}
          <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
                🧠 業界インサイト
              </h2>
              <p className="text-xl text-center text-gray-700 font-semibold mb-12">
                同行業の成功パターンを自動適用
              </p>

              <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
                <p className="text-lg text-gray-700 text-center mb-8">
                  ALICEは業界全体の営業データを学習。あなたの会社も業界トップクラスの営業力を即座に獲得できます。
                </p>

                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">3つの学習モード</h3>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-blue-50/50 backdrop-blur-sm rounded-xl p-6 border border-blue-100/60">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                        <i className="ri-global-line text-white text-2xl"></i>
                      </div>
                      <h4 className="text-xl font-bold text-gray-900">フル共有モード</h4>
                    </div>
                    <p className="text-gray-700">自社データを提供し、業界全体の知見を100%活用</p>
                  </div>

                  <div className="bg-blue-50/50 backdrop-blur-sm rounded-xl p-6 border border-blue-100/60">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                        <i className="ri-share-line text-white text-2xl"></i>
                      </div>
                      <h4 className="text-xl font-bold text-gray-900">ハイブリッドモード</h4>
                    </div>
                    <p className="text-gray-700">基本パターンのみ共有（時間帯、話速など）</p>
                  </div>

                  <div className="bg-blue-50/50 backdrop-blur-sm rounded-xl p-6 border border-blue-100/60">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center">
                        <i className="ri-lock-line text-white text-2xl"></i>
                      </div>
                      <h4 className="text-xl font-bold text-gray-900">独立モード</h4>
                    </div>
                    <p className="text-gray-700">完全に自社データのみで学習</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ゼロタッチ運用 */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
                ⚡ ゼロタッチ運用
              </h2>
              <p className="text-2xl text-center text-gray-700 font-semibold mb-12">
                「見るだけで売上が上がる」究極の自動化体験
              </p>

              <div className="bg-blue-50/50 backdrop-blur-sm rounded-2xl p-8 border border-blue-100/60 mb-12">
                <p className="text-lg text-gray-700 text-center leading-relaxed">
                  ゼロタッチとは、導入から運用まで一切の複雑な設定や管理作業が不要で、AIが自動で最適化を続ける、未体験の運用体験が今、始まります。
                </p>
              </div>

              <div className="overflow-hidden rounded-2xl border border-gray-200 shadow-lg">
                <table className="w-full">
                  <thead>
                    <tr className="bg-gradient-to-r from-blue-600 to-blue-500">
                      <th className="px-6 py-4 text-left text-white font-bold text-lg">要素</th>
                      <th className="px-6 py-4 text-left text-white font-bold text-lg">説明</th>
                      <th className="px-6 py-4 text-left text-white font-bold text-lg">ALICEの実現方法</th>
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-gray-200">
                    <tr className="hover:bg-blue-50 transition-colors">
                      <td className="px-6 py-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <i className="ri-settings-3-line text-xl text-blue-600"></i>
                          </div>
                          <span className="font-bold text-gray-900">ゼロ設定</span>
                        </div>
                      </td>
                      <td className="px-6 py-6 text-gray-700">複雑な初期設定が不要</td>
                      <td className="px-6 py-6 text-gray-700">3分で即戦力のAI営業が完成</td>
                    </tr>
                    <tr className="hover:bg-blue-50 transition-colors">
                      <td className="px-6 py-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <i className="ri-book-open-line text-xl text-blue-600"></i>
                          </div>
                          <span className="font-bold text-gray-900">ゼロ学習</span>
                        </div>
                      </td>
                      <td className="px-6 py-6 text-gray-700">マニュアル学習が不要</td>
                      <td className="px-6 py-6 text-gray-700">見ているだけで使い方がわかる</td>
                    </tr>
                    <tr className="hover:bg-blue-50 transition-colors">
                      <td className="px-6 py-6">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center flex-shrink-0">
                            <i className="ri-tools-line text-xl text-blue-600"></i>
                          </div>
                          <span className="font-bold text-gray-900">ゼロメンテナンス</span>
                        </div>
                      </td>
                      <td className="px-6 py-6 text-gray-700">継続的な管理作業が不要</td>
                      <td className="px-6 py-6 text-gray-700">AIが勝手に学習・改善</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </section>

          {/* 対応業界 */}
          <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
                📋 対応業界（10業界以上）
              </h2>
              
              <div className="bg-white rounded-2xl shadow-xl p-10 mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">主要導入業界</h3>
                <div className="grid md:grid-cols-5 gap-6">
                  <div className="text-center p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
                    <div className="text-4xl mb-3">💻</div>
                    <p className="font-bold text-gray-900">IT・システム</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
                    <div className="text-4xl mb-3">👥</div>
                    <p className="font-bold text-gray-900">人材・採用</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
                    <div className="text-4xl mb-3">📢</div>
                    <p className="font-bold text-gray-900">広告・マーケティング</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
                    <div className="text-4xl mb-3">🎯</div>
                    <p className="font-bold text-gray-900">コンサルティング</p>
                  </div>
                  <div className="text-center p-4 bg-blue-50 rounded-xl hover:bg-blue-100 transition-colors">
                    <div className="text-4xl mb-3">🏠</div>
                    <p className="font-bold text-gray-900">不動産営業</p>
                  </div>
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-10 mb-8">
                <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">その他の対応業界</h3>
                <div className="grid md:grid-cols-5 gap-6">
                  <div className="text-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="text-4xl mb-3">🏗</div>
                    <p className="font-bold text-gray-900">建設業営業</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="text-4xl mb-3">🛡</div>
                    <p className="font-bold text-gray-900">保険営業</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="text-4xl mb-3">📊</div>
                    <p className="font-bold text-gray-900">士業</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="text-4xl mb-3">📞</div>
                    <p className="font-bold text-gray-900">通信・回線営業</p>
                  </div>
                  <div className="text-center p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors">
                    <div className="text-4xl mb-3">🏢</div>
                    <p className="font-bold text-gray-900">オフィスサービス</p>
                  </div>
                </div>
              </div>

              <div className="text-center">
                <div className="inline-block bg-gradient-to-r from-blue-600 to-blue-500 text-white rounded-2xl px-10 py-6 shadow-lg">
                  <p className="text-2xl font-bold">どんな業界でも3分で最適化されたAI営業エージェントを構築します</p>
                </div>
              </div>
            </div>
          </section>

          {/* AIアシスタントMIRA */}
          <section className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden">
                <img 
                  src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/b8f4309a5b2a8127035876b42341ae03.jpeg" 
                  alt="MIRA AIアシスタント" 
                  className="w-full h-full object-cover" 
                />
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                AIアシスタント「MIRA」
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                使い方がわからない？そんな時はMIRAにお任せ!!<br />
                導入から設定、運用までMIRAがなんでもサポートします。
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200">
                  <i className="ri-mail-fill text-blue-600 text-3xl mb-3"></i>
                  <h3 className="font-bold text-gray-900 mb-2">メール問い合わせ自動回答</h3>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200">
                  <i className="ri-search-fill text-blue-600 text-3xl mb-3"></i>
                  <h3 className="font-bold text-gray-900 mb-2">導入相談AI診断</h3>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200">
                  <i className="ri-tools-fill text-blue-600 text-3xl mb-3"></i>
                  <h3 className="font-bold text-gray-900 mb-2">トラブル解決支援</h3>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200">
                  <i className="ri-book-open-fill text-blue-600 text-3xl mb-3"></i>
                  <h3 className="font-bold text-gray-900 mb-2">使い方ガイダンス</h3>
                </div>
              </div>
            </div>
          </section>

          {/* Final CTA Section - 概要ページ用 */}
          <section className="relative py-20 overflow-hidden rounded-2xl mx-4 sm:mx-6">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
              <img 
                src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/a2f753bfe66f42abfaab86cada7843ea.png" 
                alt="ALICE Background" 
                className="w-full h-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-blue-600/80 via-blue-600/70 to-blue-600/80"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
              <h2 className="text-4xl font-bold mb-8">今すぐ営業を自動化する</h2>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                <Link to="/alice/signup">
                  <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap shadow-lg">
                    3分でAI営業を始める
                  </button>
                </Link>
                <button 
                  onClick={() => setIsSimulatorModalOpen(true)}
                  className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap shadow-lg"
                >
                  削減効果シミュレーター
                </button>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                <button 
                  onClick={() => setActiveSection('cases')}
                  className="px-6 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-blue-600 transition-all cursor-pointer whitespace-nowrap"
                >
                  導入事例をもっと見る
                </button>
              </div>

              <p className="text-lg">
                お電話でのご相談: <a href="tel:03-3333-5555" className="font-bold underline hover:text-gray-200">03-3333-5555</a><br />
                <span className="text-sm opacity-90">（SOPHIAが対応いたします）</span>
              </p>
            </div>
          </section>
        </>
      )}

      {activeSection === 'features' && (
        <>
          {/* Hero Section for Features */}
          <section className="pt-40 pb-16 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                {/* ALICE Logo */}
                <div className="flex justify-center mb-6 relative">
                  {/* Pulse Animation Container - Fixed Height */}
                  <div className="absolute inset-0 flex items-center justify-center h-24 pointer-events-none" style={{ zIndex: 0 }}>
                    {/* Ring 1 */}
                    <div 
                      className="absolute rounded-full border-2"
                      style={{
                        width: '120px',
                        height: '120px',
                        borderImage: 'linear-gradient(135deg, #00D4FF, #8B5CF6) 1',
                        animation: 'pulseRing 3s ease-out infinite',
                        animationDelay: '0s'
                      }}
                    ></div>
                    {/* Ring 2 */}
                    <div 
                      className="absolute rounded-full border-2"
                      style={{
                        width: '120px',
                        height: '120px',
                        borderImage: 'linear-gradient(135deg, #00D4FF, #8B5CF6) 1',
                        animation: 'pulseRing 3s ease-out infinite',
                        animationDelay: '1s'
                      }}
                    ></div>
                    {/* Ring 3 */}
                    <div 
                      className="absolute rounded-full border-2"
                      style={{
                        width: '120px',
                        height: '120px',
                        borderImage: 'linear-gradient(135deg, #00D4FF, #8B5CF6) 1',
                        animation: 'pulseRing 3s ease-out infinite',
                        animationDelay: '2s'
                      }}
                    ></div>
                  </div>
                  
                  {/* ALICE Logo - Above Animation */}
                  <img 
                    src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/41cb33a8a746a8de6e6f8e99d9aa985b.png" 
                    alt="ALICE" 
                    className="h-32 w-auto drop-shadow-lg relative z-10"
                  />
                </div>
                <h2 className="sr-only">ALICE</h2>
                
                <h3 className="text-5xl font-bold text-gray-900 mb-6">機能詳細</h3>
                <p className="text-2xl text-gray-700 font-semibold mb-4">
                  音声AIインテリジェンスが実現する、次世代の営業体験
                </p>
                <p className="text-lg text-gray-600 max-w-4xl mx-auto">
                  従来の機械的なテレアポシステムとは一線を画す、次世代セールステックSaaS。<br />
                  音声AIエージェント『ALICE』の革新的な機能をご紹介します。
                </p>
              </div>
            </div>
          </section>

          {/* メインダッシュボード */}
          <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <h2 className="text-4xl font-bold text-gray-900 mb-4">
                  📊 メインダッシュボード
                </h2>
                <p className="text-2xl text-blue-600 font-bold">
                  見るだけで売上が上がる
                </p>
              </div>

              {/* リアルタイムで成果を可視化 */}
              <div className="mb-16">
                <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                  リアルタイムで成果を可視化
                </h3>
                
                <div className="max-w-4xl mx-auto">
                  {/* ダッシュボード画面イメージ */}
                  <div className="bg-white rounded-2xl shadow-2xl p-8 mb-8 border-2 border-blue-200">
                    <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-8 border border-blue-100">
                      <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                        <span className="text-3xl">🎯</span>
                        今日の成果
                      </h4>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                        <div className="text-center">
                          <div className="text-4xl font-bold text-blue-600 mb-2">247</div>
                          <div className="text-sm text-gray-600 font-semibold">📞 架電数</div>
                        </div>
                        <div className="text-center">
                          <div className="text-4xl font-bold text-blue-600 mb-2">12</div>
                          <div className="text-sm text-gray-600 font-semibold">🎯 アポ</div>
                        </div>
                        <div className="text-center">
                          <div className="text-4xl font-bold text-purple-600 mb-2">4.9%</div>
                          <div className="text-sm text-gray-600 font-semibold">📈 反応率</div>
                        </div>
                        <div className="text-center">
                          <div className="text-4xl font-bold text-orange-600 mb-2">2:35</div>
                          <div className="text-sm text-gray-600 font-semibold">⏱ 平均</div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 機能説明 */}
                  <div className="grid md:grid-cols-3 gap-6">
                    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <i className="ri-refresh-line text-blue-600 text-xl"></i>
                        </div>
                        <h5 className="font-bold text-gray-900">リアルタイム更新</h5>
                      </div>
                      <p className="text-sm text-gray-600">5秒ごとに自動更新、新規通話はアニメーションで追加</p>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
                          <i className="ri-cursor-line text-green-600 text-xl"></i>
                        </div>
                        <h5 className="font-bold text-gray-900">ワンクリック詳細</h5>
                      </div>
                      <p className="text-sm text-gray-600">各数値をクリックで詳細画面へ</p>
                    </div>

                    <div className="bg-white rounded-xl p-6 shadow-lg border border-gray-200">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 bg-red-100 rounded-lg flex items-center justify-center">
                          <i className="ri-alarm-warning-line text-red-600 text-xl"></i>
                        </div>
                        <h5 className="font-bold text-gray-900">異常値アラート</h5>
                      </div>
                      <p className="text-sm text-gray-600">通常と異なる動きを自動検知してお知らせ</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* AI分析による次のアクション */}
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                  AI分析による次のアクション
                </h3>
                
                <div className="max-w-4xl mx-auto">
                  <div className="bg-white rounded-2xl shadow-2xl p-8 border-2 border-blue-200">
                    <div className="bg-gradient-to-br from-purple-50 to-white rounded-xl p-8 border border-purple-100">
                      <h4 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                        <span className="text-3xl">🧠</span>
                        AI分析による次のアクション
                      </h4>
                      
                      <ul className="space-y-4 mb-6">
                        <li className="flex items-start gap-3">
                          <span className="text-blue-600 font-bold">•</span>
                          <span className="text-gray-700">火曜14-16時の成約率が通常の2.3倍</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-blue-600 font-bold">•</span>
                          <span className="text-gray-700">IT企業の担当者は「コスト削減」に最も反応</span>
                        </li>
                        <li className="flex items-start gap-3">
                          <span className="text-blue-600 font-bold">•</span>
                          <span className="text-gray-700">金曜夕方は繋がりにくい（-67%）</span>
                        </li>
                      </ul>

                      <div className="bg-blue-50 border-l-4 border-blue-400 p-4 rounded">
                        <p className="text-gray-800 font-semibold">
                          💡 予測効果：成約数 <span className="text-blue-600 font-bold">+23%</span> 向上見込み
                        </p>
                      </div>
                    </div>
                  </div>

                  <p className="text-center text-gray-700 mt-6 text-lg">
                    AIが24時間365日、あなたの営業データを分析し、具体的な改善アクションを提案します。
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* ゼロタッチ自己学習システム */}
          <div className="mb-20">
            <section className="py-20 bg-white">
              <div className="max-w-7xl mx-auto px-4 sm:px-6">
                <div className="text-center mb-12">
                  <h2 className="text-4xl font-bold text-gray-900 mb-4">
                    🧠 ゼロタッチ自己学習システム
                  </h2>
                  <p className="text-2xl text-blue-600 font-bold">
                    使えば使うほど賢くなる理由
                  </p>
                </div>

                {/* AI Evolution Status */}
                <div className="max-w-4xl mx-auto mb-12">
                  <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-2xl shadow-2xl p-8 border-2 border-blue-200">
                    <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                      <span className="text-3xl">🚀</span>
                      AI Evolution Status
                    </h3>
                    
                    <div className="mb-6">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-lg font-bold text-gray-900">進化度: 87%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-4 overflow-hidden">
                        <div className="bg-blue-600 h-4 rounded-full" style={{ width: '87%' }}></div>
                      </div>
                    </div>

                    <div className="space-y-4 pl-4 border-l-4 border-blue-600">
                      <div className="flex items-start gap-3">
                        <span className="text-blue-600 font-bold">├─</span>
                        <div>
                          <div className="font-bold text-gray-900">業界理解度: 92%</div>
                          <div className="text-sm text-gray-600">（IT業界の話法をマスター）</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="text-blue-600 font-bold">├─</span>
                        <div>
                          <div className="font-bold text-gray-900">成功パターン: 23個学習済み</div>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <span className="text-blue-600 font-bold">└─</span>
                        <div>
                          <div className="font-bold text-gray-900">最適化回数: 156回</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 学習メカニズム */}
                <div className="max-w-5xl mx-auto">
                  <h3 className="text-2xl font-bold text-gray-900 mb-8 text-center">
                    学習メカニズム
                  </h3>

                  <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
                    <table className="w-full">
                      <thead>
                        <tr className="bg-blue-600">
                          <th className="px-6 py-4 text-left text-white font-bold text-lg">学習内容</th>
                          <th className="px-6 py-4 text-left text-white font-bold text-lg">改善効果</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-200">
                        <tr className="hover:bg-blue-50 transition-colors">
                          <td className="px-6 py-6">
                            <div className="font-bold text-gray-900 mb-2">成功パターン分析</div>
                          </td>
                          <td className="px-6 py-6 text-gray-700">
                            アポ率・商談化率の高い対応を自動学習
                          </td>
                        </tr>
                        <tr className="hover:bg-blue-50 transition-colors">
                          <td className="px-6 py-6">
                            <div className="font-bold text-gray-900 mb-2">失敗要因の特定</div>
                          </td>
                          <td className="px-6 py-6 text-gray-700">
                            断られた理由を分析して改善
                          </td>
                        </tr>
                        <tr className="hover:bg-blue-50 transition-colors">
                          <td className="px-6 py-6">
                            <div className="font-bold text-gray-900 mb-2">業界表現の習得</div>
                          </td>
                          <td className="px-6 py-6 text-gray-700">
                            専門用語や言い回しを自然に習得
                          </td>
                        </tr>
                        <tr className="hover:bg-blue-50 transition-colors">
                          <td className="px-6 py-6">
                            <div className="font-bold text-gray-900 mb-2">顧客傾向の把握</div>
                          </td>
                          <td className="px-6 py-6 text-gray-700">
                            よくある質問や要望を先読み
                          </td>
                        </tr>
                        <tr className="hover:bg-blue-50 transition-colors">
                          <td className="px-6 py-6">
                            <div className="font-bold text-gray-900 mb-2">時間帯別最適化</div>
                          </td>
                          <td className="px-6 py-6 text-gray-700">
                            最適な架電時間を自動調整
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>
          </div>

          {/* スマートリスト管理 */}
          <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">📋</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">スマートリスト管理</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  AIが営業リストを自動最適化
                </p>
              </div>

              {/* リスト全体状況 */}
              <div className="bg-white rounded-2xl shadow-xl p-8 mb-8 border border-gray-200">
                <h4 className="text-2xl font-bold text-gray-900 mb-6">📊 リスト全体状況</h4>
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-2">総登録件数</p>
                    <p className="text-4xl font-bold text-blue-600">125,678件</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-2">アクティブ</p>
                    <p className="text-4xl font-bold text-blue-600">45,678件</p>
                  </div>
                  <div className="text-center">
                    <p className="text-sm text-gray-600 mb-2">今月の架電</p>
                    <p className="text-4xl font-bold text-purple-600">234/500件</p>
                  </div>
                </div>
              </div>

              {/* リスト自動生成機能 */}
              <div className="bg-gray-50 rounded-2xl p-8 mb-8 border border-gray-200">
                <h4 className="text-2xl font-bold text-gray-900 mb-6">リスト自動生成機能</h4>
                <div className="bg-white rounded-xl p-6 shadow-lg mb-6">
                  <div className="flex items-start gap-4 mb-4">
                    <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                      <i className="ri-magic-fill text-white text-2xl"></i>
                    </div>
                    <div className="flex-1">
                      <h5 className="text-xl font-bold text-gray-900 mb-3">AIおすすめリスト生成</h5>
                      <ul className="space-y-2">
                        <li className="flex items-start gap-2">
                          <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                          <span className="text-gray-700">業界×地域×規模で最適なターゲットを自動抽出</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                          <span className="text-gray-700">重複自動除外で無駄な架電を防止</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                          <span className="text-gray-700">成功率予測で期待値の高いリストを優先</span>
                        </li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* リスト枯渇の心配なし */}
              <div className="bg-blue-50 rounded-2xl p-8 border-2 border-blue-300">
                <h4 className="text-2xl font-bold text-gray-900 mb-6">リスト枯渇の心配なし</h4>
                <div className="bg-white rounded-xl p-6 shadow-lg">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl">⚠️</div>
                    <div className="flex-1">
                      <p className="text-lg text-gray-900 font-semibold mb-3">
                        IT企業リストが残り3日分（234件）になりました
                      </p>
                      <p className="text-gray-700 mb-4">
                        AIが類似企業リスト2,000件を自動生成しました
                      </p>
                      <div className="flex gap-3">
                        <button className="px-6 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap">
                          リストを確認
                        </button>
                        <button className="px-6 py-2 bg-gray-200 text-gray-700 font-semibold rounded-lg hover:bg-gray-300 transition-all cursor-pointer whitespace-nowrap">
                          そのまま使用
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* AI営業インテリジェンス */}
          <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">📞</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">AI営業インテリジェンス（高品質音声基盤）</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  「人間の営業マンかと思った」その理由
                </p>
              </div>

              {/* 音声技術仕様 */}
              <div className="bg-gray-50 rounded-2xl p-8 mb-12 border border-gray-200">
                <h4 className="text-3xl font-bold text-gray-900 mb-8 text-center">🎤 音声技術仕様</h4>
                
                <div className="bg-white rounded-xl p-8 shadow-lg">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b-2 border-gray-300">
                          <th className="text-left py-3 px-4 font-bold text-gray-900">項目</th>
                          <th className="text-left py-3 px-4 font-bold text-gray-900">仕様</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-200">
                          <td className="py-3 px-4 font-semibold text-gray-900">音声品質</td>
                          <td className="py-3 px-4 text-gray-700">人間と見分けがつかない自然な日本語</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-3 px-4 font-semibold text-gray-900">応答速度</td>
                          <td className="py-3 px-4 text-gray-700">0.3秒以内の自然な相槌・応答</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-3 px-4 font-semibold text-gray-900">感情表現</td>
                          <td className="py-3 px-4 text-gray-700">状況に応じた適切なトーン調整</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-3 px-4 font-semibold text-gray-900">専門用語</td>
                          <td className="py-3 px-4 text-gray-700">業界特有の表現を完璧に習得</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-3 px-4 font-semibold text-gray-900">方言対応</td>
                          <td className="py-3 px-4 text-gray-700">主要方言の理解</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-semibold text-gray-900">多言語</td>
                          <td className="py-3 px-4 text-gray-700">20ヶ国語でネイティブレベル対応</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* 実際の会話フロー */}
              <div className="bg-white rounded-2xl p-8 shadow-lg mb-12">
                <h4 className="text-3xl font-bold text-gray-900 mb-8 text-center">💬 実際の会話フロー</h4>
                
                <div className="space-y-6">
                  <div>
                    <h5 className="text-xl font-bold text-gray-900 mb-4">初回接触から信頼構築</h5>
                    <div className="space-y-3">
                      <div className="bg-blue-50 rounded-lg p-4">
                        <p className="text-sm text-blue-600 font-semibold mb-1">ALICE:</p>
                        <p className="text-gray-900">お忙しい中失礼いたします。○○会社の△△と申します。御社の業務効率化についてご案内したく、お電話いたしました。</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-sm text-gray-600 font-semibold mb-1">お客様:</p>
                        <p className="text-gray-900">今忙しいんですが...</p>
                      </div>
                      <div className="bg-blue-50 rounded-lg p-4">
                        <p className="text-sm text-blue-600 font-semibold mb-1">ALICE:</p>
                        <p className="text-gray-900">申し訳ございません。1分だけお時間いただけませんか？もし御社で○○のような課題があれば、お役に立てるかもしれません。</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* A/Bテスト自動実行 */}
          <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">📈</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">A/Bテスト自動実行</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  データドリブンな営業最適化
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg mb-12">
                <h4 className="text-2xl font-bold text-gray-900 mb-6">🔬 実施中のA/Bテスト</h4>
                
                <div className="bg-gray-50 rounded-xl p-6 mb-6">
                  <h5 className="text-xl font-bold text-gray-900 mb-4">テスト①「冒頭の挨拶パターン」</h5>
                  <div className="space-y-4">
                    <div className="bg-white rounded-lg p-4">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-gray-900">A: 従来型挨拶</span>
                        <span className="text-gray-600">(2,345件)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-gray-200 rounded-full h-3">
                          <div className="bg-gray-400 h-3 rounded-full" style={{ width: '42%' }}></div>
                        </div>
                        <span className="font-bold text-gray-700">アポ率 4.2%</span>
                      </div>
                    </div>
                    
                    <div className="bg-blue-50 rounded-lg p-4 border-2 border-blue-600">
                      <div className="flex justify-between items-center mb-2">
                        <span className="font-semibold text-blue-900">B: 課題訴求型 ⭐</span>
                        <span className="text-blue-700">(2,367件)</span>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex-1 bg-blue-200 rounded-full h-3">
                          <div className="bg-blue-600 h-3 rounded-full" style={{ width: '58%' }}></div>
                        </div>
                        <span className="font-bold text-blue-600">アポ率 5.8%</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="mt-4 bg-blue-50 rounded-lg p-4">
                    <p className="text-gray-900 font-semibold">
                      → Bパターンが37%優秀。あと500件で確定
                    </p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-3">
                    <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                    <span className="text-gray-700"><strong>自動テスト設計:</strong> AIが仮説を立てて自動実行</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                    <span className="text-gray-700"><strong>統計的有意性:</strong> 十分なサンプル数で確実な結果</span>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                    <span className="text-gray-700"><strong>即座に反映:</strong> �勝利パターンは全リストに自動適用</span>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* SOPHIA連携機能 */}
          <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">🔗</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">SOPHIA連携機能</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  営業電話の発信も受付も完全自動化
                </p>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8 mb-8 border border-gray-200">
                <div className="bg-gray-100 rounded-lg p-4 text-center text-sm text-gray-500 mb-8">
                  [連携ダッシュボード画面]<br />
                  ├─ リアルタイム顧客情報同期<br />
                  ├─ 通話履歴の一元管理<br />
                  ├─ 顧客ステータス自動更新<br />
                  └─ AIによる最適な引き継ぎ
                </div>

                <div className="bg-white rounded-xl p-8 shadow-lg">
                  <h4 className="text-2xl font-bold text-gray-900 mb-6">連携で実現できること</h4>
                  <ul className="space-y-3 text-gray-700">
                    <li>- 架電→受付の顧客情報引き継ぎ</li>
                    <li>- 商談スケジュールの自動連携</li>
                    <li>- 顧客対応履歴の完全可視化</li>
                    <li>- KPIの統合ダッシュボード</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* スマートカレンダー連携 */}
          <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">📅</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">スマートカレンダー連携</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  商談設定も完全自動化
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
                <h4 className="text-2xl font-bold text-gray-900 mb-6">カレンダー予約確認</h4>
                
                <div className="bg-gray-50 rounded-xl p-6 mb-6">
                  <div className="flex items-start gap-4">
                    <div className="text-gray-600 font-semibold">14:00</div>
                    <div className="flex-1 bg-blue-50 rounded-lg p-4 border-2 border-blue-200">
                      <div className="flex items-center gap-2 mb-2">
                        <i className="ri-robot-fill text-blue-600 text-2xl"></i>
                        <span className="font-bold text-gray-900">△△工業</span>
                      </div>
                      <p className="text-gray-700 mb-1">システムデモ実施</p>
                      <p className="text-sm text-blue-600 font-semibold">AI自動登録</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
                <h4 className="text-2xl font-bold text-gray-900 mb-6">3つの学習モード</h4>
                
                <div className="space-y-4">
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <h5 className="text-lg font-bold text-gray-900 mb-2">フル共有モード</h5>
                    <p className="text-gray-700">自社データを提供し、業界全体の知見を100%活用</p>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <h5 className="text-lg font-bold text-gray-900 mb-2">ハイブリッドモード</h5>
                    <p className="text-gray-700">基本パターンのみ共有（時間帯、話速など）</p>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <h5 className="text-lg font-bold text-gray-900 mb-2">独立モード</h5>
                    <p className="text-gray-700">完全に自社データのみで学習</p>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* 業界インサイト */}
          <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">🌐</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">業界インサイト</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  同行業の成功を自社に自動適用
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
                <h4 className="text-2xl font-bold text-gray-900 mb-6">🌐 業界インサイト</h4>
                <p className="text-lg text-gray-700 mb-6">IT・システム開発業界 全234社の集合知</p>
                
                <div className="bg-blue-50 rounded-xl p-6 mb-6">
                  <h5 className="text-xl font-bold text-gray-900 mb-4">📈 今週の業界トレンド：</h5>
                  <ul className="space-y-2 text-gray-700">
                    <li>• 「コスト削減」への反応率が業界全体で+34%上昇</li>
                    <li>• 火曜14-16時のアポ率が急上昇中（先週比+23%）</li>
                    <li>• 「クラウド移行」の訴求が効果的</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* 月次レポート */}
          <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">📊</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">月次レポート</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  経営判断に必要な情報を自動生成
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
                <h4 className="text-2xl font-bold text-gray-900 mb-6">✨ 今月のハイライト（3つの主要成果）</h4>
                
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  <div className="text-center bg-blue-50 rounded-xl p-6">
                    <p className="text-sm text-gray-600 mb-2">架電数</p>
                    <p className="text-4xl font-bold text-blue-600 mb-1">8,234</p>
                    <p className="text-sm text-gray-700">件達成</p>
                  </div>
                  <div className="text-center bg-blue-50 rounded-xl p-6">
                    <p className="text-sm text-gray-600 mb-2">アポ率</p>
                    <p className="text-4xl font-bold text-blue-600 mb-1">5.8%</p>
                    <p className="text-sm text-gray-700">過去最高</p>
                  </div>
                  <div className="text-center bg-blue-50 rounded-xl p-6">
                    <p className="text-sm text-gray-600 mb-2">ROI</p>
                    <p className="text-4xl font-bold text-blue-600 mb-1">832円</p>
                    <p className="text-sm text-gray-700">/アポ</p>
                  </div>
                </div>

                <div className="bg-gray-50 rounded-xl p-6">
                  <h5 className="text-xl font-bold text-gray-900 mb-4">自動生成されるレポート内容：</h5>
                  <ul className="space-y-2 text-gray-700">
                    <li>• 成果サマリー</li>
                    <li>• AI最適化の効果測定</li>
                    <li>• 競合分析</li>
                    <li>• 来月への戦略提案</li>
                  </ul>
                </div>
              </div>
            </div>
          </section>

          {/* インテリジェント通知 */}
          <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">🔔</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">インテリジェント通知</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  本当に必要な時だけお知らせ
                </p>
              </div>

              <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
                <h4 className="text-2xl font-bold text-gray-900 mb-6">通知タイミング</h4>
                
                <div className="space-y-4">
                  <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
                    <div className="flex items-start gap-3">
                      <i className="ri-trophy-fill text-blue-600 text-2xl mt-1"></i>
                      <div>
                        <p className="font-bold text-gray-900 mb-1">🎯 高額案件獲得時</p>
                        <p className="text-gray-700">即座にSMS/メール通知</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-yellow-50 rounded-xl p-6 border-2 border-yellow-200">
                    <div className="flex items-start gap-3">
                      <i className="ri-alert-fill text-yellow-600 text-2xl mt-1"></i>
                      <div>
                        <p className="font-bold text-gray-900 mb-1">⚠️ 架電数90%到達時</p>
                        <p className="text-gray-700">月1回のみ通知</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-200">
                    <div className="flex items-start gap-3">
                      <i className="ri-file-list-fill text-blue-600 text-2xl mt-1"></i>
                      <div>
                        <p className="font-bold text-gray-900 mb-1">📋 リスト残り3日分</p>
                        <p className="text-gray-700">自動生成の提案付き</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="bg-purple-50 rounded-xl p-6 border-2 border-purple-200">
                    <div className="flex items-start gap-3">
                      <i className="ri-checkbox-circle-fill text-purple-600 text-2xl mt-1"></i>
                      <div>
                        <p className="font-bold text-gray-900 mb-1">✅ A/Bテスト完了</p>
                        <p className="text-gray-700">勝利パターンの自動適用通知</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* セキュリティ・信頼性 */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">🛡</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">セキュリティ・信頼性</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  エンタープライズレベルのセキュリティ
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-200">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="bg-blue-600">
                        <th className="px-6 py-4 text-left text-white font-bold text-lg">項目</th>
                        <th className="px-6 py-4 text-left text-white font-bold text-lg">内容</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      <tr className="hover:bg-blue-50 transition-colors">
                        <td className="px-6 py-6">
                          <div className="flex items-center gap-3">
                            <i className="ri-lock-fill text-blue-600 text-2xl"></i>
                            <span className="font-bold text-gray-900">データ暗号化</span>
                          </div>
                        </td>
                        <td className="px-6 py-6 text-gray-700">
                          通信・保存データともにAES-256で暗号化
                        </td>
                      </tr>
                      <tr className="hover:bg-blue-50 transition-colors">
                        <td className="px-6 py-6">
                          <div className="flex items-center gap-3">
                            <i className="ri-shield-check-fill text-blue-600 text-2xl"></i>
                            <span className="font-bold text-gray-900">アクセス制御</span>
                          </div>
                        </td>
                        <td className="px-6 py-6 text-gray-700">
                          多要素認証・IPアドレス制限・権限管理
                        </td>
                      </tr>
                      <tr className="hover:bg-blue-50 transition-colors">
                        <td className="px-6 py-6">
                          <div className="flex items-center gap-3">
                            <i className="ri-file-list-3-fill text-blue-600 text-2xl"></i>
                            <span className="font-bold text-gray-900">監査ログ</span>
                          </div>
                        </td>
                        <td className="px-6 py-6 text-gray-700">
                          全操作履歴を記録・追跡可能
                        </td>
                      </tr>
                      <tr className="hover:bg-blue-50 transition-colors">
                        <td className="px-6 py-6">
                          <div className="flex items-center gap-3">
                            <i className="ri-time-fill text-blue-600 text-2xl"></i>
                            <span className="font-bold text-gray-900">可用性</span>
                          </div>
                        </td>
                        <td className="px-6 py-6 text-gray-700">
                          99.9%稼働保証・冗長化構成
                        </td>
                      </tr>
                      <tr className="hover:bg-blue-50 transition-colors">
                        <td className="px-6 py-6">
                          <div className="flex items-center gap-3">
                            <i className="ri-database-2-fill text-blue-600 text-2xl"></i>
                            <span className="font-bold text-gray-900">バックアップ</span>
                          </div>
                        </td>
                        <td className="px-6 py-6 text-gray-700">
                          自動バックアップ・災害対策
                        </td>
                      </tr>
                      <tr className="hover:bg-blue-50 transition-colors">
                        <td className="px-6 py-6">
                          <div className="flex items-center gap-3">
                            <i className="ri-award-fill text-blue-600 text-2xl"></i>
                            <span className="font-bold text-gray-900">準拠規格</span>
                          </div>
                        </td>
                        <td className="px-6 py-6 text-gray-700">
                          ISO27001・プライバシーマーク取得済み
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </section>

          {/* SIP技術で実現する低コスト運用 */}
          <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">📡</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">SIP技術で実現する低コスト運用</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  同時通話でもなぜ電話回線工事が不要なのか？
                </p>
              </div>

              <div className="max-w-5xl mx-auto">
                <div className="grid md:grid-cols-2 gap-8 mb-12">
                  {/* 従来の電話システム */}
                  <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-300">
                    <h4 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                      <i className="ri-phone-fill text-gray-600 text-3xl"></i>
                      従来の電話システム
                    </h4>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <i className="ri-close-circle-fill text-red-600 text-xl mt-1"></i>
                        <div>
                          <p className="font-bold text-gray-900">1通話 = 1本の物理的な電話線</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <i className="ri-close-circle-fill text-red-600 text-xl mt-1"></i>
                        <div>
                          <p className="font-bold text-gray-900">5件同時通話 = 5本の電話線工事</p>
                          <p className="text-sm text-gray-600">（約50万円）</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <i className="ri-close-circle-fill text-red-600 text-xl mt-1"></i>
                        <div>
                          <p className="font-bold text-gray-900">月額基本料も5回線分</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SIPトランク技術 */}
                  <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 shadow-lg border-2 border-blue-600">
                    <h4 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                      <i className="ri-smartphone-fill text-blue-600 text-3xl"></i>
                      SIPトランク技術
                    </h4>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <i className="ri-checkbox-circle-fill text-blue-600 text-xl mt-1"></i>
                        <div>
                          <p className="font-bold text-gray-900">1つの番号 = 無制限の同時通話可能</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <i className="ri-checkbox-circle-fill text-blue-600 text-xl mt-1"></i>
                        <div>
                          <p className="font-bold text-gray-900">インターネット回線で完結</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <i className="ri-checkbox-circle-fill text-blue-600 text-xl mt-1"></i>
                        <div>
                          <p className="font-bold text-gray-900">工事費0円、即日利用開始</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="bg-gradient-to-r from-blue-600 to-blue-400 text-white rounded-2xl p-8 text-center shadow-xl">
                  <p className="text-2xl font-bold mb-2">💡 コスト削減効果</p>
                  <p className="text-4xl font-bold mb-4">初期費用 50万円 → 0円</p>
                  <p className="text-xl">月額基本料も大幅削減</p>
                </div>
              </div>
            </div>
          </section>

          {/* 導入後は「ゼロタッチ仕様」で完全自走 */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">🚀</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">サポート不要の「ゼロタッチ仕様」</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  導入後は見ているだけ
                </p>
              </div>

              <div className="max-w-4xl mx-auto">
                {/* AIのつぶやき */}
                <div className="bg-gradient-to-br from-purple-50 to-blue-50 rounded-2xl p-8 shadow-xl border-2 border-purple-200 mb-12">
                  <h4 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                    <span className="text-3xl">💭</span>
                    AIのつぶやき
                  </h4>
                  
                  <div className="space-y-4">
                    <div className="bg-white rounded-xl p-6 shadow-md">
                      <p className="text-lg text-gray-900 font-semibold">
                        「火曜日の14時は調子がいいです！」
                      </p>
                    </div>
                    <div className="bg-white rounded-xl p-6 shadow-md">
                      <p className="text-lg text-gray-900 font-semibold">
                        「製造業の方は数字に敏感ですね」
                      </p>
                    </div>
                    <div className="bg-white rounded-xl p-6 shadow-md">
                      <p className="text-lg text-gray-900 font-semibold">
                        「最近、声のトーンを0.2上げました」
                      </p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-2xl p-8 border border-blue-200">
                  <p className="text-xl text-gray-900 text-center leading-relaxed">
                    AIが自動で学習・改善を続けるため、<br />
                    <strong className="text-blue-600">ユーザーは成果を見守るだけでOKです。</strong>
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* AIアシスタントMIRA */}
          <section className="py-20 bg-white">
            <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden">
                <img 
                  src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/b8f4309a5b2a8127035876b42341ae03.jpeg" 
                  alt="MIRA AIアシスタント" 
                  className="w-full h-full object-cover" 
                />
              </div>
              <h2 className="text-4xl font-bold text-gray-900 mb-6">
                AIアシスタント「MIRA」
              </h2>
              <p className="text-lg text-gray-700 mb-8">
                使い方がわからない？そんな時はMIRAにお任せ!!<br />
                導入から設定、運用までMIRAがなんでもサポートします。
              </p>

              <div className="grid md:grid-cols-2 gap-6 mb-8">
                <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200">
                  <i className="ri-mail-fill text-blue-600 text-3xl mb-3"></i>
                  <h3 className="font-bold text-gray-900 mb-2">メール問い合わせ自動回答</h3>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200">
                  <i className="ri-search-fill text-blue-600 text-3xl mb-3"></i>
                  <h3 className="font-bold text-gray-900 mb-2">導入相談AI診断</h3>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200">
                  <i className="ri-tools-fill text-blue-600 text-3xl mb-3"></i>
                  <h3 className="font-bold text-gray-900 mb-2">トラブル解決支援</h3>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md border border-gray-200">
                  <i className="ri-book-open-fill text-blue-600 text-3xl mb-3"></i>
                  <h3 className="font-bold text-gray-900 mb-2">使い方ガイダンス</h3>
                </div>
              </div>
            </div>
          </section>

          {/* Final CTA Section - 機能詳細ページ用 */}
          <section className="relative py-20 overflow-hidden rounded-2xl mx-4 sm:mx-6">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
              <img 
                src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/a2f753bfe66f42abfaab86cada7843ea.png" 
                alt="ALICE Background" 
                className="w-full h-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-blue-600/80 via-blue-600/70 to-blue-600/80"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
              <h2 className="text-4xl font-bold mb-8">今すぐ営業を自動化する</h2>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                <Link to="/alice/signup">
                  <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap shadow-lg">
                    3分でAI営業を始める
                  </button>
                </Link>
                <button 
                  onClick={() => setIsSimulatorModalOpen(true)}
                  className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap shadow-lg"
                >
                  削減効果シミュレーター
                </button>
              </div>

              <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                <button 
                  onClick={() => setActiveSection('cases')}
                  className="px-6 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-blue-600 transition-all cursor-pointer whitespace-nowrap"
                >
                  導入事例をもっと見る
                </button>
              </div>

              <p className="text-lg">
                お電話でのご相談: <a href="tel:03-3333-5555" className="font-bold underline hover:text-gray-200">03-3333-5555</a><br />
                <span className="text-sm opacity-90">（SOPHIAが対応いたします）</span>
              </p>
            </div>
          </section>
        </>
      )}

      {activeSection === 'pricing' && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            {/* Header */}
            <div className="text-center mb-16 pt-32 relative">
              {/* Golden Coin Rain Canvas Background */}
              <canvas
                ref={pricingCanvasRef}
                className="absolute top-0 left-1/2 transform -translate-x-1/2 pointer-events-none opacity-60"
                style={{ zIndex: 100 }}
              />
              
              {/* Content */}
              <div className="relative" style={{ zIndex: 50 }}>
                <div className="flex justify-center mb-6">
                  <img 
                    src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/41cb33a8a746a8de6e6f8e99d9aa985b.png" 
                    alt="ALICE" 
                    className="h-32 w-auto drop-shadow-lg"
                  />
                </div>
                <h2 className="sr-only">ALICE</h2>
                
                <h3 className="text-5xl font-bold text-gray-900 mb-6">料金プラン</h3>
                
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 max-w-4xl mx-auto mb-12">
                  <h4 className="text-3xl font-bold text-gray-900 mb-4">
                    BPOの1/3のコストで、AIエージェントが営業マン6人分の効率を実現
                  </h4>
                  <p className="text-xl text-blue-600 font-bold mb-2">
                    ゼロタッチ運用（設定・管理不要）で月額¥198,000から
                  </p>
                  <p className="text-lg text-gray-700 font-semibold">
                    人件費を最大93%削減。平均投資回収期間はたった1.5ヶ月
                  </p>
                </div>
              </div>
            </div>

            {/* Cost Comparison */}
            <div className="mb-16">
              <h4 className="text-3xl font-bold text-gray-900 mb-8 text-center">現在のコストと比較してください</h4>
              
              <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
                <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200">
                  <div className="text-center mb-4">
                    <div className="text-3xl mb-2">📞</div>
                    <h5 className="text-xl font-bold text-gray-900 mb-2">BPO委託</h5>
                    <p className="text-gray-600 text-sm mb-4">従来の外部委託</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-700 mb-2">月額コスト</p>
                    <p className="text-3xl font-bold text-red-600">¥600,000</p>
                    <p className="text-gray-600 text-sm">〜¥1,000,000</p>
                  </div>
                  <div className="mt-4 text-center">
                    <i className="ri-arrow-down-line text-blue-600 text-3xl"></i>
                  </div>
                  <div className="text-center mt-4">
                    <p className="text-gray-700 mb-2">ALICE導入後</p>
                    <p className="text-3xl font-bold text-blue-600">¥198,000</p>
                    <p className="text-gray-600 text-sm">から</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200">
                  <div className="text-center mb-4">
                    <div className="text-3xl mb-2">👥</div>
                    <h5 className="text-xl font-bold text-gray-900 mb-2">営業スタッフ5名体制</h5>
                    <p className="text-gray-600 text-sm mb-4">社内雇用の場合</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-700 mb-2">月額コスト</p>
                    <p className="text-3xl font-bold text-red-600">¥2,700,000</p>
                    <p className="text-gray-600 text-sm">人件費・福利厚生込み</p>
                  </div>
                  <div className="mt-4 text-center">
                    <i className="ri-arrow-down-line text-blue-600 text-3xl"></i>
                  </div>
                  <div className="text-center mt-4">
                    <p className="text-gray-700 mb-2">ALICE導入後</p>
                    <p className="text-3xl font-bold text-blue-600">¥798,000</p>
                    <p className="text-gray-600 text-sm">から</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing Plans */}
            <div className="mb-16">
              <div className="text-center mb-12">
                <div className="text-4xl mb-4">💰</div>
                <h4 className="text-3xl font-bold text-gray-900 mb-4">シンプル3プラン</h4>
                <p className="text-xl text-gray-700">すべてのプランで24時間365日対応のAIエージェントが稼働</p>
              </div>

              {/* Pricing Table */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-12">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="py-4 px-6 text-left font-bold text-gray-900"></th>
                        <th className="py-4 px-6 text-center font-bold text-gray-900">ベーシック</th>
                        <th className="py-4 px-6 text-center font-bold text-gray-900 bg-blue-50">プロフェッショナル</th>
                        <th className="py-4 px-6 text-center font-bold text-gray-900">エンタープライズ</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">月額料金</td>
                        <td className="py-4 px-6 text-center">
                          <span className="text-2xl font-bold text-gray-900">¥198,000</span>
                        </td>
                        <td className="py-4 px-6 text-center bg-blue-50">
                          <span className="text-2xl font-bold text-blue-600">¥398,000</span>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <span className="text-2xl font-bold text-gray-900">¥798,000</span>
                        </td>
                      </tr>
                      <tr className="border-t border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">年間一括払い</td>
                        <td className="py-4 px-6 text-center">
                          <p className="font-bold text-gray-900">¥1,980,000</p>
                          <p className="text-sm text-gray-600">(2ヶ月お得</p>
                          <p className="text-sm text-blue-600 font-semibold">17%OFF)</p>
                        </td>
                        <td className="py-4 px-6 text-center bg-blue-50">
                          <p className="font-bold text-blue-600">¥3,980,000</p>
                          <p className="text-sm text-gray-600">(2ヶ月お得</p>
                          <p className="text-sm text-blue-600 font-semibold">17%OFF)</p>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <p className="font-bold text-gray-900">¥7,980,000</p>
                          <p className="text-sm text-gray-600">(2ヶ月お得</p>
                          <p className="text-sm text-blue-600 font-semibold">17%OFF)</p>
                        </td>
                      </tr>
                      <tr className="border-t border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">月間架電数</td>
                        <td className="py-4 px-6 text-center text-gray-700">1,000件まで</td>
                        <td className="py-4 px-6 text-center bg-blue-50 text-gray-700">3,000件まで</td>
                        <td className="py-4 px-6 text-center text-gray-700">10,000件まで</td>
                      </tr>
                      <tr className="border-t border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">同時通話数</td>
                        <td className="py-4 px-6 text-center text-gray-700">3回線</td>
                        <td className="py-4 px-6 text-center bg-blue-50 text-gray-700">5回線</td>
                        <td className="py-4 px-6 text-center text-gray-700">10回線</td>
                      </tr>
                      <tr className="border-t border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">営業マン換算</td>
                        <td className="py-4 px-6 text-center text-gray-700">2人分</td>
                        <td className="py-4 px-6 text-center bg-blue-50 text-gray-700">4-5人分</td>
                        <td className="py-4 px-6 text-center text-gray-700">10人分以上</td>
                      </tr>
                      <tr className="border-t border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">超過料金</td>
                        <td className="py-4 px-6 text-center text-gray-700">¥200/件</td>
                        <td className="py-4 px-6 text-center bg-blue-50 text-gray-700">¥150/件</td>
                        <td className="py-4 px-6 text-center text-gray-700">¥100/件</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="bg-blue-50 rounded-xl p-6 border-2 border-blue-300 text-center mb-8">
                <p className="text-gray-900 font-semibold">
                  ※未使用分の繰越はありません
                </p>
              </div>
            </div>

            {/* 対応可能な電話番号 */}
            <div className="mb-16">
              <div className="text-center mb-12">
                <h4 className="text-3xl font-bold text-gray-900 mb-4">対応可能な電話番号</h4>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="space-y-4 mb-8">
                  <div className="flex items-start gap-3">
                    <i className="ri-checkbox-circle-fill text-green-600 text-2xl mt-1"></i>
                    <div>
                      <p className="text-lg font-bold text-gray-900">固定電話番号（03、06など市外局番）</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="ri-checkbox-circle-fill text-green-600 text-2xl mt-1"></i>
                    <div>
                      <p className="text-lg font-bold text-gray-900">フリーダイヤル（0120、0800）</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="ri-checkbox-circle-fill text-green-600 text-2xl mt-1"></i>
                    <div>
                      <p className="text-lg font-bold text-gray-900">IP電話番号（050）</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                    <div>
                      <p className="text-lg font-bold text-gray-900">携帯電話番号（090、080、070）</p>
                    </div>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-xl p-6 mb-6">
                  <p className="text-gray-900 font-semibold mb-2">※お客様の既存番号をそのまま利用可能</p>
                  <p className="text-gray-900 font-semibold">※追加の電話回線工事は一切不要</p>
                </div>
              </div>
            </div>

            {/* 同時通話について */}
            <div className="mb-16">
              <div className="text-center mb-12">
                <h4 className="text-3xl font-bold text-gray-900 mb-4">同時通話について</h4>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8">
                <p className="text-lg text-gray-900 font-semibold mb-6">
                  最新のSIPトランク技術により、1つの電話番号で複数の同時通話が可能です。
                </p>
                <div className="bg-blue-50 rounded-xl p-6">
                  <p className="text-lg text-gray-900 font-bold mb-2">
                    例：プロフェッショナルプラン（5回線）→ 03-1234-5678 の1つの番号で5件同時発信
                  </p>
                </div>
              </div>
            </div>

            {/* 料金詳細 */}
            <div className="mb-16">
              <div className="text-center mb-12">
                <h4 className="text-3xl font-bold text-gray-900 mb-4">📊 料金詳細</h4>
              </div>

              <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-12">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-blue-600 text-white">
                      <tr>
                        <th className="py-4 px-6 text-left font-bold">項目</th>
                        <th className="py-4 px-6 text-center font-bold">ベーシック</th>
                        <th className="py-4 px-6 text-center font-bold">プロフェッショナル</th>
                        <th className="py-4 px-6 text-center font-bold">エンタープライズ</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">月額料金</td>
                        <td className="py-4 px-6 text-center text-gray-900">¥198,000</td>
                        <td className="py-4 px-6 text-center bg-blue-50 text-gray-900">¥398,000</td>
                        <td className="py-4 px-6 text-center text-gray-900">¥798,000</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">年間一括払い</td>
                        <td className="py-4 px-6 text-center">
                          <p className="font-bold text-gray-900">¥1,980,000</p>
                          <p className="text-sm text-gray-600">(2ヶ月お得</p>
                          <p className="text-sm text-blue-600 font-semibold">17%OFF)</p>
                        </td>
                        <td className="py-4 px-6 text-center bg-blue-50">
                          <p className="font-bold text-gray-900">¥3,980,000</p>
                          <p className="text-sm text-gray-600">(2ヶ月お得</p>
                          <p className="text-sm text-blue-600 font-semibold">17%OFF)</p>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <p className="font-bold text-gray-900">¥7,980,000</p>
                          <p className="text-sm text-gray-600">(2ヶ月お得</p>
                          <p className="text-sm text-blue-600 font-semibold">17%OFF)</p>
                        </td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">月間架電数</td>
                        <td className="py-4 px-6 text-center text-gray-700">1,000件まで</td>
                        <td className="py-4 px-6 text-center bg-blue-50 text-gray-700">3,000件まで</td>
                        <td className="py-4 px-6 text-center text-gray-700">10,000件まで</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">同時通話数</td>
                        <td className="py-4 px-6 text-center text-gray-700">3回線</td>
                        <td className="py-4 px-6 text-center bg-blue-50 text-gray-700">5回線</td>
                        <td className="py-4 px-6 text-center text-gray-700">10回線</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">営業マン換算</td>
                        <td className="py-4 px-6 text-center text-gray-700">2人分</td>
                        <td className="py-4 px-6 text-center bg-blue-50 text-gray-700">4-5人分</td>
                        <td className="py-4 px-6 text-center text-gray-700">10人分以上</td>
                      </tr>
                      <tr>
                        <td className="py-4 px-6 font-semibold text-gray-900">超過料金</td>
                        <td className="py-4 px-6 text-center text-gray-700">¥200/件</td>
                        <td className="py-4 px-6 text-center bg-blue-50 text-gray-700">¥150/件</td>
                        <td className="py-4 px-6 text-center text-gray-700">¥100/件</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 年間契約特典 */}
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 border-2 border-blue-300 text-center">
                <h5 className="text-2xl font-bold text-gray-900 mb-4">🎁 年間契約特典</h5>
                <p className="text-xl text-gray-700 mb-6">2ヶ月分・約17%OFF</p>
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <p className="text-sm text-gray-600 mb-2">ベーシック</p>
                    <p className="text-2xl font-bold text-blue-600">¥1,980,000/年</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-2">プロフェッショナル</p>
                    <p className="text-2xl font-bold text-blue-600">¥3,980,000/年</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 mb-2">エンタープライズ</p>
                    <p className="text-2xl font-bold text-blue-600">¥7,980,000/年</p>
                  </div>
                </div>
              </div>
            </div>

            {/* ご注意事項 */}
            <div className="mb-16">
              <div className="text-center mb-12">
                <h4 className="text-3xl font-bold text-gray-900 mb-4">⚠️ ご注意事項</h4>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8">
                <ul className="space-y-4">
                  <li className="flex items-start gap-3">
                    <i className="ri-information-fill text-blue-600 text-2xl mt-1"></i>
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">架電数は月単位でリセットされます</p>
                      <p className="text-sm text-gray-600">毎月1日に架電数がリセットされ、新たにカウントが始まります</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <i className="ri-information-fill text-blue-600 text-2xl mt-1"></i>
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">未使用分の翌月繰越はございません</p>
                      <p className="text-sm text-gray-600">当月の未使用架電数は翌月に繰り越されません</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <i className="ri-information-fill text-blue-600 text-2xl mt-1"></i>
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">月末5日前に使用状況をお知らせします</p>
                      <p className="text-sm text-gray-600">架電数の残数をメールでお知らせします</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <i className="ri-information-fill text-blue-600 text-2xl mt-1"></i>
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">プラン変更は翌月から適用されます</p>
                      <p className="text-sm text-gray-600">当月中のプラン変更は翌月1日から反映されます</p>
                    </div>
                  </li>
                  <li className="flex items-start gap-3">
                    <i className="ri-information-fill text-blue-600 text-2xl mt-1"></i>
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">通常1-2週間で成果が安定します（AI学習期間）</p>
                      <p className="text-sm text-gray-600">AIが貴社の営業スタイルを学習し、最適化されるまでの期間です</p>
                    </div>
                  </li>
                </ul>
              </div>
            </div>

            {/* 業界別推奨プラン */}
            <div className="mb-16">
              <div className="text-center mb-12">
                <h4 className="text-3xl font-bold text-gray-900 mb-4">🎯 業界別推奨プラン</h4>
                <p className="text-xl text-gray-700">あなたの業界に最適なプランをご提案</p>
              </div>

              {/* IT・システム・コンサル系向け */}
              <div className="mb-12">
                <h5 className="text-2xl font-bold text-gray-900 mb-6">IT・システム・コンサル系向け</h5>
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-blue-600 text-white">
                        <tr>
                          <th className="py-4 px-6 text-left font-bold">業界</th>
                          <th className="py-4 px-6 text-left font-bold">推奨プラン</th>
                          <th className="py-4 px-6 text-left font-bold">月額料金</th>
                          <th className="py-4 px-6 text-left font-bold">平均削減効果</th>
                          <th className="py-4 px-6 text-left font-bold">投資回収期間</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-200">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">💻</span>
                              <span className="font-semibold text-gray-900">IT・システム開発</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-700">プロフェッショナル</td>
                          <td className="py-4 px-6 text-gray-700">¥398,000</td>
                          <td className="py-4 px-6 text-gray-700">月162万円削減</td>
                          <td className="py-4 px-6 text-gray-700">7.4日</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">👥</span>
                              <span className="font-semibold text-gray-900">人材・採用関連</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-700">プロフェッショナル</td>
                          <td className="py-4 px-6 text-gray-700">¥398,000</td>
                          <td className="py-4 px-6 text-gray-700">月152万円削減</td>
                          <td className="py-4 px-6 text-gray-700">7.9日</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">📢</span>
                              <span className="font-semibold text-gray-900">広告・マーケティング</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-700">プロフェッショナル</td>
                          <td className="py-4 px-6 text-gray-700">¥398,000</td>
                          <td className="py-4 px-6 text-gray-700">月148万円削減</td>
                          <td className="py-4 px-6 text-gray-700">8.1日</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">📊</span>
                              <span className="font-semibold text-gray-900">コンサルティング</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-700">プロフェッショナル</td>
                          <td className="py-4 px-6 text-gray-700">¥398,000</td>
                          <td className="py-4 px-6 text-gray-700">月172万円削減</td>
                          <td className="py-4 px-6 text-gray-700">7.0日</td>
                        </tr>
                        <tr>
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">⚖️</span>
                              <span className="font-semibold text-gray-900">士業（弁護士・税理士等）</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-700">ベーシック</td>
                          <td className="py-4 px-6 text-gray-700">¥198,000</td>
                          <td className="py-4 px-6 text-gray-700">月82万円削減</td>
                          <td className="py-4 px-6 text-gray-700">7.3日</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* 不動産・建設・保険系 */}
              <div>
                <h5 className="text-2xl font-bold text-gray-900 mb-6">不動産・建設・保険系</h5>
                <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead className="bg-blue-600 text-white">
                        <tr>
                          <th className="py-4 px-6 text-left font-bold">業界</th>
                          <th className="py-4 px-6 text-left font-bold">推奨プラン</th>
                          <th className="py-4 px-6 text-left font-bold">月額料金</th>
                          <th className="py-4 px-6 text-left font-bold">平均削減効果</th>
                          <th className="py-4 px-6 text-left font-bold">投資回収期間</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-200">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">🏠</span>
                              <span className="font-semibold text-gray-900">不動産営業</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-700">プロフェッショナル</td>
                          <td className="py-4 px-6 text-gray-700">¥398,000</td>
                          <td className="py-4 px-6 text-gray-700">月142万円削減</td>
                          <td className="py-4 px-6 text-gray-700">8.4日</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">🏗️</span>
                              <span className="font-semibold text-gray-900">建設業営業</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-700">プロフェッショナル</td>
                          <td className="py-4 px-6 text-gray-700">¥398,000</td>
                          <td className="py-4 px-6 text-gray-700">月138万円削減</td>
                          <td className="py-4 px-6 text-gray-700">8.7日</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">🛡️</span>
                              <span className="font-semibold text-gray-900">保険営業</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-700">プロフェッショナル</td>
                          <td className="py-4 px-6 text-gray-700">¥398,000</td>
                          <td className="py-4 px-6 text-gray-700">月158万円削減</td>
                          <td className="py-4 px-6 text-gray-700">7.6日</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">📡</span>
                              <span className="font-semibold text-gray-900">通信・回線営業</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-700">エンタープライズ</td>
                          <td className="py-4 px-6 text-gray-700">¥798,000</td>
                          <td className="py-4 px-6 text-gray-700">月402万円削減</td>
                          <td className="py-4 px-6 text-gray-700">6.0日</td>
                        </tr>
                        <tr>
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">🏢</span>
                              <span className="font-semibold text-gray-900">オフィスサービス</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-700">プロフェッショナル</td>
                          <td className="py-4 px-6 text-gray-700">¥398,000</td>
                          <td className="py-4 px-6 text-gray-700">月132万円削減</td>
                          <td className="py-4 px-6 text-gray-700">9.1日</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-blue-50 rounded-xl p-6 text-center">
                <p className="text-gray-900 font-semibold mb-2">
                  ※上記は実際の導入企業の平均値です
                </p>
                <p className="text-gray-700">
                  あなたの業界に最適なプランをご提案します。まずは無料診断をお試しください。
                </p>
              </div>
            </div>

            {/* 競合サービス比較表 */}
            <div className="mb-16">
              <div className="text-center mb-12">
                <h4 className="text-3xl font-bold text-gray-900 mb-4">📊 競合サービス比較表</h4>
                <p className="text-xl text-gray-700">実質的な比較（人件費込み）</p>
              </div>

              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-blue-600 text-white">
                      <tr>
                        <th className="py-4 px-6 text-left font-bold">サービス</th>
                        <th className="py-4 px-6 text-center font-bold">見かけ料金</th>
                        <th className="py-4 px-6 text-center font-bold">実質料金<br />(人件費込み)</th>
                        <th className="py-4 px-6 text-center font-bold">ALICEとの差額</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">MiiTel</td>
                        <td className="py-4 px-6 text-center text-gray-700">¥5,980/人</td>
                        <td className="py-4 px-6 text-center text-gray-700">¥2,729,800<br /><span className="text-sm">(営業5名分)</span></td>
                        <td className="py-4 px-6 text-center text-red-600 font-bold">+¥2,331,800</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">楽テル</td>
                        <td className="py-4 px-6 text-center text-gray-700">¥70,000〜</td>
                        <td className="py-4 px-6 text-center text-gray-700">¥2,770,000<br /><span className="text-sm">(営業5名分)</span></td>
                        <td className="py-4 px-6 text-center text-red-600 font-bold">+¥2,372,000</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">BPO委託</td>
                        <td className="py-4 px-6 text-center text-gray-700">¥600,000〜</td>
                        <td className="py-4 px-6 text-center text-gray-700">¥600,000〜<br /><span className="text-sm">(委託費のみ)</span></td>
                        <td className="py-4 px-6 text-center text-red-600 font-bold">+¥202,000</td>
                      </tr>
                      <tr className="bg-blue-50">
                        <td className="py-4 px-6 font-bold text-blue-600">ALICE</td>
                        <td className="py-4 px-6 text-center font-bold text-blue-600">¥398,000</td>
                        <td className="py-4 px-6 text-center font-bold text-blue-600">¥398,000<br /><span className="text-sm">(人件費不要)</span></td>
                        <td className="py-4 px-6 text-center font-bold text-blue-600">基準</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              <div className="mt-8 bg-blue-50 rounded-xl p-6 border-2 border-blue-300">
                <h5 className="text-lg font-bold text-gray-900 mb-3">💡 重要なポイント</h5>
                <ul className="space-y-2 text-gray-700">
                  <li className="flex items-start gap-2">
                    <i className="ri-arrow-right-line text-blue-600 mt-1"></i>
                    <span>MiiTelや楽テルは「ツール料金」のみで、営業マンの人件費が別途必要</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-arrow-right-line text-blue-600 mt-1"></i>
                    <span>ALICEは人件費不要で、営業マン5名分の働きを実現</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <i className="ri-arrow-right-line text-blue-600 mt-1"></i>
                    <span>実質的なコストで比較すると、ALICEは最大86%のコスト削減を実現</span>
                  </li>
                </ul>
              </div>
            </div>

            {/* よくあるご質問 */}
            <div className="mb-16 mt-16">
              <div className="text-center mb-12">
                <div className="flex items-center justify-center gap-3 mb-4">
                  <span className="text-4xl">❓</span>
                  <h4 className="text-4xl font-bold text-gray-900">よくあるご質問</h4>
                </div>
                <p className="text-xl text-gray-700">お客様からよくいただくご質問にお答えします</p>
              </div>

              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="divide-y divide-gray-200">
                  {[
                    {
                      question: '本当に初期費用0円ですか？',
                      answer: 'はい、初期費用は一切かかりません。月額料金のみでAIエージェントの全機能をご利用いただけます。'
                    },
                    {
                      question: '架電数は翌月に繰り越せますか？',
                      answer: 'いいえ、架電数は翌月に繰り越すことはできません。毎月リセットされます。'
                    },
                    {
                      question: '成果が出るまでどのくらいかかりますか？',
                      answer: '多くの企業様で導入初月から成果を実感いただいています。AIが自動で学習・改善を続けるため、時間とともに成果は向上します。'
                    },
                    {
                      question: '超過料金はどのように計算されますか？',
                      answer: '月間の規定件数を超えた分だけ、1件あたりの超過料金が発生します。例：ベーシックプランで350件の場合、50件×¥100＝¥5,000が追加されます。'
                    },
                    {
                      question: 'プラン変更は可能ですか？',
                      answer: 'はい、いつでも上位プランへの変更が可能です。下位プランへの変更は翌月から適用されます。'
                    },
                    {
                      question: '年間一括払いの途中解約は？',
                      answer: '残期間分を月割りで返金いたします。違約金はありません。'
                    },
                    {
                      question: 'どのプランを選べばいいですか？',
                      answer: '月間300件以下ならベーシック、800件以下ならプロフェッショナルがおすすめです。まずはベーシックから始めて、必要に応じてアップグレードされる企業様が多いです。'
                    },
                    {
                      question: '1つの電話番号で複数に同時発信できるの？',
                      answer: 'はい、可能です！最新のSIP技術により、お客様の電話番号1つで複数の同時発信が実現できます。インターネット回線があればOKで物理的な電話回線の増設は不要です。'
                    }
                  ].map((faq, index) => (
                    <div key={index} className="p-6">
                      <button
                        onClick={() => setOpenFaqIndex(openFaqIndex === index ? null : index)}
                        className="w-full flex items-center justify-between text-left cursor-pointer group"
                      >
                        <div className="flex items-start gap-4 flex-1">
                          <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1 group-hover:bg-blue-200 transition-colors">
                            <span className="text-blue-600 font-bold">Q</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-blue-600 transition-colors">
                              {faq.question}
                            </h5>
                            {openFaqIndex === index && (
                              <div className="mt-4 flex items-start gap-4">
                                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                                  <span className="text-blue-600 font-bold">A</span>
                                </div>
                                <p className="text-gray-700 leading-relaxed flex-1">
                                  {faq.answer}
                                </p>
                              </div>
                            )}
                          </div>
                        </div>
                        <div className="ml-4 flex-shrink-0">
                          <i className={`${openFaqIndex === index ? 'ri-arrow-up-s-line' : 'ri-arrow-down-s-line'} text-2xl text-gray-400 group-hover:text-blue-600 transition-all`}></i>
                        </div>
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* AI Support */}
            <div className="mb-20">
              <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden">
                  <img 
                    src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/b8f4309a5b2a8127035876b42341ae03.jpeg" 
                    alt="MIRA AIアシスタント" 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <h2 className="text-4xl font-bold text-gray-900 mb-6">
                  AIアシスタント「MIRA」
                </h2>
                <p className="text-lg text-gray-700 mb-8">
                  使い方がわからない？そんな時はMIRAにお任せ!!<br />
                  導入から設定、運用までMIRAがなんでもサポートします。
                </p>

                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <i className="ri-mail-fill text-blue-600 text-3xl mb-3"></i>
                    <h3 className="font-bold text-gray-900 mb-2">メール問い合わせ自動回答</h3>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <i className="ri-search-fill text-blue-600 text-3xl mb-3"></i>
                    <h3 className="font-bold text-gray-900 mb-2">導入相談AI診断</h3>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <i className="ri-tools-fill text-blue-600 text-3xl mb-3"></i>
                    <h3 className="font-bold text-gray-900 mb-2">トラブル解決支援</h3>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <i className="ri-book-open-fill text-blue-600 text-3xl mb-3"></i>
                    <h3 className="font-bold text-gray-900 mb-2">使い方ガイダンス</h3>
                  </div>
                </div>
              </div>
            </div>

            {/* Final CTA Section - 料金プランページ用 */}
            <section className="relative py-20 overflow-hidden rounded-2xl mx-4 sm:mx-6">
              {/* Background Image with Overlay */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden">
                <img 
                  src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/a2f753bfe66f42abfaab86cada7843ea.png" 
                  alt="ALICE Background" 
                  className="w-full h-full object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-blue-600/80 via-blue-600/70 to-blue-600/80"></div>
              </div>

              {/* Content */}
              <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
                <h2 className="text-4xl font-bold mb-8">今すぐ営業を自動化する</h2>
                
                <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                  <Link to="/alice/signup">
                    <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap shadow-lg">
                      3分でAI営業を始める
                    </button>
                  </Link>
                  <button 
                    onClick={() => setIsSimulatorModalOpen(true)}
                    className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap shadow-lg"
                  >
                    削減効果シミュレーター
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                  <button 
                    onClick={() => setActiveSection('cases')}
                    className="px-6 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-blue-600 transition-all cursor-pointer whitespace-nowrap"
                  >
                    導入事例をもっと見る
                  </button>
                </div>

                <p className="text-lg">
                  お電話でのご相談: <a href="tel:03-3333-5555" className="font-bold underline hover:text-gray-200">03-3333-5555</a><br />
                  <span className="text-sm opacity-90">（SOPHIAが対応いたします）</span>
                </p>
              </div>
            </section>
          </div>
        </section>
      )}

      {activeSection === 'cases' && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            {/* Header with 3D Bar Chart Animation */}
            <div className="text-center mb-16 pt-20 relative">
              {/* 3D Bar Chart Canvas Background */}
              <canvas
                ref={casesCanvasRef}
                className="absolute top-24 left-1/2 transform -translate-x-1/2 pointer-events-none opacity-30"
                style={{ zIndex: 0, maxHeight: '200px' }}
              />
              
              {/* Content */}
              <div className="relative z-10">
                <div className="flex justify-center mb-6">
                  <img 
                    src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/41cb33a8a746a8de6e6f8e99d9aa985b.png" 
                    alt="ALICE" 
                    className="h-32 w-auto drop-shadow-lg"
                  />
                </div>
                <h2 className="text-5xl font-bold text-gray-900 mb-6">導入事例</h2>
                <p className="text-lg text-blue-600 font-bold">
                  ゼロタッチ運用により、導入後は何もせずに成果が向上し続けます
                </p>
              </div>
            </div>

            {/* Category Navigation */}
            <div className="mb-16">
              {/* 人気TOP5 */}
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 mb-8 border-2 border-blue-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">🏆</span>
                  注目の業界TOP5
                </h3>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="#it-system" 
                    className="px-6 py-3 bg-white hover:bg-blue-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-blue-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    💻 IT・システム開発
                  </a>
                  <a 
                    href="#construction" 
                    className="px-6 py-3 bg-white hover:bg-blue-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-blue-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    🏗 建設業
                  </a>
                  <a 
                    href="#insurance" 
                    className="px-6 py-3 bg-white hover:bg-blue-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-blue-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    🛡 保険営業
                  </a>
                  <a 
                    href="#hr" 
                    className="px-6 py-3 bg-white hover:bg-blue-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-blue-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    👥 人材・採用
                  </a>
                  <a 
                    href="#realestate" 
                    className="px-6 py-3 bg-white hover:bg-blue-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-blue-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    🏠 不動産営業
                  </a>
                </div>
              </div>

              {/* 業種別 */}
              <div className="bg-gradient-to-br from-pink-50 to-white rounded-2xl p-8 border-2 border-pink-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">📈</span>
                  こちらの業界でも音声AIエージェントが活躍
                </h3>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="#finance" 
                    className="px-6 py-3 bg-white hover:bg-pink-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-pink-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    💰 金融・投資
                  </a>
                  <a 
                    href="#logistics" 
                    className="px-6 py-3 bg-white hover:bg-pink-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-pink-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    🚚 物流・運送
                  </a>
                  <a 
                    href="#retail" 
                    className="px-6 py-3 bg-white hover:bg-pink-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-pink-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    🛍 小売・店舗
                  </a>
                  <a 
                    href="#travel" 
                    className="px-6 py-3 bg-white hover:bg-pink-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-pink-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    ✈️ 旅行・観光
                  </a>
                  <a 
                    href="#food" 
                    className="px-6 py-3 bg-white hover:bg-pink-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-pink-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    🍽 飲食・フード
                  </a>
                  <a 
                    href="#automotive" 
                    className="px-6 py-3 bg-white hover:bg-pink-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-pink-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    🚗 自動車販売
                  </a>
                </div>
              </div>
            </div>

            {/* IT・システム開発の事例 */}
            <div id="it-system" className="mb-20 scroll-mt-32">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                      <span className="text-4xl">💻</span>
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold">IT・システム開発</h3>
                      <p className="text-blue-100 text-lg">システム開発 AI営業の成功事例</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  {/* 企業概要 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">企業概要</h4>
                    <div className="bg-gray-50 rounded-xl p-6">
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-sm text-gray-600 mb-1">規模</p>
                          <p className="text-gray-900 font-semibold">従業員50名、システム開発会社</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">導入理由</p>
                          <p className="text-gray-900 font-semibold">BPO委託の成果不安定、エンジニアが営業兼務</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">導入プラン</p>
                          <p className="text-gray-900 font-semibold">プロフェッショナル（¥398,000/月）</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入前の状況 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">導入前の状況 - よくあるIT企業の課題</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">BPO委託で月100万円の固定費</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">架電数：日20件程度で効率悪い</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">成約率：2%程度で成果不安定</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">エンジニアが営業業務で開発時間圧迫</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">技術的価値の訴求が困難</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
                      <h5 className="text-lg font-bold text-gray-900 mb-2">開発部長の悩み</h5>
                      <p className="text-gray-700 italic">
                        「優秀なエンジニア採用支援の営業ニーズはあるのですが、BPOでは技術的な話ができません。月間約400件アプローチしても、商談に至るのは8件程度でした」
                      </p>
                    </div>
                  </div>

                  {/* AIエージェント『ALICE』を導入した結果 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">AIエージェント『ALICE』を導入した結果</h4>
                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 border-2 border-blue-200">
                      <div className="space-y-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <i className="ri-user-voice-fill text-white text-xl"></i>
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-700 mb-2"><strong>お客様:</strong> 「エンジニアの採用がうまくいかなくて...」</p>
                            <p className="text-blue-600 font-semibold mb-2"><strong>ALICE:</strong> 「同じIT業界の企業様でも、その課題をお持ちの方が多いです。実は採用効率を50%改善した事例があるのですが...」</p>
                            <div className="flex items-center gap-2 text-sm text-gray-600 mt-3">
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>技術的価値提案</span>
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>興味喚起</span>
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>商談設定</span>
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>採用支援提案</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ALICE（AI営業エージェント）の役割 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">ALICE（AI営業エージェント）の役割</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-lightbulb-flash-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">技術的な価値提案を分かりやすく説明</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-search-eye-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">エンジニア採用ニーズのある企業を24時間発掘</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-flashlight-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">興味を示した企業に即座にアプローチ</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-calendar-check-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">商談設定から日程調整まで完全自動化</h5>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AIエージェント『ALICE』導入後の成果 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-6">AIエージェント『ALICE』導入後の成果</h4>
                    
                    <div className="space-y-6">
                      {/* 1. 24時間営業体制の実現 */}
                      <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 border-2 border-blue-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">1</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">24時間営業体制の実現</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">夜間・休日の問い合わせにも対応</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">エンジニアが開発に専念できる環境</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">見込み客の「今話したい」タイミングを逃さない</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* 2. 営業効率の大幅向上 */}
                      <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 border-2 border-blue-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">2</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">営業効率の大幅向上</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">架電数が日20件→500件に増加</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">成約率が2%→5%に向上</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">エンジニアの開発時間が月40時間増加</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* 3. 技術的な営業トークの実現 */}
                      <div className="bg-gradient-to-br from-purple-50 to-white rounded-xl p-6 border-2 border-purple-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">3</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">技術的な営業トークの実現</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">AI技術、クラウド移行、DX推進などの専門的提案</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">エンジニア採用支援の具体的なメリット訴求</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">技術的課題に対する解決策の提示</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入後の開発部長の声 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">導入後の開発部長の声</h4>
                    <div className="bg-gradient-to-br from-yellow-50 to-white rounded-xl p-8 border-2 border-yellow-300">
                      <div className="flex items-start gap-4">
                        <div className="text-5xl">💬</div>
                        <div className="flex-1">
                          <p className="text-lg text-gray-700 leading-relaxed italic">
                            「正直、AIエージェントで営業ができるとは思っていませんでした。でも実際に話を聞くと、人間の営業マンより説明が上手で驚きました。ゼロタッチ運用により、エンジニアは開発に集中でき、売上も20%向上しました」
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入で実現した変化 */}
                  <div>
                    <h4 className="text-3xl font-bold text-gray-900 mb-6 text-center">導入で実現した変化</h4>
                    
                    <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl p-8 text-white text-center mb-8">
                      <p className="text-3xl font-bold mb-2">年間効果：240万円削減 + 開発生産性向上</p>
                    </div>

                    {/* 表形式での比較 */}
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead className="bg-blue-600 text-white">
                            <tr>
                              <th className="py-4 px-6 text-left font-bold">項目</th>
                              <th className="py-4 px-6 text-center font-bold">導入前</th>
                              <th className="py-4 px-6 text-center font-bold">導入後</th>
                              <th className="py-4 px-6 text-center font-bold">改善効果</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b border-gray-200">
                              <td className="py-4 px-6 font-semibold text-gray-900">営業コスト</td>
                              <td className="py-4 px-6 text-center text-gray-700">BPO月60万円</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">月¥398,000</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">月20万円削減</td>
                            </tr>
                            <tr className="border-b border-gray-200">
                              <td className="py-4 px-6 font-semibold text-gray-900">架電効率</td>
                              <td className="py-4 px-6 text-center text-gray-700">日20件（BPO）</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">日500件（ALICE）</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">25倍効率化</td>
                            </tr>
                            <tr className="border-b border-gray-200">
                              <td className="py-4 px-6 font-semibold text-gray-900">アポ獲得率</td>
                              <td className="py-4 px-6 text-center text-gray-700">2%（BPO）</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">5%（ALICE）</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">2.5倍向上</td>
                            </tr>
                            <tr>
                              <td className="py-4 px-6 font-semibold text-gray-900">エンジニア稼働</td>
                              <td className="py-4 px-6 text-center text-gray-700">営業で月40時間減</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">月40時間開発増</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">生産性大幅向上</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* 削減効果の詳細 */}
                    <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 border-2 border-blue-200">
                      <h5 className="text-2xl font-bold text-gray-900 mb-6 text-center">具体的な削減効果</h5>
                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-money-dollar-circle-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">月間削減額</p>
                          <p className="text-3xl font-bold text-blue-600 mb-1">¥20万円</p>
                          <p className="text-xs text-gray-500">BPO費用削減</p>
                        </div>
                        <div className="text-center">
                          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-calendar-check-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">年間削減額</p>
                          <p className="text-3xl font-bold text-blue-600 mb-1">¥240万円</p>
                          <p className="text-xs text-gray-500">年間効果</p>
                        </div>
                        <div className="text-center">
                          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-line-chart-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">開発時間増加</p>
                          <p className="text-3xl font-bold text-blue-600 mb-1">+40時間</p>
                          <p className="text-xs text-gray-500">月間効果</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 建設業の事例 */}
            <div id="construction" className="mb-20 scroll-mt-32">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                      <span className="text-4xl">🏗</span>
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold">建設業</h3>
                      <p className="text-blue-100 text-lg">建設業 AI営業の成功事例</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  {/* 企業概要 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">企業概要</h4>
                    <div className="bg-gray-50 rounded-xl p-6">
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-sm text-gray-600 mb-1">規模</p>
                          <p className="text-gray-900 font-semibold">従業員30名、総合建設会社</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">導入理由</p>
                          <p className="text-gray-900 font-semibold">元請け比率が低く、下請け依存からの脱却が課題</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">導入プラン</p>
                          <p className="text-gray-900 font-semibold">プロフェッショナル（¥398,000/月）</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入前の状況 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">導入前の状況 - よくある建設業の課題</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">元請け比率20%で利益率が低い</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">営業担当不在で社長が兼務</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">紹介頼みで新規開拓ができない</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">技術力のアピール方法がわからない</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">繁閑差が激しく経営が不安定</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
                      <h5 className="text-lg font-bold text-gray-900 mb-2">営業部長の悩み</h5>
                      <p className="text-gray-700 italic">
                        「元請け案件を増やしたいのですが、営業のやり方がわからない。技術には自信があるのに、それを伝える術がなくて...」
                      </p>
                    </div>
                  </div>

                  {/* AIエージェント『ALICE』を導入した結果 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">AIエージェント『ALICE』を導入した結果</h4>
                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 border-2 border-blue-200">
                      <div className="space-y-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <i className="ri-user-voice-fill text-white text-xl"></i>
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-700 mb-2"><strong>お客様:</strong> 「元請け工事の案件を探しているのですが...」</p>
                            <p className="text-blue-600 font-semibold mb-2"><strong>ALICE:</strong> 「建設業界では元請け比率の向上が重要な課題ですよね。実は弊社、同業の建設会社様で元請け比率を20%から65%に改善した実績があるのですが...」</p>
                            <div className="flex items-center gap-2 text-sm text-gray-600 mt-3">
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>技術力アピール</span>
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>施工実績紹介</span>
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>現場見学設定</span>
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>見積依頼獲得</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ALICE（AI営業エージェント）の役割 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">ALICE（AI営業エージェント）の役割</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-lightbulb-flash-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">技術力・施工実績を分かりやすく説明</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-search-eye-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">元請け候補企業を24時間発掘</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-flashlight-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">繁忙期でも営業活動を継続</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-calendar-check-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">見積依頼から契約まで完全自動化</h5>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AIエージェント『ALICE』導入後の成果 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-6">AIエージェント『ALICE』導入後の成果</h4>
                    
                    <div className="space-y-6">
                      {/* 1. 元請け比率の大幅向上 */}
                      <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 border-2 border-blue-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">1</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">元請け比率の大幅向上</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">元請け比率が20%→65%に</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">社長が営業から解放</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">安定した案件パイプライン構築</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* 2. 利益率の改善 */}
                      <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 border-2 border-blue-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">2</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">利益率の改善</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">粗利率が15%→28%に向上</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">下請け依存からの脱却</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">価格決定権を獲得</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* 3. 技術力の訴求実現 */}
                      <div className="bg-gradient-to-br from-purple-50 to-white rounded-xl p-6 border-2 border-purple-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">3</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">技術力の訴求実現</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">施工品質を適切にアピール</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">専門技術の価値を伝達</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">差別化ポイントを明確化</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入後の社長の声 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">導入後の社長の声</h4>
                    <div className="bg-gradient-to-br from-yellow-50 to-white rounded-xl p-8 border-2 border-yellow-300">
                      <div className="flex items-start gap-4">
                        <div className="text-5xl">💬</div>
                        <div className="flex-1">
                          <p className="text-lg text-gray-700 leading-relaxed italic">
                            「正直、建設業に営業AIなんて使えるのかと思っていました。でも導入してみたら、うちの技術力を的確に伝えてくれて、元請け案件がどんどん増えました。今では営業は完全にALICE任せです」
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入で実現した変化 */}
                  <div>
                    <h4 className="text-3xl font-bold text-gray-900 mb-6 text-center">導入で実現した変化</h4>
                    
                    <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl p-8 text-white text-center mb-8">
                      <p className="text-3xl font-bold mb-2">年間効果：粗利+1,500万円 + 社長の時間創出</p>
                    </div>

                    {/* 表形式での比較 */}
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead className="bg-blue-600 text-white">
                            <tr>
                              <th className="py-4 px-6 text-left font-bold">項目</th>
                              <th className="py-4 px-6 text-center font-bold">導入前</th>
                              <th className="py-4 px-6 text-center font-bold">導入後</th>
                              <th className="py-4 px-6 text-center font-bold">改善効果</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b border-gray-200">
                              <td className="py-4 px-6 font-semibold text-gray-900">元請け比率</td>
                              <td className="py-4 px-6 text-center text-gray-700">20%</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">65%</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">3.25倍向上</td>
                            </tr>
                            <tr className="border-b border-gray-200">
                              <td className="py-4 px-6 font-semibold text-gray-900">粗利率</td>
                              <td className="py-4 px-6 text-center text-gray-700">15%</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">28%</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">+13ポイント</td>
                            </tr>
                            <tr className="border-b border-gray-200">
                              <td className="py-4 px-6 font-semibold text-gray-900">営業コスト</td>
                              <td className="py-4 px-6 text-center text-gray-700">社長兼務</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">月¥398,000</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">社長解放</td>
                            </tr>
                            <tr>
                              <td className="py-4 px-6 font-semibold text-gray-900">新規問合せ</td>
                              <td className="py-4 px-6 text-center text-gray-700">月2件</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">月15件</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">7.5倍増加</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* 削減効果の詳細 */}
                    <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 border-2 border-blue-200">
                      <h5 className="text-2xl font-bold text-gray-900 mb-6 text-center">具体的な削減効果</h5>
                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-money-dollar-circle-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">月間効果</p>
                          <p className="text-3xl font-bold text-blue-600 mb-1">粗利+125万円</p>
                          <p className="text-xs text-gray-500">月間効果</p>
                        </div>
                        <div className="text-center">
                          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-calendar-check-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">年間効果</p>
                          <p className="text-3xl font-bold text-blue-600 mb-1">+1,500万円</p>
                          <p className="text-xs text-gray-500">年間効果</p>
                        </div>
                        <div className="text-center">
                          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-line-chart-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">社長時間</p>
                          <p className="text-3xl font-bold text-blue-600 mb-1">月40時間創出</p>
                          <p className="text-xs text-gray-500">時間創出</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 保険営業の事例 */}
            <div id="insurance" className="mb-20 scroll-mt-32">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                      <span className="text-4xl">🛡</span>
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold">保険営業</h3>
                      <p className="text-blue-100 text-lg">保険営業 AI営業の成功事例</p>
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="p-8">
                  {/* 企業概要 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">企業概要</h4>
                    <div className="bg-gray-50 rounded-xl p-6">
                      <div className="grid md:grid-cols-3 gap-4">
                        <div>
                          <p className="text-sm text-gray-600 mb-1">規模</p>
                          <p className="text-gray-900 font-semibold">従業員15名、総合保険代理店</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">導入理由</p>
                          <p className="text-gray-900 font-semibold">個人向け中心で単価が低く、法人開拓に苦戦</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">導入プラン</p>
                          <p className="text-gray-900 font-semibold">スタンダード（¥198,000/月）</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入前の状況 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">導入前の状況 - よくある保険営業の課題</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">個人契約中心で単価が低い</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">法人開拓のノウハウがない</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">紹介だけでは成長に限界</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">営業マンの採用・育成が困難</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">契約更新に追われ新規が後回し</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
                      <h5 className="text-lg font-bold text-gray-900 mb-2">営業部長の悩み</h5>
                      <p className="text-gray-700 italic">
                        「法人契約を増やしたいけど、どうアプローチしていいかわからない。個人のお客様対応で手一杯で、新規開拓の時間が取れません...」
                      </p>
                    </div>
                  </div>

                  {/* AIエージェント『ALICE』を導入した結果 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">AIエージェント『ALICE』を導入した結果</h4>
                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 border-2 border-blue-200">
                      <div className="space-y-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <i className="ri-user-voice-fill text-white text-xl"></i>
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-700 mb-2"><strong>お客様:</strong> 「会社の保険を見直したいのですが...」</p>
                            <p className="text-blue-600 font-semibold mb-2"><strong>ALICE:</strong> 「法人保険の見直しですね。実は今、多くの企業様が保険料を平均23%削減されています。御社の業種・規模に合わせた最適プランをご提案できますが...」</p>
                            <div className="flex items-center gap-2 text-sm text-gray-600 mt-3">
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>ニーズヒアリング</span>
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>課題特定</span>
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>提案アポ設定</span>
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>見積提出</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* ALICE（AI営業エージェント）の役割 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">ALICE（AI営業エージェント）の役割</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-lightbulb-flash-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">法人向け保険ニーズを24時間発掘</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-search-eye-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">業種別の最適プランを提案</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-flashlight-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">複雑な保険商品を分かりやすく説明</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-calendar-check-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">見積から契約までフォロー</h5>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AIエージェント『ALICE』導入後の成果 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-6">AIエージェント『ALICE』導入後の成果</h4>
                    
                    <div className="space-y-6">
                      {/* 1. 法人契約の大幅増加 */}
                      <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 border-2 border-blue-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">1</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">法人契約の大幅増加</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">法人契約数が月3件→月48件に</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">法人比率が10%→60%に</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">安定した収益基盤を構築</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* 2. 契約単価の向上 */}
                      <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 border-2 border-blue-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">2</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">契約単価の向上</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">平均契約単価が7倍に</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">年間保険料100万円以上の大型契約増加</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">クロスセル率が向上</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* 3. 営業効率の改善 */}
                      <div className="bg-gradient-to-br from-purple-50 to-white rounded-xl p-6 border-2 border-purple-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">3</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">営業効率の改善</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">新規アポ数が10倍に</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">既存顧客対応に集中できる環境</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">残業時間が月30時間削減</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入後の代表の声 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">導入後の代表の声</h4>
                    <div className="bg-gradient-to-br from-yellow-50 to-white rounded-xl p-8 border-2 border-yellow-300">
                      <div className="flex items-start gap-4">
                        <div className="text-5xl">💬</div>
                        <div className="flex-1">
                          <p className="text-lg text-gray-700 leading-relaxed italic">
                            「法人営業なんて難しいと思っていましたが、ALICEが最初のアプローチを全部やってくれるので、私たちは提案に集中できます。法人契約が増えて経営が安定しました」
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入で実現した変化 */}
                  <div>
                    <h4 className="text-3xl font-bold text-gray-900 mb-6 text-center">導入で実現した変化</h4>
                    
                    <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl p-8 text-white text-center mb-8">
                      <p className="text-3xl font-bold mb-2">年間効果：手数料収入+2,400万円</p>
                    </div>

                    {/* 表形式での比較 */}
                    <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-8">
                      <div className="overflow-x-auto">
                        <table className="w-full">
                          <thead className="bg-blue-600 text-white">
                            <tr>
                              <th className="py-4 px-6 text-left font-bold">項目</th>
                              <th className="py-4 px-6 text-center font-bold">導入前</th>
                              <th className="py-4 px-6 text-center font-bold">導入後</th>
                              <th className="py-4 px-6 text-center font-bold">改善効果</th>
                            </tr>
                          </thead>
                          <tbody>
                            <tr className="border-b border-gray-200">
                              <td className="py-4 px-6 font-semibold text-gray-900">法人契約数</td>
                              <td className="py-4 px-6 text-center text-gray-700">月3件</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">月48件</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">16倍増加</td>
                            </tr>
                            <tr className="border-b border-gray-200">
                              <td className="py-4 px-6 font-semibold text-gray-900">平均単価</td>
                              <td className="py-4 px-6 text-center text-gray-700">年5万円</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">年35万円</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">7倍向上</td>
                            </tr>
                            <tr className="border-b border-gray-200">
                              <td className="py-4 px-6 font-semibold text-gray-900">法人比率</td>
                              <td className="py-4 px-6 text-center text-gray-700">10%</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">60%</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">6倍向上</td>
                            </tr>
                            <tr>
                              <td className="py-4 px-6 font-semibold text-gray-900">新規アポ</td>
                              <td className="py-4 px-6 text-center text-gray-700">月5件</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">月50件</td>
                              <td className="py-4 px-6 text-center text-blue-600 font-bold">10倍増加</td>
                            </tr>
                          </tbody>
                        </table>
                      </div>
                    </div>

                    {/* 削減効果の詳細 */}
                    <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 border-2 border-blue-200">
                      <h5 className="text-2xl font-bold text-gray-900 mb-6 text-center">具体的な削減効果</h5>
                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-money-dollar-circle-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">月間効果</p>
                          <p className="text-3xl font-bold text-blue-600 mb-1">手数料+200万円</p>
                          <p className="text-xs text-gray-500">月間効果</p>
                        </div>
                        <div className="text-center">
                          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-calendar-check-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">年間効果</p>
                          <p className="text-3xl font-bold text-blue-600 mb-1">+2,400万円</p>
                          <p className="text-xs text-gray-500">年間効果</p>
                        </div>
                        <div className="text-center">
                          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-line-chart-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">営業コスト</p>
                          <p className="text-3xl font-bold text-blue-600 mb-1">月90万円削減</p>
                          <p className="text-xs text-gray-500">コスト削減</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 人材・採用 */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-8 text-white">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-5xl">👥</div>
                  <div>
                    <h3 className="text-3xl font-bold mb-2">人材・採用</h3>
                    <p className="text-blue-100 text-lg">人材・採用 AI営業の成功事例</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                {/* 企業概要 */}
                <div className="mb-8 bg-blue-50 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="text-2xl">🏢</span>
                    企業概要
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">規模</div>
                      <div className="font-semibold text-gray-900">従業員25名、総合人材紹介会社</div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">導入理由</div>
                      <div className="font-semibold text-gray-900">求人企業の新規開拓が追いつかず、求職者とのマッチングに苦戦</div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">導入プラン</div>
                      <div className="font-semibold text-blue-600">プロフェッショナル（¥398,000/月）</div>
                    </div>
                  </div>
                </div>

                {/* 導入前の状況 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">導入前の状況 - よくある人材業界の課題</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">求人企業の新規開拓が不足</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">営業マンが求職者対応で手一杯</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">競合他社との差別化が困難</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">成約率が低く効率が悪い</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">繁忙期と閑散期の波が大きい</span>
                    </div>
                  </div>
                </div>

                {/* 営業部長の悩み */}
                <div className="mb-8 bg-gray-50 rounded-xl p-6 border-l-4 border-gray-400">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl flex-shrink-0">😰</div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">営業部長の悩み</h4>
                      <p className="text-gray-700 leading-relaxed">
                        「求職者は集まるのに、紹介できる求人が足りない。営業が求職者対応に追われて、新規開拓に回れないんです...」
                      </p>
                    </div>
                  </div>
                </div>

                {/* AIエージェント『ALICE』を導入した結果 */}
                <div className="mb-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-200">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-jinzai&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    AIエージェント『ALICE』を導入した結果
                  </h4>
                  <div className="bg-white rounded-lg p-6 mb-4">
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-100 rounded-full px-4 py-2 text-sm font-semibold text-blue-700 whitespace-nowrap">お客様</div>
                        <div className="bg-gray-100 rounded-2xl rounded-tl-none px-6 py-3 flex-1">
                          <p className="text-gray-800">「いい人材がなかなか採用できなくて...」</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-600 rounded-full px-4 py-2 text-sm font-semibold text-white whitespace-nowrap">ALICE</div>
                        <div className="bg-blue-600 text-white rounded-2xl rounded-tl-none px-6 py-3 flex-1">
                          <p>「採用にお困りなんですね。実は今、同業種の企業様で採用成功率を3倍にした事例があります。御社の求める人材像をお聞かせいただければ、最適な採用戦略をご提案できますが...」</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-blue-700 font-semibold flex-wrap">
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 採用課題ヒアリング</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 求人ニーズ把握</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 候補者提案</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 成約</span>
                  </div>
                </div>

                {/* ALICE（AI営業エージェント）の役割 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-jinzai-2&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    ALICE（AI営業エージェント）の役割
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">採用ニーズのある企業を24時間発掘</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">業界・職種別の採用トレンドを説明</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">求人企業の課題をヒアリング</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">求人票作成から成約までフォロー</span>
                    </div>
                  </div>
                </div>

                {/* AIエージェント『ALICE』導入後の成果 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-jinzai-3&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    AIエージェント『ALICE』導入後の成果
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">📈</div>
                      <h5 className="font-bold text-gray-900 mb-3">1. 求人企業数の大幅増加</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>取引企業数が50社→200社に</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>新規開拓が月5社→月30社に</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>安定した求人ストック確保</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">💰</div>
                      <h5 className="font-bold text-gray-900 mb-3">2. 成約率の向上</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>マッチング成約率が15%→35%に</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>求職者の選択肢が増加</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>リピート率が向上</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">⚡</div>
                      <h5 className="font-bold text-gray-900 mb-3">3. 営業効率の改善</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>営業マンが求職者対応に集中</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>1人あたり売上が2.5倍に</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>残業時間が大幅削減</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 導入後の代表の声 */}
                <div className="mb-8 bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl flex-shrink-0">😊</div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">導入後の代表の声</h4>
                      <p className="text-gray-700 leading-relaxed">
                        「ALICEが求人企業の開拓を担当してくれるので、うちのコンサルタントは求職者さんとの面談に集中できるようになりました。マッチング精度が上がって、みんなハッピーです」
                      </p>
                    </div>
                  </div>
                </div>

                {/* 導入で実現した変化 */}
                <div className="mb-8 bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl p-6 text-white text-center">
                  <div className="text-2xl font-bold mb-2">導入で実現した変化</div>
                  <div className="text-3xl font-bold">年間効果：売上+3,600万円 + 生産性2.5倍</div>
                </div>

                {/* 比較表 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">比較表</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-blue-600 text-white">
                          <th className="border border-blue-500 px-4 py-3 text-left">項目</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">導入前</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">導入後</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">改善効果</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-white hover:bg-blue-50 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">取引企業数</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">50社</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">200社</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">4倍増加</td>
                        </tr>
                        <tr className="bg-blue-50 hover:bg-blue-100 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">新規開拓</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">月5社</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">月30社</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">6倍増加</td>
                        </tr>
                        <tr className="bg-white hover:bg-blue-50 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">成約率</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">15%</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">35%</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">2.3倍向上</td>
                        </tr>
                        <tr className="bg-blue-50 hover:bg-blue-100 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">1人売上</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">月100万</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">月250万</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">2.5倍向上</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 具体的な削減効果 */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">具体的な削減効果</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">月間効果</div>
                      <div className="text-2xl font-bold text-blue-600">売上+300万円</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">年間効果</div>
                      <div className="text-2xl font-bold text-blue-600">+3,600万円</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">生産性</div>
                      <div className="text-2xl font-bold text-blue-600">2.5倍向上</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 不動産営業 */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-8 text-white">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-5xl">🏠</div>
                  <div>
                    <h3 className="text-3xl font-bold mb-2">不動産営業</h3>
                    <p className="text-blue-100 text-lg">不動産営業 AI営業の成功事例</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                {/* 企業概要 */}
                <div className="mb-8 bg-blue-50 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="text-2xl">🏢</span>
                    企業概要
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">規模</div>
                      <div className="font-semibold text-gray-900">従業員20名、不動産売買仲介会社</div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">導入理由</div>
                      <div className="font-semibold text-gray-900">反響営業中心で安定せず、能動的な営業体制を構築したい</div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">導入プラン</div>
                      <div className="font-semibold text-blue-600">プロフェッショナル（¥398,000/月）</div>
                    </div>
                  </div>
                </div>

                {/* 導入前の状況 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">導入前の状況 - よくある不動産業界の課題</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">ポータル反響頼みで広告費が高騰</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">反響の質が低下し成約率が悪化</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">営業マンごとの成績差が大きい</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">追客が属人的で漏れが多い</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">土日出勤が多く人材が定着しない</span>
                    </div>
                  </div>
                </div>

                {/* 営業部長の悩み */}
                <div className="mb-8 bg-gray-50 rounded-xl p-6 border-l-4 border-gray-400">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl flex-shrink-0">😰</div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">営業部長の悩み</h4>
                      <p className="text-gray-700 leading-relaxed">
                        「ポータルサイトの広告費が毎月200万円以上かかるのに、成約につながる反響が減ってきています。もっと効率的な営業方法はないものか...」
                      </p>
                    </div>
                  </div>
                </div>

                {/* AIエージェント『ALICE』を導入した結果 */}
                <div className="mb-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-200">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-fudosan&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    AIエージェント『ALICE』を導入した結果
                  </h4>
                  <div className="bg-white rounded-lg p-6 mb-4">
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-100 rounded-full px-4 py-2 text-sm font-semibold text-blue-700 whitespace-nowrap">お客様</div>
                        <div className="bg-gray-100 rounded-2xl rounded-tl-none px-6 py-3 flex-1">
                          <p className="text-gray-800">「マイホームの購入を検討していて...」</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-600 rounded-full px-4 py-2 text-sm font-semibold text-white whitespace-nowrap">ALICE</div>
                        <div className="bg-blue-600 text-white rounded-2xl rounded-tl-none px-6 py-3 flex-1">
                          <p>「マイホームをお探しなんですね。実は今、同じエリアで相場より10%お得な物件が出ています。ご希望の条件をお聞かせいただければ、ぴったりの物件をご紹介できますが...」</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-blue-700 font-semibold flex-wrap">
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 条件ヒアリング</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 物件提案</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 内見設定</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 成約</span>
                  </div>
                </div>

                {/* ALICE（AI営業エージェント）の役割 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-fudosan-2&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    ALICE（AI営業エージェント）の役割
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">購入検討客を24時間発掘</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">希望条件を詳細にヒアリング</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">最適物件をマッチング提案</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">内見から契約までフォロー</span>
                    </div>
                  </div>
                </div>

                {/* AIエージェント『ALICE』導入後の成果 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-fudosan-3&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    AIエージェント『ALICE』導入後の成果
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">📈</div>
                      <h5 className="font-bold text-gray-900 mb-3">1. 成約数の大幅増加</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>月間成約数が6件→18件に</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>成約率が8%→25%に向上</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>客単価も15%アップ</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">💰</div>
                      <h5 className="font-bold text-gray-900 mb-3">2. 広告費の大幅削減</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>ポータル広告費を50%削減</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>費用対効果が3倍に改善</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>自社集客比率が向上</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">⚡</div>
                      <h5 className="font-bold text-gray-900 mb-3">3. 営業効率の改善</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>追客の自動化で漏れゼロ</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>営業マンは商談に集中</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>土日出勤が減少</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 導入後の店長の声 */}
                <div className="mb-8 bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl flex-shrink-0">😊</div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">導入後の店長の声</h4>
                      <p className="text-gray-700 leading-relaxed">
                        「ポータル頼みから脱却できました。ALICEが最初の接点から物件提案までやってくれるので、うちの営業は内見と契約に集中できます。成約数が3倍になって、広告費は半分です」
                      </p>
                    </div>
                  </div>
                </div>

                {/* 導入で実現した変化 */}
                <div className="mb-8 bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl p-6 text-white text-center">
                  <div className="text-2xl font-bold mb-2">導入で実現した変化</div>
                  <div className="text-3xl font-bold">年間効果：仲介手数料+4,800万円 + 広告費1,200万円削減</div>
                </div>

                {/* 比較表 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">比較表</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-blue-600 text-white">
                          <th className="border border-blue-500 px-4 py-3 text-left">項目</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">導入前</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">導入後</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">改善効果</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-white hover:bg-blue-50 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">月間成約</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">6件</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">18件</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">3倍増加</td>
                        </tr>
                        <tr className="bg-blue-50 hover:bg-blue-100 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">成約率</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">8%</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">25%</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">3倍向上</td>
                        </tr>
                        <tr className="bg-white hover:bg-blue-50 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">広告費</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">月200万</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">月100万</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">50%削減</td>
                        </tr>
                        <tr className="bg-blue-50 hover:bg-blue-100 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">客単価</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">3,000万</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">3,450万</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">+15%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 具体的な削減効果 */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">具体的な削減効果</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">月間効果</div>
                      <div className="text-2xl font-bold text-blue-600">手数料+400万円</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">年間効果</div>
                      <div className="text-2xl font-bold text-blue-600">+4,800万円</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">広告費削減</div>
                      <div className="text-2xl font-bold text-blue-600">年間1,200万円</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 広告・マーケティング */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-8 text-white">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-5xl">📢</div>
                  <div>
                    <h3 className="text-3xl font-bold mb-2">広告・マーケティング</h3>
                    <p className="text-blue-100 text-lg">広告・マーケティング AI営業の成功事例</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                {/* 企業概要 */}
                <div className="mb-8 bg-blue-50 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="text-2xl">🏢</span>
                    企業概要
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">規模</div>
                      <div className="font-semibold text-gray-900">従業員35名、デジタルマーケティング会社</div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">導入理由</div>
                      <div className="font-semibold text-gray-900">競合が多く差別化が困難、新規クライアント獲得に苦戦</div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">導入プラン</div>
                      <div className="font-semibold text-blue-600">プロフェッショナル（¥398,000/月）</div>
                    </div>
                  </div>
                </div>

                {/* 導入前の状況 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">導入前の状況 - よくある広告業界の課題</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">競合他社との差別化が困難</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">単価競争に巻き込まれやすい</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">提案力のある営業人材が不足</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">既存クライアント対応で手一杯</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">成果報酬型への移行圧力</span>
                    </div>
                  </div>
                </div>

                {/* 営業部長の悩み */}
                <div className="mb-8 bg-gray-50 rounded-xl p-6 border-l-4 border-gray-400">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl flex-shrink-0">😰</div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">営業部長の悩み</h4>
                      <p className="text-gray-700 leading-relaxed">
                        「どこの代理店も同じようなサービスで、価格競争になってしまう。うちの強みをうまく伝えられる営業がいなくて...」
                      </p>
                    </div>
                  </div>
                </div>

                {/* AIエージェント『ALICE』を導入した結果 */}
                <div className="mb-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-200">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-koukoku&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    AIエージェント『ALICE』を導入した結果
                  </h4>
                  <div className="bg-white rounded-lg p-6 mb-4">
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-100 rounded-full px-4 py-2 text-sm font-semibold text-blue-700 whitespace-nowrap">お客様</div>
                        <div className="bg-gray-100 rounded-2xl rounded-tl-none px-6 py-3 flex-1">
                          <p className="text-gray-800">「Web広告を検討しているのですが...」</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-600 rounded-full px-4 py-2 text-sm font-semibold text-white whitespace-nowrap">ALICE</div>
                        <div className="bg-blue-600 text-white rounded-2xl rounded-tl-none px-6 py-3 flex-1">
                          <p>「Web広告をお考えなんですね。実は今、同業種の企業様でROAS 400%を達成した事例があります。御社の商材と目標をお聞かせいただければ、最適な広告戦略をご提案できますが...」</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-blue-700 font-semibold flex-wrap">
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 課題ヒアリング</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 実績紹介</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 提案アポ設定</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 受注</span>
                  </div>
                </div>

                {/* ALICE（AI営業エージェント）の役割 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-koukoku-2&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    ALICE（AI営業エージェント）の役割
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">広告ニーズのある企業を24時間発掘</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">業界別の成功事例を説明</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">競合との差別化ポイントを訴求</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">提案から受注までフォロー</span>
                    </div>
                  </div>
                </div>

                {/* AIエージェント『ALICE』導入後の成果 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-koukoku-3&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    AIエージェント『ALICE』導入後の成果
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">📈</div>
                      <h5 className="font-bold text-gray-900 mb-3">1. 新規クライアントの増加</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>月間新規が5社→18社に</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>提案機会が3.6倍に増加</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>紹介だけに頼らない体制構築</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">💰</div>
                      <h5 className="font-bold text-gray-900 mb-3">2. 受注単価の向上</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>平均受注単価が35%アップ</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>価格競争からの脱却</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>付加価値提案が浸透</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">⚡</div>
                      <h5 className="font-bold text-gray-900 mb-3">3. 営業効率の改善</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>営業マンは提案に集中</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>勝率が25%→45%に向上</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>1人あたり売上2倍</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 導入後の営業部長の声 */}
                <div className="mb-8 bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl flex-shrink-0">😊</div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">導入後の営業部長の声</h4>
                      <p className="text-gray-700 leading-relaxed">
                        「ALICEが最初のアプローチで当社の強みをしっかり伝えてくれるので、商談の質が上がりました。価格競争に巻き込まれることが減って、利益率も改善しています」
                      </p>
                    </div>
                  </div>
                </div>

                {/* 導入で実現した変化 */}
                <div className="mb-8 bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl p-6 text-white text-center">
                  <div className="text-2xl font-bold mb-2">導入で実現した変化</div>
                  <div className="text-3xl font-bold">年間効果：売上+4,200万円 + 利益率+8ポイント</div>
                </div>

                {/* 比較表 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">比較表</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-blue-600 text-white">
                          <th className="border border-blue-500 px-4 py-3 text-left">項目</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">導入前</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">導入後</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">改善効果</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-white hover:bg-blue-50 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">月間新規</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">5社</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">18社</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">3.6倍増加</td>
                        </tr>
                        <tr className="bg-blue-50 hover:bg-blue-100 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">受注単価</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">月50万</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">月67.5万</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">+35%</td>
                        </tr>
                        <tr className="bg-white hover:bg-blue-50 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">勝率</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">25%</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">45%</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">1.8倍向上</td>
                        </tr>
                        <tr className="bg-blue-50 hover:bg-blue-100 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">営業利益率</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">12%</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">20%</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">+8ポイント</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 具体的な削減効果 */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">具体的な削減効果</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">月間効果</div>
                      <div className="text-2xl font-bold text-blue-600">売上+350万円</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">年間効果</div>
                      <div className="text-2xl font-bold text-blue-600">+4,200万円</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">利益率</div>
                      <div className="text-2xl font-bold text-blue-600">+8ポイント改善</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* コンサルティング */}
            <div id="consulting" className="mb-20 scroll-mt-32 bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-8 text-white">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-5xl">💼</div>
                  <div>
                    <h3 className="text-3xl font-bold mb-2">コンサルティング</h3>
                    <p className="text-blue-100 text-lg">コンサルティング AI営業の成功事例</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                {/* 企業概要 */}
                <div className="mb-8 bg-blue-50 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="text-2xl">🏢</span>
                    企業概要
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">規模</div>
                      <div className="font-semibold text-gray-900">従業員12名、経営コンサルティング会社</div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">導入理由</div>
                      <div className="font-semibold text-gray-900">コンサルタントが営業も兼務しており、本業に集中できない</div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">導入プラン</div>
                      <div className="font-semibold text-blue-600">スタンダード（¥198,000/月）</div>
                    </div>
                  </div>
                </div>

                {/* 導入前の状況 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">導入前の状況 - よくあるコンサル業界の課題</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">コンサルタントが営業を兼務</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">稼働率が低く収益が不安定</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">専門性の訴求が難しい</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">紹介頼みで成長に限界</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">単発案件が多くLTVが低い</span>
                    </div>
                  </div>
                </div>

                {/* 代表の悩み */}
                <div className="mb-8 bg-gray-50 rounded-xl p-6 border-l-4 border-gray-400">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl flex-shrink-0">😰</div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">代表の悩み</h4>
                      <p className="text-gray-700 leading-relaxed">
                        「コンサルタントには本業に集中してほしいのに、営業もやらせないと案件が取れない。でも営業が苦手なメンバーも多くて...」
                      </p>
                    </div>
                  </div>
                </div>

                {/* AIエージェント『ALICE』を導入した結果 */}
                <div className="mb-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-200">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-consul&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    AIエージェント『ALICE』を導入した結果
                  </h4>
                  <div className="bg-white rounded-lg p-6 mb-4">
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-100 rounded-full px-4 py-2 text-sm font-semibold text-blue-700 whitespace-nowrap">お客様</div>
                        <div className="bg-gray-100 rounded-2xl rounded-tl-none px-6 py-3 flex-1">
                          <p className="text-gray-800">「業績改善のコンサルを探していて...」</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-600 rounded-full px-4 py-2 text-sm font-semibold text-white whitespace-nowrap">ALICE</div>
                        <div className="bg-blue-600 text-white rounded-2xl rounded-tl-none px-6 py-3 flex-1">
                          <p>「業績改善をお考えなんですね。実は弊社、製造業様で粗利率を12ポイント改善した実績があります。御社の課題をお聞かせいただければ、最適なアプローチをご提案できますが...」</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-blue-700 font-semibold flex-wrap">
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 課題ヒアリング</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 実績紹介</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 診断アポ設定</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 契約</span>
                  </div>
                </div>

                {/* ALICE（AI営業エージェント）の役割 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-consul-2&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    ALICE（AI営業エージェント）の役割
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">経営課題を持つ企業を24時間発掘</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">専門性・実績を分かりやすく説明</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">無料診断・セミナーへ誘導</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">初回面談から契約までフォロー</span>
                    </div>
                  </div>
                </div>

                {/* AIエージェント『ALICE』導入後の成果 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-consul-3&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    AIエージェント『ALICE』導入後の成果
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">📈</div>
                      <h5 className="font-bold text-gray-900 mb-3">1. 案件数の安定化</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>月間新規案件が2件→8件に</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>コンサルタント稼働率が60%→90%に</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>紹介以外からの案件獲得</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">💰</div>
                      <h5 className="font-bold text-gray-900 mb-3">2. コンサルタントの生産性向上</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>営業時間ゼロでコンサルに集中</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>顧客満足度が向上</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>リピート率が上昇</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">⚡</div>
                      <h5 className="font-bold text-gray-900 mb-3">3. 収益の改善</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>売上が2.5倍に</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>単発→継続契約への移行増加</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>利益率20%向上</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 導入後の代表の声 */}
                <div className="mb-8 bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl flex-shrink-0">😊</div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">導入後の代表の声</h4>
                      <p className="text-gray-700 leading-relaxed">
                        「営業から完全に解放されました。ALICEが当社の実績と専門性をきちんと伝えてくれるので、質の高い案件が来るようになりました。コンサルタントが本業に集中できて、顧客満足度も上がっています」
                      </p>
                    </div>
                  </div>
                </div>

                {/* 導入で実現した変化 */}
                <div className="mb-8 bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl p-6 text-white text-center">
                  <div className="text-2xl font-bold mb-2">導入で実現した変化</div>
                  <div className="text-3xl font-bold">年間効果：売上+3,000万円 + 稼働率90%達成</div>
                </div>

                {/* 比較表 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">比較表</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-blue-600 text-white">
                          <th className="border border-blue-500 px-4 py-3 text-left">項目</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">導入前</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">導入後</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">改善効果</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-white hover:bg-blue-50 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">月間新規</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">2件</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">8件</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">4倍増加</td>
                        </tr>
                        <tr className="bg-blue-50 hover:bg-blue-100 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">稼働率</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">60%</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">90%</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">+30ポイント</td>
                        </tr>
                        <tr className="bg-white hover:bg-blue-50 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">継続契約率</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">30%</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">65%</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">2.2倍向上</td>
                        </tr>
                        <tr className="bg-blue-50 hover:bg-blue-100 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">年間売上</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">4,000万</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">7,000万</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">+75%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 具体的な削減効果 */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">具体的な削減効果</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">月間効果</div>
                      <div className="text-2xl font-bold text-blue-600">売上+250万円</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">年間効果</div>
                      <div className="text-2xl font-bold text-blue-600">+3,000万円</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">稼働率</div>
                      <div className="text-2xl font-bold text-blue-600">60%→90%</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 士業 */}
            <div id="professional" className="mb-20 scroll-mt-32 bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-8 text-white">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-5xl">⚖</div>
                  <div>
                    <h3 className="text-3xl font-bold mb-2">士業</h3>
                    <p className="text-blue-100 text-lg">士業 AI営業の成功事例</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                {/* 企業概要 */}
                <div className="mb-8 bg-blue-50 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="text-2xl">🏢</span>
                    企業概要
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">規模</div>
                      <div className="font-semibold text-gray-900">従業員8名、税理士法人</div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">導入理由</div>
                      <div className="font-semibold text-gray-900">紹介だけでは顧問先が増えず、Webからの集客も苦戦</div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">導入プラン</div>
                      <div className="font-semibold text-blue-600">ベーシック（¥98,000/月）</div>
                    </div>
                  </div>
                </div>

                {/* 導入前の状況 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">導入前の状況 - よくある士業の課題</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">紹介頼みで成長に限界</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">営業活動のノウハウがない</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">価格競争に巻き込まれやすい</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">専門性の訴求が難しい</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">繁忙期は営業どころではない</span>
                    </div>
                  </div>
                </div>

                {/* 所長の悩み */}
                <div className="mb-8 bg-gray-50 rounded-xl p-6 border-l-4 border-gray-400">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl flex-shrink-0">😰</div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">所長の悩み</h4>
                      <p className="text-gray-700 leading-relaxed">
                        「税理士は営業が苦手な人が多い。紹介を待つしかないのですが、それだと成長に限界がある。Web広告も試したけど、うまくいかなくて...」
                      </p>
                    </div>
                  </div>
                </div>

                {/* AIエージェント『ALICE』を導入した結果 */}
                <div className="mb-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-200">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-shigyo&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    AIエージェント『ALICE』を導入した結果
                  </h4>
                  <div className="bg-white rounded-lg p-6 mb-4">
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-100 rounded-full px-4 py-2 text-sm font-semibold text-blue-700 whitespace-nowrap">お客様</div>
                        <div className="bg-gray-100 rounded-2xl rounded-tl-none px-6 py-3 flex-1">
                          <p className="text-gray-800">「会社設立に伴い税理士を探していて...」</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-600 rounded-full px-4 py-2 text-sm font-semibold text-white whitespace-nowrap">ALICE</div>
                        <div className="bg-blue-600 text-white rounded-2xl rounded-tl-none px-6 py-3 flex-1">
                          <p>「会社設立おめでとうございます。創業期は資金繰りと節税対策が重要ですよね。実は弊所、創業支援に特化していて、初年度から黒字化を実現したクライアント様が多数いらっしゃいます...」</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-blue-700 font-semibold flex-wrap">
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ ニーズヒアリング</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 強み説明</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 無料相談設定</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 顧問契約</span>
                  </div>
                </div>

                {/* ALICE（AI営業エージェント）の役割 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-shigyo-2&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    ALICE（AI営業エージェント）の役割
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">税務ニーズのある企業を24時間発掘</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">専門分野・実績を分かりやすく説明</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">無料相談へ誘導</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">相談から顧問契約までフォロー</span>
                    </div>
                  </div>
                </div>

                {/* AIエージェント『ALICE』導入後の成果 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-shigyo-3&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    AIエージェント『ALICE』導入後の成果
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">📈</div>
                      <h5 className="font-bold text-gray-900 mb-3">1. 顧問先の増加</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>月間新規が1件→5件に</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>紹介以外からの契約が60%に</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>顧問先100件を突破</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">💰</div>
                      <h5 className="font-bold text-gray-900 mb-3">2. 客単価の向上</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>平均顧問料が25%アップ</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>価格ではなく価値で選ばれる</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>付随サービスの受注増加</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">⚡</div>
                      <h5 className="font-bold text-gray-900 mb-3">3. 業務効率の改善</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>営業活動ゼロで本業に集中</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>繁忙期でも新規獲得継続</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>所員の残業削減</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 導入後の所長の声 */}
                <div className="mb-8 bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl flex-shrink-0">😊</div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">導入後の所長の声</h4>
                      <p className="text-gray-700 leading-relaxed">
                        「営業なんてやったことなかったのに、ALICEのおかげで毎月コンスタントに新規のお問い合わせが来るようになりました。しかも、当所の専門性を理解した上で相談に来てくれるので、成約率も高いです」
                      </p>
                    </div>
                  </div>
                </div>

                {/* 導入で実現した変化 */}
                <div className="mb-8 bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl p-6 text-white text-center">
                  <div className="text-2xl font-bold mb-2">導入で実現した変化</div>
                  <div className="text-3xl font-bold">年間効果：顧問料収入+1,200万円</div>
                </div>

                {/* 比較表 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">比較表</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-blue-600 text-white">
                          <th className="border border-blue-500 px-4 py-3 text-left">項目</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">導入前</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">導入後</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">改善効果</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-white hover:bg-blue-50 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">月間新規</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">1件</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">5件</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">5倍増加</td>
                        </tr>
                        <tr className="bg-blue-50 hover:bg-blue-100 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">平均顧問料</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">月4万</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">月5万</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">+25%</td>
                        </tr>
                        <tr className="bg-white hover:bg-blue-50 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">紹介以外比率</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">10%</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">60%</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">6倍向上</td>
                        </tr>
                        <tr className="bg-blue-50 hover:bg-blue-100 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">顧問先数</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">60件</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">100件</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">+67%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 具体的な削減効果 */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">具体的な削減効果</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">月間効果</div>
                      <div className="text-2xl font-bold text-blue-600">顧問料+100万円</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">年間効果</div>
                      <div className="text-2xl font-bold text-blue-600">+1,200万円</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">営業工数</div>
                      <div className="text-2xl font-bold text-blue-600">ゼロ</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 通信・回線 */}
            <div id="telecom" className="mb-20 scroll-mt-32 bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-8 text-white">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-5xl">📞</div>
                  <div>
                    <h3 className="text-3xl font-bold mb-2">通信・回線</h3>
                    <p className="text-blue-100 text-lg">通信・回線 AI営業の成功事例</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                {/* 企業概要 */}
                <div className="mb-8 bg-blue-50 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="text-2xl">🏢</span>
                    企業概要
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">規模</div>
                      <div className="font-semibold text-gray-900">従業員40名、通信回線代理店</div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">導入理由</div>
                      <div className="font-semibold text-gray-900">テレアポ中心の営業スタイルに限界、人件費高騰で利益率低下</div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">導入プラン</div>
                      <div className="font-semibold text-blue-600">エンタープライズ（¥798,000/月）</div>
                    </div>
                  </div>
                </div>

                {/* 導入前の状況 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">導入前の状況 - よくある通信業界の課題</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">テレアポの効率が年々低下</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">オペレーターの採用・定着が困難</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">人件費が高騰し利益率が悪化</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">競合との価格競争が激化</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">解約率が高くストック収入が安定しない</span>
                    </div>
                  </div>
                </div>

                {/* 営業部長の悩み */}
                <div className="mb-8 bg-gray-50 rounded-xl p-6 border-l-4 border-gray-400">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl flex-shrink-0">😰</div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">営業部長の悩み</h4>
                      <p className="text-gray-700 leading-relaxed">
                        「テレアポの接続率がどんどん下がっています。オペレーターを増やしても成果が比例しない。人件費だけが膨らんで、利益が出なくなってきました...」
                      </p>
                    </div>
                  </div>
                </div>

                {/* AIエージェント『ALICE』を導入した結果 */}
                <div className="mb-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-200">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-telecom&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    AIエージェント『ALICE』を導入した結果
                  </h4>
                  <div className="bg-white rounded-lg p-6 mb-4">
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-100 rounded-full px-4 py-2 text-sm font-semibold text-blue-700 whitespace-nowrap">お客様</div>
                        <div className="bg-gray-100 rounded-2xl rounded-tl-none px-6 py-3 flex-1">
                          <p className="text-gray-800">「オフィスの回線を見直したいのですが...」</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-600 rounded-full px-4 py-2 text-sm font-semibold text-white whitespace-nowrap">ALICE</div>
                        <div className="bg-blue-600 text-white rounded-2xl rounded-tl-none px-6 py-3 flex-1">
                          <p>「回線の見直しですね。実は今、多くの企業様が通信費を平均30%削減されています。御社の利用状況をお聞かせいただければ、最適なプランをご提案できますが...」</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-blue-700 font-semibold flex-wrap">
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 現状ヒアリング</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ コスト削減提案</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 見積アポ設定</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 契約</span>
                  </div>
                </div>

                {/* ALICE（AI営業エージェント）の役割 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-telecom-2&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    ALICE（AI営業エージェント）の役割
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">回線見直しニーズを24時間発掘</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">コスト削減効果を具体的に説明</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">競合との違いを明確に訴求</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">見積から開通までフォロー</span>
                    </div>
                  </div>
                </div>

                {/* AIエージェント『ALICE』導入後の成果 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-telecom-3&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    AIエージェント『ALICE』導入後の成果
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">📈</div>
                      <h5 className="font-bold text-gray-900 mb-3">1. 営業効率の劇的改善</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span className="text-gray-700">有効商談数が3倍に</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span className="text-gray-700">オペレーター20名→5名に削減</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span className="text-gray-700">1契約あたりコスト75%削減</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">💰</div>
                      <h5 className="font-bold text-gray-900 mb-3">2. 契約数・売上の増加</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span className="text-gray-700">月間新規契約が150件→300件に</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span className="text-gray-700">売上が2倍に</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span className="text-gray-700">解約率が15%→5%に改善</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">⚡</div>
                      <h5 className="font-bold text-gray-900 mb-3">3. 利益率の改善</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span className="text-gray-700">営業利益率が5%→22%に</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span className="text-gray-700">人件費年間6,000万円削減</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span className="text-gray-700">投資回収1ヶ月</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 導入後の営業部長の声 */}
                <div className="mb-8 bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl flex-shrink-0">😊</div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">導入後の営業部長の声</h4>
                      <p className="text-gray-700 leading-relaxed">
                        「テレアポチームを大幅に縮小しましたが、契約数は2倍になりました。ALICEは疲れないし、教育もいらない。人件費が激減して、利益率が劇的に改善しています」
                      </p>
                    </div>
                  </div>
                </div>

                {/* 導入で実現した変化 */}
                <div className="mb-8 bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl p-6 text-white text-center">
                  <div className="text-2xl font-bold mb-2">導入で実現した変化</div>
                  <div className="text-3xl font-bold">年間効果：人件費6,000万円削減 + 売上2倍</div>
                </div>

                {/* 比較表 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">比較表</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-blue-600 text-white">
                          <th className="border border-blue-500 px-4 py-3 text-left">項目</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">導入前</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">導入後</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">改善効果</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-white hover:bg-blue-50 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">月間新規契約</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">150件</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">300件</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">2倍増加</td>
                        </tr>
                        <tr className="bg-blue-50 hover:bg-blue-100 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">オペレーター</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">20名</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">5名</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">75%削減</td>
                        </tr>
                        <tr className="bg-white hover:bg-blue-50 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">解約率</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">15%</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">5%</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">1/3に改善</td>
                        </tr>
                        <tr className="bg-blue-50 hover:bg-blue-100 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">営業利益率</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">5%</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">22%</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">+17ポイント</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 具体的な削減効果 */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">具体的な削減効果</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">月間効果</div>
                      <div className="text-2xl font-bold text-blue-600">人件費500万円削減</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">年間効果</div>
                      <div className="text-2xl font-bold text-blue-600">6,000万円削減</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">売上</div>
                      <div className="text-2xl font-bold text-blue-600">2倍</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* オフィスサービス */}
            <div id="office-service" className="mb-20 scroll-mt-32 bg-white rounded-2xl shadow-lg overflow-hidden border border-gray-100 hover:shadow-xl transition-all duration-300">
              {/* Header */}
              <div className="bg-gradient-to-r from-blue-600 to-blue-500 p-8 text-white">
                <div className="flex items-center gap-4 mb-4">
                  <div className="text-5xl">🏢</div>
                  <div>
                    <h3 className="text-3xl font-bold mb-2">オフィスサービス</h3>
                    <p className="text-blue-100 text-lg">オフィスサービス AI営業の成功事例</p>
                  </div>
                </div>
              </div>

              {/* Content */}
              <div className="p-8">
                {/* 企業概要 */}
                <div className="mb-8 bg-blue-50 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <span className="text-2xl">🏢</span>
                    企業概要
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">規模</div>
                      <div className="font-semibold text-gray-900">従業員18名、オフィス機器販売・リース会社</div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">導入理由</div>
                      <div className="font-semibold text-gray-900">既存顧客の深耕に追われ、新規開拓が後手に回っている</div>
                    </div>
                    <div className="bg-white rounded-lg p-4">
                      <div className="text-sm text-gray-600 mb-1">導入プラン</div>
                      <div className="font-semibold text-blue-600">スタンダード（¥198,000/月）</div>
                    </div>
                  </div>
                </div>

                {/* 導入前の状況 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">導入前の状況 - よくあるオフィスサービス業界の課題</h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">既存顧客対応で新規が後手</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">複合機など主力商品の市場が縮小</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">競合との差別化が困難</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">営業マンの高齢化が進行</span>
                    </div>
                    <div className="flex items-start gap-3 bg-red-50 rounded-lg p-4">
                      <span className="text-red-500 text-xl flex-shrink-0">❌</span>
                      <span className="text-gray-700">単価下落で利益率が悪化</span>
                    </div>
                  </div>
                </div>

                {/* 営業部長の悩み */}
                <div className="mb-8 bg-gray-50 rounded-xl p-6 border-l-4 border-gray-400">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl flex-shrink-0">😰</div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">営業部長の悩み</h4>
                      <p className="text-gray-700 leading-relaxed">
                        「既存のお客様を回るだけで精一杯。新規開拓をしたいけど、ベテラン営業マンも高齢化してきて、若手も育たない。このままでは先細りです...」
                      </p>
                    </div>
                  </div>
                </div>

                {/* AIエージェント『ALICE』を導入した結果 */}
                <div className="mb-8 bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 border-2 border-blue-200">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-office&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    AIエージェント『ALICE』を導入した結果
                  </h4>
                  <div className="bg-white rounded-lg p-6 mb-4">
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-100 rounded-full px-4 py-2 text-sm font-semibold text-blue-700 whitespace-nowrap">お客様</div>
                        <div className="bg-gray-100 rounded-2xl rounded-tl-none px-6 py-3 flex-1">
                          <p className="text-gray-800">「オフィスの複合機を入れ替えたいのですが...」</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="bg-blue-600 rounded-full px-4 py-2 text-sm font-semibold text-white whitespace-nowrap">ALICE</div>
                        <div className="bg-blue-600 text-white rounded-2xl rounded-tl-none px-6 py-3 flex-1">
                          <p>「複合機の入れ替えですね。実は今、クラウド連携型の最新機種で、印刷コストを40%削減した企業様が増えています。御社の利用状況をお聞かせいただければ、最適なプランをご提案できますが...」</p>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 text-blue-700 font-semibold flex-wrap">
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 現状ヒアリング</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ コスト削減提案</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ デモ設定</span>
                    <span className="bg-white rounded-full px-4 py-2 text-sm">→ 契約</span>
                  </div>
                </div>

                {/* ALICE（AI営業エージェント）の役割 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-office-2&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    ALICE（AI営業エージェント）の役割
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">オフィス機器ニーズを24時間発掘</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">コスト削減・業務効率化を提案</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">付加価値サービスをアップセル</span>
                    </div>
                    <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                      <span className="text-blue-600 text-xl flex-shrink-0">✅</span>
                      <span className="text-gray-700">デモから契約までフォロー</span>
                    </div>
                  </div>
                </div>

                {/* AIエージェント『ALICE』導入後の成果 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
                    <img src="https://readdy.ai/api/search-image?query=modern%20minimalist%20AI%20technology%20logo%20design%20with%20letter%20A%20in%20blue%20gradient%20simple%20clean%20professional%20tech%20style%20flat%20design%20white%20background%20corporate%20branding&width=32&height=32&seq=alice-logo-cases-office-3&orientation=squarish" alt="ALICE" className="w-8 h-8" />
                    AIエージェント『ALICE』導入後の成果
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">📈</div>
                      <h5 className="font-bold text-gray-900 mb-3">1. 新規開拓の復活</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>月間新規が3件→15件に</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>既存深耕との両立が実現</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>若手に頼らない営業体制</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">💰</div>
                      <h5 className="font-bold text-gray-900 mb-3">2. 客単価の向上</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>平均契約単価が40%アップ</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>付加価値サービスの受注増</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>クラウドサービス比率向上</span>
                        </div>
                      </div>
                    </div>
                    <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                      <div className="text-3xl mb-3">⚡</div>
                      <h5 className="font-bold text-gray-900 mb-3">3. 営業効率の改善</h5>
                      <div className="space-y-2 text-sm text-gray-700">
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>ベテラン営業は既存に集中</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>新規はALICEが担当</span>
                        </div>
                        <div className="flex items-start gap-2">
                          <span className="text-blue-600">✓</span>
                          <span>全体売上が1.8倍に</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 導入後の社長の声 */}
                <div className="mb-8 bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
                  <div className="flex items-start gap-4">
                    <div className="text-4xl flex-shrink-0">😊</div>
                    <div>
                      <h4 className="text-lg font-bold text-gray-900 mb-2">導入後の社長の声</h4>
                      <p className="text-gray-700 leading-relaxed">
                        「新規開拓をALICEに任せることで、営業の役割分担ができました。ベテランは既存顧客の深耕、新規の初期対応はALICE。おかげで両方の数字が伸びています」
                      </p>
                    </div>
                  </div>
                </div>

                {/* 導入で実現した変化 */}
                <div className="mb-8 bg-gradient-to-r from-blue-600 to-blue-500 rounded-xl p-6 text-white text-center">
                  <div className="text-2xl font-bold mb-2">導入で実現した変化</div>
                  <div className="text-3xl font-bold">年間効果：売上+2,400万円 + 営業体制の最適化</div>
                </div>

                {/* 比較表 */}
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">比較表</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full border-collapse">
                      <thead>
                        <tr className="bg-blue-600 text-white">
                          <th className="border border-blue-500 px-4 py-3 text-left">項目</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">導入前</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">導入後</th>
                          <th className="border border-blue-500 px-4 py-3 text-center">改善効果</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="bg-white hover:bg-blue-50 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">月間新規</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">3件</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">15件</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">5倍増加</td>
                        </tr>
                        <tr className="bg-blue-50 hover:bg-blue-100 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">平均契約単価</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">月5万</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">月7万</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">+40%</td>
                        </tr>
                        <tr className="bg-white hover:bg-blue-50 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">クラウド比率</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">10%</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">35%</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">3.5倍向上</td>
                        </tr>
                        <tr className="bg-blue-50 hover:bg-blue-100 transition-colors">
                          <td className="border border-gray-300 px-4 py-3 font-semibold">全体売上</td>
                          <td className="border border-gray-300 px-4 py-3 text-center">1億</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-semibold text-blue-600">1.8億</td>
                          <td className="border border-gray-300 px-4 py-3 text-center font-bold text-blue-600">+80%</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* 具体的な削減効果 */}
                <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6">
                  <h4 className="text-xl font-bold text-gray-900 mb-4">具体的な削減効果</h4>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">月間効果</div>
                      <div className="text-2xl font-bold text-blue-600">売上+200万円</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">年間効果</div>
                      <div className="text-2xl font-bold text-blue-600">+2,400万円</div>
                    </div>
                    <div className="bg-white rounded-lg p-4 text-center">
                      <div className="text-sm text-gray-600 mb-1">新規件数</div>
                      <div className="text-2xl font-bold text-blue-600">5倍</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Final CTA Section - 導入事例ページ用 */}
            <section className="relative py-20 overflow-hidden rounded-2xl mx-4 sm:mx-6">
              {/* Background Image with Overlay */}
              <div className="absolute inset-0 rounded-2xl overflow-hidden">
                <img 
                  src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/a2f753bfe66f42abfaab86cada7843ea.png" 
                  alt="ALICE Background" 
                  className="w-full h-full object-cover opacity-20"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-blue-600/80 via-blue-600/70 to-blue-600/80"></div>
              </div>

              {/* Content */}
              <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
                <h2 className="text-4xl font-bold mb-8">今すぐ営業を自動化する</h2>
                
                <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                  <Link to="/alice/signup">
                    <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap shadow-lg">
                      3分でAI営業を始める
                    </button>
                  </Link>
                  <button 
                    onClick={() => setIsSimulatorModalOpen(true)}
                    className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap shadow-lg"
                  >
                    削減効果シミュレーター
                  </button>
                </div>

                <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                  <button 
                    onClick={() => setActiveSection('cases')}
                    className="px-6 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-full hover:bg-white hover:text-blue-600 transition-all cursor-pointer whitespace-nowrap"
                  >
                    導入事例をもっと見る
                  </button>
                </div>

                <p className="text-lg">
                  お電話でのご相談: <a href="tel:03-3333-5555" className="font-bold underline hover:text-gray-200">03-3333-5555</a><br />
                  <span className="text-sm opacity-90">（SOPHIAが対応いたします）</span>
                </p>
              </div>
            </section>
          </div>
        </section>
      )}

      {/* Modals */}
      <VoiceModal 
        isOpen={isVoiceModalOpen}
        onClose={() => setIsVoiceModalOpen(false)}
      />
      
      <SimulatorModal 
        isOpen={isSimulatorModalOpen}
        onClose={() => setIsSimulatorModalOpen(false)}
      />

      <Footer />
    </div>
  );
}
