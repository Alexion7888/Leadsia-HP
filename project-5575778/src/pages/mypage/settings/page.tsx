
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

export default function SettingsPage() {
  const navigate = useNavigate();
  const [userData, setUserData] = useState<UserData | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [show2FAModal, setShow2FAModal] = useState(false);

  const [formData, setFormData] = useState({
    company: '株式会社サンプル',
    name: '山田 太郎',
    email: 'demo@leadsia.ai',
    phone: '03-1234-5678'
  });

  const [notifications, setNotifications] = useState({
    billing: true,
    updates: true,
    marketing: false
  });

  useEffect(() => {
    const userStr = localStorage.getItem('leadsia_user');
    if (!userStr) {
      navigate('/mypage/login');
      return;
    }
    const user = JSON.parse(userStr);
    setUserData(user);
    setFormData({
      company: user.company,
      name: user.name,
      email: user.email,
      phone: '03-1234-5678'
    });
  }, [navigate]);

  if (!userData) return null;

  const handleSave = () => {
    const updatedUser = { ...userData, ...formData };
    localStorage.setItem('leadsia_user', JSON.stringify(updatedUser));
    setUserData(updatedUser);
    setIsEditing(false);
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
          currentPage="settings"
          onClose={() => setIsSidebarOpen(false)}
        />
        
        <main className="flex-1 p-6 lg:p-8 lg:ml-64">
          <div className="max-w-4xl mx-auto">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">アカウント設定</h1>

            {/* 基本情報セクション */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">基本情報</h2>
                {!isEditing ? (
                  <button
                    onClick={() => setIsEditing(true)}
                    className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap"
                  >
                    編集
                  </button>
                ) : (
                  <div className="flex gap-2">
                    <button
                      onClick={() => setIsEditing(false)}
                      className="px-4 py-2 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-all cursor-pointer whitespace-nowrap"
                    >
                      キャンセル
                    </button>
                    <button
                      onClick={handleSave}
                      className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap"
                    >
                      保存
                    </button>
                  </div>
                )}
              </div>

              <div className="space-y-4">
                {/* 顧客ID */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    顧客ID
                  </label>
                  <div className="flex items-center gap-2">
                    <input
                      type="text"
                      value={userData.customerId}
                      disabled
                      className="flex-1 px-4 py-3 border border-gray-300 rounded-lg bg-gray-50 text-gray-500 text-sm font-mono"
                    />
                    <button
                      onClick={() => navigator.clipboard.writeText(userData.customerId)}
                      className="px-4 py-3 bg-gray-100 text-gray-700 font-semibold rounded-lg hover:bg-gray-200 transition-all cursor-pointer whitespace-nowrap"
                    >
                      <i className="ri-file-copy-line"></i>
                    </button>
                  </div>
                  <p className="text-xs text-gray-500 mt-1">※変更できません</p>
                </div>

                {/* 会社名 */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    会社名
                  </label>
                  <input
                    type="text"
                    value={formData.company}
                    onChange={(e) => setFormData({ ...formData, company: e.target.value })}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm disabled:bg-gray-50 disabled:text-gray-500"
                  />
                </div>

                {/* 担当者名 */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    担当者名
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm disabled:bg-gray-50 disabled:text-gray-500"
                  />
                </div>

                {/* メールアドレス */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    メールアドレス
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm disabled:bg-gray-50 disabled:text-gray-500"
                  />
                </div>

                {/* 電話番号 */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    電話番号
                  </label>
                  <input
                    type="tel"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    disabled={!isEditing}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm disabled:bg-gray-50 disabled:text-gray-500"
                  />
                </div>
              </div>
            </div>

            {/* パスワード変更セクション */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">パスワード変更</h2>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">現在のパスワード</p>
                  <p className="text-lg font-mono text-gray-400">••••••••</p>
                </div>
                <button
                  onClick={() => setShowPasswordModal(true)}
                  className="px-4 py-2 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap"
                >
                  パスワードを変更
                </button>
              </div>
            </div>

            {/* 通知設定セクション */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">通知設定</h2>
              <div className="space-y-4">
                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="font-semibold text-gray-900">請求・支払いに関するお知らせ</p>
                    <p className="text-sm text-gray-600">請求書や支払い完了の通知を受け取ります</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifications.billing}
                    onChange={(e) => setNotifications({ ...notifications, billing: e.target.checked })}
                    className="w-12 h-6 appearance-none bg-gray-300 rounded-full relative cursor-pointer transition-colors checked:bg-blue-600 before:content-[''] before:absolute before:w-5 before:h-5 before:rounded-full before:bg-white before:top-0.5 before:left-0.5 before:transition-transform checked:before:translate-x-6"
                  />
                </label>

                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="font-semibold text-gray-900">プロダクトアップデート情報</p>
                    <p className="text-sm text-gray-600">新機能やアップデートの通知を受け取ります</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifications.updates}
                    onChange={(e) => setNotifications({ ...notifications, updates: e.target.checked })}
                    className="w-12 h-6 appearance-none bg-gray-300 rounded-full relative cursor-pointer transition-colors checked:bg-blue-600 before:content-[''] before:absolute before:w-5 before:h-5 before:rounded-full before:bg-white before:top-0.5 before:left-0.5 before:transition-transform checked:before:translate-x-6"
                  />
                </label>

                <label className="flex items-center justify-between cursor-pointer">
                  <div>
                    <p className="font-semibold text-gray-900">マーケティングメール</p>
                    <p className="text-sm text-gray-600">キャンペーンやお得な情報を受け取ります</p>
                  </div>
                  <input
                    type="checkbox"
                    checked={notifications.marketing}
                    onChange={(e) => setNotifications({ ...notifications, marketing: e.target.checked })}
                    className="w-12 h-6 appearance-none bg-gray-300 rounded-full relative cursor-pointer transition-colors checked:bg-blue-600 before:content-[''] before:absolute before:w-5 before:h-5 before:rounded-full before:bg-white before:top-0.5 before:left-0.5 before:transition-transform checked:before:translate-x-6"
                  />
                </label>
              </div>
            </div>

            {/* 二段階認証セクション */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">二段階認証</h2>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-gray-600 mb-1">ステータス</p>
                  <p className="text-lg font-semibold text-gray-400">無効</p>
                </div>
                <button
                  onClick={() => setShow2FAModal(true)}
                  className="px-4 py-2 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-all cursor-pointer whitespace-nowrap"
                >
                  二段階認証を設定
                </button>
              </div>
              <div className="mt-4 p-4 bg-blue-50 border border-blue-200 rounded-lg">
                <div className="flex items-start gap-3">
                  <i className="ri-shield-check-fill text-blue-600 text-xl flex-shrink-0 mt-0.5"></i>
                  <p className="text-sm text-blue-800">
                    二段階認証を有効にすると、ログイン時にワンタイムパスワードが必要になり、セキュリティが向上します
                  </p>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>

      {/* パスワード変更モーダル */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">パスワード変更</h2>
                <button
                  onClick={() => setShowPasswordModal(false)}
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
                    現在のパスワード
                  </label>
                  <input
                    type="password"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    新しいパスワード
                  </label>
                  <input
                    type="password"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                  <p className="text-xs text-gray-500 mt-1">8文字以上、英数字混合を推奨</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    新しいパスワード（確認）
                  </label>
                  <input
                    type="password"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  />
                </div>
              </div>

              <div className="mt-6 flex gap-3">
                <button
                  onClick={() => setShowPasswordModal(false)}
                  className="flex-1 px-6 py-3 bg-gray-100 text-gray-700 font-bold rounded-lg hover:bg-gray-200 transition-all cursor-pointer whitespace-nowrap"
                >
                  キャンセル
                </button>
                <button className="flex-1 px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all cursor-pointer whitespace-nowrap">
                  変更
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 二段階認証設定モーダル */}
      {show2FAModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl max-w-lg w-full">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-2xl font-bold text-gray-900">二段階認証を設定</h2>
                <button
                  onClick={() => setShow2FAModal(false)}
                  className="w-8 h-8 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all cursor-pointer"
                >
                  <i className="ri-close-line text-xl"></i>
                </button>
              </div>
            </div>

            <div className="p-6">
              <div className="text-center mb-6">
                <div className="w-48 h-48 bg-gray-100 rounded-xl mx-auto mb-4 flex items-center justify-center">
                  <i className="ri-qr-code-line text-6xl text-gray-400"></i>
                </div>
                <p className="text-sm text-gray-600">
                  Google AuthenticatorなどのアプリでQRコードをスキャンしてください
                </p>
              </div>

              <div className="mb-6">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  認証コード
                </label>
                <input
                  type="text"
                  placeholder="6桁のコードを入力"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm text-center font-mono text-lg"
                  maxLength={6}
                />
              </div>

              <div className="p-4 bg-yellow-50 border border-yellow-200 rounded-lg mb-6">
                <p className="text-sm text-yellow-800 font-semibold mb-2">リカバリーコード</p>
                <p className="text-xs text-yellow-700 mb-2">
                  認証アプリにアクセスできない場合に使用します。安全な場所に保管してください。
                </p>
                <div className="bg-white rounded p-3 font-mono text-sm text-gray-900">
                  ABCD-1234-EFGH-5678
                </div>
              </div>

              <button className="w-full px-6 py-3 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-all cursor-pointer whitespace-nowrap">
                二段階認証を有効にする
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
