
export default function SecuritySection() {
  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            セキュリティ・信頼性
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            エンタープライズグレードのセキュリティで、安心してご利用いただけます
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <i className="ri-shield-check-fill text-3xl text-blue-600"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">ISO27001認証</h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              国際的なセキュリティ基準に準拠した情報管理体制を構築しています。
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <i className="ri-lock-fill text-3xl text-blue-600"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">データ暗号化</h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              全ての通信とデータを最高水準の暗号化技術で保護しています。
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <i className="ri-cloud-fill text-3xl text-blue-600"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">99.9%稼働率</h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              冗長化されたインフラで、安定したサービス提供を保証します。
            </p>
          </div>

          <div className="bg-gray-50 rounded-2xl p-8 border border-gray-200 text-center">
            <div className="w-16 h-16 bg-blue-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <i className="ri-customer-service-2-fill text-3xl text-blue-600"></i>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">24時間サポート</h3>
            <p className="text-gray-700 text-sm leading-relaxed">
              専門チームが24時間365日、お客様をサポートいたします。
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
