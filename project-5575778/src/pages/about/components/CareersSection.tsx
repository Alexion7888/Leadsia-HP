export default function CareersSection() {
  return (
    <div className="space-y-12">
      <section className="relative text-center mb-12 py-16 overflow-hidden">
        {/* Animated Circles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {/* Circle 1 */}
          <div 
            className="absolute w-64 h-64 rounded-full border-4 animate-float-1"
            style={{
              borderColor: '#00D4FF',
              opacity: 0.25,
              top: '10%',
              left: '5%',
            }}
          />
          
          {/* Circle 2 */}
          <div 
            className="absolute w-48 h-48 rounded-full border-4 animate-float-2"
            style={{
              borderColor: '#3B82F6',
              opacity: 0.2,
              top: '60%',
              left: '15%',
            }}
          />
          
          {/* Circle 3 */}
          <div 
            className="absolute w-56 h-56 rounded-full border-4 animate-float-3"
            style={{
              borderColor: '#8B5CF6',
              opacity: 0.3,
              top: '20%',
              right: '10%',
            }}
          />
          
          {/* Circle 4 */}
          <div 
            className="absolute w-40 h-40 rounded-full border-4 animate-float-4"
            style={{
              borderColor: '#A855F7',
              opacity: 0.15,
              bottom: '15%',
              right: '20%',
            }}
          />
          
          {/* Circle 5 */}
          <div 
            className="absolute w-52 h-52 rounded-full border-4 animate-float-5"
            style={{
              borderColor: '#06B6D4',
              opacity: 0.25,
              top: '50%',
              right: '5%',
            }}
          />
          
          {/* Circle 6 */}
          <div 
            className="absolute w-36 h-36 rounded-full border-4 animate-float-6"
            style={{
              borderColor: '#6366F1',
              opacity: 0.2,
              bottom: '25%',
              left: '25%',
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">私たちと、未来を創る仕事、始めませんか？</h2>
          <p className="text-lg text-gray-600">AIインテリジェンス分野のパイオニアとして、新しい時代を切り開く仲間を募集しています</p>
        </div>
      </section>

      {/* Job Position */}
      <section className="bg-white border border-gray-200 rounded-lg p-8">
        <div className="mb-6">
          <span className="inline-block px-4 py-2 bg-blue-600 text-white text-sm font-bold rounded-full mb-4">現在募集中</span>
          <h3 className="text-2xl font-bold text-gray-900">事業開発パートナー</h3>
        </div>

        <div className="space-y-8">
          {/* 求める人物像 */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <i className="ri-user-star-line text-blue-600"></i>
              求める人物像
            </h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <i className="ri-checkbox-circle-fill text-blue-600 mt-1"></i>
                <span className="text-gray-700">事業を0から創り上げた経験（スタートアップ創業、大企業新規事業等）</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-checkbox-circle-fill text-blue-600 mt-1"></i>
                <span className="text-gray-700">戦略立案から実行までを一人で回せる実力</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-checkbox-circle-fill text-blue-600 mt-1"></i>
                <span className="text-gray-700">AIを戦略的に活用できる視点とリテラシー</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-checkbox-circle-fill text-blue-600 mt-1"></i>
                <span className="text-gray-700">年商10億円以上の事業を回した実績または同等の能力</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-checkbox-circle-fill text-blue-600 mt-1"></i>
                <span className="text-gray-700">未知の領域への好奇心と圧倒的な実行力</span>
              </li>
            </ul>
          </div>

          {/* こんな経験をお持ちの方を歓迎 */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <i className="ri-star-line text-blue-600"></i>
              こんな経験をお持ちの方を歓迎
            </h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700">大企業での事業開発・新規事業責任者（30-40代）</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700">コンサルティングファーム出身で事業実行に興味がある方</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700">スタートアップCEO・CxO経験者</p>
              </div>
              <div className="bg-gray-50 rounded-lg p-4">
                <p className="text-gray-700">外資系企業での事業責任者経験</p>
              </div>
            </div>
          </div>

          {/* 担当していただく業務 */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <i className="ri-briefcase-line text-blue-600"></i>
              担当していただく業務
            </h4>
            <ul className="space-y-2">
              <li className="flex items-start gap-3">
                <i className="ri-arrow-right-circle-fill text-blue-600 mt-1"></i>
                <span className="text-gray-700">次世代AI事業の立ち上げ（あなたの専門性に応じて領域決定）</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-arrow-right-circle-fill text-blue-600 mt-1"></i>
                <span className="text-gray-700">海外展開戦略の策定・実行</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-arrow-right-circle-fill text-blue-600 mt-1"></i>
                <span className="text-gray-700">プラットフォーム化戦略（他社ライセンス展開）</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-arrow-right-circle-fill text-blue-600 mt-1"></i>
                <span className="text-gray-700">新たな業界への参入戦略</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-arrow-right-circle-fill text-blue-600 mt-1"></i>
                <span className="text-gray-700">M&A・提携戦略の立案・実行</span>
              </li>
            </ul>
          </div>

          {/* 働き方・環境 */}
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
              <i className="ri-home-office-line text-blue-600"></i>
              働き方・環境
            </h4>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                <i className="ri-shield-check-line text-blue-600 text-xl mt-1"></i>
                <div>
                  <p className="font-bold text-gray-900 mb-1">完全な裁量権と予算権限</p>
                  <p className="text-sm text-gray-600">事業の意思決定を自ら行える環境</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                <i className="ri-robot-line text-blue-600 text-xl mt-1"></i>
                <div>
                  <p className="font-bold text-gray-900 mb-1">AIとアウトソーシングを活用</p>
                  <p className="text-sm text-gray-600">効率的な業務推進が可能</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                <i className="ri-home-wifi-line text-blue-600 text-xl mt-1"></i>
                <div>
                  <p className="font-bold text-gray-900 mb-1">リモートワーク完全対応</p>
                  <p className="text-sm text-gray-600">場所にとらわれない働き方</p>
                </div>
              </div>
              <div className="flex items-start gap-3 bg-blue-50 rounded-lg p-4">
                <i className="ri-time-line text-blue-600 text-xl mt-1"></i>
                <div>
                  <p className="font-bold text-gray-900 mb-1">副業OK</p>
                  <p className="text-sm text-gray-600">働き方完全自由</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Apply Button */}
        <div className="mt-8 text-center">
          <a href="mailto:careers@leadsia.com" className="inline-block px-8 py-4 bg-blue-600 text-white text-lg font-bold rounded-full hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap">
            この求人に応募する
          </a>
          <p className="text-sm text-gray-600 mt-4">
            ご質問やご相談は <a href="mailto:careers@leadsia.com" className="text-blue-600 hover:text-blue-700 cursor-pointer">careers@leadsia.com</a> までお気軽にお問い合わせください
          </p>
        </div>
      </section>
    </div>
  );
}
