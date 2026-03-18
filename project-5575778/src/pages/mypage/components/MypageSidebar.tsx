
import { useNavigate } from 'react-router-dom';

interface MypageSidebarProps {
  isOpen: boolean;
  currentPage: string;
  onClose: () => void;
}

export default function MypageSidebar({ isOpen, currentPage, onClose }: MypageSidebarProps) {
  const navigate = useNavigate();

  const menuItems = [
    { id: 'home', label: 'ホーム', icon: 'ri-home-5-line', path: '/mypage/home' },
    { id: 'contracts', label: '契約・プラン管理', icon: 'ri-file-list-3-line', path: '/mypage/contracts' },
    { id: 'billing', label: '請求・支払い履歴', icon: 'ri-bank-card-line', path: '/mypage/billing' },
    { id: 'settings', label: 'アカウント設定', icon: 'ri-settings-3-line', path: '/mypage/settings' }
  ];

  const handleNavigation = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <>
      {/* オーバーレイ（モバイル） */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/50 z-30 lg:hidden"
          onClick={onClose}
        ></div>
      )}

      {/* サイドバー */}
      <aside className={`
        fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 z-40
        transform transition-transform duration-300 ease-in-out
        lg:translate-x-0 lg:top-[73px]
        ${isOpen ? 'translate-x-0' : '-translate-x-full'}
      `}>
        <div className="p-6">
          {/* モバイル用閉じるボタン */}
          <button
            onClick={onClose}
            className="lg:hidden absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-gray-600 hover:text-gray-900 hover:bg-gray-100 rounded-lg transition-all cursor-pointer"
          >
            <i className="ri-close-line text-xl"></i>
          </button>

          {/* メニュー */}
          <nav className="space-y-2 mt-8 lg:mt-0">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.path)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all cursor-pointer ${
                  currentPage === item.id
                    ? 'bg-blue-50 text-blue-600 font-semibold'
                    : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                <i className={`${item.icon} text-xl`}></i>
                <span className="text-sm">{item.label}</span>
              </button>
            ))}
          </nav>

          {/* サポート */}
          <div className="mt-8 p-4 bg-gray-50 rounded-lg">
            <h4 className="text-sm font-bold text-gray-900 mb-2">サポート</h4>
            <p className="text-xs text-gray-600 mb-3">お困りの際はお気軽にお問い合わせください</p>
            <a
              href="tel:03-3333-5555"
              className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-semibold cursor-pointer"
            >
              <i className="ri-phone-fill"></i>
              <span>03-3333-5555</span>
            </a>
          </div>
        </div>
      </aside>
    </>
  );
}
