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

export default function MypageHome() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  useEffect(() => {
    // ログインチェック
    const userStr = localStorage.getItem('leadsia_user');
    if (!userStr) {
      navigate('/mypage/login');
      return;
    }
    setUserData(JSON.parse(userStr));
  }, [navigate]);

  if (!userData) return null;

  const products = [
    {
      id: 'sophia',
      name: 'SOPHIA',
      subtitle: 'AI受付エージェント',
      icon: 'https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/706cd5feacf3218caf0323fff53c7a04.png',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      gradientFrom: 'from-blue-500',
      gradientTo: 'to-blue-600',
      isContracted: true,
      plan: 'スタンダードプラン',
      price: '¥50,000/月',
      status: '稼働中',
      statusColor: 'bg-green-100 text-green-800',
      nextBilling: '2025年2月1日',
      features: ['24時間365日対応', '予約管理', '問い合わせ対応']
    },
    {
      id: 'alice',
      name: 'ALICE',
      subtitle: 'AI営業エージェント',
      icon: 'https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/41cb33a8a746a8de6e6f8e99d9aa985b.png',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      gradientFrom: 'from-blue-500',
      gradientTo: 'to-blue-600',
      isContracted: false,
      plan: null,
      price: null,
      status: null,
      statusColor: null,
      nextBilling: null,
      features: null
    },
    {
      id: 'lydia',
      name: 'LYDIA',
      subtitle: 'AI営業統括エージェント',
      icon: 'https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/d0703a8c0bf027980835b5dd8380aade.png',
      bgColor: 'bg-blue-50',
      borderColor: 'border-blue-200',
      gradientFrom: 'from-blue-500',
      gradientTo: 'to-blue-600',
      isContracted: false,
      plan: null,
      price: null,
      status: null,
      statusColor: null,
      nextBilling: null,
      features: null
    }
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
          currentPage="home"
          onClose={() => setIsSidebarOpen(false)}
        />
        
        <main className="flex-1 p-6 lg:p-8 lg:ml-64">
          <div className="max-w-7xl mx-auto">
            {/* 顧客情報セクション */}
            <div className="bg-white rounded-xl shadow-sm p-6 mb-8 border border-gray-200">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">
                ようこそ、{userData.name}様
              </h2>
              <div className="flex flex-col sm:flex-row gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-2">
                  <i className="ri-user-line text-gray-400"></i>
                  <span>顧客ID: <span className="font-mono font-semibold text-gray-900">{userData.customerId}</span></span>
                  <button 
                    onClick={() => navigator.clipboard.writeText(userData.customerId)}
                    className="text-blue-600 hover:text-blue-700 cursor-pointer"
                    title="コピー"
                  >
                    <i className="ri-file-copy-line"></i>
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <i className="ri-calendar-line text-gray-400"></i>
                  <span>ご契約開始日: 2024年1月15日</span>
                </div>
              </div>
            </div>

            {/* 契約中プロダクト一覧 */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-900 mb-6">契約中プロダクト</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className={`bg-white rounded-xl shadow-sm border-2 ${
                      product.isContracted ? product.borderColor : 'border-gray-200'
                    } overflow-hidden transition-all hover:shadow-md ${
                      !product.isContracted ? 'opacity-60' : ''
                    }`}
                  >
                    {/* カードヘッダー */}
                    <div className={`${product.bgColor} p-6`}>
                      <div className="flex justify-center mb-4">
                        <img src={product.icon} alt={product.name} className="h-32 w-auto" />
                      </div>
                      <h4 className="text-2xl font-bold text-gray-900 mb-1 text-center">{product.name}</h4>
                      <p className="text-sm text-gray-600 text-center">{product.subtitle}</p>
                    </div>

                    {/* カードボディ */}
                    <div className="p-6">
                      {product.isContracted ? (
                        <>
                          <div className="space-y-3 mb-6">
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-600">プラン:</span>
                              <span className="font-semibold text-gray-900">{product.plan}</span>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="text-gray-600">今月の利用:</span>
                              <span className="font-semibold text-gray-900">{product.usage}</span>
                            </div>
                            {/* 利用率バー */}
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div 
                                className={`bg-gradient-to-r ${product.color} h-2 rounded-full transition-all`}
                                style={{ width: product.id === 'sophia' ? '52%' : '53%' }}
                              ></div>
                            </div>
                          </div>
                          
                          <div className="flex items-center gap-2 mb-3">
                            <i className="ri-checkbox-circle-fill text-green-500 text-lg"></i>
                            <span className="text-sm font-semibold text-green-700">契約中</span>
                          </div>

                          <button
                            onClick={() => navigate(product.dashboardUrl)}
                            className={`w-full px-4 py-3 bg-gradient-to-r ${product.color} text-white font-bold rounded-lg hover:shadow-lg transition-all cursor-pointer whitespace-nowrap`}
                          >
                            ダッシュボードへ
                          </button>
                        </>
                      ) : (
                        <>
                          <div className="py-8 text-center">
                            <i className="ri-add-circle-line text-4xl text-gray-400 mb-3"></i>
                            <p className="text-sm text-gray-600 mb-4">未契約</p>
                          </div>
                          <a
                            href={`/${product.id.toLowerCase()}`}
                            className="block w-full px-4 py-3 bg-gray-100 text-gray-700 font-semibold text-center rounded-lg hover:bg-gray-200 transition-all cursor-pointer whitespace-nowrap"
                          >
                            このサービスを追加する →
                          </a>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* クイックアクション */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <button
                onClick={() => navigate('/mypage/contracts')}
                className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-all cursor-pointer text-left"
              >
                <i className="ri-file-list-3-line text-3xl text-blue-600 mb-3"></i>
                <h4 className="font-bold text-gray-900 mb-1">契約・プラン管理</h4>
                <p className="text-sm text-gray-600">プラン変更や解約手続き</p>
              </button>

              <button
                onClick={() => navigate('/mypage/billing')}
                className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-all cursor-pointer text-left"
              >
                <i className="ri-bank-card-line text-3xl text-blue-600 mb-3"></i>
                <h4 className="font-bold text-gray-900 mb-1">請求・支払い履歴</h4>
                <p className="text-sm text-gray-600">領収書のダウンロード</p>
              </button>

              <button
                onClick={() => navigate('/mypage/settings')}
                className="bg-white rounded-xl shadow-sm p-6 border border-gray-200 hover:shadow-md transition-all cursor-pointer text-left"
              >
                <i className="ri-settings-3-line text-3xl text-blue-600 mb-3"></i>
                <h4 className="font-bold text-gray-900 mb-1">アカウント設定</h4>
                <p className="text-sm text-gray-600">基本情報やパスワード変更</p>
              </button>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
