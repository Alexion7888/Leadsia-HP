import { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Footer from '../home/components/Footer';

export default function SophiaPage() {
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
  const [showSimulator, setShowSimulator] = useState(false);
  const [showVoiceDemo, setShowVoiceDemo] = useState(false);
  const [simulatorStep, setSimulatorStep] = useState(1);
  const [simulatorData, setSimulatorData] = useState({ cost: '', services: [] as string[], employees: '' });
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(null);
  const casesCanvasRef = useRef<HTMLCanvasElement>(null);
  const pricingCanvasRef = useRef<HTMLCanvasElement>(null);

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
    if (simulatorData.services.includes('lydia')) leadsiaBaseCost += 14.98;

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
        this.y = Math.random() * canvas.height; // 初期配置を画面全体に変更
        this.size = Math.random() * 30 + 20; // 20-50px
        this.speed = Math.random() * 0.5 + 0.3; // 0.3-0.8
        this.rotation = Math.random() * Math.PI * 2;
        this.rotationSpeed = (Math.random() - 0.5) * 0.03; // Slow rotation
        this.opacity = Math.random() * 0.3 + 0.4; // 0.4-0.7
      }

      update() {
        this.y += this.speed;
        this.rotation += this.rotationSpeed;

        // Reset when coin goes off screen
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

        // 3D effect - calculate perspective
        const perspective = Math.abs(Math.sin(this.rotation));
        const width = this.size * perspective;
        const height = this.size;

        // Draw coin shadow
        ctx.fillStyle = 'rgba(0, 0, 0, 0.1)';
        ctx.beginPath();
        ctx.ellipse(2, 2, width / 2, height / 2, 0, 0, Math.PI * 2);
        ctx.fill();

        // Draw coin body with gradient
        const gradient = ctx.createRadialGradient(0, -height / 4, 0, 0, 0, height / 2);
        gradient.addColorStop(0, '#FFD700'); // Gold
        gradient.addColorStop(0.5, '#FFA500'); // Orange gold
        gradient.addColorStop(1, '#B8860B'); // Dark gold

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.ellipse(0, 0, width / 2, height / 2, 0, 0, Math.PI * 2);
        ctx.fill();

        // Draw coin border
        ctx.strokeStyle = '#B8860B';
        ctx.lineWidth = 2;
        ctx.stroke();

        // Draw yen symbol (¥) when coin is facing forward
        if (perspective > 0.3) {
          ctx.fillStyle = '#B8860B';
          ctx.font = `bold ${this.size * 0.5}px Arial`;
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText('¥', 0, 0);
        }

        // Add shine effect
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

    // Create coins (6-8 coins)
    const coinCount = Math.floor(Math.random() * 3) + 6;
    const coins: Coin[] = [];
    for (let i = 0; i < coinCount; i++) {
      coins.push(new Coin());
    }

    // Animation loop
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
              <Link to="/sophia" className="text-sm font-bold text-blue-600 hover:text-blue-700 transition-colors cursor-pointer whitespace-nowrap flex flex-col items-center">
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
              <Link to="/sophia" className="block text-sm font-bold text-blue-600 py-2" onClick={() => setIsMobileMenuOpen(false)}>
                SOPHIA - AI受付エージェント
              </Link>
              <Link to="/alice" className="block text-sm font-bold text-gray-800 hover:text-blue-600 py-2" onClick={() => setIsMobileMenuOpen(false)}>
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
                onClick={() => setActiveSection('pricing')}
                className={`text-sm font-bold transition-colors cursor-pointer whitespace-nowrap pb-2 border-b-2 ${
                  activeSection === 'pricing' 
                    ? 'text-blue-600 border-blue-600' 
                    : 'text-gray-600 border-transparent hover:text-blue-600'
                }`}
              >
                料金プラン
              </button>
              <button
                onClick={() => setActiveSection('cases')}
                className={`text-sm font-bold transition-colors cursor-pointer whitespace-nowrap pb-2 border-b-2 ${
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
                src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/a5e25a2eb57dbaba0c1f9d86cbd9cb0f.png" 
                alt="Background" 
                className="w-full h-full object-cover object-center"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/50 to-white/70"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 text-center py-4 px-4">
              <h1 className="sr-only">SOPHIA</h1>
              <div className="flex justify-center mb-4">
                <img 
                  src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/6092ba823860aaeab34e124d77b9a2b3.png" 
                  alt="SOPHIA" 
                  className="h-32 w-auto drop-shadow-lg"
                />
              </div>
              <p className="text-2xl text-gray-900 font-bold mb-4">
                24時間365日対応のAI受付エージェント
              </p>
              <p className="text-xl text-gray-900 font-bold mb-2">
                ゼロタッチ運用で月額¥79,800から
              </p>
              <p className="text-lg text-blue-600 font-bold mb-8">
                セットアップ：わずか3分
              </p>
              
              <div className="max-w-4xl mx-auto mb-8">
                <p className="text-xl text-gray-900 font-bold leading-relaxed mb-6">
                  最新セールステックSaaSテクノロジー<br />
                  「音声AIインテリジェンス」搭載
                </p>
                <p className="text-lg text-gray-900 font-bold leading-relaxed mb-4">
                  あなたの会社専用のAI受付を3分で自動構築<br />
                  20ヶ国語対応でインバウンドにも完全対応
                </p>
                <p className="text-lg text-gray-900 font-bold leading-relaxed">
                  使えば使うほど賢くなる、<br />
                  世界にひとつ、あなただけのAI受付エージェント
                </p>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4 mb-16">
            <Link to="/sophia/signup">
              <button className="px-8 py-4 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all hover:-translate-y-1 cursor-pointer whitespace-nowrap shadow-lg">
                3分でAI受付を始める
              </button>
            </Link>
          </div>

          {/* Key Benefits */}
          <div className="bg-white rounded-2xl shadow-xl p-8 mb-12 border border-gray-100">
            <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
              SOPHIAが実現する新しい受付体験
            </h2>
            <div className="grid md:grid-cols-4 gap-6">
              <div className="text-center bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-100">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <i className="ri-customer-service-2-fill text-white text-3xl"></i>
                </div>
                <p className="text-gray-900 font-bold text-base leading-relaxed">
                  お客様の期待を超える、温かく丁寧な電話対応を実現
                </p>
              </div>
              <div className="text-center bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-100">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <i className="ri-24-hours-fill text-white text-3xl"></i>
                </div>
                <p className="text-gray-900 font-bold text-base leading-relaxed">
                  取りこぼしゼロ - 深夜も休日も、すべての商機を確実にキャッチ
                </p>
              </div>
              <div className="text-center bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-100">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <i className="ri-line-chart-fill text-white text-3xl"></i>
                </div>
                <p className="text-gray-900 font-bold text-base leading-relaxed">
                  投資回収わずか16日、年間削減効果は平均800万円以上
                </p>
              </div>
              <div className="text-center bg-gradient-to-br from-blue-50 to-white p-6 rounded-xl border-2 border-blue-100">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-600 to-blue-700 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
                  <i className="ri-global-fill text-white text-3xl"></i>
                </div>
                <p className="text-gray-900 font-bold text-base leading-relaxed">
                  20ヶ国語対応でインバウンド業界にも完全対応
                </p>
              </div>
            </div>
          </div>

          {/* Voice Demo CTA */}
          <div className="relative bg-blue-600 rounded-2xl p-8 text-center text-white mb-12 overflow-hidden">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
              <img 
                src="https://readdy.ai/api/search-image?query=professional%20female%20customer%20service%20representative%20wearing%20headset%20in%20modern%20call%20center%20office%2C%20business%20professional%2C%20confident%20smile%2C%20technology%20background%2C%20high%20quality%20corporate%20photography&width=1200&height=400&seq=sophia-voice-demo-bg&orientation=landscape" 
                alt="Customer Service" 
                className="w-full h-full object-cover opacity-30"
              />
              <div className="absolute inset-0 bg-blue-600/70"></div>
            </div>
            
            {/* Content */}
            <div className="relative z-10">
              <div className="text-4xl mb-4">🎙️</div>
              <h3 className="text-2xl font-bold mb-4">今すぐSOPHIAの受付対応を聞いてみる</h3>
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
          {/* Why SOPHIA Section */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-4xl font-bold text-center text-gray-900 mb-12">
                なぜ今、AI音声インテリジェンスが必要なのか？
              </h2>
              <div className="max-w-4xl mx-auto">
                <p className="text-lg text-gray-700 leading-relaxed mb-8">
                  日本では長年に渡る深刻な人材不足により、優秀な受付スタッフの採用は困難です。またBPOに毎月高額な費用を払ってもイマイチ成果が見えない…など経営の悩みは尽きません。
                </p>
                <p className="text-lg text-gray-700 leading-relaxed">
                  そこで誕生したのが、最新のセールステックSaaSを活用した、AIインテリジェンス『SOPHIA』です。従来のAI電話システムとは一線を画す、「人間と間違うような音声クオリティ」「人間を超える対応力」「24時間働き続ける持久力」など、受付や接客業務に求められる全てを一つにまとめた次世代のAIエージェントです。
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
                      <i className="ri-checkbox-circle-fill text-blue-600 text-xl mt-1"></i>
                      <span className="text-gray-700">BPOに月30万円以上支払っている</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <i className="ri-checkbox-circle-fill text-blue-600 text-xl mt-1"></i>
                      <span className="text-gray-700">受付スタッフを2名以上雇用している</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <i className="ri-checkbox-circle-fill text-blue-600 text-xl mt-1"></i>
                      <span className="text-gray-700">夜間・休日の電話対応ができていない</span>
                    </li>
                    <li className="flex items-start gap-3">
                      <i className="ri-checkbox-circle-fill text-blue-600 text-xl mt-1"></i>
                      <span className="text-gray-700">電話取りこぼしによる機会損失が発生している</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-gray-50 rounded-2xl p-8 shadow-lg border border-gray-200">
                  <h3 className="text-xl font-bold text-gray-900 mb-6">導入企業の共通点</h3>
                  <ul className="space-y-4">
                    <li className="flex items-start gap-3">
                      <i className="ri-building-fill text-blue-600 text-xl mt-1"></i>
                      <div>
                        <p className="font-semibold text-gray-900">現在の受付コスト</p>
                        <p className="text-gray-700">月30〜100万円</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <i className="ri-team-fill text-blue-600 text-xl mt-1"></i>
                      <div>
                        <p className="font-semibold text-gray-900">従業員数</p>
                        <p className="text-gray-700">5〜50名</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <i className="ri-store-fill text-blue-600 text-xl mt-1"></i>
                      <div>
                        <p className="font-semibold text-gray-900">業界</p>
                        <p className="text-gray-700">医療、美容、サービス業、不動産、フィットネスなど</p>
                      </div>
                    </li>
                    <li className="flex items-start gap-3">
                      <i className="ri-question-fill text-blue-600 text-xl mt-1"></i>
                      <div>
                        <p className="font-semibold text-gray-900">悩み</p>
                        <p className="text-gray-700">受付コストは削減したいが、顧客満足度は落としたくない</p>
                      </div>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="text-center">
                <p className="text-xl font-bold text-gray-900">
                  Leadsiaの音声AIインテリジェンス搭載のAIエージェントが、これらの課題をすべて解決します。
                </p>
              </div>
            </div>
          </section>

          {/* Industries */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
                対応業界（20業界以上）
              </h2>
              <p className="text-center text-gray-600 mb-12">
                どんな業界でも3分で最適化されたAIエージェントを構築します
              </p>

              <div className="mb-12">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 text-center">主要導入業界</h3>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6 max-w-5xl mx-auto">
                  {[
                    { icon: '🦷', name: '歯科医院' },
                    { icon: '💅', name: '美容サロン' },
                    { icon: '🏥', name: '一般医療機関' },
                    { icon: '🐕', name: '動物病院' },
                    { icon: '🏨', name: '宿泊・観光' },
                    { icon: '💄', name: 'エステ・スパ' },
                    { icon: '🍜', name: '飲食店' },
                    { icon: '💪', name: 'フィットネスクラブ' }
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
                    { icon: '🏠', name: '不動産' },
                    { icon: '💼', name: '士業' },
                    { icon: '🤲', name: 'マッサージ' },
                    { icon: '🛍️', name: '小売' },
                    { icon: '🚕', name: '交通' },
                    { icon: '📚', name: '教育' },
                    { icon: '👶', name: '保育' },
                    { icon: '🔧', name: '修理' },
                    { icon: '💊', name: '薬局' },
                    { icon: '📊', name: 'コンサル' },
                    { icon: '⚖️', name: '法律' },
                    { icon: '🏢', name: 'その他サービス業' }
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

          {/* Main Features */}
          <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
                SOPHIA主要機能
              </h2>
              <p className="text-center text-gray-600 mb-12">
                LeadsiaのAIインテリジェンス・テクノロジーで従来のAI受付エージェントやボイスボットを凌駕
              </p>

              <div className="grid md:grid-cols-2 gap-8">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                    <i className="ri-robot-2-fill text-5xl text-white"></i>
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">受付業務完全自動化</h3>
                  <p className="text-gray-700 mb-6">
                    LeadsiaのAIインテリジェンス・テクノロジーで従来のAI受付エージェントやボイスボットを凌駕した高度なAI受付システムを実現。理想的な接客体験を24時間完全自動化。
                  </p>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">予約受付・変更・キャンセル対応</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">問い合わせへの即座応答</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">緊急度判定と適切な案内</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">営業時間外の24時間対応</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="text-4xl mb-4">📞</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">AIインテリジェンス</h3>
                  <p className="text-gray-700 mb-6">
                    人間と間違う音声、人間を超える対応力、次世代のセールステックSaaSを実現するAIインテリジェンス。次世代のAI受付エージェントがもたらす新しい未来の形。
                  </p>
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
                      <span className="text-gray-700">20ヶ国語対応（インバウンド業界）</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="text-4xl mb-4">📅</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">スマート予約管理</h3>
                  <ul className="space-y-3">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">カレンダー自動連携</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">ダブルブッキング防止</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">最適な時間枠の提案</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-600">・</span>
                      <span className="text-gray-700">リマインド自動発信</span>
                    </li>
                  </ul>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="text-4xl mb-4">🧠</div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">ゼロタッチ自己学習・進化機能</h3>
                  <p className="text-gray-700 mb-6">
                    最新のAIインテリジェンスにより、使えば使うほど賢くなる次世代セールステックSaaSを実現。最適・最大化された営業DXの実現に向けて、日々進化し続けるAI受付エージェントです。
                  </p>
                  <ul className="space-y-3">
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
                      複雑な設定や管理作業が不要で、AIが自動で最適化を続ける次世代の運用体験です。SOPHIAなら導入後は見ているだけで成果が日々、向上し続けます。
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
                      <span className="text-4xl font-bold text-blue-600">¥79,800</span>
                      <span className="text-gray-600">/月</span>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">月間通話数: 500件まで</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">基本的な予約管理</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">日本語対応</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">メールサポート</span>
                    </li>
                  </ul>
                  <Link to="/sophia/signup">
                    <button className="w-full px-6 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap">
                      今すぐ始める
                    </button>
                  </Link>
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
                      <span className="text-4xl font-bold">¥149,800</span>
                      <span className="opacity-90">/月</span>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-white text-xl"></i>
                      <span>月間通話数: 1,500件まで</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-white text-xl"></i>
                      <span>高度な予約管理</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-white text-xl"></i>
                      <span>20ヶ国語対応</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-white text-xl"></i>
                      <span>優先サポート</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-white text-xl"></i>
                      <span>カスタマイズ対応</span>
                    </li>
                  </ul>
                  <Link to="/sophia/signup">
                    <button className="w-full px-6 py-3 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap">
                      今すぐ始める
                    </button>
                  </Link>
                </div>

                <div className="bg-white border-2 border-gray-200 rounded-2xl p-8 hover:border-blue-600 transition-all">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4 text-center">エンタープライズ</h3>
                  <div className="text-center mb-6">
                    <div className="flex items-baseline justify-center gap-2">
                      <span className="text-4xl font-bold text-blue-600">¥299,800</span>
                      <span className="text-gray-600">/月</span>
                    </div>
                  </div>
                  <ul className="space-y-3 mb-8">
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">月間通話数: 無制限</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">完全カスタマイズ</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">全言語対応</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">専任サポート</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <i className="ri-check-line text-blue-600 text-xl"></i>
                      <span className="text-gray-700">API連携</span>
                    </li>
                  </ul>
                  <Link to="/sophia/signup">
                    <button className="w-full px-6 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap">
                      今すぐ始める
                    </button>
                  </Link>
                </div>
              </div>
            </div>
          </section>

          {/* Case Studies */}
          <section className="py-20 bg-gray-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
                導入企業の例
              </h2>
              <p className="text-center text-gray-600 mb-12">
                様々な業界で成果を上げています
              </p>

              <div className="grid md:grid-cols-3 gap-8">
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="text-4xl mb-4">🦷</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">歯科医院</h3>
                  <p className="text-sm text-gray-600 mb-4">医療 AI受付の成功事例</p>
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">削減コスト:</span>
                      <span className="font-bold text-blue-600">月67万円</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">新規予約:</span>
                      <span className="font-bold text-blue-600">165%増加</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">投資回収:</span>
                      <span className="font-bold text-blue-600">3.6日</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="text-4xl mb-4">💅</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">美容サロン</h3>
                  <p className="text-sm text-gray-600 mb-4">美容サロン AI予約の実績</p>
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">削減コスト:</span>
                      <span className="font-bold text-blue-600">月42万円</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">リピート率:</span>
                      <span className="font-bold text-blue-600">17ポイント向上</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">稼働効率:</span>
                      <span className="font-bold text-blue-600">62%向上</span>
                    </div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <div className="text-4xl mb-4">🏨</div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">温泉旅館</h3>
                  <p className="text-sm text-gray-600 mb-4">インバウンド AI受付</p>
                  <div className="space-y-3 mb-4">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">削減コスト:</span>
                      <span className="font-bold text-blue-600">月77万円</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">外国人予約:</span>
                      <span className="font-bold text-blue-600">5倍増加</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">稼働率:</span>
                      <span className="font-bold text-blue-600">89%（17pt↑）</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="text-center mt-8">
                <button 
                  onClick={() => setActiveSection('cases')}
                  className="px-8 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap"
                >
                  導入事例を詳しく見る →
                </button>
              </div>
            </div>
          </section>

          {/* Quick Setup */}
          <section className="py-20 bg-white">
            <div className="max-w-7xl mx-auto px-4 sm:px-6">
              <h2 className="text-4xl font-bold text-center text-gray-900 mb-4">
                導入までの3分
              </h2>
              <p className="text-center text-gray-600 mb-12">
                設定後は何もする必要はありません
              </p>

              <div className="grid md:grid-cols-3 gap-8 mb-12">
                <div className="bg-gray-50 rounded-2xl p-8 shadow-lg text-center border border-gray-200">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    1
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">業界選択（30秒）</h3>
                  <p className="text-gray-700">20以上の業界から選択</p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-8 shadow-lg text-center border border-gray-200">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    2
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">基本情報入力（1分）</h3>
                  <p className="text-gray-700">施設名、担当者名、自社のURL、電話番号、営業時間など</p>
                </div>

                <div className="bg-gray-50 rounded-2xl p-8 shadow-lg text-center border border-gray-200">
                  <div className="w-16 h-16 bg-blue-600 text-white rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                    3
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-4">AI自動生成（1分30秒）</h3>
                  <p className="text-gray-700">あなたの会社専用のAI受付が完成<br />（生成された会話パターンの確認）</p>
                </div>
              </div>

              <div className="text-center">
                <Link to="/sophia/signup">
                  <button className="px-8 py-4 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all hover:-translate-y-1 cursor-pointer whitespace-nowrap shadow-lg">
                    3分でAI受付を始める
                  </button>
                </Link>
              </div>
            </div>
          </section>

          {/* AI Support */}
          <section className="py-20 bg-gray-50">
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

              <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <i className="ri-mail-fill text-blue-600 text-3xl mb-3"></i>
                  <h4 className="font-bold text-gray-900 mb-2">メール問い合わせ自動回答</h4>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <i className="ri-search-fill text-blue-600 text-3xl mb-3"></i>
                  <h4 className="font-bold text-gray-900 mb-2">導入相談AI診断</h4>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <i className="ri-tools-fill text-blue-600 text-3xl mb-3"></i>
                  <h4 className="font-bold text-gray-900 mb-2">トラブル解決支援</h4>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md">
                  <i className="ri-book-open-fill text-blue-600 text-3xl mb-3"></i>
                  <h4 className="font-bold text-gray-900 mb-2">使い方ガイダンス</h4>
                </div>
              </div>
            </div>
          </section>

          {/* Final CTA */}
          <section className="relative py-20 overflow-hidden rounded-2xl mx-4 sm:mx-6">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 rounded-2xl overflow-hidden">
              <img 
                src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/a5e25a2eb57dbaba0c1f9d86cbd9cb0f.png" 
                alt="SOPHIA Background" 
                className="w-full h-full object-cover opacity-20"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-blue-600/80 via-blue-600/70 to-blue-600/80"></div>
            </div>

            {/* Content */}
            <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 text-center text-white">
              <h2 className="text-4xl font-bold mb-8">今すぐ始める</h2>
              
              <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                <Link to="/sophia/signup">
                  <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap shadow-lg">
                    3分でAI受付を始める
                  </button>
                </Link>
                <button 
                  onClick={() => setShowSimulator(true)}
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
                お電話でのご相談: <a href="tel:03-XXXX-XXXX" className="font-bold underline hover:text-gray-200">03-XXXX-XXXX</a><br />
                <span className="text-sm opacity-90">（SOPHIAが対応いたします）</span>
              </p>
            </div>
          </section>
        </>
      )}

      {activeSection === 'features' && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6">
            {/* Header */}
            <div className="text-center mb-16 pt-32">
              {/* SOPHIA Logo */}
              <div className="flex justify-center mb-3">
                <img 
                  src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/6092ba823860aaeab34e124d77b9a2b3.png" 
                  alt="SOPHIA" 
                  className="h-24 w-auto drop-shadow-lg"
                />
              </div>
              <h2 className="sr-only">SOPHIA</h2>
              
              {/* Voice Wave Animation - Fixed position */}
              <div className="flex items-center justify-center gap-1.5 mb-6 h-12">
                {[...Array(11)].map((_, i) => (
                  <div
                    key={i}
                    className="w-2 rounded-full bg-gradient-to-t from-[#00D4FF] to-[#8B5CF6]"
                    style={{
                      height: '30px',
                      animation: `voiceWave 2s ease-in-out infinite`,
                      animationDelay: `${i * 0.15}s`
                    }}
                  ></div>
                ))}
              </div>
              
              <h3 className="text-5xl font-bold text-gray-900 mb-4">機能詳細</h3>
              <p className="text-2xl text-gray-700 font-semibold mb-3">
                音声AIインテリジェンスが実現する、次世代の受付体験
              </p>
              <p className="text-lg text-gray-600 max-w-4xl mx-auto">
                従来の機械的な音声応答システムとは一線を画す、次世代のセールステックSaaS。AI受付エージェント『SOPHIA』の革新的な機能をご紹介します。
              </p>
            </div>

            {/* 受付業務完全自動化 */}
            <div className="mb-20">
              <div className="text-center mb-12">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-6">
                  <i className="ri-robot-2-fill text-5xl text-white"></i>
                </div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">受付業務完全自動化</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  なぜ受付対応が企業成功の80%を決めるのか？
                </p>
                <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  どんなに良いサービスでも、最初の受付対応が悪ければ顧客は離れてしまいます。最新のAIインテリジェンス・テクノロジー内蔵のSOPHIAなら、あなたの会社に最適化された、世界にたった一つだけの高品質なAI受付エージェントが設定後すぐに稼働します。
                </p>
              </div>

              {/* 3分で始まる */}
              <div className="bg-gray-50 rounded-2xl p-8 mb-12 border border-gray-200">
                <h4 className="text-3xl font-bold text-gray-900 mb-8 text-center">3分で始まる、完全自動化への道</h4>
                
                <div className="grid md:grid-cols-3 gap-8 mb-8">
                  <div className="bg-white rounded-xl p-6 shadow-lg">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">1</div>
                      <h5 className="text-xl font-bold text-gray-900">業界選択（30秒）</h5>
                    </div>
                    <p className="text-gray-700 mb-4">20以上の業界から選択、またはその他を指定</p>
                    <div className="bg-gray-100 rounded-lg p-4 text-center text-sm text-gray-500">
                      →ダッシュボードの画像挿入
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-6 shadow-lg">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">2</div>
                      <h5 className="text-xl font-bold text-gray-900">基本情報入力（1分）</h5>
                    </div>
                    <ul className="text-gray-700 space-y-2 mb-4">
                      <li>• 施設名・担当者名</li>
                      <li>• 営業時間・定休日</li>
                      <li>• WebサイトURL（任意）</li>
                      <li>• カレンダー連携</li>
                    </ul>
                    <div className="bg-gray-100 rounded-lg p-4 text-center text-sm text-gray-500">
                      →ダッシュボードの画像挿入
                    </div>
                  </div>

                  <div className="bg-white rounded-xl p-6 shadow-lg">
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-blue-600 text-white rounded-full flex items-center justify-center text-xl font-bold">3</div>
                      <h5 className="text-xl font-bold text-gray-900">AI自動生成（1分30秒）</h5>
                    </div>
                    <p className="text-gray-700 mb-2">あなたの会社専用のAIエージェントが誕生</p>
                    <ul className="text-gray-700 space-y-2 mb-4 text-sm">
                      <li>• Webサイトから自動でサービス内容を学習</li>
                      <li>• 業界ノウハウ×会社情報で独自のAI受付を構築</li>
                      <li>• 会話パターン確認 (任意)</li>
                      <li>• テスト通話で品質確認→即稼働開始</li>
                    </ul>
                  </div>
                </div>

                {/* 実現できる自動化 */}
                <div className="bg-white rounded-xl p-8 shadow-lg">
                  <h5 className="text-2xl font-bold text-gray-900 mb-6">実現できる自動化</h5>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b-2 border-gray-300">
                          <th className="text-left py-3 px-4 font-bold text-gray-900">機能</th>
                          <th className="text-left py-3 px-4 font-bold text-gray-900">詳細</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-200">
                          <td className="py-3 px-4 font-semibold text-gray-900">予約受付</td>
                          <td className="py-3 px-4 text-gray-700">空き状況確認から予約確定まで完全自動</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-3 px-4 font-semibold text-gray-900">変更・キャンセル</td>
                          <td className="py-3 px-4 text-gray-700">既存予約の調整も柔軟に対応</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-3 px-4 font-semibold text-gray-900">問い合わせ対応</td>
                          <td className="py-3 px-4 text-gray-700">よくある質問に即座に回答</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-3 px-4 font-semibold text-gray-900">緊急度判定</td>
                          <td className="py-3 px-4 text-gray-700">重要案件を自動判別して適切に案内</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-3 px-4 font-semibold text-gray-900">情報収集</td>
                          <td className="py-3 px-4 text-gray-700">必要事項を漏れなくヒアリング</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-semibold text-gray-900">引き継ぎ準備</td>
                          <td className="py-3 px-4 text-gray-700">スタッフへの申し送り事項を自動整理</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </div>

            {/* AIインテリジェンス */}
            <div className="mb-20">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">📞</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">AIインテリジェンス（高品質音声基盤）</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  「人間かと思った」その理由
                </p>
                <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  SOPHIAと他のAI受付エージェントのと決定的な違いは、人間と変わらない音声品質と、高度な知性が生み出す、その自然な対話能力にあります。AI音声インテリジェンス・テクノロジーにより、AI受付エージェントとして人間以上の対応品質を実現。医療機関の受付、美容サロンの予約など、受付が必要な業界全てに対応したAIエージェントです。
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
                    <h5 className="text-xl font-bold text-gray-900 mb-4">初回の挨拶から信頼構築</h5>
                    <div className="space-y-3">
                      <div className="bg-blue-50 rounded-lg p-4">
                        <p className="text-sm text-blue-600 font-semibold mb-1">SOPHIA:</p>
                        <p className="text-gray-900">お電話ありがとうございます。○○クリニックです。どのようなご用件でしょうか？</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-sm text-gray-600 font-semibold mb-1">お客様:</p>
                        <p className="text-gray-900">あの...歯が痛くて...</p>
                      </div>
                      <div className="bg-blue-50 rounded-lg p-4">
                        <p className="text-sm text-blue-600 font-semibold mb-1">SOPHIA:</p>
                        <p className="text-gray-900">歯の痛みでお困りですね。大変ですね。痛みの程度はいかがですか？</p>
                      </div>
                    </div>
                  </div>

                  <div>
                    <h5 className="text-xl font-bold text-gray-900 mb-4">状況に応じた柔軟な対応</h5>
                    <div className="space-y-3">
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-sm text-gray-600 font-semibold mb-1">お客様:</p>
                        <p className="text-gray-900">かなり痛くて、夜も眠れないんです...</p>
                      </div>
                      <div className="bg-blue-50 rounded-lg p-4">
                        <p className="text-sm text-blue-600 font-semibold mb-1">SOPHIA:</p>
                        <p className="text-gray-900">それは本当にお辛いですね。できるだけ早く診察できるよう調整いたします。明日の朝一番9時はいかがでしょうか？</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* ゼロタッチ自己学習システム */}
            <div className="mb-20">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">🧠</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">ゼロタッチ自己学習システム</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  使えば使うほど賢くなる理由
                </p>
                <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  最新AIインテリジェンス・テクノロジー『SOPHIA』は単なるボイスボットではありません。あなたの会社独自の「頼れる専任スタッフ/チーム」として、AIエージェントが日々、改善を行い自律的に成長します。完全自動の営業DXを実現する次世代のAI受付エージェントです。
                </p>
              </div>

              {/* 学習メカニズム */}
              <div className="bg-gray-50 rounded-2xl p-8 mb-12 border border-gray-200">
                <h4 className="text-3xl font-bold text-gray-900 mb-8 text-center">学習メカニズム</h4>
                
                <div className="bg-white rounded-xl p-8 shadow-lg mb-6">
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b-2 border-gray-300">
                          <th className="text-left py-3 px-4 font-bold text-gray-900">学習内容</th>
                          <th className="text-left py-3 px-4 font-bold text-gray-900">改善効果</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-200">
                          <td className="py-3 px-4 font-semibold text-gray-900">成功パターン分析</td>
                          <td className="py-3 px-4 text-gray-700">予約率・満足度の高い対応を自動学習</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-3 px-4 font-semibold text-gray-900">失敗要因の特定</td>
                          <td className="py-3 px-4 text-gray-700">中断や不満の原因を分析して改善</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-3 px-4 font-semibold text-gray-900">業界表現の習得</td>
                          <td className="py-3 px-4 text-gray-700">専門用語や言い回しを自然に習得</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-3 px-4 font-semibold text-gray-900">顧客傾向の把握</td>
                          <td className="py-3 px-4 text-gray-700">よくある質問や要望を先読み</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-semibold text-gray-900">時間帯別最適化</td>
                          <td className="py-3 px-4 text-gray-700">混雑時間帯に応じた効率的な対応</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                <div className="bg-gray-100 rounded-lg p-4 text-center text-sm text-gray-500 mb-6">
                  →会話パターン確認の画像を挿入
                </div>

                {/* 進化の可視化 */}
                <div className="bg-white rounded-xl p-8 shadow-lg">
                  <h5 className="text-2xl font-bold text-gray-900 mb-6">進化の可視化</h5>
                  <p className="text-gray-700 mb-4">ダッシュボードで以下の指標を確認できます：</p>
                  <ul className="space-y-2 text-gray-700">
                    <li>• 対応成功率の推移</li>
                    <li>• 平均対応時間の短縮</li>
                    <li>• 顧客満足度の向上</li>
                    <li>• 学習による改善回数</li>
                  </ul>
                </div>
              </div>

              {/* ゼロタッチとは */}
              <div className="bg-blue-50 rounded-2xl p-8 mb-12">
                <h4 className="text-2xl font-bold text-gray-900 mb-4 text-center">ゼロタッチ（Zero-Touch）とは</h4>
                <p className="text-lg text-gray-700 text-center mb-8">
                  複雑な設定や継続的な管理作業が不要で、システムが自動で最適化される次世代の運用体験。
                </p>
                <p className="text-lg text-gray-700 text-center font-semibold">
                  SOPHIAは「ゼロ設定・ゼロ学習・ゼロメンテナンス」を実現し、導入後は見ているだけで成果が向上します。
                </p>
              </div>

              {/* 真のゼロタッチ運用を実現する3つの仕組み */}
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h4 className="text-3xl font-bold text-gray-900 mb-8 text-center">🤖 真のゼロタッチ運用を実現する3つの仕組み</h4>
                
                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <h5 className="text-xl font-bold text-gray-900 mb-4">1. 自動学習による継続的改善</h5>
                    <ul className="space-y-2 text-gray-700">
                      <li>• 成功パターンの自動検出 - 予約率の高い対応を学習</li>
                      <li>• 失敗要因の自動分析 - 中断や不満の原因を特定</li>
                      <li>• 業界表現の自動習得 - 専門用語を使いこなす</li>
                      <li>• 累計修正回数の表示 - AI進化の証拠を可視化</li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <h5 className="text-xl font-bold text-gray-900 mb-4">2. 異常時の自動対処</h5>
                    <ul className="space-y-2 text-gray-700">
                      <li>• ネットワーク障害時 - 自動リトライで復旧</li>
                      <li>• AI判断困難時 - 類似パターンから自動選択</li>
                      <li>• 通話残数アラート - 段階的警告（50件/30件/10件）</li>
                      <li>• 決済エラー時 - 管理者に即座通知</li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <h5 className="text-xl font-bold text-gray-900 mb-4">3. 完全自動の運用サイクル</h5>
                    <ul className="space-y-2 text-gray-700">
                      <li>• 日常運用 - 1日1回30秒の確認のみ</li>
                      <li>• 月次運用 - レポートを見て判断（任意）</li>
                      <li>• 最適化 - AIが勝手に学習・改善</li>
                      <li>• 結果 - 見ているだけで成果向上</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* スマートダッシュボード */}
            <div className="mb-20">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">📊</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">スマートダッシュボード</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  見るだけで成果が分かる、触らなくても最適化が進む
                </p>
                <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  あなたの受付業務を完全可視化
                </p>
              </div>

              <div className="space-y-12">
                {/* リアルタイム稼働状況 */}
                <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
                  <h4 className="text-2xl font-bold text-gray-900 mb-6">リアルタイム稼働状況</h4>
                  <ul className="space-y-3 text-gray-700 mb-6">
                    <li>• 今日の成果・今月の利用状況を一目で確認</li>
                    <li>• 通話中の件数、待機回線数をリアルタイム表示</li>
                    <li>• 平均対応時間、達成率、中断率を即座に把握</li>
                  </ul>
                  <div className="bg-gray-100 rounded-lg p-4 text-center text-sm text-gray-500">
                    →ここにダッシュボードトップの画像を挿入
                  </div>
                </div>

                {/* 会話履歴・音声再生 */}
                <div className="bg-white rounded-2xl p-8 shadow-lg">
                  <h4 className="text-2xl font-bold text-gray-900 mb-6">会話履歴・音声再生</h4>
                  <ul className="space-y-3 text-gray-700 mb-6">
                    <li>• 全通話を完全記録 - いつでも音声再生可能</li>
                    <li>• AI自動要約 - 各通話を20-30文字で要約</li>
                    <li>• 感情分析機能 - お客様の満足度を4段階で可視化</li>
                    <li>• 要確認フラグ - 対応が必要な通話を自動検出</li>
                  </ul>
                  <div className="bg-gray-100 rounded-lg p-4 text-center text-sm text-gray-500">
                    →ここにダッシュボードの会話履歴の画像を挿入
                  </div>
                </div>

                {/* 詳細な分析機能 */}
                <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
                  <h4 className="text-2xl font-bold text-gray-900 mb-6">詳細な分析機能</h4>
                  <ul className="space-y-3 text-gray-700 mb-6">
                    <li>• 月次レポート自動生成 - PDFダウンロード対応</li>
                    <li>• パフォーマンス推移 - AI学習による改善を数値化</li>
                    <li>• 多言語対応分析 - 言語別の利用状況を把握</li>
                    <li>• CSVエクスポート - 詳細データの外部活用も可能</li>
                  </ul>
                  <div className="bg-gray-100 rounded-lg p-4 text-center text-sm text-gray-500">
                    →パフォーマンス推移と、月次レポートの画像を挿入
                  </div>
                </div>
              </div>
            </div>

            {/* ALICE / LYDIA 連携機能 */}
            <div className="mb-20">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">🔗</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">ALICE / LYDIA 連携機能</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  営業の発信も受付も完全自動化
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
                    <li>- 発信→受付の顧客情報引き継ぎ</li>
                    <li>- 商談スケジュールの自動連携</li>
                    <li>- 顧客対応履歴の完全可視化</li>
                    <li>- KPIの統合ダッシュボード</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* スマート予約管理・カレンダー連携 */}
            <div className="mb-20">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">📅</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">スマート予約管理・カレンダー連携</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  あなたの予約管理を完全自動化
                </p>
                <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  既存のカレンダーはそのまま使いながら、AI受付が24時間365日予約を自動管理
                </p>
              </div>

              {/* 対応カレンダー */}
              <div className="bg-gray-50 rounded-2xl p-8 mb-12 border border-gray-200">
                <h4 className="text-2xl font-bold text-gray-900 mb-8 text-center">対応カレンダー</h4>
                
                <div className="grid md:grid-cols-3 gap-6 mb-8">
                  <div className="bg-white rounded-xl p-6 shadow-lg text-center">
                    <div className="text-4xl mb-3">🟦</div>
                    <h5 className="text-xl font-bold text-gray-900 mb-2">Google カレンダー</h5>
                    <p className="text-gray-600">最も人気・無料で使える</p>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-lg text-center">
                    <div className="text-4xl mb-3">🟧</div>
                    <h5 className="text-xl font-bold text-gray-900 mb-2">Outlook カレンダー</h5>
                    <p className="text-gray-600">Microsoft 365をお使いの方に</p>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-lg text-center">
                    <div className="text-4xl mb-3">🍎</div>
                    <h5 className="text-xl font-bold text-gray-900 mb-2">iCal（Appleカレンダー）</h5>
                    <p className="text-gray-600">Mac・iPhone・iPadをお使いの方に</p>
                  </div>
                </div>
              </div>

              {/* カレンダー連携で実現する3つの機能 */}
              <div className="bg-white rounded-2xl p-8 shadow-lg mb-8">
                <h4 className="text-2xl font-bold text-gray-900 mb-8 text-center">🚀 カレンダー連携で実現する3つの機能</h4>
                
                <div className="bg-gray-100 rounded-lg p-4 text-center text-sm text-gray-500 mb-8">
                  →このセクションにダッシュボードのカレンダー予約ページの画像を入れる
                </div>

                <div className="space-y-6">
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <h5 className="text-xl font-bold text-gray-900 mb-4">1. 🔄 完全自動の予約管理</h5>
                    <ul className="space-y-2 text-gray-700">
                      <li>• AIが空き時間を瞬時に確認</li>
                      <li>• お客様の希望に最適な時間を提案</li>
                      <li>• 予約確定と同時にカレンダーに自動登録</li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <h5 className="text-xl font-bold text-gray-900 mb-4">2. ❌ 二重予約を完全防止</h5>
                    <ul className="space-y-2 text-gray-700">
                      <li>• リアルタイムでカレンダーと同期</li>
                      <li>• 複数スタッフの予定も一元管理</li>
                      <li>• ダブルブッキングによるトラブルがゼロに</li>
                    </ul>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <h5 className="text-xl font-bold text-gray-900 mb-4">3. 📱 どこからでも予約確認</h5>
                    <ul className="space-y-2 text-gray-700">
                      <li>• スマホ・PC・タブレットから即座に確認</li>
                      <li>• 予約変更やキャンセルも自動反映</li>
                      <li>• 外出先でも最新の予約状況を把握</li>
                    </ul>
                  </div>
                </div>
              </div>

              {/* たった30秒で連携完了 */}
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
                <h4 className="text-2xl font-bold text-gray-900 mb-6 text-center">⚡ たった30秒で連携完了</h4>
                <div className="flex flex-col md:flex-row justify-center items-center gap-4 text-lg text-gray-700">
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">1</span>
                    <span>使用中のカレンダーを選択</span>
                  </div>
                  <span className="text-2xl">→</span>
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">2</span>
                    <span>「連携する」ボタンをクリック</span>
                  </div>
                  <span className="text-2xl">→</span>
                  <div className="flex items-center gap-2">
                    <span className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-bold">3</span>
                    <span>権限を許可して完了！</span>
                  </div>
                </div>
              </div>
            </div>

            {/* 20ヶ国語対応 */}
            <div className="mb-20">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">🌍</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">20ヶ国語対応（インバウンド完全対応）</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  外国人のお客様も安心
                </p>
                <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  お客様の音声から言語を自動で判定し、瞬時に言語を切り替えます。まるでネイティブスタッフが対応しているような自然な音声。飲食業・旅館・ホテル・アミューズメントパークなど、高まる日本人気に対応する、マルチリンガルAI受付エージェント。
                </p>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8 mb-12 border border-gray-200">
                <div className="bg-gray-100 rounded-lg p-4 text-center text-sm text-gray-500 mb-8">
                  →ダッシュボードの多言語設定のスイッチをオンにする画像を挿入
                </div>

                {/* 対応言語一覧 */}
                <div className="bg-white rounded-xl p-8 shadow-lg mb-8">
                  <h4 className="text-2xl font-bold text-gray-900 mb-6">対応言語一覧</h4>
                  
                  <div className="space-y-6">
                    <div>
                      <h5 className="text-xl font-bold text-gray-900 mb-4">アジア圏</h5>
                      <p className="text-gray-700 leading-relaxed">
                        🇯🇵 日本語 | 🇺🇸 英語 | 🇨🇳 中国語 | 🇰🇷 韓国語 | 🇹🇭 タイ語 | 🇻🇳 ベトナム語 | 🇮🇩 インドネシア語
                      </p>
                    </div>

                    <div>
                      <h5 className="text-xl font-bold text-gray-900 mb-4">ヨーロッパ圏</h5>
                      <p className="text-gray-700 leading-relaxed">
                        🇪🇸 スペイン語 | 🇫🇷 フランス語 | 🇩🇪 ドイツ語 | 🇮🇹 イタリア語 | 🇵🇹 ポルトガル語 | 🇷🇺 ロシア語 | 🇳🇱 オランダ語
                      </p>
                    </div>

                    <div>
                      <h5 className="text-xl font-bold text-gray-900 mb-4">その他</h5>
                      <p className="text-gray-700 leading-relaxed">
                        🇮🇳 ヒンディー語 | 🇸🇦 アラビア語 | 🇸🇪 スウェーデン語 | 🇳🇴 ノルウェー語 | 🇩🇰 デンマーク語 | 🇫🇮 フィンランド語
                      </p>
                    </div>
                  </div>
                </div>

                {/* 文文化的配慮も完璧 */}
                <div className="bg-white rounded-xl p-8 shadow-lg">
                  <h4 className="text-2xl font-bold text-gray-900 mb-6">文化的配慮も完璧</h4>
                  <p className="text-gray-700 mb-4">単なる翻訳ではなく、各国の文化やビジネス慣習に配慮した対応：</p>
                  <ul className="space-y-2 text-gray-700">
                    <li>• 敬語レベルの自動調整</li>
                    <li>• 文化的タブーの回避</li>
                    <li>• 時差を考慮した応対</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* 分析・レポート機能 */}
            <div className="mb-20">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">📊</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">分析・レポート機能</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  見える化から、さらなる自律改善へ
                </p>
                <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  経営判断に必要な情報を可視化するだけでなく、すべてのコミュニケーションをAIが自動分析し、日々自律的に改善を加えていきます。
                </p>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8 mb-12 border border-gray-200">
                <div className="bg-gray-100 rounded-lg p-4 text-center text-sm text-gray-500 mb-8">
                  →ダッシュボードの月次レポートとパフォーマンス推移の画像入れる
                </div>

                {/* 自動生成されるレポート */}
                <div className="bg-white rounded-xl p-8 shadow-lg mb-8">
                  <h4 className="text-2xl font-bold text-gray-900 mb-6">自動生成されるレポート</h4>
                  <div className="overflow-x-auto">
                    <table className="w-full">
                      <thead>
                        <tr className="border-b-2 border-gray-300">
                          <th className="text-left py-3 px-4 font-bold text-gray-900">レポート種別</th>
                          <th className="text-left py-3 px-4 font-bold text-gray-900">内容</th>
                        </tr>
                      </thead>
                      <tbody>
                        <tr className="border-b border-gray-200">
                          <td className="py-3 px-4 font-semibold text-gray-900">日次レポート</td>
                          <td className="py-3 px-4 text-gray-700">通話数、予約数、対応時間</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-3 px-4 font-semibold text-gray-900">週次分析</td>
                          <td className="py-3 px-4 text-gray-700">曜日別・時間帯別の傾向</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-3 px-4 font-semibold text-gray-900">月次総括</td>
                          <td className="py-3 px-4 text-gray-700">削減効果、ROI、改善提案</td>
                        </tr>
                        <tr>
                          <td className="py-3 px-4 font-semibold text-gray-900">顧客分析</td>
                          <td className="py-3 px-4 text-gray-700">よくある質問、要望トレンド</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* ダッシュボードで確認できる指標 */}
                <div className="bg-white rounded-xl p-8 shadow-lg">
                  <h4 className="text-2xl font-bold text-gray-900 mb-6">ダッシュボードで確認できる指標</h4>
                  <ul className="space-y-2 text-gray-700">
                    <li>• リアルタイム稼働状況</li>
                    <li>• 本日の成果（予約数・問い合わせ数）</li>
                    <li>• 月間パフォーマンス推移</li>
                    <li>• AI学習による改善効果</li>
                  </ul>
                </div>
              </div>
            </div>

            {/* セキュリティ・信頼性 */}
            <div className="mb-20">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">🛡</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">セキュリティ・信頼性</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  エンタープライズレベルのセキュリティ
                </p>
                <p className="text-lg text-gray-600 max-w-4xl mx-auto leading-relaxed">
                  大切な顧客情報を、最高水準のセキュリティで保護します。
                </p>
              </div>

              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
                <div className="overflow-x-auto">
                  <table className="w-full bg-white rounded-xl shadow-lg">
                    <thead>
                      <tr className="border-b-2 border-gray-300">
                        <th className="text-left py-4 px-6 font-bold text-gray-900">項目</th>
                        <th className="text-left py-4 px-6 font-bold text-gray-900">仕様</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">データ暗号化</td>
                        <td className="py-4 px-6 text-gray-700">SSL/TLS通信、保存時も暗号化</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">アクセス制御</td>
                        <td className="py-4 px-6 text-gray-700">IPアドレス制限、2段階認証</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">監査ログ</td>
                        <td className="py-4 px-6 text-gray-700">すべての操作履歴を記録</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">可用性</td>
                        <td className="py-4 px-6 text-gray-700">99.9%の稼働率保証</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">バックアップ</td>
                        <td className="py-4 px-6 text-gray-700">自動バックアップ、即時復旧</td>
                      </tr>
                      <tr>
                        <td className="py-4 px-6 font-semibold text-gray-900">準拠規格</td>
                        <td className="py-4 px-6 text-gray-700">ISMS、プライバシーマーク準拠</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* SIP技術で実現する低コスト運用 */}
            <div className="mb-20">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">📡</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-4">SIP技術で実現する低コスト運用</h3>
                <p className="text-xl text-gray-700 font-semibold mb-6">
                  同時通話でもなぜ電話回線工事が不要なのか？
                </p>
              </div>

              <div className="grid md:grid-cols-2 gap-8 mb-12">
                <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-200">
                  <h4 className="text-2xl font-bold text-gray-900 mb-6">【従来の電話システム】</h4>
                  <ul className="space-y-3 text-gray-700">
                    <li>- 1通話 = 1本の物理的な電話線</li>
                    <li>- 5件同時通話 = 5本の電話線工事（約50万円）</li>
                    <li>- 月額基本料も5回線分</li>
                  </ul>
                </div>

                <div className="bg-white rounded-2xl p-8 shadow-lg border-2 border-gray-200">
                  <h4 className="text-2xl font-bold text-gray-900 mb-6">【SIPトランク技術】</h4>
                  <ul className="space-y-3 text-gray-700">
                    <li>- 1つの番号 = 無制限の同時通話可能</li>
                    <li>- インターネット回線で完結</li>
                    <li>- 工事費0円、即日利用開始</li>
                  </ul>
                </div>
              </div>

              {/* 導入後は「ゼロタッチ」で完全自走 */}
              <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200">
                <h4 className="text-3xl font-bold text-gray-900 mb-8 text-center">導入後は「ゼロタッチ」で完全自走</h4>
                
                <div className="space-y-6">
                  <div className="bg-white rounded-xl p-6 shadow-lg">
                    <h5 className="text-xl font-bold text-gray-900 mb-4">1. 🤖 24時間AIアシスタントが全自動サポート</h5>
                    <p className="text-gray-700 mb-3">すべての疑問はAIエージェントが即座に解決：</p>
                    <ul className="space-y-2 text-gray-700">
                      <li>• 使い方ガイド</li>
                      <li>• トラブルシューティング</li>
                      <li>• 設定変更サポート</li>
                      <li>• ベストプラクティス提案</li>
                    </ul>
                  </div>

                  <div className="bg-white rounded-xl p-6 shadow-lg">
                    <h5 className="text-xl font-bold text-gray-900 mb-4">2. 🔄 継続的な自動アップデート</h5>
                    <ul className="space-y-2 text-gray-700">
                      <li>• 最新のAI技術を自動適用</li>
                      <li>• 新機能の追加（追加費用なし）</li>
                      <li>• 業界別の最適化アップデート</li>
                    </ul>
                  </div>

                  <div className="bg-white rounded-xl p-6 shadow-lg">
                    <h5 className="text-xl font-bold text-gray-900 mb-4">3. 📈 使うほど賢く、手間いらずに</h5>
                    <ul className="space-y-2 text-gray-700">
                      <li>• 日々の通話データから自動学習</li>
                      <li>• お客様のパターンを理解して最適化</li>
                      <li>• 人間の介入なしで成果が向上し続ける</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            {/* 競合サービス比較表 */}
            <div className="mb-20">
              <div className="text-center mb-12">
                <h3 className="text-4xl font-bold text-gray-900 mb-6">競合サービス比較表</h3>
                <p className="text-xl text-gray-700 font-semibold">
                  主要AI音声応答サービスとの機能・価格比較
                </p>
                <p className="text-sm text-gray-500 mt-4">
                  ※IVR = 「○○の方は1番を押してください」という従来型の自動音声システム
                </p>
              </div>

              <div className="overflow-x-auto mb-12">
                <table className="w-full bg-white rounded-2xl shadow-lg overflow-hidden">
                  <thead className="bg-blue-600 text-white">
                    <tr>
                      <th className="py-4 px-6 text-left font-bold">比較項目</th>
                      <th className="py-4 px-6 text-center font-bold">SOPHIA</th>
                      <th className="py-4 px-6 text-center font-bold">MOBI VOICE</th>
                      <th className="py-4 px-6 text-center font-bold">PKSHA Voicebot</th>
                      <th className="py-4 px-6 text-center font-bold">NTT AI電話</th>
                      <th className="py-4 px-6 text-center font-bold">IVR※</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-200">
                      <td className="py-4 px-6 font-semibold text-gray-900">月額料金</td>
                      <td className="py-4 px-6 text-center bg-blue-50"><span className="text-blue-600 font-bold">¥79,800〜</span></td>
                      <td className="py-4 px-6 text-center">¥150,000〜</td>
                      <td className="py-4 px-6 text-center">要問合せ</td>
                      <td className="py-4 px-6 text-center">¥30,000〜</td>
                      <td className="py-4 px-6 text-center">¥50,000〜</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-4 px-6 font-semibold text-gray-900">初期費用</td>
                      <td className="py-4 px-6 text-center bg-blue-50"><span className="text-blue-600 font-bold">¥0</span></td>
                      <td className="py-4 px-6 text-center">¥300,000</td>
                      <td className="py-4 px-6 text-center">要問合せ</td>
                      <td className="py-4 px-6 text-center">¥100,000〜</td>
                      <td className="py-4 px-6 text-center">¥500,000〜</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-4 px-6 font-semibold text-gray-900">設定時間</td>
                      <td className="py-4 px-6 text-center bg-blue-50"><span className="text-blue-600 font-bold">3分</span></td>
                      <td className="py-4 px-6 text-center">最短5分</td>
                      <td className="py-4 px-6 text-center">1-2ヶ月</td>
                      <td className="py-4 px-6 text-center">2-4週間</td>
                      <td className="py-4 px-6 text-center">2-4週間</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-4 px-6 font-semibold text-gray-900">AI自動応答</td>
                      <td className="py-4 px-6 text-center bg-blue-50"><span className="text-blue-600 font-bold">◎</span></td>
                      <td className="py-4 px-6 text-center">◎</td>
                      <td className="py-4 px-6 text-center">◎</td>
                      <td className="py-4 px-6 text-center">◎</td>
                      <td className="py-4 px-6 text-center">×</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-4 px-6 font-semibold text-gray-900">音声品質</td>
                      <td className="py-4 px-6 text-center bg-blue-50"><span className="text-blue-600 font-bold">◎</span></td>
                      <td className="py-4 px-6 text-center">○</td>
                      <td className="py-4 px-6 text-center">○</td>
                      <td className="py-4 px-6 text-center">○</td>
                      <td className="py-4 px-6 text-center">△</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-4 px-6 font-semibold text-gray-900">20ヶ国語対応</td>
                      <td className="py-4 px-6 text-center bg-blue-50"><span className="text-blue-600 font-bold">◎</span></td>
                      <td className="py-4 px-6 text-center">×</td>
                      <td className="py-4 px-6 text-center">×</td>
                      <td className="py-4 px-6 text-center">×</td>
                      <td className="py-4 px-6 text-center">×</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-4 px-6 font-semibold text-gray-900">自己学習</td>
                      <td className="py-4 px-6 text-center bg-blue-50"><span className="text-blue-600 font-bold">◎</span></td>
                      <td className="py-4 px-6 text-center">△</td>
                      <td className="py-4 px-6 text-center">×</td>
                      <td className="py-4 px-6 text-center">×</td>
                      <td className="py-4 px-6 text-center">×</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-4 px-6 font-semibold text-gray-900">24時間対応</td>
                      <td className="py-4 px-6 text-center bg-blue-50"><span className="text-blue-600 font-bold">◎</span></td>
                      <td className="py-4 px-6 text-center">○</td>
                      <td className="py-4 px-6 text-center">○</td>
                      <td className="py-4 px-6 text-center">○</td>
                      <td className="py-4 px-6 text-center">○</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-gray-900">ゼロタッチ運用</td>
                      <td className="py-4 px-6 text-center bg-blue-50"><span className="text-blue-600 font-bold">◎</span></td>
                      <td className="py-4 px-6 text-center">×</td>
                      <td className="py-4 px-6 text-center">○</td>
                      <td className="py-4 px-6 text-center">×</td>
                      <td className="py-4 px-6 text-center">×</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* 説明テキスト */}
              <div className="bg-blue-50 rounded-2xl p-8 mb-12">
                <div className="space-y-6">
                  <div>
                    <p className="text-sm text-gray-600 mb-2">
                      ※IVR = 「○○の方は1番を押してください」という従来型の自動音声システム
                    </p>
                  </div>

                  <div>
                    <h5 className="text-lg font-bold text-gray-900 mb-3">評価基準</h5>
                    <div className="space-y-2 text-sm text-gray-700">
                      <p>◎：優秀（標準装備・高品質）</p>
                      <p>○：良好（対応可能）</p>
                      <p>△：限定的（オプション・追加費用）</p>
                      <p>×：非対応</p>
                    </div>
                  </div>

                  <div>
                    <h5 className="text-lg font-bold text-gray-900 mb-3">ゼロタッチとは</h5>
                    <p className="text-sm text-gray-700">
                      設定変更や調整作業が不要で、AIが自動で学習・最適化を続ける運用方式です。導入後は見ているだけで成果が向上します。
                    </p>
                  </div>
                </div>
              </div>

              {/* なぜSOPHIAが選ばれるのか */}
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h4 className="text-3xl font-bold text-gray-900 mb-8 text-center">なぜSOPHIAが選ばれるのか</h4>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="text-3xl">🗣️</div>
                      <div>
                        <h5 className="text-xl font-bold text-gray-900 mb-2">本物の会話体験</h5>
                        <ul className="space-y-2 text-gray-700 text-sm">
                          <li>◎ SOPHIA: 顧客の98%が人間のオペレーターだと認識</li>
                          <li>△ 他社: 「AIっぽさ」が顧客離脱の原因に</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="text-3xl">🧠</div>
                      <div>
                        <h5 className="text-xl font-bold text-gray-900 mb-2">知性のある会話</h5>
                        <ul className="space-y-2 text-gray-700 text-sm">
                          <li>◎ SOPHIA: 世界最先端AI（Claude）搭載、状況を理解し最適な応対。常に進化し続け、自動で賢くなる</li>
                          <li>△ 他社: スクリプト依存で柔軟性に欠け、改善には追加費用</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="text-3xl">💰</div>
                      <div>
                        <h5 className="text-xl font-bold text-gray-900 mb-2">圧倒的なコストパフォーマンス</h5>
                        <ul className="space-y-2 text-gray-700 text-sm">
                          <li>◎ SOPHIA: 初期0円＋月額¥79,800〜で全機能利用可能</li>
                          <li>△ MOBI VOICE: 初期30万円＋月額15万円〜（2倍の費用）</li>
                          <li>△ PKSHA: エンタープライズ向け高額</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="text-3xl">⚡</div>
                      <div>
                        <h5 className="text-xl font-bold text-gray-900 mb-2">導入スピードの違い</h5>
                        <ul className="space-y-2 text-gray-700 text-sm">
                          <li>◎ SOPHIA: 3分で即稼働（業界最速のAIエージェント導入）</li>
                          <li>◯ MOBI VOICE: 最短5分だが設定に時間がかかる</li>
                          <li>△ PKSHA: 1-2ヶ月の導入期間が必要</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="text-3xl">🌍</div>
                      <div>
                        <h5 className="text-xl font-bold text-gray-900 mb-2">真のグローバル対応</h5>
                        <ul className="space-y-2 text-gray-700 text-sm">
                          <li>◎ SOPHIA: 20ヶ国語標準装備で追加費用なし</li>
                          <li>△ 他社: 日本語のみ、多言語は別途開発が必要</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="text-3xl">🤖</div>
                      <div>
                        <h5 className="text-xl font-bold text-gray-900 mb-2">ゼロタッチ運用</h5>
                        <ul className="space-y-2 text-gray-700 text-sm">
                          <li>◎ SOPHIA: 設定後は完全自動、管理画面を見る必要すらなし</li>
                          <li>△ 他社: 日々のチューニングや管理作業が発生</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 今すぐ体験 */}
            <div className="mb-20">
              <div className="relative bg-blue-600 rounded-2xl p-12 text-center text-white overflow-hidden">
                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                  <img 
                    src="https://readdy.ai/api/search-image?query=professional%20female%20customer%20service%20representative%20wearing%20headset%20in%20modern%20call%20center%20office%2C%20business%20professional%2C%20confident%20smile%2C%20technology%20background%2C%20high%20quality%20corporate%20photography&width=1200&height=400&seq=sophia-voice-demo-bg&orientation=landscape" 
                    alt="Customer Service" 
                    className="w-full h-full object-cover opacity-30"
                  />
                  <div className="absolute inset-0 bg-blue-600/70"></div>
                </div>
                
                <div className="relative z-10">
                  <h3 className="text-4xl font-bold mb-6">今すぐ体験</h3>
                  <p className="text-xl mb-8 max-w-3xl mx-auto">
                    実際の音声を聞いて、AIエージェントの実力を実感してください。営業電話自動化、AIテレアポ、AI受付システムとして、あらゆるシーンで活躍します。
                  </p>

                  <div className="flex flex-col sm:flex-row justify-center gap-4 mb-8">
                    <button 
                      onClick={() => setShowVoiceDemo(true)}
                      className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap shadow-lg"
                    >
                      🎙️ デモ通話を聞く
                    </button>
                    <Link to="/sophia/signup">
                      <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap shadow-lg">
                        今すぐ始める
                      </button>
                    </Link>
                  </div>

                  <p className="text-lg">
                    お電話でのご相談: <a href="tel:03-XXXX-XXXX" className="font-bold underline hover:text-gray-200">03-XXXX-XXXX</a><br />
                    <span className="text-sm opacity-90">（SOPHIAが対応いたします）</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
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
                    src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/6092ba823860aaeab34e124d77b9a2b3.png" 
                    alt="SOPHIA" 
                    className="h-32 w-auto drop-shadow-lg"
                  />
                </div>
                <h2 className="sr-only">SOPHIA</h2>
                
                <h3 className="text-5xl font-bold text-gray-900 mb-6">料金プラン</h3>
                
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-8 max-w-4xl mx-auto mb-12">
                  <h4 className="text-3xl font-bold text-gray-900 mb-4">
                    人件費を最大91%削減、AIエージェントが<br />
                    受付スタッフ3人分の効率を実現
                  </h4>
                  <p className="text-xl text-blue-600 font-bold mb-2">
                    ゼロタッチ（簡単設定&管理）で月額¥79,800から
                  </p>
                  <p className="text-lg text-gray-600 font-semibold">
                    初期費用0円　設定は3分　専門知識不要
                  </p>
                </div>
              </div>
            </div>

            {/* Cost Comparison */}
            <div className="mb-16">
              <h4 className="text-3xl font-bold text-gray-900 mb-8 text-center">現在のコストと比較してください</h4>
              
              <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
                <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200">
                  <div className="text-center mb-4">
                    <div className="text-3xl mb-2">📞</div>
                    <h5 className="text-xl font-bold text-gray-900 mb-2">BPO委託</h5>
                    <p className="text-gray-600 text-sm mb-4">従来の外部委託</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-700 mb-2">月額コスト</p>
                    <p className="text-3xl font-bold text-red-600">¥500,000</p>
                    <p className="text-gray-600 text-sm">〜¥800,000</p>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-6 shadow-lg border-2 border-gray-200">
                  <div className="text-center mb-4">
                    <div className="text-3xl mb-2">👥</div>
                    <h5 className="text-xl font-bold text-gray-900 mb-2">受付スタッフ3名体制</h5>
                    <p className="text-gray-600 text-sm mb-4">社内雇用の場合</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-700 mb-2">月額コスト</p>
                    <p className="text-3xl font-bold text-red-600">¥750,000</p>
                    <p className="text-gray-600 text-sm">人件費・福利厚生込み</p>
                  </div>
                </div>

                <div className="bg-blue-600 rounded-2xl p-6 shadow-2xl border-2 border-blue-600 transform scale-105">
                  <div className="text-center mb-4">
                    <div className="flex justify-center mb-2">
                      <img 
                        src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/3de83869f1bbdb6391686989db62b69a.png" 
                        alt="SOPHIA" 
                        className="h-24 w-24 object-contain"
                      />
                    </div>
                    <h5 className="text-xl font-bold text-white mb-2">SOPHIA</h5>
                    <p className="text-white/90 text-sm mb-4">AIエージェント</p>
                  </div>
                  <div className="text-center">
                    <p className="text-white/90 mb-2">月額コスト</p>
                    <p className="text-4xl font-bold text-white">¥79,800</p>
                    <p className="text-white/90 text-sm">から</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 bg-white rounded-xl p-6 max-w-3xl mx-auto shadow-lg">
                <h5 className="text-xl font-bold text-gray-900 mb-4 text-center">対応効率の比較</h5>
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="text-center">
                    <p className="text-gray-700 mb-2">従来の受付体制</p>
                    <p className="text-2xl font-bold text-gray-900">日100件</p>
                    <p className="text-gray-600 text-sm">3名体制での対応</p>
                  </div>
                  <div className="text-center">
                    <p className="text-gray-700 mb-2">SOPHIA</p>
                    <p className="text-2xl font-bold text-blue-600">日100件</p>
                    <p className="text-gray-600 text-sm">3人分の効率を1つのAIで</p>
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
                          <span className="text-2xl font-bold text-gray-900">¥79,800</span>
                        </td>
                        <td className="py-4 px-6 text-center bg-blue-50">
                          <span className="text-2xl font-bold text-blue-600">¥119,800</span>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <span className="text-2xl font-bold text-gray-900">¥179,800</span>
                        </td>
                      </tr>
                      <tr className="border-t border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">年間一括払い</td>
                        <td className="py-4 px-6 text-center">
                          <p className="font-bold text-gray-900">¥798,000</p>
                          <p className="text-sm text-gray-600">(2ヶ月お得</p>
                          <p className="text-sm text-blue-600 font-semibold">17%OFF)</p>
                        </td>
                        <td className="py-4 px-6 text-center bg-blue-50">
                          <p className="font-bold text-blue-600">¥1,198,000</p>
                          <p className="text-sm text-gray-600">(2ヶ月お得</p>
                          <p className="text-sm text-blue-600 font-semibold">17%OFF)</p>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <p className="font-bold text-gray-900">¥1,798,000</p>
                          <p className="text-sm text-gray-600">(2ヶ月お得</p>
                          <p className="text-sm text-blue-600 font-semibold">17%OFF)</p>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Basic Features Table */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden mb-12">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <h5 className="text-2xl font-bold text-gray-900">基本機能（全プラン共通）</h5>
                  <p className="text-gray-600 mt-1">AIインテリジェンス技術による標準機能</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="py-4 px-6 text-left font-bold text-gray-900">機能</th>
                        <th className="py-4 px-6 text-center font-bold text-gray-900">ベーシック</th>
                        <th className="py-4 px-6 text-center font-bold text-gray-900 bg-blue-50">プロフェッショナル</th>
                        <th className="py-4 px-6 text-center font-bold text-gray-900">エンタープライズ</th>
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        'AI受付エージェント',
                        '予約・問い合わせ受付',
                        '緊急対応判定',
                        '24時間365日対応',
                        '20ヶ国語対応',
                        'ゼロタッチ自己学習機能',
                        'LYDIA・ALICE連携'
                      ].map((feature, index) => (
                        <tr key={index} className="border-t border-gray-200">
                          <td className="py-4 px-6 font-semibold text-gray-900">{feature}</td>
                          <td className="py-4 px-6 text-center">
                            <i className="ri-checkbox-circle-fill text-green-600 text-2xl"></i>
                          </td>
                          <td className="py-4 px-6 text-center bg-blue-50">
                            <i className="ri-checkbox-circle-fill text-green-600 text-2xl"></i>
                          </td>
                          <td className="py-4 px-6 text-center">
                            <i className="ri-checkbox-circle-fill text-green-600 text-2xl"></i>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Performance Specifications Table */}
              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="bg-gray-50 px-6 py-4 border-b border-gray-200">
                  <h5 className="text-2xl font-bold text-gray-900">対応規模・能力</h5>
                  <p className="text-gray-600 mt-1">AIエージェントのパフォーマンス仕様</p>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="py-4 px-6 text-left font-bold text-gray-900">項目</th>
                        <th className="py-4 px-6 text-center font-bold text-gray-900">ベーシック</th>
                        <th className="py-4 px-6 text-center font-bold text-gray-900 bg-blue-50">プロフェッショナル</th>
                        <th className="py-4 px-6 text-center font-bold text-gray-900">エンタープライズ</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">月間受付件数</td>
                        <td className="py-4 px-6 text-center text-gray-700">300件まで</td>
                        <td className="py-4 px-6 text-center bg-blue-50 text-gray-700">800件まで</td>
                        <td className="py-4 px-6 text-center text-gray-700">1,500件まで</td>
                      </tr>
                      <tr className="border-t border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">同時通話数</td>
                        <td className="py-4 px-6 text-center text-gray-700">3回線</td>
                        <td className="py-4 px-6 text-center bg-blue-50 text-gray-700">10回線</td>
                        <td className="py-4 px-6 text-center text-gray-700">20回線</td>
                      </tr>
                      <tr className="border-t border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">受付スタッフ換算</td>
                        <td className="py-4 px-6 text-center text-gray-700">1人分</td>
                        <td className="py-4 px-6 text-center bg-blue-50 text-gray-700">2-3人分</td>
                        <td className="py-4 px-6 text-center text-gray-700">5-6人分</td>
                      </tr>
                      <tr className="border-t border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">超過料金</td>
                        <td className="py-4 px-6 text-center text-gray-700">¥300/件</td>
                        <td className="py-4 px-6 text-center bg-blue-50 text-gray-700">¥200/件</td>
                        <td className="py-4 px-6 text-center text-gray-700">¥100/件</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>

            {/* AIインテリジェンス機能 */}
            <div className="mb-16">
              <div className="text-center mb-12">
                <h4 className="text-3xl font-bold text-gray-900 mb-4">AIインテリジェンス機能</h4>
                <p className="text-xl text-gray-700">セールステックSaaS技術による高度機能</p>
              </div>

              <div className="bg-white rounded-2xl shadow-xl overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-gray-50">
                      <tr>
                        <th className="py-4 px-6 text-left font-bold text-gray-900">機能</th>
                        <th className="py-4 px-6 text-center font-bold text-gray-900">ベーシック</th>
                        <th className="py-4 px-6 text-center font-bold text-gray-900 bg-blue-50">プロフェッショナル</th>
                        <th className="py-4 px-6 text-center font-bold text-gray-900">エンタープライズ</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-t border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">業界カスタマイズ</td>
                        <td className="py-4 px-6 text-center">
                          <div className="flex flex-col items-center gap-1">
                            <i className="ri-checkbox-circle-fill text-green-600 text-2xl"></i>
                            <span className="text-sm text-gray-700">完全カスタマイズ</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-center bg-blue-50">
                          <div className="flex flex-col items-center gap-1">
                            <i className="ri-checkbox-circle-fill text-green-600 text-2xl"></i>
                            <span className="text-sm text-gray-700">完全カスタマイズ</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <div className="flex flex-col items-center gap-1">
                            <i className="ri-checkbox-circle-fill text-green-600 text-2xl"></i>
                            <span className="text-sm text-gray-700">完全カスタマイズ</span>
                          </div>
                        </td>
                      </tr>
                      <tr className="border-t border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">AI学習・改善頻度</td>
                        <td className="py-4 px-6 text-center text-gray-700">リアルタイム更新</td>
                        <td className="py-4 px-6 text-center bg-blue-50 text-gray-700">リアルタイム更新</td>
                        <td className="py-4 px-6 text-center text-gray-700">リアルタイム更新</td>
                      </tr>
                      <tr className="border-t border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">音声品質</td>
                        <td className="py-4 px-6 text-center text-gray-700">最高音質</td>
                        <td className="py-4 px-6 text-center bg-blue-50 text-gray-700">最高音質</td>
                        <td className="py-4 px-6 text-center text-gray-700">最高音質</td>
                      </tr>
                      <tr className="border-t border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">対応分析レポート</td>
                        <td className="py-4 px-6 text-center">
                          <div className="flex flex-col items-center gap-1">
                            <i className="ri-checkbox-circle-fill text-green-600 text-2xl"></i>
                            <span className="text-sm text-gray-700">詳細分析</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-center bg-blue-50">
                          <div className="flex flex-col items-center gap-1">
                            <i className="ri-checkbox-circle-fill text-green-600 text-2xl"></i>
                            <span className="text-sm text-gray-700">詳細分析</span>
                          </div>
                        </td>
                        <td className="py-4 px-6 text-center">
                          <div className="flex flex-col items-center gap-1">
                            <i className="ri-checkbox-circle-fill text-green-600 text-2xl"></i>
                            <span className="text-sm text-gray-700">詳細分析</span>
                          </div>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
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

            {/* 業界別推奨プラン */}
            <div className="mb-16">
              <div className="text-center mb-12">
                <h4 className="text-3xl font-bold text-gray-900 mb-4">業界別推奨プラン</h4>
                <p className="text-xl text-gray-700">あなたの業界に最適なプランをご提案</p>
              </div>

              {/* 医療・美容・サービス業向けAIエージェント導入効果 */}
              <div className="mb-12">
                <h5 className="text-2xl font-bold text-gray-900 mb-6">医療・美容・サービス業向けAIエージェント導入効果</h5>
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
                              <span className="text-2xl">🦷</span>
                              <span className="font-semibold text-gray-900">歯科医院</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-700">ベーシック</td>
                          <td className="py-4 px-6 text-gray-700">¥79,800</td>
                          <td className="py-4 px-6 text-gray-700">月19万円削減</td>
                          <td className="py-4 px-6 text-gray-700">12.6日</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">💅</span>
                              <span className="font-semibold text-gray-900">美容サロン</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-700">ベーシック</td>
                          <td className="py-4 px-6 text-gray-700">¥79,800</td>
                          <td className="py-4 px-6 text-gray-700">月19万円削減</td>
                          <td className="py-4 px-6 text-gray-700">12.6日</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">🐕</span>
                              <span className="font-semibold text-gray-900">動物病院</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-700">プロフェッショナル</td>
                          <td className="py-4 px-6 text-gray-700">¥119,800</td>
                          <td className="py-4 px-6 text-gray-700">月19万円削減</td>
                          <td className="py-4 px-6 text-gray-700">18.9日</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">🏥</span>
                              <span className="font-semibold text-gray-900">一般医療機関</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-700">プロフェッショナル</td>
                          <td className="py-4 px-6 text-gray-700">¥119,800</td>
                          <td className="py-4 px-6 text-gray-700">月22万円削減</td>
                          <td className="py-4 px-6 text-gray-700">16.4日</td>
                        </tr>
                        <tr>
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">🏨</span>
                              <span className="font-semibold text-gray-900">宿泊・観光業</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-700">プロフェッショナル</td>
                          <td className="py-4 px-6 text-gray-700">¥119,800</td>
                          <td className="py-4 px-6 text-gray-700">月18万円削減</td>
                          <td className="py-4 px-6 text-gray-700">20.0日</td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>

              {/* 専門サービス・その他業界 */}
              <div>
                <h5 className="text-2xl font-bold text-gray-900 mb-6">専門サービス・その他業界</h5>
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
                              <span className="text-2xl">💼</span>
                              <span className="font-semibold text-gray-900">士業・専門サービス</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-700">プロフェッショナル</td>
                          <td className="py-4 px-6 text-gray-700">¥119,800</td>
                          <td className="py-4 px-6 text-gray-700">月25万円削減</td>
                          <td className="py-4 px-6 text-gray-700">14.4日</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">💪</span>
                              <span className="font-semibold text-gray-900">フィットネスクラブ</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-700">プロフェッショナル</td>
                          <td className="py-4 px-6 text-gray-700">¥119,800</td>
                          <td className="py-4 px-6 text-gray-700">月21万円削減</td>
                          <td className="py-4 px-6 text-gray-700">17.1日</td>
                        </tr>
                        <tr className="border-b border-gray-200">
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">🤲</span>
                              <span className="font-semibold text-gray-900">マッサージ・整体</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-700">ベーシック</td>
                          <td className="py-4 px-6 text-gray-700">¥79,800</td>
                          <td className="py-4 px-6 text-gray-700">月17万円削減</td>
                          <td className="py-4 px-6 text-gray-700">14.1日</td>
                        </tr>
                        <tr>
                          <td className="py-4 px-6">
                            <div className="flex items-center gap-2">
                              <span className="text-2xl">🏠</span>
                              <span className="font-semibold text-gray-900">不動産仲介</span>
                            </div>
                          </td>
                          <td className="py-4 px-6 text-gray-700">プロフェッショナル</td>
                          <td className="py-4 px-6 text-gray-700">¥119,800</td>
                          <td className="py-4 px-6 text-gray-700">月23万円削減</td>
                          <td className="py-4 px-6 text-gray-700">15.7日</td>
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
                <h4 className="text-4xl font-bold text-gray-900 mb-6">競合サービス比較表</h4>
                <p className="text-xl text-gray-700 font-semibold">
                  主要AI音声応答サービスとの機能・価格比較
                </p>
              </div>

              <div className="overflow-x-auto mb-12">
                <table className="w-full bg-white rounded-2xl shadow-lg overflow-hidden">
                  <thead className="bg-blue-600 text-white">
                    <tr>
                      <th className="py-4 px-6 text-left font-bold">比較項目</th>
                      <th className="py-4 px-6 text-center font-bold">SOPHIA</th>
                      <th className="py-4 px-6 text-center font-bold">MOBI VOICE</th>
                      <th className="py-4 px-6 text-center font-bold">PKSHA Voicebot</th>
                      <th className="py-4 px-6 text-center font-bold">NTT AI電話</th>
                      <th className="py-4 px-6 text-center font-bold">IVR※</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-200">
                      <td className="py-4 px-6 font-semibold text-gray-900">月額料金</td>
                      <td className="py-4 px-6 text-center bg-blue-50"><span className="text-blue-600 font-bold">¥79,800〜</span></td>
                      <td className="py-4 px-6 text-center">¥150,000〜</td>
                      <td className="py-4 px-6 text-center">要問合せ</td>
                      <td className="py-4 px-6 text-center">¥30,000〜</td>
                      <td className="py-4 px-6 text-center">¥50,000〜</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-4 px-6 font-semibold text-gray-900">初期費用</td>
                      <td className="py-4 px-6 text-center bg-blue-50"><span className="text-blue-600 font-bold">¥0</span></td>
                      <td className="py-4 px-6 text-center">¥300,000</td>
                      <td className="py-4 px-6 text-center">要問合せ</td>
                      <td className="py-4 px-6 text-center">¥100,000〜</td>
                      <td className="py-4 px-6 text-center">¥500,000〜</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-4 px-6 font-semibold text-gray-900">設定時間</td>
                      <td className="py-4 px-6 text-center bg-blue-50"><span className="text-blue-600 font-bold">3分</span></td>
                      <td className="py-4 px-6 text-center">最短5分</td>
                      <td className="py-4 px-6 text-center">1-2ヶ月</td>
                      <td className="py-4 px-6 text-center">2-4週間</td>
                      <td className="py-4 px-6 text-center">2-4週間</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-4 px-6 font-semibold text-gray-900">AI自動応答</td>
                      <td className="py-4 px-6 text-center bg-blue-50"><span className="text-blue-600 font-bold">◎</span></td>
                      <td className="py-4 px-6 text-center">◎</td>
                      <td className="py-4 px-6 text-center">◎</td>
                      <td className="py-4 px-6 text-center">◎</td>
                      <td className="py-4 px-6 text-center">×</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-4 px-6 font-semibold text-gray-900">音声品質</td>
                      <td className="py-4 px-6 text-center bg-blue-50"><span className="text-blue-600 font-bold">◎</span></td>
                      <td className="py-4 px-6 text-center">○</td>
                      <td className="py-4 px-6 text-center">○</td>
                      <td className="py-4 px-6 text-center">○</td>
                      <td className="py-4 px-6 text-center">△</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-4 px-6 font-semibold text-gray-900">20ヶ国語対応</td>
                      <td className="py-4 px-6 text-center bg-blue-50"><span className="text-blue-600 font-bold">◎</span></td>
                      <td className="py-4 px-6 text-center">×</td>
                      <td className="py-4 px-6 text-center">×</td>
                      <td className="py-4 px-6 text-center">×</td>
                      <td className="py-4 px-6 text-center">×</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-4 px-6 font-semibold text-gray-900">自己学習</td>
                      <td className="py-4 px-6 text-center bg-blue-50"><span className="text-blue-600 font-bold">◎</span></td>
                      <td className="py-4 px-6 text-center">△</td>
                      <td className="py-4 px-6 text-center">×</td>
                      <td className="py-4 px-6 text-center">×</td>
                      <td className="py-4 px-6 text-center">×</td>
                    </tr>
                    <tr className="border-b border-gray-200">
                      <td className="py-4 px-6 font-semibold text-gray-900">24時間対応</td>
                      <td className="py-4 px-6 text-center bg-blue-50"><span className="text-blue-600 font-bold">◎</span></td>
                      <td className="py-4 px-6 text-center">○</td>
                      <td className="py-4 px-6 text-center">○</td>
                      <td className="py-4 px-6 text-center">○</td>
                      <td className="py-4 px-6 text-center">○</td>
                    </tr>
                    <tr>
                      <td className="py-4 px-6 font-semibold text-gray-900">ゼロタッチ運用</td>
                      <td className="py-4 px-6 text-center bg-blue-50"><span className="text-blue-600 font-bold">◎</span></td>
                      <td className="py-4 px-6 text-center">×</td>
                      <td className="py-4 px-6 text-center">○</td>
                      <td className="py-4 px-6 text-center">×</td>
                      <td className="py-4 px-6 text-center">×</td>
                    </tr>
                  </tbody>
                </table>
              </div>

              {/* 説明テキスト */}
              <div className="bg-blue-50 rounded-2xl p-8 mb-12">
                <div className="space-y-6">
                  <div>
                    <p className="text-sm text-gray-600 mb-2">
                      ※IVR = 「○○の方は1番を押してください」という従来型の自動音声システム
                    </p>
                  </div>

                  <div>
                    <h5 className="text-lg font-bold text-gray-900 mb-3">評価基準</h5>
                    <div className="space-y-2 text-sm text-gray-700">
                      <p>◎：優秀（標準装備・高品質）</p>
                      <p>○：良好（対応可能）</p>
                      <p>△：限定的（オプション・追加費用）</p>
                      <p>×：非対応</p>
                    </div>
                  </div>

                  <div>
                    <h5 className="text-lg font-bold text-gray-900 mb-3">ゼロタッチとは</h5>
                    <p className="text-sm text-gray-700">
                      設定変更や調整作業が不要で、AIが自動で学習・最適化を続ける運用方式です。導入後は見ているだけで成果が向上します。
                    </p>
                  </div>
                </div>
              </div>

              {/* なぜSOPHIAが選ばれるのか */}
              <div className="bg-white rounded-2xl p-8 shadow-lg">
                <h4 className="text-3xl font-bold text-gray-900 mb-8 text-center">なぜSOPHIAが選ばれるのか</h4>
                
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="text-3xl">🗣️</div>
                      <div>
                        <h5 className="text-xl font-bold text-gray-900 mb-2">本物の会話体験</h5>
                        <ul className="space-y-2 text-gray-700 text-sm">
                          <li>◎ SOPHIA: 顧客の98%が人間のオペレーターだと認識</li>
                          <li>△ 他社: 「AIっぽさ」が顧客離脱の原因に</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="text-3xl">🧠</div>
                      <div>
                        <h5 className="text-xl font-bold text-gray-900 mb-2">知性のある会話</h5>
                        <ul className="space-y-2 text-gray-700 text-sm">
                          <li>◎ SOPHIA: 世界最先端AI（Claude）搭載、状況を理解し最適な応対。常に進化し続け、自動で賢くなる</li>
                          <li>△ 他社: スクリプト依存で柔軟性に欠け、改善には追加費用</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="text-3xl">💰</div>
                      <div>
                        <h5 className="text-xl font-bold text-gray-900 mb-2">圧倒的なコストパフォーマンス</h5>
                        <ul className="space-y-2 text-gray-700 text-sm">
                          <li>◎ SOPHIA: 初期0円＋月額¥79,800〜で全機能利用可能</li>
                          <li>△ MOBI VOICE: 初期30万円＋月額15万円〜（2倍の費用）</li>
                          <li>△ PKSHA: エンタープライズ向け高額</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="text-3xl">⚡</div>
                      <div>
                        <h5 className="text-xl font-bold text-gray-900 mb-2">導入スピードの違い</h5>
                        <ul className="space-y-2 text-gray-700 text-sm">
                          <li>◎ SOPHIA: 3分で即稼働（業界最速のAIエージェント導入）</li>
                          <li>◯ MOBI VOICE: 最短5分だが設定に時間がかかる</li>
                          <li>△ PKSHA: 1-2ヶ月の導入期間が必要</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="text-3xl">🌍</div>
                      <div>
                        <h5 className="text-xl font-bold text-gray-900 mb-2">真のグローバル対応</h5>
                        <ul className="space-y-2 text-gray-700 text-sm">
                          <li>◎ SOPHIA: 20ヶ国語標準装備で追加費用なし</li>
                          <li>△ 他社: 日本語のみ、多言語は別途開発が必要</li>
                        </ul>
                      </div>
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-xl p-6 border border-gray-200">
                    <div className="flex items-start gap-3 mb-3">
                      <div className="text-3xl">🤖</div>
                      <div>
                        <h5 className="text-xl font-bold text-gray-900 mb-2">ゼロタッチ運用</h5>
                        <ul className="space-y-2 text-gray-700 text-sm">
                          <li>◎ SOPHIA: 設定後は完全自動、管理画面を見る必要すらなし</li>
                          <li>△ 他社: 日々のチューニングや管理作業が発生</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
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
                      question: 'ゼロタッチ運用とは何ですか？',
                      answer: '導入後の設定変更や管理作業が不要で、AIが自動で学習・改善を続ける運用方式です。基本的に見ているだけで成果が向上します。'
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
                      answer: '年間一括払いプランは途中解約されても返金はいたしかねます。月単位での利用をご希望の場合は、月払いプランをお選びください。'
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
                                <div className="w-8 h-8 bg-teal-100 rounded-full flex items-center justify-center flex-shrink-0">
                                  <span className="text-teal-600 font-bold">A</span>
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

              <div className="mt-8 text-center">
                <div className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden">
                  <img 
                    src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/b8f4309a5b2a8127035876b42341ae03.jpeg" 
                    alt="MIRA AIアシスタント" 
                    className="w-full h-full object-cover" 
                  />
                </div>
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  AIアシスタント「MIRA」
                </h3>
                <p className="text-lg text-gray-700 mb-8">
                  使い方がわからない？そんな時はMIRAにお任せ!!<br />
                  導入から設定、運用までMIRAがなんでもサポートします。
                </p>

                <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <i className="ri-mail-fill text-blue-600 text-3xl mb-3"></i>
                    <h4 className="font-bold text-gray-900 mb-2">メール問い合わせ自動回答</h4>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <i className="ri-search-fill text-blue-600 text-3xl mb-3"></i>
                    <h4 className="font-bold text-gray-900 mb-2">導入相談AI診断</h4>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <i className="ri-tools-fill text-blue-600 text-3xl mb-3"></i>
                    <h4 className="font-bold text-gray-900 mb-2">トラブル解決支援</h4>
                  </div>
                  <div className="bg-white rounded-xl p-6 shadow-md">
                    <i className="ri-book-open-fill text-blue-600 text-3xl mb-3"></i>
                    <h4 className="font-bold text-gray-900 mb-2">使い方ガイダンス</h4>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA Section */}
            <div className="text-center">
              <div className="relative bg-blue-600 rounded-2xl p-12 text-white overflow-hidden">
                {/* Background Image */}
                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                  <img 
                    src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/a5e25a2eb57dbaba0c1f9d86cbd9cb0f.png" 
                    alt="SOPHIA Background" 
                    className="w-full h-full object-cover opacity-20"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-600/80 via-blue-600/70 to-blue-600/80"></div>
                </div>

                {/* Content */}
                <div className="relative z-10">
                  <h4 className="text-3xl font-bold mb-4">今すぐSOPHIAを始める</h4>
                  <p className="text-xl mb-8">14日間の無料トライアル付き・初期費用無料</p>
                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Link to="/sophia/signup">
                      <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap shadow-lg">
                        今すぐ始める
                      </button>
                    </Link>
                    <button 
                      onClick={() => setShowSimulator(true)}
                      className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-blue-600 transition-all cursor-pointer whitespace-nowrap"
                    >
                      削減効果を診断
                    </button>
                  </div>
                  <p className="text-sm mt-6 opacity-90">
                    ※全プラン14日間の無料トライアル付き　※初期費用無料　※いつでもプラン変更・解約可能
                  </p>
                </div>
              </div>
            </div>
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
                    src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/6092ba823860aaeab34e124d77b9a2b3.png" 
                    alt="SOPHIA" 
                    className="h-32 w-auto drop-shadow-lg"
                  />
                </div>
                <h2 className="text-5xl font-bold text-gray-900 mb-6">導入事例</h2>
                <p className="text-2xl text-gray-700 font-semibold">
                  あなたの業界でのAIエージェント導入効果をチェック
                </p>
              </div>
            </div>

            {/* Category Navigation */}
            <div className="mb-16">
              {/* 注目の業界TOP5 */}
              <div className="bg-gradient-to-br from-blue-50 to-white rounded-2xl p-8 mb-8 border-2 border-blue-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">🏆</span>
                  注目の業界TOP5
                </h3>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="#歯科医院" 
                    className="px-6 py-3 bg-white hover:bg-blue-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-blue-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    🦷 歯科医院
                  </a>
                  <a 
                    href="#美容サロン" 
                    className="px-6 py-3 bg-white hover:bg-blue-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-blue-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    💅 美容サロン
                  </a>
                  <a 
                    href="#一般医療機関" 
                    className="px-6 py-3 bg-white hover:bg-blue-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-blue-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    🏥 一般医療機関
                  </a>
                  <a 
                    href="#動物病院" 
                    className="px-6 py-3 bg-white hover:bg-blue-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-blue-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    🐕 動物病院
                  </a>
                  <a 
                    href="#温泉旅館" 
                    className="px-6 py-3 bg-white hover:bg-blue-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-blue-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    🏨 温泉旅館
                  </a>
                </div>
              </div>

              {/* こちらの業界でも音声AIエージェントが活躍 */}
              <div className="bg-gradient-to-br from-purple-50 to-white rounded-2xl p-8 mb-8 border-2 border-purple-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">📈</span>
                  こちらの業界でも音声AIエージェントが活躍
                </h3>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="#フィットネスクラブ" 
                    className="px-6 py-3 bg-white hover:bg-purple-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-purple-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    💪 フィットネスクラブ
                  </a>
                  <a 
                    href="#不動産仲介" 
                    className="px-6 py-3 bg-white hover:bg-purple-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-purple-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    🏠 不動産仲介
                  </a>
                  <a 
                    href="#士業・専門サービス" 
                    className="px-6 py-3 bg-white hover:bg-purple-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-purple-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    💼 士業・専門サービス
                  </a>
                  <a 
                    href="#マッサージ・整体" 
                    className="px-6 py-3 bg-white hover:bg-purple-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-purple-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    🤲 マッサージ・整体
                  </a>
                </div>
              </div>

              {/* インバウンド特化 */}
              <div className="bg-gradient-to-br from-teal-50 to-white rounded-2xl p-8 border-2 border-teal-200">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <span className="text-3xl">🌍</span>
                  インバウンド特化 - 外国人観光客対応
                </h3>
                <div className="flex flex-wrap gap-4">
                  <a 
                    href="#飲食店" 
                    className="px-6 py-3 bg-white hover:bg-teal-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-teal-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    🍜 飲食店
                  </a>
                  <a 
                    href="#小売・アパレル" 
                    className="px-6 py-3 bg-white hover:bg-teal-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-teal-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    🛍️ 小売・アパレル
                  </a>
                  <a 
                    href="#交通・観光サービス" 
                    className="px-6 py-3 bg-white hover:bg-teal-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-teal-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    🚕 交通・観光サービス
                  </a>
                  <a 
                    href="#エステ・スパ" 
                    className="px-6 py-3 bg-white hover:bg-teal-600 hover:text-white text-gray-900 font-semibold rounded-full border-2 border-teal-600 transition-all cursor-pointer shadow-md hover:shadow-lg"
                  >
                    💄 エステ・スパ
                  </a>
                </div>
              </div>
            </div>

            {/* 歯科医院の事例 */}
            <div id="歯科医院" className="mb-20 scroll-mt-32">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                      <span className="text-4xl">🦷</span>
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold">歯科医院</h3>
                      <p className="text-blue-100 text-lg">医療 AI受付の成功事例</p>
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
                          <p className="text-gray-900 font-semibold">従業員8名、一般的な街の歯科医院</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">導入理由</p>
                          <p className="text-gray-900 font-semibold">受付スタッフ3名体制の人件費負担軽減</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">導入プラン</p>
                          <p className="text-gray-900 font-semibold">ベーシック（¥79,800/月）</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入前の状況 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">導入前の状況 - よくある歯科医院の課題</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">受付スタッフ3名で月75万円の人件費</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">夜間・休日対応不可で急患の方への対応困難</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">予約管理が煩雑でダブルブッキングが時々発生</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">患者さんの症状確認に時間がかかる</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
                      <h5 className="text-lg font-bold text-gray-900 mb-2">院長先生の悩み</h5>
                      <p className="text-gray-700 italic">
                        「急患対応のニーズはあるのですが、診療時間外は電話に出られません。月間約800件の電話対応で、受付スタッフも疲弊気味でした」
                      </p>
                    </div>
                  </div>

                  {/* AIエージェント『SOPHIA』を導入した結果 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">AIエージェント『SOPHIA』を導入した結果</h4>
                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 border-2 border-blue-200">
                      <div className="space-y-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <i className="ri-user-voice-fill text-white text-xl"></i>
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-700 mb-2"><strong>患者さん:</strong> 「歯が痛くて眠れません...」</p>
                            <p className="text-blue-600 font-semibold mb-2"><strong>SOPHIA:</strong> 「症状をお聞かせください。状況を確認いたします」</p>
                            <div className="flex items-center gap-2 text-sm text-gray-600 mt-3">
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>症状聞き取り</span>
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>緊急度確認</span>
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>翌朝一番の予約確保</span>
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>応急対応案内</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SOPHIA（AI受付エージェント）の役割 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">SOPHIA（AI受付エージェント）の役割</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-24-hours-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">24時間の急患相談・症状ヒアリング</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-calendar-check-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">初診・再診の予約受付と最適化</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-information-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">診療時間・料金案内などの基本対応</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-file-list-3-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">症状内容の整理と適切な案内</h5>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AIエージェント『SOPHIA』導入後の成果 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-6">AIエージェント『SOPHIA』導入後の成果</h4>
                    
                    <div className="space-y-6">
                      {/* 1. 24時間急患対応が実現 */}
                      <div className="bg-gradient-to-br from-teal-50 to-white rounded-xl p-6 border-2 border-teal-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">1</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">24時間急患対応が実現</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-teal-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">夜間・休日の急患相談を即座に受付</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-teal-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">症状の緊急度を適切に判定し、優先度付け</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-teal-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">応急処置のアドバイスで患者様の不安を軽減</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* 2. 受付スタッフが本来業務に集中 */}
                      <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 border-2 border-blue-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">2</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">受付スタッフが本来業務に集中</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">電話対応から解放されて患者ケアに専念</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">診療補助時間をしっかり確保</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">重要業務に集中できるように</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* 3. 予約管理の完全自動化 */}
                      <div className="bg-gradient-to-br from-purple-50 to-white rounded-xl p-6 border-2 border-purple-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">3</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">予約管理の完全自動化</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">ダブルブッキングが完全になくなった</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">患者さんに最適な時間枠を自動提案</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">来院準備のサポートまで自動化</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入後の院長先生の声 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">導入後の院長先生の声</h4>
                    <div className="bg-gradient-to-br from-yellow-50 to-white rounded-xl p-8 border-2 border-yellow-300">
                      <div className="flex items-start gap-4">
                        <div className="text-5xl">💬</div>
                        <div className="flex-1">
                          <p className="text-lg text-gray-700 leading-relaxed italic">
                            「正直、AIエージェントで患者対応ができるとは思っていませんでした。でも実際に使ってみると、人間の受付スタッフより丁寧で、患者さんからの評価も高いんです。ゼロタッチ管理により、院長先生は患者対応に集中できるようになり、医院全体の雰囲気も良くなりました」
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入で実現した変化 */}
                  <div>
                    <h4 className="text-3xl font-bold text-gray-900 mb-6 text-center">導入で実現した変化</h4>
                    
                    <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl p-8 text-white text-center mb-8">
                      <p className="text-3xl font-bold mb-2">年間削減効果：804万円 + 新規患者獲得増</p>
                    </div>

                    {/* ビフォーアフター比較 */}
                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                      {/* Before */}
                      <div className="bg-red-50 rounded-2xl p-8 border-2 border-red-200">
                        <div className="text-center mb-6">
                          <div className="text-4xl mb-3">❌</div>
                          <h5 className="text-2xl font-bold text-gray-900 mb-2">導入前</h5>
                          <p className="text-red-600 font-semibold">月間コスト：75万円</p>
                        </div>
                        <div className="space-y-4">
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">人件費</p>
                            <p className="text-2xl font-bold text-gray-900">¥750,000</p>
                            <p className="text-xs text-gray-500">受付スタッフ3名</p>
                          </div>
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">対応時間</p>
                            <p className="text-xl font-bold text-gray-900">平日9-18時のみ</p>
                            <p className="text-xs text-gray-500">夜間・休日対応不可</p>
                          </div>
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">月間対応件数</p>
                            <p className="text-xl font-bold text-gray-900">約500件</p>
                            <p className="text-xs text-gray-500">取りこぼし約300件</p>
                          </div>
                        </div>
                      </div>

                      {/* After */}
                      <div className="bg-blue-50 rounded-2xl p-8 border-2 border-blue-600">
                        <div className="text-center mb-6">
                          <div className="text-4xl mb-3">✅</div>
                          <h5 className="text-2xl font-bold text-gray-900 mb-2">導入後</h5>
                          <p className="text-blue-600 font-semibold">月間コスト：7.98万円</p>
                        </div>
                        <div className="space-y-4">
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">AIエージェント費用</p>
                            <p className="text-2xl font-bold text-blue-600">¥79,800</p>
                            <p className="text-xs text-gray-500">ベーシックプラン</p>
                          </div>
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">対応時間</p>
                            <p className="text-xl font-bold text-blue-600">24時間365日</p>
                            <p className="text-xs text-gray-500">完全自動対応</p>
                          </div>
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">月間対応件数</p>
                            <p className="text-xl font-bold text-blue-600">約800件</p>
                            <p className="text-xs text-gray-500">取りこぼしゼロ</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 削減効果の詳細 */}
                    <div className="bg-gradient-to-br from-teal-50 to-white rounded-2xl p-8 border-2 border-teal-200">
                      <h5 className="text-2xl font-bold text-gray-900 mb-6 text-center">具体的な削減効果</h5>
                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-money-dollar-circle-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">月間削減額</p>
                          <p className="text-3xl font-bold text-teal-600 mb-1">¥67万円</p>
                          <p className="text-xs text-gray-500">人件費削減</p>
                        </div>
                        <div className="text-center">
                          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-calendar-check-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">年間削減額</p>
                          <p className="text-3xl font-bold text-blue-600 mb-1">¥804万円</p>
                          <p className="text-xs text-gray-500">年間効果</p>
                        </div>
                        <div className="text-center">
                          <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-line-chart-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">新規患者増加</p>
                          <p className="text-3xl font-bold text-purple-600 mb-1">+165%</p>
                          <p className="text-xs text-gray-500">24時間対応効果</p>
                        </div>
                      </div>
                    </div>

                    {/* 投資回収期間 */}
                    <div className="mt-8 bg-yellow-50 rounded-2xl p-8 border-2 border-yellow-300 text-center">
                      <div className="flex items-center justify-center gap-4 mb-4">
                        <i className="ri-time-fill text-yellow-600 text-4xl"></i>
                        <div>
                          <p className="text-lg text-gray-700 font-semibold">投資回収期間</p>
                          <p className="text-4xl font-bold text-yellow-600">3.6日</p>
                        </div>
                      </div>
                      <p className="text-gray-700">
                        月額¥79,800の投資が、わずか3.6日で回収できる驚異的なROI
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 美容サロンの事例 */}
            <div id="美容サロン" className="mb-20 scroll-mt-32">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                      <span className="text-4xl">💅</span>
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold">美容サロン</h3>
                      <p className="text-blue-100 text-lg">美容サロン AI予約システムの実績</p>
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
                          <p className="text-gray-900 font-semibold">従業員6名、地域密着型美容サロン</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">課題</p>
                          <p className="text-gray-900 font-semibold">夜間予約の取りこぼし防止と施術メニュー案内効率化</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">導入プラン</p>
                          <p className="text-gray-900 font-semibold">ベーシック（¥79,800/月）</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入前の状況 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">導入前の状況 - 美容サロンでよくある課題</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">受付スタッフ2名で月50万円の人件費</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">仕事帰りのお客様の予約希望に対応不可</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">施術メニューの説明に時間がかかる</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">新規・リピート顧客の管理が煩雑</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
                      <h5 className="text-lg font-bold text-gray-900 mb-2">オーナー様の悩み</h5>
                      <p className="text-gray-700 italic">
                        「働く女性のお客様が多いのですが、営業時間外の予約希望が非常に多く、機会損失が発生していました。また、施術メニューが豊富で説明に時間がかかり、効率が悪化していました」
                      </p>
                    </div>
                  </div>

                  {/* AIエージェント『SOPHIA』を導入した結果 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">AIエージェント『SOPHIA』を導入した結果</h4>
                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 border-2 border-blue-200">
                      <div className="space-y-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <i className="ri-user-voice-fill text-white text-xl"></i>
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-700 mb-2"><strong>お客様:</strong> 「カラーとカットをお願いしたいのですが...」</p>
                            <p className="text-blue-600 font-semibold mb-2"><strong>SOPHIA:</strong> 「ありがとうございます。ご希望のお時間はございますか？」</p>
                            <div className="flex items-center gap-2 text-sm text-gray-600 mt-3">
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>施術内容・所要時間確認</span>
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>スタイリスト空き確認</span>
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>予約確定・事前準備案内</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SOPHIA（AI受付エージェント）の専門機能 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">SOPHIA（AI受付エージェント）の専門機能</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-24-hours-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">24時間の施術予約受付・メニュー案内</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-user-heart-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">お客様の髪質・希望に応じた基本的な提案</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-calendar-check-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">スタイリストのスケジュール管理・最適マッチング</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-money-dollar-circle-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">施術料金・所要時間の詳細説明</h5>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AIエージェント『SOPHIA』による改善 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-6">AIエージェント『SOPHIA』による改善</h4>
                    
                    <div className="space-y-6">
                      {/* 1. 24時間予約受付の実現 */}
                      <div className="bg-gradient-to-br from-teal-50 to-white rounded-xl p-6 border-2 border-teal-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">1</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">24時間予約受付の実現</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-teal-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">仕事帰り・休日の予約希望を完全フォロー</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-teal-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">施術メニューの詳細説明で事前の不安解消</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-teal-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">予約から来店までのスムーズな流れ構築</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* 2. 顧客満足度の向上 */}
                      <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 border-2 border-blue-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">2</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">顧客満足度の向上</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">個人の髪質・ライフスタイルに応じた提案</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">施術時間・料金の明確な事前案内</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">リピート予約の自動リマインド機能</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* 3. スタイリストの効率化 */}
                      <div className="bg-gradient-to-br from-purple-50 to-white rounded-xl p-6 border-2 border-purple-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">3</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">スタイリストの効率化</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">電話対応から解放され、施術に集中</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">事前情報が整理されているため準備時間短縮</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">新規顧客への丁寧なカウンセリング時間確保</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入後のオーナー様の声 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">導入後のオーナー様の声</h4>
                    <div className="bg-gradient-to-br from-yellow-50 to-white rounded-xl p-8 border-2 border-yellow-300">
                      <div className="flex items-start gap-4">
                        <div className="text-5xl">💬</div>
                        <div className="flex-1">
                          <p className="text-lg text-gray-700 leading-relaxed italic">
                            「AIエージェントのおかげで、夜遅くでも予約を受けられるようになり、新規のお客様が大幅に増えました。スタイリストも電話に出る必要がなくなって、お客様との時間をもっと大切にできるようになりました」
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入で実現した変化 */}
                  <div>
                    <h4 className="text-3xl font-bold text-gray-900 mb-6 text-center">導入で実現した変化</h4>
                    
                    <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl p-8 text-white text-center mb-8">
                      <p className="text-3xl font-bold mb-2">年間削減効果：504万円 + リピート売上向上</p>
                    </div>

                    {/* ビフォーアフター比較 */}
                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                      {/* Before */}
                      <div className="bg-red-50 rounded-2xl p-8 border-2 border-red-200">
                        <div className="text-center mb-6">
                          <div className="text-4xl mb-3">❌</div>
                          <h5 className="text-2xl font-bold text-gray-900 mb-2">導入前</h5>
                          <p className="text-red-600 font-semibold">月間コスト：50万円</p>
                        </div>
                        <div className="space-y-4">
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">人件費</p>
                            <p className="text-2xl font-bold text-gray-900">¥500,000</p>
                            <p className="text-xs text-gray-500">受付スタッフ2名</p>
                          </div>
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">対応時間</p>
                            <p className="text-xl font-bold text-gray-900">平日10-19時のみ</p>
                            <p className="text-xs text-gray-500">夜間・休日対応不可</p>
                          </div>
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">月間予約件数</p>
                            <p className="text-xl font-bold text-gray-900">約400件</p>
                            <p className="text-xs text-gray-500">取りこぼし約200件</p>
                          </div>
                        </div>
                      </div>

                      {/* After */}
                      <div className="bg-blue-50 rounded-2xl p-8 border-2 border-blue-600">
                        <div className="text-center mb-6">
                          <div className="text-4xl mb-3">✅</div>
                          <h5 className="text-2xl font-bold text-gray-900 mb-2">導入後</h5>
                          <p className="text-blue-600 font-semibold">月間コスト：7.98万円</p>
                        </div>
                        <div className="space-y-4">
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">AIエージェント費用</p>
                            <p className="text-2xl font-bold text-blue-600">¥79,800</p>
                            <p className="text-xs text-gray-500">ベーシックプラン</p>
                          </div>
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">対応時間</p>
                            <p className="text-xl font-bold text-blue-600">24時間365日</p>
                            <p className="text-xs text-gray-500">完全自動対応</p>
                          </div>
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">月間予約件数</p>
                            <p className="text-xl font-bold text-blue-600">約600件</p>
                            <p className="text-xs text-gray-500">取りこぼしゼロ</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 削減効果の詳細 */}
                    <div className="bg-gradient-to-br from-teal-50 to-white rounded-2xl p-8 border-2 border-teal-200">
                      <h5 className="text-2xl font-bold text-gray-900 mb-6 text-center">具体的な削減効果</h5>
                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-money-dollar-circle-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">月間削減額</p>
                          <p className="text-3xl font-bold text-teal-600 mb-1">¥42万円</p>
                          <p className="text-xs text-gray-500">人件費削減</p>
                        </div>
                        <div className="text-center">
                          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-calendar-check-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">年間削減額</p>
                          <p className="text-3xl font-bold text-blue-600 mb-1">¥504万円</p>
                          <p className="text-xs text-gray-500">年間効果</p>
                        </div>
                        <div className="text-center">
                          <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-line-chart-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">リピート率向上</p>
                          <p className="text-3xl font-bold text-purple-600 mb-1">+17pt</p>
                          <p className="text-xs text-gray-500">顧客満足度向上</p>
                        </div>
                      </div>
                    </div>

                    {/* 投資回収期間 */}
                    <div className="mt-8 bg-yellow-50 rounded-2xl p-8 border-2 border-yellow-300 text-center">
                      <div className="flex items-center justify-center gap-4 mb-4">
                        <i className="ri-time-fill text-yellow-600 text-4xl"></i>
                        <div>
                          <p className="text-lg text-gray-700 font-semibold">投資回収期間</p>
                          <p className="text-4xl font-bold text-yellow-600">5.7日</p>
                        </div>
                      </div>
                      <p className="text-gray-700">
                        月額¥79,800の投資が、わずか5.7日で回収できる驚異的なROI
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 一般医療機関の事例 */}
            <div id="一般医療機関" className="mb-20 scroll-mt-32">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                      <span className="text-4xl">🏥</span>
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold">一般医療機関</h3>
                      <p className="text-blue-100 text-lg">医療 AI受付による多診療科対応</p>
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
                          <p className="text-gray-900 font-semibold">従業員15名、内科・外科クリニック</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">課題</p>
                          <p className="text-gray-900 font-semibold">多診療科の予約管理効率化と患者様対応品質向上</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">導入プラン</p>
                          <p className="text-gray-900 font-semibold">プロフェッショナル（¥119,800/月）</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入前の状況 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">導入前の状況 - 一般医療機関でよくある課題</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">受付スタッフ4名で月100万円の人件費</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">複数診療科の予約調整が複雑</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">患者様の症状確認に時間がかかる</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">検査・処置の事前説明が不十分</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
                      <h5 className="text-lg font-bold text-gray-900 mb-2">院長先生の悩み</h5>
                      <p className="text-gray-700 italic">
                        「内科・外科・整形外科など複数診療科があるため、適切な診療科への振り分けや予約調整が複雑で、受付スタッフの負担が大きく、患者様をお待たせすることが多々ありました」
                      </p>
                    </div>
                  </div>

                  {/* AIエージェント『SOPHIA』を導入した結果 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">AIエージェント『SOPHIA』を導入した結果</h4>
                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 border-2 border-blue-200">
                      <div className="space-y-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <i className="ri-user-voice-fill text-white text-xl"></i>
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-700 mb-2"><strong>患者様:</strong> 「腰の痛みで相談したいのですが...」</p>
                            <p className="text-blue-600 font-semibold mb-2"><strong>SOPHIA:</strong> 「腰痛でお困りですね。どちらの診療科をご希望でしょうか?」</p>
                            <div className="flex items-center gap-2 text-sm text-gray-600 mt-3">
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>症状内容確認</span>
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>診療科案内・情報提供</span>
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>最適な予約時間案内</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SOPHIA（AI受付エージェント）の専門対応 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">SOPHIA（AI受付エージェント）の専門対応</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-hospital-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">複数診療科の予約受付・基本的な診療科案内</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-stethoscope-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">患者様の症状聞き取り・基本的な検査案内</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-calendar-check-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">診察予約の最適化・待ち時間短縮サポート</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-file-list-3-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">検査・処置の事前説明・準備案内</h5>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AIエージェント『SOPHIA』による効果 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-6">AIエージェント『SOPHIA』による効果</h4>
                    
                    <div className="space-y-6">
                      {/* 1. 診療科案内の最適化 */}
                      <div className="bg-gradient-to-br from-teal-50 to-white rounded-xl p-6 border-2 border-teal-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">1</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">診療科案内の最適化</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-teal-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">症状内容に応じた基本的な診療科案内</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-teal-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">専門医のスケジュールを考慮した予約調整</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-teal-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">患者様の待ち時間大幅短縮</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* 2. 予約管理の効率化 */}
                      <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 border-2 border-blue-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">2</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">予約管理の効率化</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">複数診療科の一元管理で調整ミス解消</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">検査・処置予約の自動最適化</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">キャンセル・変更への即座対応</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* 3. 患者様サービスの向上 */}
                      <div className="bg-gradient-to-br from-purple-50 to-white rounded-xl p-6 border-2 border-purple-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">3</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">患者様サービスの向上</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">詳細な症状確認で診察準備の充実</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">検査内容・注意事項の事前説明</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">フォローアップ診察の自動リマインド</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入後の院長先生の声 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">導入後の院長先生の声</h4>
                    <div className="bg-gradient-to-br from-yellow-50 to-white rounded-xl p-8 border-2 border-yellow-300">
                      <div className="flex items-start gap-4">
                        <div className="text-5xl">💬</div>
                        <div className="flex-1">
                          <p className="text-lg text-gray-700 leading-relaxed italic">
                            「複数診療科の予約管理が本当にスムーズになりました。患者様も適切な診療科で無駄なく受診していただけるようになり、診察の質が向上しました。受付スタッフも患者様への丁寧な対応により時間をかけられるようになっています」
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入で実現した変化 */}
                  <div>
                    <h4 className="text-3xl font-bold text-gray-900 mb-6 text-center">導入で実現した変化</h4>
                    
                    <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl p-8 text-white text-center mb-8">
                      <p className="text-3xl font-bold mb-2">年間削減効果：1,056万円 + 診察効率向上</p>
                    </div>

                    {/* ビフォーアフター比較 */}
                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                      {/* Before */}
                      <div className="bg-red-50 rounded-2xl p-8 border-2 border-red-200">
                        <div className="text-center mb-6">
                          <div className="text-4xl mb-3">❌</div>
                          <h5 className="text-2xl font-bold text-gray-900 mb-2">導入前</h5>
                          <p className="text-red-600 font-semibold">月間コスト：100万円</p>
                        </div>
                        <div className="space-y-4">
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">人件費</p>
                            <p className="text-2xl font-bold text-gray-900">¥1,000,000</p>
                            <p className="text-xs text-gray-500">受付スタッフ4名</p>
                          </div>
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">対応時間</p>
                            <p className="text-xl font-bold text-gray-900">平日9-18時のみ</p>
                            <p className="text-xs text-gray-500">夜間・休日対応不可</p>
                          </div>
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">月間対応件数</p>
                            <p className="text-xl font-bold text-gray-900">約700件</p>
                            <p className="text-xs text-gray-500">診療科振り分けミス多発</p>
                          </div>
                        </div>
                      </div>

                      {/* After */}
                      <div className="bg-blue-50 rounded-2xl p-8 border-2 border-blue-600">
                        <div className="text-center mb-6">
                          <div className="text-4xl mb-3">✅</div>
                          <h5 className="text-2xl font-bold text-gray-900 mb-2">導入後</h5>
                          <p className="text-blue-600 font-semibold">月間コスト：11.98万円</p>
                        </div>
                        <div className="space-y-4">
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">AIエージェント費用</p>
                            <p className="text-2xl font-bold text-blue-600">¥119,800</p>
                            <p className="text-xs text-gray-500">プロフェッショナルプラン</p>
                          </div>
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">対応時間</p>
                            <p className="text-xl font-bold text-blue-600">24時間365日</p>
                            <p className="text-xs text-gray-500">完全自動対応</p>
                          </div>
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">月間対応件数</p>
                            <p className="text-xl font-bold text-blue-600">約900件</p>
                            <p className="text-xs text-gray-500">診療科振り分け最適化</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 削減効果の詳細 */}
                    <div className="bg-gradient-to-br from-teal-50 to-white rounded-2xl p-8 border-2 border-teal-200">
                      <h5 className="text-2xl font-bold text-gray-900 mb-6 text-center">具体的な削減効果</h5>
                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-money-dollar-circle-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">月間削減額</p>
                          <p className="text-3xl font-bold text-teal-600 mb-1">¥88万円</p>
                          <p className="text-xs text-gray-500">人件費削減</p>
                        </div>
                        <div className="text-center">
                          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-calendar-check-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">年間削減額</p>
                          <p className="text-3xl font-bold text-blue-600 mb-1">¥1,056万円</p>
                          <p className="text-xs text-gray-500">年間効果</p>
                        </div>
                        <div className="text-center">
                          <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-line-chart-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">診察効率向上</p>
                          <p className="text-3xl font-bold text-purple-600 mb-1">+28%</p>
                          <p className="text-xs text-gray-500">待ち時間短縮</p>
                        </div>
                      </div>
                    </div>

                    {/* 投資回収期間 */}
                    <div className="mt-8 bg-yellow-50 rounded-2xl p-8 border-2 border-yellow-300 text-center">
                      <div className="flex items-center justify-center gap-4 mb-4">
                        <i className="ri-time-fill text-yellow-600 text-4xl"></i>
                        <div>
                          <p className="text-lg text-gray-700 font-semibold">投資回収期間</p>
                          <p className="text-4xl font-bold text-yellow-600">4.1日</p>
                        </div>
                      </div>
                      <p className="text-gray-700">
                        月額¥119,800の投資が、わずか4.1日で回収できる驚異的なROI
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 動物病院の事例 */}
            <div id="動物病院" className="mb-20 scroll-mt-32">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                      <span className="text-4xl">🐕</span>
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold">動物病院</h3>
                      <p className="text-blue-100 text-lg">ペット緊急対応特化のAIエージェント</p>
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
                          <p className="text-gray-900 font-semibold">従業員10名、地域密着型動物病院</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">課題</p>
                          <p className="text-gray-900 font-semibold">夜間緊急対応と飼い主様への適切な案内強化</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">導入プラン</p>
                          <p className="text-gray-900 font-semibold">プロフェッショナル（¥119,800/月）</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入前の状況 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">導入前の状況 - 動物病院でよくある課題</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">受付スタッフ3名で月75万円の人件費</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">夜間・休日のペット緊急時対応不可</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">症状説明の聞き取りに時間がかかる</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">飼い主様の不安軽減サポート不足</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
                      <h5 className="text-lg font-bold text-gray-900 mb-2">院長先生の悩み</h5>
                      <p className="text-gray-700 italic">
                        「ペットの体調は急変することが多く、夜間でも相談したい飼い主様が多いのですが、24時間対応は人的に困難でした。また、飼い主様の不安を和らげる丁寧な対応に時間をかけたいのですが、電話対応で手一杯の状況でした」
                      </p>
                    </div>
                  </div>

                  {/* AIエージェント『SOPHIA』を導入した結果 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">AIエージェント『SOPHIA』を導入した結果</h4>
                    <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 border-2 border-blue-200">
                      <div className="space-y-6">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <i className="ri-user-voice-fill text-white text-xl"></i>
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-700 mb-2"><strong>飼い主様:</strong> 「うちの猫が急に元気がなくて心配で...」</p>
                            <p className="text-blue-600 font-semibold mb-2"><strong>SOPHIA:</strong> 「ご心配ですね。どのような症状でしょうか？」</p>
                            <div className="flex items-center gap-2 text-sm text-gray-600 mt-3">
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>症状詳細聞き取り</span>
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>緊急度確認</span>
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>適切な対応案内・予約手配</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SOPHIA（AI受付エージェント）の役割 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">SOPHIA（AI受付エージェント）の役割</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-24-hours-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">24時間のペット症状相談・緊急対応案内</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-calendar-check-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">診察予約受付・ワクチン・健康診断の案内</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-heart-pulse-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">飼い主様の不安軽減サポート・基本的なアドバイス</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-file-list-3-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">症状内容の整理と適切な案内</h5>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AIエージェント『SOPHIA』による成果 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-6">AIエージェント『SOPHIA』による成果</h4>
                    
                    <div className="space-y-6">
                      {/* 1. 24時間緊急相談対応 */}
                      <div className="bg-gradient-to-br from-teal-50 to-white rounded-xl p-6 border-2 border-teal-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">1</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">24時間緊急相談対応</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-teal-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">夜間・休日のペット緊急時に即座対応</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-teal-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">症状の詳細聞き取りで適切な判断サポート</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-teal-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">飼い主様の不安軽減と安心感の提供</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* 2. 診察効率の向上 */}
                      <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 border-2 border-blue-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">2</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">診察効率の向上</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">事前症状確認で診察時間の短縮</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">緊急度に応じた適切な診察順序の提案</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">ワクチン・健康診断の自動リマインド</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* 3. 飼い主様サービスの充実 */}
                      <div className="bg-gradient-to-br from-purple-50 to-white rounded-xl p-6 border-2 border-purple-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">3</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">飼い主様サービスの充実</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">丁寧な症状聞き取りで信頼関係構築</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">ペットケアの基本的なアドバイス提供</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">フォローアップ連絡での継続サポート</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入後の院長先生の声 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">導入後の院長先生の声</h4>
                    <div className="bg-gradient-to-br from-yellow-50 to-white rounded-xl p-8 border-2 border-yellow-300">
                      <div className="flex items-start gap-4">
                        <div className="text-5xl">💬</div>
                        <div className="flex-1">
                          <p className="text-lg text-gray-700 leading-relaxed italic">
                            「夜中にペットの調子が悪くなった飼い主様にとって、AIエージェントは本当に心強い存在です。適切な対応案内で安心していただけますし、朝一番で来院される時には症状も整理されていて、診察がとてもスムーズになりました」
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入で実現した変化 */}
                  <div>
                    <h4 className="text-3xl font-bold text-gray-900 mb-6 text-center">導入で実現した変化</h4>
                    
                    <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl p-8 text-white text-center mb-8">
                      <p className="text-3xl font-bold mb-2">年間削減効果：756万円 + 緊急対応による信頼向上</p>
                    </div>

                    {/* ビフォーアフター比較 */}
                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                      {/* Before */}
                      <div className="bg-red-50 rounded-2xl p-8 border-2 border-red-200">
                        <div className="text-center mb-6">
                          <div className="text-4xl mb-3">❌</div>
                          <h5 className="text-2xl font-bold text-gray-900 mb-2">導入前</h5>
                          <p className="text-red-600 font-semibold">月間コスト：75万円</p>
                        </div>
                        <div className="space-y-4">
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">人件費</p>
                            <p className="text-2xl font-bold text-gray-900">¥750,000</p>
                            <p className="text-xs text-gray-500">受付スタッフ3名</p>
                          </div>
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">対応時間</p>
                            <p className="text-xl font-bold text-gray-900">平日9-19時のみ</p>
                            <p className="text-xs text-gray-500">夜間・休日対応不可</p>
                          </div>
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">月間対応件数</p>
                            <p className="text-xl font-bold text-gray-900">約600件</p>
                            <p className="text-xs text-gray-500">緊急時取りこぼし多数</p>
                          </div>
                        </div>
                      </div>

                      {/* After */}
                      <div className="bg-blue-50 rounded-2xl p-8 border-2 border-blue-600">
                        <div className="text-center mb-6">
                          <div className="text-4xl mb-3">✅</div>
                          <h5 className="text-2xl font-bold text-gray-900 mb-2">導入後</h5>
                          <p className="text-blue-600 font-semibold">月間コスト：11.98万円</p>
                        </div>
                        <div className="space-y-4">
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">AIエージェント費用</p>
                            <p className="text-2xl font-bold text-blue-600">¥119,800</p>
                            <p className="text-xs text-gray-500">プロフェッショナルプラン</p>
                          </div>
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">対応時間</p>
                            <p className="text-xl font-bold text-blue-600">24時間365日</p>
                            <p className="text-xs text-gray-500">完全自動対応</p>
                          </div>
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">月間対応件数</p>
                            <p className="text-xl font-bold text-blue-600">約800件</p>
                            <p className="text-xs text-gray-500">緊急時も完全対応</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 削減効果の詳細 */}
                    <div className="bg-gradient-to-br from-teal-50 to-white rounded-2xl p-8 border-2 border-teal-200">
                      <h5 className="text-2xl font-bold text-gray-900 mb-6 text-center">具体的な削減効果</h5>
                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-money-dollar-circle-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">月間削減額</p>
                          <p className="text-3xl font-bold text-teal-600 mb-1">¥63万円</p>
                          <p className="text-xs text-gray-500">人件費削減</p>
                        </div>
                        <div className="text-center">
                          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-calendar-check-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">年間削減額</p>
                          <p className="text-3xl font-bold text-blue-600 mb-1">¥756万円</p>
                          <p className="text-xs text-gray-500">年間効果</p>
                        </div>
                        <div className="text-center">
                          <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-line-chart-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">新規患者増加</p>
                          <p className="text-3xl font-bold text-purple-600 mb-1">+33%</p>
                          <p className="text-xs text-gray-500">24時間対応効果</p>
                        </div>
                      </div>
                    </div>

                    {/* 投資回収期間 */}
                    <div className="mt-8 bg-yellow-50 rounded-2xl p-8 border-2 border-yellow-300 text-center">
                      <div className="flex items-center justify-center gap-4 mb-4">
                        <i className="ri-time-fill text-yellow-600 text-4xl"></i>
                        <div>
                          <p className="text-lg text-gray-700 font-semibold">投資回収期間</p>
                          <p className="text-4xl font-bold text-yellow-600">5.7日</p>
                        </div>
                      </div>
                      <p className="text-gray-700">
                        月額¥119,800の投資が、わずか5.7日で回収できる驚異的なROI
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 温泉旅館の事例 */}
            <div id="温泉旅館" className="mb-20 scroll-mt-32">
              <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-200">
                {/* Header */}
                <div className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-8">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center">
                      <span className="text-4xl">🏨</span>
                    </div>
                    <div>
                      <h3 className="text-3xl font-bold">温泉旅館（インバウンド対応）</h3>
                      <p className="text-blue-100 text-lg">20ヶ国語対応のAIエージェントによる宿泊業革新</p>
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
                          <p className="text-gray-900 font-semibold">従業員20名、温泉旅館</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">課題</p>
                          <p className="text-gray-900 font-semibold">宿泊予約の取りこぼし防止と多言語対応強化</p>
                        </div>
                        <div>
                          <p className="text-sm text-gray-600 mb-1">導入プラン</p>
                          <p className="text-gray-900 font-semibold">プロフェッショナル（¥119,800/月）</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入前の状況 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">導入前の状況 - 宿泊・観光業でよくある課題</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">フロントスタッフ3名で月90万円の人件費</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">夜間・早朝の宿泊問い合わせ対応不可</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">外国人観光客への対応に課題</p>
                          </div>
                        </div>
                      </div>
                      <div className="bg-red-50 rounded-xl p-6 border-2 border-red-200">
                        <div className="flex items-start gap-3">
                          <i className="ri-close-circle-fill text-red-600 text-2xl mt-1"></i>
                          <div>
                            <p className="text-gray-900 font-semibold">繁忙期の予約調整が複雑</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 bg-blue-50 rounded-xl p-6 border-l-4 border-blue-600">
                      <h5 className="text-lg font-bold text-gray-900 mb-2">支配人様の悩み</h5>
                      <p className="text-gray-700 italic">
                        「インバウンド需要が回復してきましたが、夜間の海外からの予約問い合わせに対応できず、機会損失が発生していました。また、言語の壁で外国人のお客様への案内が十分にできていませんでした」
                      </p>
                    </div>
                  </div>

                  {/* 多言語対応AIエージェント『SOPHIA』を導入した結果 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">🌍 多言語対応AIエージェント『SOPHIA』を導入した結果</h4>
                    
                    <div className="space-y-6">
                      {/* 英語での対応例 */}
                      <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-8 border-2 border-blue-200">
                        <h5 className="text-xl font-bold text-gray-900 mb-4">英語での対応例</h5>
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <i className="ri-user-voice-fill text-white text-xl"></i>
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-700 mb-2"><strong>Customer:</strong> "Hello, do you have availability for next weekend? We're a group of 4 people."</p>
                            <p className="text-blue-600 font-semibold mb-2"><strong>SOPHIA:</strong> "Thank you for your inquiry. Let me check our availability for next weekend. What type of rooms would you prefer?"</p>
                            <div className="flex items-center gap-2 text-sm text-gray-600 mt-3">
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>宿泊希望詳細確認（英語）</span>
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>空室状況確認</span>
                              <i className="ri-arrow-right-line text-blue-600"></i>
                              <span>最適プラン提案・予約確定（英語）</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* 中国語での対応例 */}
                      <div className="bg-gradient-to-br from-teal-50 to-white rounded-xl p-8 border-2 border-teal-200">
                        <h5 className="text-xl font-bold text-gray-900 mb-4">中国語での対応例</h5>
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <i className="ri-user-voice-fill text-white text-xl"></i>
                          </div>
                          <div className="flex-1">
                            <p className="text-gray-700 mb-2"><strong>Customer:</strong> "你好，请问下个月有温泉房间吗？"</p>
                            <p className="text-teal-600 font-semibold"><strong>SOPHIA:</strong> "您好，感谢您的咨询。请告诉我您希望的入住日期。"</p>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* SOPHIA（AI受付エージェント）の国際対応機能 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">SOPHIA（AI受付エージェント）の国際対応機能</h4>
                    <div className="grid md:grid-cols-2 gap-4">
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-global-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">24時間の多言語宿泊予約受付・空室状況案内</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-translate-2 text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">20ヶ国語での宿泊プラン・お部屋タイプの詳細説明</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-map-pin-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">観光情報・周辺施設の多言語案内サポート</h5>
                        </div>
                      </div>
                      <div className="bg-white rounded-xl p-6 border-2 border-blue-200 hover:border-blue-600 transition-all">
                        <div className="flex items-center gap-3 mb-3">
                          <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                            <i className="ri-refresh-fill text-white text-xl"></i>
                          </div>
                          <h5 className="text-lg font-bold text-gray-900">言語自動検出・瞬時切り替え対応</h5>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* AIエージェント『SOPHIA』による革新 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-6">AIエージェント『SOPHIA』による革新</h4>
                    
                    <div className="space-y-6">
                      {/* 1. 24時間多言語予約受付の実現 */}
                      <div className="bg-gradient-to-br from-teal-50 to-white rounded-xl p-6 border-2 border-teal-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-teal-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">1</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">24時間多言語予約受付の実現</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-teal-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">海外からの時差問い合わせにも各国語で即座対応</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-teal-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">宿泊プランの詳細説明で予約率向上</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-teal-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">キャンセル待ち管理の多言語自動化</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* 2. インバウンド稼働率の劇的向上 */}
                      <div className="bg-gradient-to-br from-blue-50 to-white rounded-xl p-6 border-2 border-blue-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-blue-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">2</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">インバウンド稼働率の劇的向上</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">深夜・早朝の外国人予約機会を完全獲得</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">直前予約への多言語柔軟対応</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-blue-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">繁忙期の効率的な部屋割り調整</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>

                      {/* 3. 外国人ゲストサービスの充実 */}
                      <div className="bg-gradient-to-br from-purple-50 to-white rounded-xl p-6 border-2 border-purple-200">
                        <div className="flex items-start gap-4">
                          <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center flex-shrink-0">
                            <span className="text-white text-xl font-bold">3</span>
                          </div>
                          <div className="flex-1">
                            <h5 className="text-xl font-bold text-gray-900 mb-3">外国人ゲストサービスの充実</h5>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">観光情報・交通アクセスの多言語詳細案内</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">チェックイン・アウト手続きの各国語事前説明</span>
                              </li>
                              <li className="flex items-start gap-2">
                                <i className="ri-check-line text-purple-600 text-xl mt-0.5"></i>
                                <span className="text-gray-700">文化的配慮を含む特別リクエスト対応</span>
                              </li>
                            </ul>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入後の支配人様の声 */}
                  <div className="mb-8">
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">導入後の支配人様の声</h4>
                    <div className="bg-gradient-to-br from-yellow-50 to-white rounded-xl p-8 border-2 border-yellow-300">
                      <div className="flex items-start gap-4">
                        <div className="text-5xl">💬</div>
                        <div className="flex-1">
                          <p className="text-lg text-gray-700 leading-relaxed italic">
                            「海外からの深夜の予約問い合わせも各国語で逃すことなく対応できるようになり、インバウンド稼働率が大幅に向上しました。AIエージェントは英語・中国語・韓国語など主要言語に対応してくれるので、外国人のお客様にも安心してご利用いただけます」
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* 導入で実現した変化 */}
                  <div>
                    <h4 className="text-3xl font-bold text-gray-900 mb-6 text-center">導入で実現した変化</h4>
                    
                    <div className="bg-gradient-to-r from-blue-600 to-blue-400 rounded-2xl p-8 text-white text-center mb-8">
                      <p className="text-3xl font-bold mb-2">年間削減効果：924万円 + インバウンド売上大幅増</p>
                    </div>

                    {/* ビフォーアフター比較 */}
                    <div className="grid md:grid-cols-2 gap-8 mb-8">
                      {/* Before */}
                      <div className="bg-red-50 rounded-2xl p-8 border-2 border-red-200">
                        <div className="text-center mb-6">
                          <div className="text-4xl mb-3">❌</div>
                          <h5 className="text-2xl font-bold text-gray-900 mb-2">導入前</h5>
                          <p className="text-red-600 font-semibold">月間コスト：90万円</p>
                        </div>
                        <div className="space-y-4">
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">人件費</p>
                            <p className="text-2xl font-bold text-gray-900">¥900,000</p>
                            <p className="text-xs text-gray-500">フロントスタッフ3名</p>
                          </div>
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">対応時間</p>
                            <p className="text-xl font-bold text-gray-900">平日8-20時のみ</p>
                            <p className="text-xs text-gray-500">夜間・早朝対応不可</p>
                          </div>
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">月間予約件数</p>
                            <p className="text-xl font-bold text-gray-900">約500件</p>
                            <p className="text-xs text-gray-500">外国人予約取りこぼし多数</p>
                          </div>
                        </div>
                      </div>

                      {/* After */}
                      <div className="bg-blue-50 rounded-2xl p-8 border-2 border-blue-600">
                        <div className="text-center mb-6">
                          <div className="text-4xl mb-3">✅</div>
                          <h5 className="text-2xl font-bold text-gray-900 mb-2">導入後</h5>
                          <p className="text-blue-600 font-semibold">月間コスト：11.98万円</p>
                        </div>
                        <div className="space-y-4">
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">AIエージェント費用</p>
                            <p className="text-2xl font-bold text-blue-600">¥119,800</p>
                            <p className="text-xs text-gray-500">プロフェッショナルプラン</p>
                          </div>
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">対応時間</p>
                            <p className="text-xl font-bold text-blue-600">24時間365日</p>
                            <p className="text-xs text-gray-500">20ヶ国語対応</p>
                          </div>
                          <div className="bg-white rounded-xl p-4">
                            <p className="text-sm text-gray-600 mb-1">月間予約件数</p>
                            <p className="text-xl font-bold text-blue-600">約800件</p>
                            <p className="text-xs text-gray-500">外国人予約完全対応</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* 削減効果の詳細 */}
                    <div className="bg-gradient-to-br from-teal-50 to-white rounded-2xl p-8 border-2 border-teal-200">
                      <h5 className="text-2xl font-bold text-gray-900 mb-6 text-center">具体的な削減効果</h5>
                      <div className="grid md:grid-cols-3 gap-6">
                        <div className="text-center">
                          <div className="w-16 h-16 bg-teal-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-money-dollar-circle-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">月間削減額</p>
                          <p className="text-3xl font-bold text-teal-600 mb-1">¥77万円</p>
                          <p className="text-xs text-gray-500">人件費削減</p>
                        </div>
                        <div className="text-center">
                          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-calendar-check-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">年間削減額</p>
                          <p className="text-3xl font-bold text-blue-600 mb-1">¥924万円</p>
                          <p className="text-xs text-gray-500">年間効果</p>
                        </div>
                        <div className="text-center">
                          <div className="w-16 h-16 bg-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                            <i className="ri-line-chart-fill text-white text-3xl"></i>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">外国人予約増加</p>
                          <p className="text-3xl font-bold text-purple-600 mb-1">5倍</p>
                          <p className="text-xs text-gray-500">24時間多言語対応効果</p>
                        </div>
                      </div>
                    </div>

                    {/* 投資回収期間 */}
                    <div className="mt-8 bg-yellow-50 rounded-2xl p-8 border-2 border-yellow-300 text-center">
                      <div className="flex items-center justify-center gap-4 mb-4">
                        <i className="ri-time-fill text-yellow-600 text-4xl"></i>
                        <div>
                          <p className="text-lg text-gray-700 font-semibold">投資回収期間</p>
                          <p className="text-4xl font-bold text-yellow-600">4.7日</p>
                        </div>
                      </div>
                      <p className="text-gray-700">
                        月額¥119,800の投資が、わずか4.7日で回収できる驚異的なROI
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* SOPHIA対応言語一覧 */}
            <div className="mb-20">
              <div className="text-center mb-12">
                <div className="text-5xl mb-4">🌍</div>
                <h3 className="text-4xl font-bold text-gray-900 mb-6">SOPHIA対応言語一覧</h3>
                <p className="text-xl text-gray-700">
                  AIエージェントは20ヶ国語に対応し、お客様の言語を自動検出して瞬時に切り替えます
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8">
                <div className="space-y-8">
                  <div>
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">アジア圏</h4>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      🇯🇵 日本語 | 🇺🇸 English | 🇨🇳 中文 | 🇰🇷 한국어 | 🇹🇭 ไทย | 🇻🇳 Tiếng Việt | 🇮🇩 Bahasa
                    </p>
                  </div>

                  <div>
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">ヨーロッパ圏</h4>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      🇪🇸 Español | 🇫🇷 Français | 🇩🇪 Deutsch | 🇮🇹 Italiano | 🇵🇹 Português | 🇷🇺 Русский | 🇳🇱 Nederlands
                    </p>
                  </div>

                  <div>
                    <h4 className="text-2xl font-bold text-gray-900 mb-4">その他</h4>
                    <p className="text-lg text-gray-700 leading-relaxed">
                      🇮🇳 हिन्दी | 🇸🇦 العربية | 🇸🇪 Svenska | 🇳🇴 Norsk | 🇩🇰 Dansk | 🇫🇮 Suomi
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* その他の導入事例（概要） */}
            <div className="mb-20">
              <div className="text-center mb-12">
                <h3 className="text-4xl font-bold text-gray-900 mb-6">その他の導入事例（概要）</h3>
              </div>

              <div className="grid md:grid-cols-2 gap-8">
                {/* フィットネスクラブ */}
                <div id="フィットネスクラブ" className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200 scroll-mt-32">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="text-4xl">💪</div>
                    <h4 className="text-2xl font-bold text-gray-900">フィットネスクラブ</h4>
                  </div>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">削減コスト:</span>
                      <span className="font-bold text-blue-600">月108万円（受付4名分）</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">体験予約数:</span>
                      <span className="font-bold text-blue-600">63%向上（24時間対応）</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">入会率:</span>
                      <span className="font-bold text-blue-600">17ポイント向上</span>
                    </div>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-4">
                    <p className="text-sm font-semibold text-gray-900 mb-2">特徴</p>
                    <p className="text-sm text-gray-700">運動経験に応じたカスタマイズ提案でAIエージェントが入会率大幅改善</p>
                  </div>
                </div>

                {/* 不動産仲介 */}
                <div id="不動産仲介" className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200 scroll-mt-32">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="text-4xl">🏠</div>
                    <h4 className="text-2xl font-bold text-gray-900">不動産仲介</h4>
                  </div>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">削減コスト:</span>
                      <span className="font-bold text-blue-600">月77万円（受付3名分）</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">物件問い合わせ:</span>
                      <span className="font-bold text-blue-600">56%増加（24時間対応）</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">内見成約率:</span>
                      <span className="font-bold text-blue-600">13ポイント向上</span>
                    </div>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-4">
                    <p className="text-sm font-semibold text-gray-900 mb-2">特徴</p>
                    <p className="text-sm text-gray-700">条件整理の自動化でAI受付が営業効率を大幅改善</p>
                  </div>
                </div>

                {/* 士業・専門サービス */}
                <div id="士業・専門サービス" className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200 scroll-mt-32">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="text-4xl">💼</div>
                    <h4 className="text-2xl font-bold text-gray-900">士業・専門サービス</h4>
                  </div>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">削減コスト:</span>
                      <span className="font-bold text-blue-600">月48万円（受付2名分）</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">相談効率:</span>
                      <span className="font-bold text-blue-600">2.5倍向上（事前整理効果）</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">顧客満足度:</span>
                      <span className="font-bold text-blue-600">96%（24時間緊急対応）</span>
                    </div>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-4">
                    <p className="text-sm font-semibold text-gray-900 mb-2">特徴</p>
                    <p className="text-sm text-gray-700">複雑な相談内容もAIエージェントが事前整理で面談効率化</p>
                  </div>
                </div>

                {/* マッサージ・整体 */}
                <div id="マッサージ・整体" className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200 scroll-mt-32">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="text-4xl">🤲</div>
                    <h4 className="text-2xl font-bold text-gray-900">マッサージ・整体</h4>
                  </div>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">削減コスト:</span>
                      <span className="font-bold text-blue-600">月32万円（受付2名分）</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">新規予約:</span>
                      <span className="font-bold text-blue-600">62%向上</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">リピート率:</span>
                      <span className="font-bold text-blue-600">22ポイント向上</span>
                    </div>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-4">
                    <p className="text-sm font-semibold text-gray-900 mb-2">特徴</p>
                    <p className="text-sm text-gray-700">症状ヒアリングの質でAI受付が顧客信頼獲得</p>
                  </div>
                </div>

                {/* 飲食店（インバウンド対応） */}
                <div id="飲食店" className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200 scroll-mt-32">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="text-4xl">🍜</div>
                    <h4 className="text-2xl font-bold text-gray-900">飲食店（インバウンド対応）</h4>
                  </div>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">削減コスト:</span>
                      <span className="font-bold text-blue-600">月48万円（夜間スタッフ2名分）</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">外国人予約:</span>
                      <span className="font-bold text-blue-600">292%向上</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">外国人売上比率:</span>
                      <span className="font-bold text-blue-600">25ポイント向上</span>
                    </div>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-4">
                    <p className="text-sm font-semibold text-gray-900 mb-2">特徴</p>
                    <p className="text-sm text-gray-700">アレルギー情報も多言語でAIエージェントが確実に確認</p>
                  </div>
                </div>

                {/* 小売・アパレル（インバウンド対応） */}
                <div id="小売・アパレル" className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200 scroll-mt-32">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="text-4xl">🛍️</div>
                    <h4 className="text-2xl font-bold text-gray-900">小売・アパレル（インバウンド対応）</h4>
                  </div>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">削減コスト:</span>
                      <span className="font-bold text-blue-600">月63万円（スタッフ3名分）</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">外国人客単価:</span>
                      <span className="font-bold text-blue-600">56%向上</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">外国人売上比率:</span>
                      <span className="font-bold text-blue-600">27ポイント向上</span>
                    </div>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-4">
                    <p className="text-sm font-semibold text-gray-900 mb-2">特徴</p>
                    <p className="text-sm text-gray-700">商品説明・免税手続きの多言語対応をAI受付が完全自動化</p>
                  </div>
                </div>

                {/* 交通・観光サービス（インバウンド対応） */}
                <div id="交通・観光サービス" className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200 scroll-mt-32">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="text-4xl">🚕</div>
                    <h4 className="text-2xl font-bold text-gray-900">交通・観光サービス（インバウンド対応）</h4>
                  </div>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">削減コスト:</span>
                      <span className="font-bold text-blue-600">月77万円（オペレーター3名分）</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">外国人予約:</span>
                      <span className="font-bold text-blue-600">185%向上</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">外国人客単価:</span>
                      <span className="font-bold text-blue-600">54%向上</span>
                    </div>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-4">
                    <p className="text-sm font-semibold text-gray-900 mb-2">特徴</p>
                    <p className="text-sm text-gray-700">観光ルート案内でAIエージェントが付加価値向上</p>
                  </div>
                </div>

                {/* エステ・スパ（インバウンド対応） */}
                <div id="エステ・スパ" className="bg-white rounded-2xl shadow-xl p-8 border border-gray-200 scroll-mt-32">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="text-4xl">💄</div>
                    <h4 className="text-2xl font-bold text-gray-900">エステ・スパ（インバウンド対応）</h4>
                  </div>
                  <div className="space-y-3 mb-6">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">削減コスト:</span>
                      <span className="font-bold text-blue-600">月77万円（受付3名分）</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">外国人予約:</span>
                      <span className="font-bold text-blue-600">200%向上</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">外国人客単価:</span>
                      <span className="font-bold text-blue-600">52%向上</span>
                    </div>
                  </div>
                  <div className="bg-blue-50 rounded-xl p-4">
                    <p className="text-sm font-semibold text-gray-900 mb-2">特徴</p>
                    <p className="text-sm text-gray-700">文化的配慮を含む丁寧な多言語対応をAI受付エージェントが実現</p>
                  </div>
                </div>
              </div>
            </div>

            {/* 導入効果まとめ */}
            <div className="mb-20">
              <div className="text-center mb-12">
                <h3 className="text-4xl font-bold text-gray-900 mb-6">導入効果まとめ</h3>
                <p className="text-xl text-gray-700">全業界平均の改善効果</p>
              </div>

              <div className="bg-white rounded-2xl shadow-xl p-8 mb-12">
                <h4 className="text-2xl font-bold text-gray-900 mb-6 text-center">AIエージェント導入による共通成果</h4>
                
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className="bg-blue-600 text-white">
                      <tr>
                        <th className="py-4 px-6 text-left font-bold">指標</th>
                        <th className="py-4 px-6 text-center font-bold">平均改善効果</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">人件費削減</td>
                        <td className="py-4 px-6 text-center text-blue-600 font-bold">月67万円</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">年間削減効果</td>
                        <td className="py-4 px-6 text-center text-blue-600 font-bold">804万円</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">投資回収期間</td>
                        <td className="py-4 px-6 text-center text-blue-600 font-bold">16日</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">新規顧客獲得</td>
                        <td className="py-4 px-6 text-center text-blue-600 font-bold">+89%</td>
                      </tr>
                      <tr className="border-b border-gray-200">
                        <td className="py-4 px-6 font-semibold text-gray-900">顧客満足度</td>
                        <td className="py-4 px-6 text-center text-blue-600 font-bold">+23ポイント</td>
                      </tr>
                      <tr>
                        <td className="py-4 px-6 font-semibold text-gray-900">業務効率</td>
                        <td className="py-4 px-6 text-center text-blue-600 font-bold">+156%</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>

              {/* ゼロタッチとは */}
              <div className="bg-blue-50 rounded-2xl p-8 border-2 border-blue-200">
                <h4 className="text-2xl font-bold text-gray-900 mb-4 text-center">ゼロタッチとは</h4>
                <p className="text-lg text-gray-700 text-center">
                  導入後の設定変更や調整作業が不要で、AIインテリジェンス技術が自動で学習・最適化を続ける運用方式です。基本的に見ているだけで成果が向上します。
                </p>
              </div>
            </div>

            {/* 最終CTA Section */}
            <div className="text-center">
              <div className="relative bg-blue-600 rounded-2xl p-12 text-white overflow-hidden">
                <div className="absolute inset-0 rounded-2xl overflow-hidden">
                  <img 
                    src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/a5e25a2eb57dbaba0c1f9d86cbd9cb0f.png" 
                    alt="SOPHIA Background" 
                    className="w-full h-full object-cover opacity-20"
                  />
                  <div className="absolute inset-0 bg-gradient-to-b from-blue-600/80 via-blue-600/70 to-blue-600/80"></div>
                </div>

                <div className="relative z-10">
                  <div className="text-4xl mb-4">🚀</div>
                  <h4 className="text-3xl font-bold mb-4">あなたの業界でも同じ効果を</h4>
                  <p className="text-xl mb-2">3分で始められる業界最速のAIエージェント</p>
                  <p className="text-lg mb-8 opacity-90">
                    どの業界でも、SOPHIAは3分のセットアップで即戦力として稼働開始。<br />
                    あなたの会社専用にカスタマイズされたAI受付エージェントが、24時間365日働き続けます。
                  </p>
                  <div className="flex flex-col sm:flex-row justify-center gap-4">
                    <Link to="/sophia/signup">
                      <button className="px-8 py-4 bg-white text-blue-600 font-bold rounded-full hover:bg-gray-100 transition-all cursor-pointer whitespace-nowrap shadow-lg">
                        今すぐ始める
                      </button>
                    </Link>
                    <button 
                      onClick={() => setShowSimulator(true)}
                      className="px-8 py-4 bg-transparent border-2 border-white text-white font-bold rounded-full hover:bg-white hover:text-blue-600 transition-all cursor-pointer whitespace-nowrap"
                    >
                      削減効果を診断
                    </button>
                  </div>
                  <p className="text-sm mt-6 opacity-90">
                    お電話でのご相談: <a href="tel:03-3333-5555" className="font-bold underline hover:text-gray-200">03-3333-5555</a>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>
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
                <p className="text-lg font-semibold text-gray-900 mb-4">Q1: 現在の人件費（受付・営業・業務）は月いくらですか？</p>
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

                <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-xl p-6 mb-6">
                  <h5 className="font-bold text-gray-900 mb-3">推奨プラン:</h5>
                  <div className="space-y-2">
                    {simulatorData.services.includes('sophia') && (
                      <div className="flex items-center gap-2">
                        <i className="ri-check-line text-teal-600"></i>
                        <span className="text-gray-700">SOPHIA ベーシック (受付自動化)</span>
                      </div>
                    )}
                    {simulatorData.services.includes('alice') && (
                      <div className="flex items-center gap-2">
                        <i className="ri-check-line text-teal-600"></i>
                        <span className="text-gray-700">ALICE ベーシック (営業自動化)</span>
                      </div>
                    )}
                    {simulatorData.services.includes('lydia') && (
                      <div className="flex items-center gap-2">
                        <i className="ri-check-line text-teal-600"></i>
                        <span className="text-gray-700">LYDIA ベーシック (営業統合化)</span>
                      </div>
                    )}
                  </div>
                </div>

                <button
                  onClick={() => {
                    setShowSimulator(false);
                    setSimulatorStep(1);
                    setSimulatorData({ cost: '', services: [], employees: '' });
                    window.REACT_APP_NAVIGATE('/sophia/signup');
                  }}
                  className="w-full px-6 py-3 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap"
                >
                  3分でAI受付を始める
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
              <div className="w-32 h-32 bg-gradient-to-br from-blue-600 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6">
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
                  <p className="text-sm text-gray-500 mb-1">SOPHIA</p>
                  <p className="text-gray-700">お電話ありがとうございます。SOPHIAです。ご用件をお伺いいたします。</p>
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
