import { useEffect, useState, useRef } from 'react';

interface HeroSectionProps {
  onVoiceClick: () => void;
  onSimulatorClick: () => void;
}

export default function HeroSection({ onVoiceClick, onSimulatorClick }: HeroSectionProps) {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const heroSectionRef = useRef<HTMLDivElement>(null);
  const menuTimeoutRef = useRef<NodeJS.Timeout | null>(null);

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
    }, 300); // 300ms の遅延を追加
  };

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

  // Dot Matrix Audio Visualization - Pastel Gradient
  useEffect(() => {
    const canvas = canvasRef.current;
    const heroSection = heroSectionRef.current;
    if (!canvas || !heroSection) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Get ACTUAL hero section height
    const resizeCanvas = () => {
      const rect = heroSection.getBoundingClientRect();
      canvas.width = rect.width;
      canvas.height = rect.height;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Dot matrix configuration - FULL WIDTH
    const columnCount = 150; // Increased for full width coverage
    const dotRadius = 3;
    const dotGap = 10; // Tighter spacing for more coverage
    const maxDotsPerColumn = 12;
    
    const columns: Array<{
      dots: Array<{
        y: number;
        opacity: number;
      }>;
      targetHeight: number;
      currentHeight: number;
      speed: number;
      phase: number;
      baseAmplitude: number;
    }> = [];

    // Initialize columns with random properties
    for (let i = 0; i < columnCount; i++) {
      const initialHeight = Math.floor(Math.random() * 8 + 3);
      columns.push({
        dots: [],
        targetHeight: initialHeight,
        currentHeight: initialHeight,
        speed: Math.random() * 0.03 + 0.01,
        phase: Math.random() * Math.PI * 2,
        baseAmplitude: Math.random() * 8 + 5
      });
    }

    let time = 0;

    // Animation loop
    let animationId: number;
    const animate = () => {
      // Stop animation if hero section is out of view
      const rect = heroSection.getBoundingClientRect();
      if (rect.bottom <= 0 || rect.top >= window.innerHeight) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        animationId = requestAnimationFrame(animate);
        return;
      }

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const centerY = canvas.height / 2;
      const totalWidth = columnCount * dotGap;
      const startX = (canvas.width - totalWidth) / 2;

      // Draw dot matrix columns
      columns.forEach((column, i) => {
        // Natural conversation-like rhythm (slower and gentler)
        const conversationPattern = 
          Math.sin(time * 0.015 + column.phase) * 0.2 +
          Math.sin(time * 0.035 + column.phase * 1.5) * 0.3 +
          Math.sin(time * 0.055 + column.phase * 0.7) * 0.2;

        // Random bursts (less frequent and gentler)
        const randomBurst = Math.random() < 0.01 ? Math.random() * 0.3 : 0;

        // Update target height with natural variation
        if (Math.random() < 0.03) {
          column.targetHeight = column.baseAmplitude * (0.4 + Math.random() * 0.6);
        }

        // Smooth transition to target
        column.currentHeight += (column.targetHeight - column.currentHeight) * column.speed;

        // Calculate final height with conversation pattern
        const finalHeight = column.currentHeight * (1 + conversationPattern + randomBurst);
        const clampedHeight = Math.max(2, Math.min(Math.floor(finalHeight), maxDotsPerColumn));

        const x = startX + i * dotGap;

        // Pastel gradient: Pink → Lavender → Purple → Light Blue (more subtle)
        const gradientPosition = (i / columnCount + time * 0.0003) % 1;
        
        let r, g, b;
        if (gradientPosition < 0.33) {
          // Pink to Lavender
          const t = gradientPosition / 0.33;
          r = Math.round(255 * (1 - t) + 200 * t);
          g = Math.round(182 * (1 - t) + 180 * t);
          b = Math.round(193 * (1 - t) + 230 * t);
        } else if (gradientPosition < 0.66) {
          // Lavender to Purple
          const t = (gradientPosition - 0.33) / 0.33;
          r = Math.round(200 * (1 - t) + 180 * t);
          g = Math.round(180 * (1 - t) + 150 * t);
          b = Math.round(230 * (1 - t) + 230 * t);
        } else {
          // Purple to Light Blue
          const t = (gradientPosition - 0.66) / 0.34;
          r = Math.round(180 * (1 - t) + 173 * t);
          g = Math.round(150 * (1 - t) + 216 * t);
          b = Math.round(230 * (1 - t) + 230 * t);
        }

        // Draw dots in column
        for (let j = 0; j < clampedHeight; j++) {
          const dotY = centerY - (clampedHeight * (dotRadius * 2 + 2)) / 2 + j * (dotRadius * 2 + 2);
          
          // Calculate opacity based on position (more subtle)
          const distanceFromCenter = Math.abs(j - clampedHeight / 2) / (clampedHeight / 2);
          const baseOpacity = 0.25 + (1 - distanceFromCenter) * 0.25;
          
          // Breathing pulse effect (slower)
          const pulseEffect = Math.sin(time * 0.01) * 0.08 + 0.92;
          const finalOpacity = baseOpacity * pulseEffect;

          // Draw dot with glow
          ctx.beginPath();
          ctx.arc(x, dotY, dotRadius, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(${r}, ${g}, ${b}, ${finalOpacity})`;
          ctx.fill();

          // Add subtle glow effect (reduced)
          ctx.shadowBlur = 6;
          ctx.shadowColor = `rgba(${r}, ${g}, ${b}, 0.3)`;
          ctx.fill();
          ctx.shadowBlur = 0;
        }
      });

      time += 1;
      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, []);

  return (
    <section ref={heroSectionRef} className="relative overflow-hidden bg-white min-h-screen">
      {/* Dot Matrix Audio Visualization Canvas Background */}
      <canvas
        ref={canvasRef}
        className="absolute top-0 left-0 w-full h-full pointer-events-none"
        style={{ zIndex: 0 }}
      />

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 transition-all duration-300 ${scrolled ? 'bg-white shadow-md' : 'bg-transparent'}`} style={{ zIndex: 9999 }}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 sm:py-5 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/5fdf64e644d8b51de2ce4c43302384e9.jpeg" alt="Leadsia" className="h-10 sm:h-12" />
          </div>
          
          <div className="hidden lg:flex items-center gap-8">
            <div 
              className="relative"
              onMouseEnter={() => handleMenuEnter('sophia')}
              onMouseLeave={handleMenuLeave}
            >
              <a href="/sophia" className="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap flex flex-col items-center">
                <span>SOPHIA</span>
                <span className="text-xs text-gray-500 font-semibold">AI受付エージェント</span>
              </a>
              {hoveredMenu === 'sophia' && (
                <div 
                  className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg py-2 min-w-[180px]" 
                  style={{ zIndex: 10000 }}
                  onMouseEnter={() => handleMenuEnter('sophia')}
                  onMouseLeave={handleMenuLeave}
                >
                  <a href="/sophia?tab=overview" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">概要</a>
                  <a href="/sophia?tab=features" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">機能詳細</a>
                  <a href="/sophia?tab=pricing" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">料金プラン</a>
                  <a href="/sophia?tab=cases" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">導入事例</a>
                </div>
              )}
            </div>

            <div 
              className="relative"
              onMouseEnter={() => handleMenuEnter('alice')}
              onMouseLeave={handleMenuLeave}
            >
              <a href="/alice" className="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap flex flex-col items-center">
                <span>ALICE</span>
                <span className="text-xs text-gray-500 font-semibold">AI営業エージェント</span>
              </a>
              {hoveredMenu === 'alice' && (
                <div 
                  className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg py-2 min-w-[180px]" 
                  style={{ zIndex: 10000 }}
                  onMouseEnter={() => handleMenuEnter('alice')}
                  onMouseLeave={handleMenuLeave}
                >
                  <a href="/alice?tab=overview" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">概要</a>
                  <a href="/alice?tab=features" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">機能詳細</a>
                  <a href="/alice?tab=pricing" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">料金プラン</a>
                  <a href="/alice?tab=cases" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">導入事例</a>
                </div>
              )}
            </div>

            <div 
              className="relative"
              onMouseEnter={() => handleMenuEnter('lydia')}
              onMouseLeave={handleMenuLeave}
            >
              <a href="/lydia" className="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap flex flex-col items-center">
                <span>LYDIA</span>
                <span className="text-xs text-gray-500 font-semibold">AI営業統括エージェント</span>
              </a>
              {hoveredMenu === 'lydia' && (
                <div 
                  className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg py-2 min-w-[180px]" 
                  style={{ zIndex: 10000 }}
                  onMouseEnter={() => handleMenuEnter('lydia')}
                  onMouseLeave={handleMenuLeave}
                >
                  <a href="/lydia?tab=overview" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">概要</a>
                  <a href="/lydia?tab=features" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">機能詳細</a>
                  <a href="/lydia?tab=pricing" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">料金プラン</a>
                  <a href="/lydia?tab=cases" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">導入事例</a>
                </div>
              )}
            </div>

            <div 
              className="relative"
              onMouseEnter={() => handleMenuEnter('about')}
              onMouseLeave={handleMenuLeave}
            >
              <a href="/about" className="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap flex flex-col items-center">
                <span>ABOUT</span>
                <span className="text-xs text-gray-500 font-semibold">私たちについて</span>
              </a>
              {hoveredMenu === 'about' && (
                <div 
                  className="absolute top-full left-0 mt-2 bg-white shadow-lg rounded-lg py-2 min-w-[180px]" 
                  style={{ zIndex: 10000 }}
                  onMouseEnter={() => handleMenuEnter('about')}
                  onMouseLeave={handleMenuLeave}
                >
                  <a href="/about?tab=philosophy" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">フィロソフィ</a>
                  <a href="/about?tab=brand" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">ブランド</a>
                  <a href="/about?tab=company" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">会社概要</a>
                  <a href="/about?tab=careers" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">採用情報</a>
                </div>
              )}
            </div>

            <div 
              className="relative"
              onMouseEnter={() => handleMenuEnter('blog')}
              onMouseLeave={handleMenuLeave}
            >
              <a href="/blog" className="text-sm font-bold text-gray-800 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap flex flex-col items-center">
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
                  <a href="/blog?category=basics" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">AI導入の基礎知識</a>
                  <a href="/blog?category=comparison" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">導入検討・比較</a>
                  <a href="/blog?category=cases" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">導入事例・成功事例</a>
                  <a href="/blog?category=operations" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">運用・活用ノウハウ</a>
                  <a href="/blog?category=trends" className="block px-4 py-2 text-sm font-semibold text-gray-700 hover:bg-gray-50 hover:text-blue-600 cursor-pointer whitespace-nowrap">業界動向・最新情報</a>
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
            
            {/* Mobile Menu Button */}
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
                  <a href="/sophia" className="block text-sm font-medium text-gray-800 hover:text-blue-600 transition-colors cursor-pointer">
                    <div>SOPHIA</div>
                    <div className="text-xs text-gray-500 mt-1">AI受付エージェント</div>
                  </a>
                  <div className="pl-3 mt-2 space-y-2">
                    <a href="/sophia?tab=overview" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">概要</a>
                    <a href="/sophia?tab=features" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">機能詳細</a>
                    <a href="/sophia?tab=pricing" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">料金プラン</a>
                    <a href="/sophia?tab=cases" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">導入事例</a>
                  </div>
                </div>

                <div className="border-b border-gray-100 pb-3">
                  <a href="/alice" className="block text-sm font-medium text-gray-800 hover:text-blue-600 transition-colors cursor-pointer">
                    <div>ALICE</div>
                    <div className="text-xs text-gray-500 mt-1">AI営業エージェント</div>
                  </a>
                  <div className="pl-3 mt-2 space-y-2">
                    <a href="/alice?tab=overview" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">概要</a>
                    <a href="/alice?tab=features" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">機能詳細</a>
                    <a href="/alice?tab=pricing" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">料金プラン</a>
                    <a href="/alice?tab=cases" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">導入事例</a>
                  </div>
                </div>

                <div className="border-b border-gray-100 pb-3">
                  <a href="/lydia" className="block text-sm font-medium text-gray-800 hover:text-blue-600 transition-colors cursor-pointer">
                    <div>LYDIA</div>
                    <div className="text-xs text-gray-500 mt-1">AI営業統括エージェント</div>
                  </a>
                  <div className="pl-3 mt-2 space-y-2">
                    <a href="/lydia?tab=overview" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">概要</a>
                    <a href="/lydia?tab=features" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">機能詳細</a>
                    <a href="/lydia?tab=pricing" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">料金プラン</a>
                    <a href="/lydia?tab=cases" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">導入事例</a>
                  </div>
                </div>

                <div className="border-b border-gray-100 pb-3">
                  <div className="text-sm font-medium text-gray-800 mb-2">私たちについて</div>
                  <div className="pl-3 space-y-2">
                    <a href="/about?tab=philosophy" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">フィロソフィ</a>
                    <a href="/about?tab=brand" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">ブランド</a>
                    <a href="/about?tab=company" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">会社概要</a>
                    <a href="/about?tab=careers" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">採用情報</a>
                  </div>
                </div>

                <div className="border-b border-gray-100 pb-3">
                  <a href="/blog" className="block text-sm font-medium text-gray-800 hover:text-blue-600 transition-colors cursor-pointer mb-2">ブログ</a>
                  <div className="pl-3 space-y-2">
                    <a href="/blog?category=basics" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">AI導入の基礎知識</a>
                    <a href="/blog?category=comparison" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">導入検討・比較</a>
                    <a href="/blog?category=cases" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">導入事例・成功事例</a>
                    <a href="/blog?category=operations" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">運用・活用ノウハウ</a>
                    <a href="/blog?category=trends" className="block text-sm text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">業界動向・最新情報</a>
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

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 pt-32 sm:pt-40 md:pt-48 pb-16 sm:pb-20 md:pb-24 min-h-screen flex items-center">
        <div className="max-w-4xl w-full">
          <div className="text-center mb-12 relative z-10">
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 mb-4 leading-tight">
              「難しい」を「カンタン」に
            </h1>
            <h2 className="text-3xl md:text-4xl lg:text-6xl font-bold text-gray-900 mb-4 leading-tight">
              Leadsiaの音声AIエージェント
            </h2>
            <h3 className="text-2xl md:text-3xl lg:text-5xl font-bold text-gray-900 mb-8 leading-tight">
              マニュアル不要、3分で稼働
            </h3>
            <p className="text-xl md:text-2xl text-gray-900 font-bold mb-4 max-w-3xl mx-auto leading-relaxed">
              専任AIエージェントが、あなたの会社を24時間サポート<br />
              セットアップ：わずか3分
            </p>
            <p className="text-base md:text-lg text-gray-700 font-medium max-w-4xl mx-auto leading-relaxed">
              「設定の仕方がわからない」「運用が難しい」「使いこなすには学習が必要」——そんな従来の常識を覆す、LeadsiaのAI音声インテリジェンス。「簡単セットアップ」「AIにお任せ」のゼロタッチ運用で設計された音声AIエージェントが、営業から受付まで24時間あなたに代わり働き続けます。
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
            <button 
              onClick={onVoiceClick}
              className="group relative px-8 sm:px-10 py-4 sm:py-5 bg-blue-600 rounded-full text-white font-bold text-base sm:text-lg hover:bg-blue-700 transition-all hover:-translate-y-1 cursor-pointer whitespace-nowrap flex items-center justify-center gap-3 shadow-lg shadow-blue-500/50"
            >
              <i className="ri-mic-fill text-2xl"></i>
              <span>AIエージェントと話す</span>
              <div className="flex gap-1">
                <span className="w-1 h-4 bg-white rounded-full animate-pulse"></span>
                <span className="w-1 h-4 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.2s' }}></span>
                <span className="w-1 h-4 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.4s' }}></span>
              </div>
            </button>
            
            <button 
              onClick={onSimulatorClick}
              className="px-8 sm:px-10 py-4 sm:py-5 bg-white border-2 border-gray-300 rounded-full text-gray-800 font-bold text-base sm:text-lg hover:bg-gray-50 transition-all hover:-translate-y-1 cursor-pointer whitespace-nowrap"
            >
              削減効果シミュレーター
            </button>
          </div>

          <p className="text-gray-500 text-xs sm:text-sm mt-5">※マイク許可だけでOK・電話番号不要・ブラウザ内で完結</p>
        </div>
      </div>
    </section>
  );
}
