
export default function AgentsSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            3つのAIエージェント
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            あなたのビジネスに最適なAIエージェントはどれですか？<br />
            3つの特化型AIエージェントが、それぞれの領域で人間を超える成果を発揮します。
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* SOPHIA Card */}
          <div 
            onClick={() => window.REACT_APP_NAVIGATE('/sophia')}
            className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-lg transition-all hover:-translate-y-2 cursor-pointer"
          >
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
              <i className="ri-customer-service-2-fill text-3xl text-blue-600"></i>
            </div>
            <div className="mb-2 flex justify-center">
              <img 
                src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/d686e7c9b1abe6db67bf492cde0a0dfd.png" 
                alt="SOPHIA AI受付エージェント" 
                className="h-24 w-auto object-contain"
              />
              <h3 className="sr-only">SOPHIA</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">AI受付エージェント</p>
            <p className="text-gray-700 text-sm leading-relaxed mb-6">
              24時間365日、電話対応を自動化。予約受付、問い合わせ対応、取次ぎまで、人間のような自然な会話で対応します。
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <i className="ri-check-line text-blue-600 mt-0.5"></i>
                <span>自然な音声対応</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <i className="ri-check-line text-blue-600 mt-0.5"></i>
                <span>予約・問い合わせ自動化</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <i className="ri-check-line text-blue-600 mt-0.5"></i>
                <span>多言語対応</span>
              </li>
            </ul>
            <div className="flex items-center gap-2 text-blue-600 font-semibold text-sm">
              <span>詳しく見る</span>
              <i className="ri-arrow-right-line"></i>
            </div>
          </div>

          {/* ALICE Card */}
          <div 
            onClick={() => window.REACT_APP_NAVIGATE('/alice')}
            className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-lg transition-all hover:-translate-y-2 cursor-pointer"
          >
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
              <i className="ri-phone-fill text-3xl text-blue-600"></i>
            </div>
            <div className="mb-2 flex justify-center">
              <img 
                src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/41cb33a8a746a8de6e6f8e99d9aa985b.png" 
                alt="ALICE AI営業エージェント" 
                className="h-24 w-auto object-contain"
              />
              <h3 className="sr-only">ALICE</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">AI営業エージェント</p>
            <p className="text-gray-700 text-sm leading-relaxed mb-6">
              アウトバウンド営業を自動化。リスト作成から架電、アポイント獲得まで、営業活動を効率化します。
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <i className="ri-check-line text-blue-600 mt-0.5"></i>
                <span>自動架電・フォローアップ</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <i className="ri-check-line text-blue-600 mt-0.5"></i>
                <span>アポイント獲得</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <i className="ri-check-line text-blue-600 mt-0.5"></i>
                <span>営業データ分析</span>
              </li>
            </ul>
            <div className="flex items-center gap-2 text-blue-600 font-semibold text-sm">
              <span>詳しく見る</span>
              <i className="ri-arrow-right-line"></i>
            </div>
          </div>

          {/* LYDIA Card */}
          <div 
            onClick={() => window.REACT_APP_NAVIGATE('/lydia')}
            className="bg-white rounded-2xl p-8 border border-gray-200 hover:shadow-lg transition-all hover:-translate-y-2 cursor-pointer"
          >
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
              <i className="ri-bar-chart-box-fill text-3xl text-blue-600"></i>
            </div>
            <div className="mb-2 flex justify-center">
              <img 
                src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/d0703a8c0bf027980835b5dd8380aade.png" 
                alt="LYDIA AI営業統括エージェント" 
                className="h-24 w-auto object-contain"
              />
              <h3 className="sr-only">LYDIA</h3>
            </div>
            <p className="text-gray-600 text-sm mb-4">AI営業統括エージェント</p>
            <p className="text-gray-700 text-sm leading-relaxed mb-6">
              メール営業と電話営業を統合管理。リード育成から商談化まで、営業プロセス全体を最適化します。
            </p>
            <ul className="space-y-2 mb-6">
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <i className="ri-check-line text-blue-600 mt-0.5"></i>
                <span>メール×電話の統合営業</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <i className="ri-check-line text-blue-600 mt-0.5"></i>
                <span>リード育成自動化</span>
              </li>
              <li className="flex items-start gap-2 text-sm text-gray-700">
                <i className="ri-check-line text-blue-600 mt-0.5"></i>
                <span>営業プロセス最適化</span>
              </li>
            </ul>
            <div className="flex items-center gap-2 text-blue-600 font-semibold text-sm">
              <span>詳しく見る</span>
              <i className="ri-arrow-right-line"></i>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
