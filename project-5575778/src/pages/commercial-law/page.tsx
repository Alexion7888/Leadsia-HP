import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../home/components/Footer';

export default function CommercialLawPage() {
  const [scrolled, setScrolled] = useState(false);
  const [hoveredMenu, setHoveredMenu] = useState<string | null>(null);
  const menuTimeoutRef = useRef<NodeJS.Timeout | null>(null);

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
      {/* Top Navigation - プライバシーポリシーと同じナビゲーション */}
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
            <Link to="/mypage/login" className="cursor-pointer">
              <button className="px-4 sm:px-6 py-2 sm:py-2.5 bg-blue-600 text-white text-sm font-semibold rounded-full hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap">
                マイページ
              </button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Content */}
      <div className="pt-32 pb-20">
        <div className="max-w-4xl mx-auto px-6">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">特定商取引法に基づく表記</h1>
          <p className="text-gray-600 mb-12">株式会社Leadsiaのサービスに関する特定商取引法に基づく表記です</p>

          {/* 販売事業者 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">販売事業者</h2>
            <p className="text-gray-700">株式会社Leadsia</p>
          </section>

          {/* 代表者 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">代表者</h2>
            <p className="text-gray-700">代表取締役 龍助</p>
          </section>

          {/* 所在地 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">所在地</h2>
            <p className="text-gray-700">〒150-0013 東京都渋谷区恵比寿4-20-3 恵比寿ガーデンプレイスタワー18階</p>
          </section>

          {/* 電話番号 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">電話番号</h2>
            <p className="text-gray-700">03-3333-5555（AIエージェントSOPHIAが対応いたします）</p>
          </section>

          {/* メールアドレス */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">メールアドレス</h2>
            <p className="text-gray-700">AIアシスタントMIRAが対応いたします</p>
          </section>

          {/* 販売価格 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">販売価格</h2>
            <p className="text-gray-700">各サービスの料金ページをご参照ください。<br />表示価格はすべて税込です。</p>
          </section>

          {/* 支払方法 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">支払方法</h2>
            <ul className="space-y-2 text-gray-700">
              <li>• クレジットカード（VISA、Mastercard、American Express、JCB）</li>
              <li>• 銀行振込</li>
              <li>• 請求書払い（法人のみ、審査あり）</li>
            </ul>
          </section>

          {/* 支払時期 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">支払時期</h2>
            <ul className="space-y-2 text-gray-700">
              <li>• クレジットカード：契約時および毎月自動決済</li>
              <li>• 銀行振込・請求書払い：請求書発行月の翌月末日</li>
            </ul>
          </section>

          {/* サービス提供時期 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">サービス提供時期</h2>
            <p className="text-gray-700">お申し込み完了後、最短即日〜3営業日以内にご利用開始いただけます。</p>
          </section>

          {/* 返品・キャンセル */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">返品・キャンセル</h2>
            <ul className="space-y-2 text-gray-700">
              <li>• サービス開始前：キャンセル可能（全額返金）</li>
              <li>• サービス開始後30日以内：30日返金保証の条件に基づき返金</li>
              <li>• サービス開始後30日経過後：返金不可</li>
            </ul>
          </section>

          {/* 解約 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">解約</h2>
            <p className="text-gray-700 mb-2">当月末日までの申請により、翌月末での解約が可能です。</p>
            <p className="text-gray-700">年間一括払いの中途解約の場合、残期間分の返金は行いません。</p>
          </section>

          {/* 動作環境 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">動作環境</h2>
            <ul className="space-y-2 text-gray-700">
              <li>• インターネット接続環境</li>
              <li>• 対応電話番号（固定電話、フリーダイヤル、IP電話）</li>
              <li>• ウェブブラウザ（Chrome、Safari、Edge、Firefox最新版推奨）</li>
            </ul>
          </section>

          {/* 最終更新日と会社名 */}
          <div className="mt-16 pt-8 border-t border-gray-200 text-center">
            <p className="text-gray-900 font-bold">株式会社Leadsia</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
