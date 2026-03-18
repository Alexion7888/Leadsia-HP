import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../home/components/Footer';

export default function PrivacyPage() {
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
      {/* Top Navigation - 既存のナビゲーションと同じ */}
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Leadsia プライバシーポリシー</h1>
          <p className="text-gray-600 mb-12">株式会社Leadsia（以下「当社」）は、お客様の個人情報の保護を重要な責務と考え、以下のプライバシーポリシーを定めます。</p>

          {/* 第1条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第1条（個人情報の定義）</h2>
            <p className="text-gray-700">本ポリシーにおける「個人情報」とは、氏名、住所、電話番号、メールアドレス、その他特定の個人を識別できる情報を指します。</p>
          </section>

          {/* 第2条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第2条（収集する情報）</h2>
            <p className="text-gray-700 mb-3">当社は、以下の情報を収集することがあります：</p>
            <div className="space-y-4 text-gray-700">
              <div>
                <p className="font-semibold mb-2">1. お客様情報</p>
                <ul className="ml-6 space-y-1">
                  <li>• 会社名、担当者名、連絡先情報</li>
                  <li>• 契約・請求に必要な情報</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-2">2. 通話データ</p>
                <ul className="ml-6 space-y-1">
                  <li>• 通話録音データ</li>
                  <li>• 通話履歴、発信者番号</li>
                  <li>• AIによる通話内容の要約</li>
                </ul>
              </div>
              <div>
                <p className="font-semibold mb-2">3. 利用データ</p>
                <ul className="ml-6 space-y-1">
                  <li>• サービスの利用状況</li>
                  <li>• アクセスログ、IPアドレス</li>
                </ul>
              </div>
            </div>
          </section>

          {/* 第3条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第3条（情報の利用目的）</h2>
            <p className="text-gray-700 mb-3">収集した情報は、以下の目的で利用します：</p>
            <ol className="space-y-3 text-gray-700">
              <li>1. 本サービスの提供および運営</li>
              <li>2. お客様サポートの提供</li>
              <li>3. サービス品質の改善</li>
              <li>4. AIの学習および精度向上（匿名化データのみ）</li>
              <li>5. 新サービスや機能のご案内</li>
              <li>6. 法令に基づく対応</li>
            </ol>
          </section>

          {/* 第4条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第4条（情報の保管期間）</h2>
            <ol className="space-y-3 text-gray-700">
              <li>1. 通話録音データおよび通話履歴：サービス提供日から1年間</li>
              <li>2. 契約情報：契約終了後5年間</li>
              <li>3. 上記期間経過後、情報は適切に削除または匿名化されます。</li>
            </ol>
          </section>

          {/* 第5条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第5条（第三者への提供）</h2>
            <p className="text-gray-700 mb-3">当社は、以下の場合を除き、お客様の個人情報を第三者に提供しません：</p>
            <ol className="space-y-3 text-gray-700">
              <li>1. お客様の同意がある場合</li>
              <li>2. 法令に基づく場合</li>
              <li>3. 人の生命、身体または財産の保護のため必要な場合</li>
              <li>4. 業務委託先への提供（秘密保持契約を締結した上で）</li>
            </ol>
          </section>

          {/* 第6条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第6条（情報の安全管理）</h2>
            <p className="text-gray-700 mb-3">当社は、個人情報の漏洩、滅失、毀損を防止するため、以下の措置を講じます：</p>
            <ol className="space-y-3 text-gray-700">
              <li>1. 通信の暗号化（SSL/TLS）</li>
              <li>2. アクセス権限の管理</li>
              <li>3. 従業員への教育・監督</li>
              <li>4. 定期的なセキュリティ監査</li>
            </ol>
          </section>

          {/* 第7条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第7条（Cookieの使用）</h2>
            <p className="text-gray-700">当社ウェブサイトでは、利便性向上のためCookieを使用します。ブラウザ設定によりCookieを無効にすることも可能ですが、一部機能が制限される場合があります。</p>
          </section>

          {/* 第8条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第8条（お客様の権利）</h2>
            <p className="text-gray-700 mb-3">お客様は、当社が保有する自己の個人情報について、以下の権利を有します：</p>
            <ol className="space-y-3 text-gray-700">
              <li>1. 開示請求</li>
              <li>2. 訂正・追加・削除請求</li>
              <li>3. 利用停止請求</li>
            </ol>
            <p className="text-gray-700 mt-4">請求は、本ポリシー末尾の連絡先までご連絡ください。</p>
          </section>

          {/* 第9条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第9条（ポリシーの変更）</h2>
            <p className="text-gray-700">本ポリシーは、法令の変更やサービス内容の変更に伴い、予告なく変更することがあります。変更後のポリシーは、当社ウェブサイトへの掲載により効力を生じます。</p>
          </section>

          {/* 第10条 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第10条（お問い合わせ）</h2>
            <p className="text-gray-700 mb-4">個人情報の取り扱いに関するお問い合わせは、以下までご連絡ください。</p>
            <div className="text-gray-700 space-y-2">
              <p className="font-semibold">株式会社Leadsia</p>
              <p>〒150-0013 東京都渋谷区恵比寿4-20-3 恵比寿ガーデンプレイスタワー18階</p>
              <p>お問い合わせ：AIアシスタントMIRAが対応いたします</p>
            </div>
          </section>

          {/* 最終更新日と会社名 */}
          <div className="mt-16 pt-8 border-t border-gray-200 text-center">
            <p className="text-gray-600 mb-2">最終更新日：2026年1月14日</p>
            <p className="text-gray-900 font-bold">株式会社Leadsia</p>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}
