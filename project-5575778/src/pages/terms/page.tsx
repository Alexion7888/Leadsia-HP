import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import Footer from '../home/components/Footer';

export default function TermsPage() {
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
          <h1 className="text-4xl font-bold text-gray-900 mb-4">Leadsia 利用規約</h1>
          <p className="text-gray-600 mb-12">本利用規約（以下「本規約」）は、株式会社Leadsia（以下「当社」）が提供する音声AIエージェントサービス（以下「本サービス」）の利用条件を定めるものです。</p>

          {/* 第1条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第1条（定義）</h2>
            <ol className="space-y-3 text-gray-700">
              <li>1. 「本サービス」とは、当社が提供する以下のサービスの総称を指します。
                <ul className="ml-6 mt-2 space-y-1">
                  <li>• SOPHIA：AI受付エージェント</li>
                  <li>• ALICE：AI営業エージェント</li>
                  <li>• LYDIA：AI営業統括エージェント</li>
                </ul>
              </li>
              <li>2. 「利用者」とは、本規約に同意し、本サービスを利用する法人または個人事業主を指します。</li>
              <li>3. 「AI」とは、本サービスで使用される人工知能技術を指します。</li>
            </ol>
          </section>

          {/* 第2条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第2条（利用資格）</h2>
            <ol className="space-y-3 text-gray-700">
              <li>1. 利用者は、法人または個人事業主である必要があります。</li>
              <li>2. 利用者は、本規約に同意した上で本サービスを利用するものとします。</li>
            </ol>
          </section>

          {/* 第3条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第3条（契約期間）</h2>
            <ol className="space-y-3 text-gray-700">
              <li>1. 最低契約期間は1ヶ月間とします。</li>
              <li>2. 契約は自動更新とし、解約申請がない限り継続されます。</li>
            </ol>
          </section>

          {/* 第4条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第4条（料金および支払い）</h2>
            <ol className="space-y-3 text-gray-700">
              <li>1. 利用料金は、当社ウェブサイトに掲載する料金表に準じます。</li>
              <li>2. 年間一括払いの場合、2ヶ月分相当の割引が適用されます。</li>
              <li>3. 月間利用量が規定数を超過した場合、各プランに定める超過料金が発生します。</li>
              <li>4. 料金の支払いは、契約で定めた所定の日時に行うものとします。</li>
              <li>5. 一度支払われた料金は、本規約に別段の定めがある場合を除き、返金しません。</li>
            </ol>
          </section>

          {/* 第5条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第5条（30日返金保証）</h2>
            <ol className="space-y-3 text-gray-700">
              <li>1. 新規契約者に限り、サービス開始から30日以内に「効果がなかった」として返金を申請した場合、初回月額料金を全額返金します。</li>
              <li>2. 返金を受けるには、利用者から明示的な返金申請が必要です。</li>
              <li>3. 単なる解約の場合、返金は行いません。</li>
              <li>4. 年間一括払いの場合も、30日以内の返金申請に限り全額返金します。</li>
              <li>5. 30日経過後は、いかなる理由でも返金は行いません。</li>
            </ol>
          </section>

          {/* 第6条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第6条（サービス内容）</h2>
            <ol className="space-y-3 text-gray-700">
              <li>1. 本サービスは、AIによる電話受付・応対・営業活動を提供します。</li>
              <li>2. 対応可能な電話番号：
                <ul className="ml-6 mt-2 space-y-1">
                  <li>• 固定電話番号（03、06等の市外局番）</li>
                  <li>• フリーダイヤル（0120、0800）</li>
                  <li>• IP電話番号（050）</li>
                  <li>• ※携帯電話番号（090、080、070）は技術的制約により非対応</li>
                </ul>
              </li>
              <li>3. 同時通話数の上限は、各プランに定める回線数に準じます。</li>
              <li>4. 上限を超える着信は話中となります。</li>
            </ol>
          </section>

          {/* 第7条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第7条（データの取り扱い）</h2>
            <ol className="space-y-3 text-gray-700">
              <li>1. 通話録音データおよび通話履歴は、サービス提供日から1年間保存されます。</li>
              <li>2. 1年経過後、データは自動的に削除されます。</li>
              <li>3. 利用者の同意なく、個人を特定できる形でのデータの第三者提供は行いません。</li>
              <li>4. 匿名化されたデータは、サービス改善のためのAI学習に使用することがあります。</li>
            </ol>
          </section>

          {/* 第8条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第8条（AIの特性と免責）</h2>
            <ol className="space-y-3 text-gray-700">
              <li>1. 本サービスはAI技術を使用しており、100%の精度を保証するものではありません。</li>
              <li>2. AIの誤認識、誤対応により生じた損害について、当社は責任を負いません。</li>
              <li>3. 緊急性が高いと判断された通話は、利用者が設定した緊急連絡先に転送されます。</li>
            </ol>
          </section>

          {/* 第9条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第9条（サービスレベル）</h2>
            <ol className="space-y-3 text-gray-700">
              <li>1. 当社は、本サービスの稼働率99.9%を目標として運用します。</li>
              <li>2. 計画メンテナンスは事前に通知します。</li>
              <li>3. 不可抗力による停止は、サービスレベルの対象外とします。</li>
            </ol>
          </section>

          {/* 第10条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第10条（禁止事項）</h2>
            <p className="text-gray-700 mb-3">利用者は以下の行為を行ってはなりません：</p>
            <ol className="space-y-3 text-gray-700">
              <li>1. 違法または公序良俗に反する目的での利用</li>
              <li>2. 第三者になりすましての利用</li>
              <li>3. 本サービスに過度な負荷をかける行為</li>
              <li>4. その他、当社が不適切と判断する行為</li>
            </ol>
          </section>

          {/* 第11条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第11条（サービスの変更・終了）</h2>
            <ol className="space-y-3 text-gray-700">
              <li>1. 当社は、利用者への通知により、本サービスの内容を変更できるものとします。</li>
              <li>2. 当社は、30日前の通知により、本サービスを終了できるものとします。</li>
            </ol>
          </section>

          {/* 第12条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第12条（解約）</h2>
            <ol className="space-y-3 text-gray-700">
              <li>1. 利用者は、当月末日までの申請により、翌月末での解約ができます。</li>
              <li>2. 年間一括払いの中途解約の場合、残期間分の返金は行いません。</li>
            </ol>
          </section>

          {/* 第13条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第13条（損害賠償）</h2>
            <ol className="space-y-3 text-gray-700">
              <li>1. 当社の責めに帰すべき事由により利用者に損害が生じた場合、当社の賠償責任は、当該損害の発生月の月額利用料金を上限とします。</li>
              <li>2. 間接損害、逸失利益、特別損害については、当社は一切責任を負いません。</li>
            </ol>
          </section>

          {/* 第14条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第14条（知的財産権）</h2>
            <ol className="space-y-3 text-gray-700">
              <li>1. 本サービスに関する著作権、特許権等の知的財産権は、当社または正当な権利者に帰属します。</li>
              <li>2. 利用者が本サービスを通じて入力したデータの権利は、利用者に帰属します。</li>
            </ol>
          </section>

          {/* 第15条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第15条（外部サービス連携）</h2>
            <ol className="space-y-3 text-gray-700">
              <li>1. カレンダー連携等の外部サービスとの連携機能については、当該外部サービスの障害等により生じた損害について、当社は責任を負いません。</li>
              <li>2. 連携に必要な認証情報は、暗号化して保管します。</li>
            </ol>
          </section>

          {/* 第16条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第16条（機密保持）</h2>
            <p className="text-gray-700">両当事者は、本サービスの利用に関して知り得た相手方の機密情報を、第三者に開示・漏洩してはなりません。</p>
          </section>

          {/* 第17条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第17条（反社会的勢力の排除）</h2>
            <p className="text-gray-700">利用者は、反社会的勢力と一切の関係を持たないことを表明・保証します。</p>
          </section>

          {/* 第18条 */}
          <section className="mb-12 pb-12 border-b border-gray-200">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第18条（準拠法・管轄）</h2>
            <ol className="space-y-3 text-gray-700">
              <li>1. 本規約は日本法に準拠します。</li>
              <li>2. 本規約に関する紛争は、東京地方裁判所を第一審の専属的合意管轄裁判所とします。</li>
            </ol>
          </section>

          {/* 第19条 */}
          <section className="mb-12">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">第19条（その他）</h2>
            <ol className="space-y-3 text-gray-700">
              <li>1. 本規約の変更は、当社ウェブサイトへの掲載により効力を生じます。</li>
              <li>2. 本サービスに関する問い合わせは、AIアシスタントMIRAが対応します。</li>
            </ol>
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
