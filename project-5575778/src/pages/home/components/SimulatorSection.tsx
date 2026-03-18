interface SimulatorSectionProps {
  onOpenModal: () => void;
  onVoiceClick: () => void;
}

export default function SimulatorSection({ onOpenModal, onVoiceClick }: SimulatorSectionProps) {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-8">
          {/* 左側：音声デモセクション */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-10 border border-blue-200">
            <div className="text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                🎙️ 今すぐAIと話してみる
              </h2>
              
              {/* Voice Wave Animation */}
              <div className="flex items-center justify-center gap-1.5 mb-6 h-12">
                {[...Array(7)].map((_, i) => (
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

              <p className="text-gray-700 text-lg font-semibold mb-2">
                「音声AIエージェントの応対品質を30秒で体験」
              </p>
              <p className="text-gray-500 text-sm mb-8">
                ※マイク許可だけでOK・電話番号不要・ブラウザ内で完結
              </p>
              <button
                onClick={onVoiceClick}
                className="px-8 py-4 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap shadow-lg hover:-translate-y-1"
              >
                🎤 音声デモを試す →
              </button>
            </div>
          </div>

          {/* 右側：削減効果シミュレーター */}
          <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-10 border border-blue-200">
            <div className="text-center mb-8">
              <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                📊 導入効果を試算する
              </h2>
              <p className="text-gray-700 text-lg font-semibold mb-6">
                「あなたの会社でどれだけ削減できるか、1分で診断」
              </p>

              <div className="grid grid-cols-2 gap-4 mb-8">
                <div className="bg-white rounded-xl p-6 shadow-md border border-blue-100">
                  <div className="text-3xl mb-2">💰</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">コスト削減</h3>
                  <p className="text-sm text-gray-600">年間のコスト削減額を具体的に試算</p>
                </div>
                <div className="bg-white rounded-xl p-6 shadow-md border border-blue-100">
                  <div className="text-3xl mb-2">📈</div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">ROI計算</h3>
                  <p className="text-sm text-gray-600">投資対効果を明確に可視化</p>
                </div>
              </div>

              <button
                onClick={onOpenModal}
                className="px-8 py-4 bg-blue-600 text-white font-bold rounded-full hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap shadow-lg hover:-translate-y-1"
              >
                📋 無料で診断する →
              </button>
              <p className="text-gray-500 text-sm mt-4">
                ※所要時間：約1分
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Add keyframes for voice wave animation */}
      <style>{`
        @keyframes voiceWave {
          0%, 100% {
            height: 30px;
          }
          50% {
            height: 60px;
          }
        }
      `}</style>
    </section>
  );
}
