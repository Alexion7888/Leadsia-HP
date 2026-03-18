
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import MypageHeader from '../components/MypageHeader';
import MypageSidebar from '../components/MypageSidebar';

interface UserData {
  email: string;
  name: string;
  company: string;
  customerId: string;
  contracts: string[];
}

interface Contract {
  product: string;
  productName: string;
  plan: string;
  monthlyFee: string;
  startDate: string;
  renewalDate: string;
  icon: string;
  color: string;
}

export default function ContractsPage() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showPlanModal, setShowPlanModal] = useState(false);
  const [showCancelModal, setShowCancelModal] = useState(false);
  const [selectedContract, setSelectedContract] = useState<Contract | null>(null);

  useEffect(() => {
    const userStr = localStorage.getItem('leadsia_user');
    if (!userStr) {
      navigate('/mypage/login');
      return;
    }
    setUserData(JSON.parse(userStr));
  }, [navigate]);

  if (!userData) return null;

  const contracts: Contract[] = [
    {
      product: 'sophia',
      productName: 'SOPHIA',
      plan: 'ベーシック',
      monthlyFee: '¥79,800',
      startDate: '2024/01/15',
      renewalDate: '2025/01/15',
      icon: 'ri-customer-service-2-fill',
      color: 'text-blue-600'
    },
    {
      product: 'alice',
      productName: 'ALICE',
      plan: 'プロフェッショナル',
      monthlyFee: '¥119,800',
      startDate: '2024/03/01',
      renewalDate: '2025/03/01',
      icon: 'ri-briefcase-fill',
      color: 'text-green-600'
    }
  ];

  const plans = [
    { name: 'ベーシック', price: '¥79,800', features: ['月間300件まで', '基本機能', 'メールサポート'] },
    { name: 'プロフェッショナル', price: '¥119,800', features: ['月間800件まで', '全機能', '優先サポート'] },
    { name: 'エンタープライズ', price: '¥199,800', features: ['無制限', 'カスタマイズ', '専任サポート'] }
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-['Inter','Noto_Sans_JP',sans-serif]">
      <MypageHeader 
        userName={userData.name}
        onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      
      <div className="flex">
        <MypageSidebar 
          isOpen={isSidebarOpen}
          currentPage="contracts"
          onClose={() => setIsSidebarOpen(false)}
        />
        
        <main className="flex-1 p-6 lg:p-8 lg:ml-64">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">契約・プラン管理</h1>

            {/* 契約中プロダクト一覧 */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">プロダクト</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">プラン</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">月額料金</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">契約開始日</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">次回更新日</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">操作</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {contracts.map((contract) => (
                      <tr key={contract.product} className="hover:bg-gray-50">
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-3">
                            <div className={`w-10 h-10 flex items-center justify-center ${contract.color} bg-opacity-10 rounded-lg`}>
                              <i className={`${contract.icon} text-xl ${contract.color}`}></i>
                            </div>
                            <span className="font-semibold text-gray-900">{contract.productName}</span>
                          </div>
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-900">{contract.plan}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-gray-900">{contract.monthlyFee}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{contract.startDate}</td>
                        <td className="px-6 py-4 text-sm text-gray-600">{contract.renewalDate}</td>
                        <td className="px-6 py-4">
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => {
                                setSelectedContract(contract);
                                setShowPlanModal(true);
                              }}
                              className="px-3 py-1.5 text-sm font-semibold text-blue-600 hover:bg-blue-50 rounded-lg transition-all cursor-pointer whitespace-nowrap"
                            >
                              プラン変更
                            </button>
                            <button
                              onClick={() => {
                                setSelectedContract(contract);
                                setShowCancelModal(true);
                              }}
                              className="px-3 py-1.5 text-sm font-semibold text-red-600 hover:bg-red-50 rounded-lg transition-all cursor-pointer whitespace-nowrap"
                            >
                              解約
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 新規プロダクト追加 */}
            <div className="mt-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-6 border border-blue-200">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-gray-900 mb-2">新しいプロダクトを追加</h3>
                  <p className="text-sm text-gray-600">LYDIAなど、他のプロダクトもご利用いただけます</p>
                </div>
                <a
                  href="/"
                  className="px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap"
                >
                  プロダクトを見る
                </a>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* プラン変更モーダル */}
      {showPlanModal && selectedContract && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">プラン変更 - {selectedContract.productName}</h2>
                <button
                  onClick={() => setShowPlanModal(false)}
                  className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>
              <p className="text-sm text-gray-600 mt-2">現在のプラン: <span className="font-semibold">{selectedContract.plan}</span></p>
            </div>

            <div className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {plans.map((plan) => (
                  <div
                    key={plan.name}
                    className={`border-2 rounded-xl p-6 cursor-pointer transition-all ${
                      plan.name === selectedContract.plan
                        ? 'border-blue-600 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <h3 className="text-lg font-bold text-gray-900 mb-2">{plan.name}</h3>
                    <p className="text-2xl font-bold text-blue-600 mb-4">{plan.price}<span className="text-sm text-gray-600">/月</span></p>
                    <ul className="space-y-2">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-center gap-2 text-sm text-gray-700">
                          <i className="ri-checkbox-circle-fill text-green-500"></i>
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    {plan.name !== selectedContract.plan && (
                      <button className="w-full mt-4 px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap">
                        このプランに変更
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-yellow-50 border border-yellow-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <i className="ri-information-fill text-yellow-600 text-xl flex-shrink-0 mt-0.5"></i>
                  <div className="text-sm text-yellow-800">
                    <p className="font-semibold mb-1">プラン変更について</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>上位プランへの変更は即時適用されます</li>
                      <li>下位プランへの変更は翌月から適用されます</li>
                      <li>差額は次回請求時に調整されます</li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 解約モーダル */}
      {showCancelModal && selectedContract && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900">解約確認 - {selectedContract.productName}</h2>
            </div>

            <div className="p-6">
              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  解約理由（任意）
                </label>
                <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm">
                  <option value="">選択してください</option>
                  <option value="price">料金が高い</option>
                  <option value="features">必要な機能がない</option>
                  <option value="usage">使用頻度が低い</option>
                  <option value="other">その他</option>
                </select>
              </div>

              <div className="p-4 bg-red-50 border border-red-200 rounded-lg mb-6">
                <div className="flex items-start gap-3">
                  <i className="ri-error-warning-fill text-red-500 text-xl flex-shrink-0 mt-0.5"></i>
                  <div className="text-sm text-red-800">
                    <p className="font-semibold mb-2">解約後の注意事項</p>
                    <ul className="list-disc list-inside space-y-1">
                      <li>解約後はダッシュボードにアクセスできなくなります</li>
                      <li>保存されたデータは30日後に削除されます</li>
                      <li>年間一括払いの場合、残期間分は月割りで返金されます</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setShowCancelModal(false)}
                  className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 font-bold rounded-lg hover:bg-gray-200 transition-all cursor-pointer whitespace-nowrap"
                >
                  キャンセル
                </button>
                <button className="flex-1 px-6 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-all cursor-pointer whitespace-nowrap">
                  解約を確定
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
