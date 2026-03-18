export default function CompanySection() {
  return (
    <div className="space-y-12">
      {/* Hero Section with Animation */}
      <section className="relative bg-white rounded-2xl overflow-hidden py-20 px-8">
        {/* Animated Decorative Squares */}
        <div className="absolute inset-0 pointer-events-none">
          {/* Square 1 - Large */}
          <div 
            className="absolute top-10 left-[10%] w-32 h-32 border-4 opacity-20"
            style={{
              borderImage: 'linear-gradient(135deg, #00D4FF, #8B5CF6) 1',
              animation: 'float1 8s ease-in-out infinite, rotate1 12s linear infinite, scale1 6s ease-in-out infinite'
            }}
          />
          
          {/* Square 2 - Medium */}
          <div 
            className="absolute top-32 right-[15%] w-24 h-24 border-4 opacity-25"
            style={{
              borderColor: '#00D4FF',
              animation: 'float2 10s ease-in-out infinite, rotate2 15s linear infinite, scale2 7s ease-in-out infinite'
            }}
          />
          
          {/* Square 3 - Small */}
          <div 
            className="absolute bottom-20 left-[20%] w-16 h-16 border-4 opacity-30"
            style={{
              borderColor: '#8B5CF6',
              animation: 'float3 7s ease-in-out infinite, rotate3 10s linear infinite, scale3 5s ease-in-out infinite'
            }}
          />
          
          {/* Square 4 - Extra Large */}
          <div 
            className="absolute top-1/2 right-[8%] w-40 h-40 border-4 opacity-15"
            style={{
              borderImage: 'linear-gradient(225deg, #8B5CF6, #00D4FF) 1',
              animation: 'float4 9s ease-in-out infinite, rotate4 14s linear infinite, scale4 8s ease-in-out infinite'
            }}
          />
          
          {/* Square 5 - Medium-Small */}
          <div 
            className="absolute bottom-32 right-[25%] w-20 h-20 border-4 opacity-20"
            style={{
              borderColor: '#6366F1',
              animation: 'float5 11s ease-in-out infinite, rotate5 13s linear infinite, scale5 6s ease-in-out infinite'
            }}
          />
          
          {/* Square 6 - Large */}
          <div 
            className="absolute top-20 left-[35%] w-28 h-28 border-4 opacity-25"
            style={{
              borderImage: 'linear-gradient(45deg, #00D4FF, #6366F1) 1',
              animation: 'float6 8.5s ease-in-out infinite, rotate6 11s linear infinite, scale6 7s ease-in-out infinite'
            }}
          />
        </div>

        {/* Content */}
        <div className="relative z-10 text-center max-w-3xl mx-auto">
          <h2 className="text-5xl font-bold text-gray-900 mb-6">企業情報</h2>
          <p className="text-xl text-gray-600">
            私たちは音声AIインテリジェンスを活用し、企業の営業活動を革新します。
          </p>
        </div>

        {/* Animation Keyframes */}
        <style>{`
          @keyframes float1 {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-20px); }
          }
          @keyframes float2 {
            0%, 100% { transform: translateX(0px); }
            50% { transform: translateX(25px); }
          }
          @keyframes float3 {
            0%, 100% { transform: translate(0px, 0px); }
            50% { transform: translate(15px, -15px); }
          }
          @keyframes float4 {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(30px); }
          }
          @keyframes float5 {
            0%, 100% { transform: translateX(0px); }
            50% { transform: translateX(-20px); }
          }
          @keyframes float6 {
            0%, 100% { transform: translate(0px, 0px); }
            50% { transform: translate(-18px, 18px); }
          }
          
          @keyframes rotate1 {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes rotate2 {
            from { transform: rotate(0deg); }
            to { transform: rotate(-360deg); }
          }
          @keyframes rotate3 {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes rotate4 {
            from { transform: rotate(0deg); }
            to { transform: rotate(-360deg); }
          }
          @keyframes rotate5 {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          @keyframes rotate6 {
            from { transform: rotate(0deg); }
            to { transform: rotate(-360deg); }
          }
          
          @keyframes scale1 {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.15); }
          }
          @keyframes scale2 {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(0.9); }
          }
          @keyframes scale3 {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.2); }
          }
          @keyframes scale4 {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.1); }
          }
          @keyframes scale5 {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(0.85); }
          }
          @keyframes scale6 {
            0%, 100% { transform: scale(1); }
            50% { transform: scale(1.18); }
          }
        `}</style>
      </section>

      {/* Company Info */}
      <section>
        <div className="bg-white border border-gray-200 rounded-lg overflow-hidden">
          <table className="w-full">
            <tbody>
              <tr className="border-b border-gray-200">
                <td className="py-4 px-6 font-bold text-gray-900 bg-gray-50 w-1/4">会社名</td>
                <td className="py-4 px-6 text-gray-700">株式会社Leadsia</td>
              </tr>
              <tr className="border-b border-gray-200">
                <td className="py-4 px-6 font-bold text-gray-900 bg-gray-50">設立</td>
                <td className="py-4 px-6 text-gray-700">2025年 5月</td>
              </tr>
              <tr className="border-b border-gray-200">
                <td className="py-4 px-6 font-bold text-gray-900 bg-gray-50">所在地</td>
                <td className="py-4 px-6 text-gray-700">
                  〒150-0013<br />
                  東京都渋谷区恵比寿4-20-3 恵比寿ガーデンプレイスタワー18階
                </td>
              </tr>
              <tr className="border-b border-gray-200">
                <td className="py-4 px-6 font-bold text-gray-900 bg-gray-50">事業内容</td>
                <td className="py-4 px-6 text-gray-700">
                  AIエージェントを活用したセールステックSaaSの開発・提供
                </td>
              </tr>
              <tr className="border-b border-gray-200">
                <td className="py-4 px-6 font-bold text-gray-900 bg-gray-50">資本金</td>
                <td className="py-4 px-6 text-gray-700">10,000,000円</td>
              </tr>
              <tr className="border-b border-gray-200">
                <td className="py-4 px-6 font-bold text-gray-900 bg-gray-50">代表者</td>
                <td className="py-4 px-6 text-gray-700">岡 龍助</td>
              </tr>
              <tr className="border-b border-gray-200">
                <td className="py-4 px-6 font-bold text-gray-900 bg-gray-50">電話番号</td>
                <td className="py-4 px-6 text-gray-700">03-3333-3333</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Social Media */}
      <section>
        <h3 className="text-2xl font-bold text-gray-900 mb-6">📱 ソーシャルメディア</h3>
        <p className="text-gray-600 mb-6">最新情報をフォロー</p>
        
        <div className="flex flex-wrap gap-4">
          <a href="https://twitter.com/leadsia" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap">
            <i className="ri-twitter-x-line text-xl"></i>
            <span className="font-semibold">Twitter</span>
          </a>
          <a href="https://linkedin.com/company/leadsia" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap">
            <i className="ri-linkedin-fill text-xl"></i>
            <span className="font-semibold">LinkedIn</span>
          </a>
          <a href="https://facebook.com/leadsia" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap">
            <i className="ri-facebook-fill text-xl"></i>
            <span className="font-semibold">Facebook</span>
          </a>
          <a href="https://instagram.com/leadsia" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap">
            <i className="ri-instagram-line text-xl"></i>
            <span className="font-semibold">Instagram</span>
          </a>
          <a href="https://youtube.com/@leadsia" target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap">
            <i className="ri-youtube-fill text-xl"></i>
            <span className="font-semibold">YouTube</span>
          </a>
        </div>
      </section>

      {/* Contact */}
      <section>
        <h3 className="text-2xl font-bold text-gray-900 mb-6">💬 コンタクト</h3>
        
        <div className="space-y-6">
          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-4">セルフサービス対応</h4>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="bg-gray-50 rounded-lg p-6">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-chat-3-line text-2xl text-white"></i>
                </div>
                <h5 className="font-bold text-gray-900 mb-2">チャットボット</h5>
                <p className="text-sm text-gray-600 mb-4">24時間365日即座回答</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-question-line text-2xl text-white"></i>
                </div>
                <h5 className="font-bold text-gray-900 mb-2">FAQ</h5>
                <p className="text-sm text-gray-600 mb-4">よくある質問への詳細回答</p>
              </div>

              <div className="bg-gray-50 rounded-lg p-6">
                <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center mb-4">
                  <i className="ri-video-line text-2xl text-white"></i>
                </div>
                <h5 className="font-bold text-gray-900 mb-2">動画ガイド</h5>
                <p className="text-sm text-gray-600 mb-4">セットアップ・使い方の完全ガイド</p>
              </div>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold text-gray-900 mb-4">📧 ビジネス関連</h4>
            <div className="bg-gray-50 rounded-lg p-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="text-sm font-bold text-gray-900 mb-2">一般お問い合わせ</p>
                  <a href="mailto:info@leadsia.com" className="text-blue-600 hover:text-blue-700 cursor-pointer">info@leadsia.com</a>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900 mb-2">営業・パートナーシップ</p>
                  <a href="mailto:sales@leadsia.com" className="text-blue-600 hover:text-blue-700 cursor-pointer">sales@leadsia.com</a>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900 mb-2">サポート</p>
                  <a href="mailto:support@leadsia.com" className="text-blue-600 hover:text-blue-700 cursor-pointer">support@leadsia.com</a>
                </div>
                <div>
                  <p className="text-sm font-bold text-gray-900 mb-2">採用</p>
                  <a href="mailto:careers@leadsia.com" className="text-blue-600 hover:text-blue-700 cursor-pointer">careers@leadsia.com</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
