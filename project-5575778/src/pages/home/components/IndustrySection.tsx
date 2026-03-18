export default function IndustrySection() {
  const sophiaIndustries = [
    { icon: 'ri-hotel-fill', name: '宿泊・観光業' },
    { icon: 'ri-restaurant-fill', name: '飲食店' },
    { icon: 'ri-store-fill', name: '小売・アパレル' },
    { icon: 'ri-scissors-cut-fill', name: 'エステ・スパ' },
    { icon: 'ri-car-fill', name: '交通・レジャー' },
    { icon: 'ri-stethoscope-fill', name: '歯科医院' },
    { icon: 'ri-hospital-fill', name: '一般医療機関' },
    { icon: 'ri-heart-pulse-fill', name: '動物病院' },
    { icon: 'ri-scissors-2-fill', name: '美容サロン' },
    { icon: 'ri-run-fill', name: 'フィットネスクラブ' },
    { icon: 'ri-hand-heart-fill', name: 'マッサージ・整体' },
    { icon: 'ri-building-fill', name: '不動産' },
    { icon: 'ri-briefcase-fill', name: '士業・専門サービス' },
    { icon: 'ri-line-chart-fill', name: 'コンサルティング' },
    { icon: 'ri-medicine-bottle-fill', name: '薬局・ドラッグストア' },
    { icon: 'ri-graduation-cap-fill', name: '教育・スクール' },
    { icon: 'ri-parent-fill', name: '保育・託児所' },
    { icon: 'ri-tools-fill', name: '修理・メンテナンス' },
  ];

  const aliceLydiaIndustries = [
    { icon: 'ri-code-box-fill', name: 'IT・システム開発' },
    { icon: 'ri-team-fill', name: '人材・採用関連' },
    { icon: 'ri-bar-chart-box-fill', name: 'コンサルティング' },
    { icon: 'ri-megaphone-fill', name: '広告・マーケティング' },
    { icon: 'ri-building-2-fill', name: '建設業営業' },
    { icon: 'ri-shield-check-fill', name: '保険営業' },
    { icon: 'ri-phone-fill', name: '通信・回線営業' },
    { icon: 'ri-community-fill', name: 'オフィスサービス' },
    { icon: 'ri-file-text-fill', name: '士業・専門サービス' },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            プロダクト別推奨業界
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            あなたの業界に最適なAIエージェントをご提案します
          </p>
        </div>

        {/* SOPHIA Section */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <i className="ri-customer-service-2-fill text-2xl text-blue-600"></i>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">SOPHIA（AI受付）推奨業界</h3>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {sophiaIndustries.map((industry, index) => (
              <div 
                key={index}
                className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:border-blue-600 hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-blue-600 transition-colors">
                  <i className={`${industry.icon} text-xl text-blue-600 group-hover:text-white transition-colors`}></i>
                </div>
                <h4 className="text-gray-900 font-semibold text-sm">{industry.name}</h4>
              </div>
            ))}
          </div>
        </div>

        {/* ALICE・LYDIA Section */}
        <div>
          <div className="flex items-center gap-3 mb-8">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center">
              <i className="ri-phone-fill text-2xl text-blue-600"></i>
            </div>
            <div>
              <h3 className="text-2xl font-bold text-gray-900">ALICE・LYDIA（AI営業）推奨業界</h3>
            </div>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {aliceLydiaIndustries.map((industry, index) => (
              <div 
                key={index}
                className="bg-gray-50 rounded-xl p-4 border border-gray-200 hover:border-blue-600 hover:shadow-md transition-all cursor-pointer group"
              >
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center mb-3 group-hover:bg-blue-600 transition-colors">
                  <i className={`${industry.icon} text-xl text-blue-600 group-hover:text-white transition-colors`}></i>
                </div>
                <h4 className="text-gray-900 font-semibold text-sm">{industry.name}</h4>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 mb-6">
            あなたの業界が見つかりませんか？お気軽にご相談ください。
          </p>
          <button className="px-8 py-3 bg-blue-600 text-white rounded-full font-semibold hover:bg-blue-700 transition-colors cursor-pointer whitespace-nowrap">
            業界別の導入事例を見る
          </button>
        </div>
      </div>
    </section>
  );
}
