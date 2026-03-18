export default function WhyLeadsiaSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            なぜLeadsiaが選ばれるのか
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            従来のAIツールとは一線を画す、3つの圧倒的な優位性
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Feature 1 */}
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
              <i className="ri-flashlight-fill text-3xl text-blue-600"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              わずか3分でセットアップ完了
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              複雑な設定は一切不要。必要な情報を入力するだけで、すぐにAIエージェントが稼働開始。従来のCRMやAIツールのような長時間の導入作業は必要ありません。
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-600 font-bold text-sm">1</span>
                </div>
                <p className="text-gray-700 text-sm">基本情報を入力</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-600 font-bold text-sm">2</span>
                </div>
                <p className="text-gray-700 text-sm">AIが自動学習</p>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <span className="text-blue-600 font-bold text-sm">3</span>
                </div>
                <p className="text-gray-700 text-sm">即座に稼働開始</p>
              </div>
            </div>
          </div>

          {/* Feature 2 */}
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
              <i className="ri-magic-fill text-3xl text-blue-600"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              ゼロタッチ運用
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              「AIにお任せ」のコンセプトで設計。日々の運用で複雑な操作や設定変更は不要。AIが自動的に学習し、最適化を続けます。
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <i className="ri-check-line text-blue-600 mt-1 flex-shrink-0"></i>
                <span className="text-gray-700 text-sm">自動学習・自動最適化</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-check-line text-blue-600 mt-1 flex-shrink-0"></i>
                <span className="text-gray-700 text-sm">メンテナンス不要</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-check-line text-blue-600 mt-1 flex-shrink-0"></i>
                <span className="text-gray-700 text-sm">24時間365日稼働</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-check-line text-blue-600 mt-1 flex-shrink-0"></i>
                <span className="text-gray-700 text-sm">専門知識不要</span>
              </li>
            </ul>
          </div>

          {/* Feature 3 */}
          <div className="bg-white rounded-2xl p-8 border border-gray-200">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mb-6">
              <i className="ri-user-heart-fill text-3xl text-blue-600"></i>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              人間のような自然な対応
            </h3>
            <p className="text-gray-700 leading-relaxed mb-6">
              最新の音声AI技術により、まるで人間と話しているかのような自然な会話を実現。顧客満足度を損なうことなく、業務を自動化できます。
            </p>
            <ul className="space-y-3">
              <li className="flex items-start gap-3">
                <i className="ri-check-line text-blue-600 mt-1 flex-shrink-0"></i>
                <span className="text-gray-700 text-sm">自然な音声合成</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-check-line text-blue-600 mt-1 flex-shrink-0"></i>
                <span className="text-gray-700 text-sm">文脈理解能力</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-check-line text-blue-600 mt-1 flex-shrink-0"></i>
                <span className="text-gray-700 text-sm">感情認識対応</span>
              </li>
              <li className="flex items-start gap-3">
                <i className="ri-check-line text-blue-600 mt-1 flex-shrink-0"></i>
                <span className="text-gray-700 text-sm">多言語対応</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
