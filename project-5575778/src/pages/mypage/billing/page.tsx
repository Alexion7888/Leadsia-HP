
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

interface BillingHistory {
  date: string;
  description: string;
  amount: string;
  status: 'paid' | 'pending' | 'failed';
  invoiceUrl: string;
}

export default function BillingPage() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [showPaymentModal, setShowPaymentModal] = useState(false);

  useEffect(() => {
    const userStr = localStorage.getItem('leadsia_user');
    if (!userStr) {
      navigate('/mypage/login');
      return;
    }
    setUserData(JSON.parse(userStr));
  }, [navigate]);

  if (!userData) return null;

  const billingHistory: BillingHistory[] = [
    { date: '2024/12/01', description: 'SOPHIA ベーシック（12月分）', amount: '¥79,800', status: 'paid', invoiceUrl: '#' },
    { date: '2024/12/01', description: 'ALICE プロフェッショナル（12月分）', amount: '¥119,800', status: 'paid', invoiceUrl: '#' },
    { date: '2024/11/01', description: 'SOPHIA ベーシック（11月分）', amount: '¥79,800', status: 'paid', invoiceUrl: '#' },
    { date: '2024/11/01', description: 'ALICE プロフェッショナル（11月分）', amount: '¥119,800', status: 'paid', invoiceUrl: '#' },
    { date: '2024/10/01', description: 'SOPHIA ベーシック（10月分）', amount: '¥79,800', status: 'paid', invoiceUrl: '#' },
    { date: '2024/10/01', description: 'ALICE プロフェッショナル（10月分）', amount: '¥119,800', status: 'paid', invoiceUrl: '#' }
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
        return <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">支払済</span>;
      case 'pending':
        return <span className="px-3 py-1 bg-yellow-100 text-yellow-700 text-xs font-semibold rounded-full">処理中</span>;
      case 'failed':
        return <span className="px-3 py-1 bg-red-100 text-red-700 text-xs font-semibold rounded-full">失敗</span>;
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 font-['Inter','Noto_Sans_JP',sans-serif]">
      <MypageHeader 
        userName={userData.name}
        onMenuClick={() => setIsSidebarOpen(!isSidebarOpen)}
      />
      
      <div className="flex">
        <MypageSidebar 
          isOpen={isSidebarOpen}
          currentPage="billing"
          onClose={() => setIsSidebarOpen(false)}
        />
        
        <main className="flex-1 p-6 lg:p-8 lg:ml-64">
          <div className="max-w-6xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">請求・支払い履歴</h1>

            {/* 支払い方法セクション */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-8">
              <h2 className="text-xl font-bold text-gray-900 mb-4">現在の支払い方法</h2>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-xl flex items-center justify-center">
                    <i className="ri-bank-card-fill text-3xl text-white"></i>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">クレジットカード</p>
                    <p className="text-lg font-semibold text-gray-900">**** **** **** 1234 (VISA)</p>
                    <p className="text-sm text-gray-600">有効期限: 12/26</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowPaymentModal(true)}
                  className="px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap"
                >
                  支払い方法を変更
                </button>
              </div>
            </div>

            {/* 請求履歴テーブル */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-200 flex items-center justify-between">
                <h2 className="text-xl font-bold text-gray-900">請求履歴</h2>
                <button className="px-4 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-all cursor-pointer whitespace-nowrap flex items-center gap-2">
                  <i className="ri-download-line"></i>
                  <span>CSVエクスポート</span>
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">請求日</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">内容</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">金額</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">ステータス</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">領収書</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {billingHistory.map((item, index) => (
                      <tr key={index} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm text-gray-900">{item.date}</td>
                        <td className="px-6 py-4 text-sm text-gray-900">{item.description}</td>
                        <td className="px-6 py-4 text-sm font-semibold text-gray-900">{item.amount}</td>
                        <td className="px-6 py-4">{getStatusBadge(item.status)}</td>
                        <td className="px-6 py-4">
                          <button className="text-blue-600 hover:text-blue-700 font-semibold text-sm cursor-pointer whitespace-nowrap flex items-center gap-1">
                            <i className="ri-file-pdf-line"></i>
                            <span>PDF</span>
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* 合計金額サマリー */}
            <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-3 mb-2">
                  <i className="ri-calendar-line text-2xl text-blue-600"></i>
                  <h3 className="text-sm font-semibold text-gray-600">今月の請求額</h3>
                </div>
                <p className="text-3xl font-bold text-gray-900">¥199,600</p>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-3 mb-2">
                  <i className="ri-line-chart-line text-2xl text-green-600"></i>
                  <h3 className="text-sm font-semibold text-gray-600">年間支払額</h3>
                </div>
                <p className="text-3xl font-bold text-gray-900">¥2,395,200</p>
              </div>

              <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
                <div className="flex items-center gap-3 mb-2">
                  <i className="ri-calendar-check-line text-2xl text-purple-600"></i>
                  <h3 className="text-sm font-semibold text-gray-600">次回請求日</h3>
                </div>
                <p className="text-3xl font-bold text-gray-900">2025/01/01</p>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* 支払い方法変更モーダル */}
      {showPaymentModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">支払い方法を変更</h2>
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    カード番号
                  </label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      有効期限
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      セキュリティコード
                    </label>
                    <input
                      type="text"
                      placeholder="CVV"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    カード名義
                  </label>
                  <input
                    type="text"
                    placeholder="TARO YAMADA"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>
              </div>

              <div className="mt-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <i className="ri-shield-check-fill text-blue-600 text-xl flex-shrink-0 mt-0.5"></i>
                  <p className="text-sm text-blue-800">
                    お支払い情報は暗号化され、安全に保管されます
                  </p>
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setShowPaymentModal(false)}
                  className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 font-bold rounded-lg hover:bg-gray-200 transition-all cursor-pointer whitespace-nowrap"
                >
                  キャンセル
                </button>
                <button className="flex-1 px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap">
                  保存
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
