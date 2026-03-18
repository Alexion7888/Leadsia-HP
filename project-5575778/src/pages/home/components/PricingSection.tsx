import { useState } from 'react';

export default function PricingSection() {
  const [activeTab, setActiveTab] = useState<'sophia' | 'alice' | 'lydia'>('sophia');

  const pricingData = {
    sophia: {
      name: 'SOPHIA',
      subtitle: 'AI受付エージェント',
      signupUrl: '/sophia/signup',
      plans: [
        { name: 'ベーシック', price: '¥79,800', calls: '月間300件まで', features: ['3回線同時通話', '超過料金300円/件', '小規模サービス業向け'] },
        { name: 'プロフェッショナル', price: '¥119,800', calls: '月間800件まで', features: ['10回線同時通話', '超過料金200円/件', '医療機関・美容業向け'], popular: true },
        { name: 'エンタープライズ', price: '¥179,800', calls: '月間1,500件まで', features: ['20回線同時通話', '超過料金100円/件', '大手企業・チェーン店向け'] },
      ]
    },
    alice: {
      name: 'ALICE',
      subtitle: 'AI営業エージェント',
      signupUrl: '/alice/signup',
      plans: [
        { name: 'ベーシック', price: '¥198,000', calls: '月間3,000件まで', features: ['5回線同時通話', '超過料金100円/件', 'スタートアップ向け'] },
        { name: 'プロフェッショナル', price: '¥398,000', calls: '月間6,500件まで', features: ['10回線同時通話', '超過料金80円/件', '中小企業向け'], popular: true },
        { name: 'エンタープライズ', price: '¥798,000', calls: '月間15,000件まで', features: ['15回線同時通話', '超過料金60円/件', '大手企業向け'] },
      ]
    },
    lydia: {
      name: 'LYDIA',
      subtitle: 'AI営業統括エージェント',
      signupUrl: '/lydia/signup',
      plans: [
        { name: 'ベーシック', price: '¥298,000', calls: '月間3,500件まで', features: ['5回線同時通話', '超過料金100円/件', '成長企業・地域限定営業向け'] },
        { name: 'プロフェッショナル', price: '¥598,000', calls: '月間8,000件まで', features: ['10回線同時通話', '超過料金80円/件', '中堅企業・複数商材展開向け'], popular: true },
        { name: 'エンタープライズ', price: '¥998,000', calls: '月間15,000件まで', features: ['20回線同時通話', '超過料金60円/件', '大手企業・全国展開向け'] },
      ]
    }
  };

  const currentPricing = pricingData[activeTab];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            料金プラン
          </h2>
          <p className="text-gray-600 text-lg max-w-3xl mx-auto">
            あなたのビジネス規模に合わせた、柔軟な料金プランをご用意しています
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          <button
            onClick={() => setActiveTab('sophia')}
            className={`px-6 py-3 rounded-full font-semibold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'sophia'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-600'
            }`}
          >
            SOPHIA
          </button>
          <button
            onClick={() => setActiveTab('alice')}
            className={`px-6 py-3 rounded-full font-semibold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'alice'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-600'
            }`}
          >
            ALICE
          </button>
          <button
            onClick={() => setActiveTab('lydia')}
            className={`px-6 py-3 rounded-full font-semibold transition-all cursor-pointer whitespace-nowrap ${
              activeTab === 'lydia'
                ? 'bg-blue-600 text-white'
                : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-600'
            }`}
          >
            LYDIA
          </button>
        </div>

        {/* Pricing Cards */}
        <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {currentPricing.plans.map((plan, index) => (
            <div
              key={index}
              className={`bg-white rounded-2xl p-8 border-2 transition-all hover:-translate-y-2 ${
                plan.popular
                  ? 'border-blue-600 shadow-lg'
                  : 'border-gray-200 hover:border-blue-600'
              }`}
            >
              {plan.popular && (
                <div className="bg-blue-600 text-white text-sm font-bold px-4 py-1 rounded-full inline-block mb-4">
                  人気プラン
                </div>
              )}
              <h3 className="text-2xl font-bold text-gray-900 mb-2">{plan.name}</h3>
              <div className="mb-6">
                <span className="text-4xl font-bold text-gray-900">{plan.price}</span>
                <span className="text-gray-600">/月</span>
              </div>
              <p className="text-gray-600 text-sm mb-6 pb-6 border-b border-gray-200">{plan.calls}</p>
              <ul className="space-y-3 mb-8">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <i className="ri-check-line text-blue-600 mt-1 flex-shrink-0"></i>
                    <span className="text-gray-700 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>
              <button 
                onClick={() => window.REACT_APP_NAVIGATE(currentPricing.signupUrl)}
                className={`w-full py-3 rounded-full font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  plan.popular
                    ? 'bg-blue-600 text-white hover:bg-blue-700'
                    : 'bg-gray-100 text-gray-900 hover:bg-gray-200'
                }`}
              >
                今すぐ 始める
              </button>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 text-sm">
            ※全プラン14日間の無料トライアル付き　※初期費用無料　※いつでもプラン変更・解約可能
          </p>
        </div>
      </div>
    </section>
  );
}
