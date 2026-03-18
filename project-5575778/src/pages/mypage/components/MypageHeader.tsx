import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

interface MypageHeaderProps {
  userName: string;
  onMenuClick: () => void;
}

export default function MypageHeader({ userName, onMenuClick }: MypageHeaderProps) {
  const navigate = useNavigate();
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);
  const [isNotificationOpen, setIsNotificationOpen] = useState(false);
  const [notifications] = useState([
    { id: 1, type: 'success', message: '12月分の支払いが完了しました', time: '2時間前', isRead: false },
    { id: 2, type: 'warning', message: 'SOPHIAの今月の利用件数が上限の80%に達しました', time: '1日前', isRead: false },
    { id: 3, type: 'info', message: 'プランが変更されました', time: '3日前', isRead: true }
  ]);

  const unreadCount = notifications.filter(n => !n.isRead).length;

  const handleLogout = () => {
    localStorage.removeItem('leadsia_user');
    navigate('/mypage/login');
  };

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-40 shadow-sm">
      <div className="px-4 lg:px-6 py-4">
        <div className="flex items-center justify-between">
          {/* 左側: ロゴとメニューボタン */}
          <div className="flex items-center gap-4">
            <button
              onClick={onMenuClick}
              className="lg:hidden w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all cursor-pointer"
            >
              <i className="ri-menu-line text-2xl"></i>
            </button>
            
            <a href="/" className="flex items-center gap-3 cursor-pointer" target="_blank" rel="noopener noreferrer">
              <img 
                src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/5fdf64e644d8b51de2ce4c43302384e9.jpeg" 
                alt="Leadsia" 
                className="h-10"
              />
              <span className="text-sm font-semibold text-gray-600 hidden sm:block">マイページ</span>
            </a>
          </div>

          {/* 右側: 通知とアカウントメニュー */}
          <div className="flex items-center gap-3">
            {/* 通知 */}
            <div className="relative">
              <button
                onClick={() => setIsNotificationOpen(!isNotificationOpen)}
                className="relative w-10 h-10 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all cursor-pointer"
              >
                <i className="ri-notification-3-line text-xl"></i>
                {unreadCount > 0 && (
                  <span className="absolute top-1 right-1 w-5 h-5 bg-red-500 text-white text-xs font-bold rounded-full flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>

              {isNotificationOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40"
                    onClick={() => setIsNotificationOpen(false)}
                  ></div>
                  <div className="absolute right-0 top-full mt-2 w-80 bg-white rounded-xl shadow-xl border border-gray-200 z-50">
                    <div className="p-4 border-b border-gray-200 flex items-center justify-between">
                      <h3 className="font-bold text-gray-900">通知</h3>
                      <button className="text-xs text-blue-600 hover:text-blue-700 font-semibold cursor-pointer whitespace-nowrap">
                        すべて既読にする
                      </button>
                    </div>
                    <div className="max-h-96 overflow-y-auto">
                      {notifications.map((notification) => (
                        <div
                          key={notification.id}
                          className={`p-4 border-b border-gray-100 hover:bg-gray-50 cursor-pointer ${
                            !notification.isRead ? 'bg-blue-50' : ''
                          }`}
                        >
                          <div className="flex items-start gap-3">
                            <i className={`${
                              notification.type === 'success' ? 'ri-checkbox-circle-fill text-green-500' :
                              notification.type === 'warning' ? 'ri-error-warning-fill text-orange-500' :
                              'ri-information-fill text-blue-500'
                            } text-xl flex-shrink-0 mt-0.5`}></i>
                            <div className="flex-1 min-w-0">
                              <p className="text-sm text-gray-900">{notification.message}</p>
                              <p className="text-xs text-gray-500 mt-1">{notification.time}</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* アカウントメニュー */}
            <div className="relative">
              <button
                onClick={() => setIsAccountMenuOpen(!isAccountMenuOpen)}
                className="flex items-center gap-2 px-3 py-2 hover:bg-gray-100 rounded-lg transition-all cursor-pointer"
              >
                <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  {userName.charAt(0)}
                </div>
                <span className="text-sm font-semibold text-gray-900 hidden sm:block">{userName}</span>
                <i className="ri-arrow-down-s-line text-gray-600"></i>
              </button>

              {isAccountMenuOpen && (
                <>
                  <div 
                    className="fixed inset-0 z-40"
                    onClick={() => setIsAccountMenuOpen(false)}
                  ></div>
                  <div className="absolute right-0 top-full mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-200 z-50">
                    <div className="p-3">
                      <button
                        onClick={() => {
                          navigate('/mypage/settings');
                          setIsAccountMenuOpen(false);
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm text-gray-700 hover:bg-gray-100 rounded-lg transition-all cursor-pointer"
                      >
                        <i className="ri-settings-3-line text-lg"></i>
                        <span>アカウント設定</span>
                      </button>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-600 hover:bg-red-50 rounded-lg transition-all cursor-pointer"
                      >
                        <i className="ri-logout-box-line text-lg"></i>
                        <span>ログアウト</span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
