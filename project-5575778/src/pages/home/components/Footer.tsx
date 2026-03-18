import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-gradient-to-br from-white via-blue-50/30 to-white rounded-t-[40px] pt-20 pb-8 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          {/* Products Column */}
          <div>
            <h4 className="text-gray-800 font-bold text-lg mb-4">プロダクト</h4>
            <ul className="space-y-3">
              <li><a href="/sophia" className="text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">SOPHIA</a></li>
              <li><a href="/alice" className="text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">ALICE</a></li>
              <li><a href="/lydia" className="text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">LYDIA</a></li>
            </ul>
          </div>

          {/* About Column */}
          <div>
            <h4 className="text-gray-800 font-bold text-lg mb-4">私たちについて</h4>
            <ul className="space-y-3">
              <li><a href="/about?tab=philosophy" className="text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">フィロソフィ</a></li>
              <li><a href="/about?tab=brand" className="text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">ブランド</a></li>
              <li><a href="/about?tab=company" className="text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">企業情報</a></li>
              <li><a href="/about?tab=careers" className="text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">採用情報</a></li>
            </ul>
          </div>

          {/* Blog Column */}
          <div>
            <h4 className="text-gray-800 font-bold text-lg mb-4">ブログ</h4>
            <ul className="space-y-3">
              <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">AI導入の基礎知識</a></li>
              <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">導入検討・比較</a></li>
              <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">導入事例・成功事例</a></li>
              <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">運用・活用ノウハウ</a></li>
              <li><a href="#" className="text-gray-600 hover:text-blue-600 transition-colors cursor-pointer">業界動向・最新情報</a></li>
            </ul>
          </div>

          {/* Legal Column */}
          <div>
            <h4 className="text-gray-800 font-bold text-lg mb-4">法的情報</h4>
            <ul className="space-y-3">
              <li>
                <Link to="/privacy" className="text-gray-600 hover:text-blue-600 transition-colors whitespace-nowrap">
                  プライバシーポリシー
                </Link>
              </li>
              <li>
                <Link to="/terms" className="text-gray-600 hover:text-blue-600 transition-colors whitespace-nowrap">
                  利用規約
                </Link>
              </li>
              <li>
                <Link to="/commercial-law" className="text-gray-600 hover:text-blue-600 transition-colors whitespace-nowrap">
                  特定商取引法に基づく表記
                </Link>
              </li>
            </ul>
            <div className="mt-6">
              <Link to="/contact" className="text-gray-600 hover:text-blue-600 transition-colors font-medium whitespace-nowrap">
                お問い合わせ
              </Link>
            </div>
          </div>
        </div>

        {/* Social Media */}
        <div className="border-t border-gray-200 pt-8 mb-8">
          <div className="flex justify-center gap-6">
            <a href="#" className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-blue-600 hover:scale-110 transition-all cursor-pointer group">
              <i className="ri-twitter-x-fill text-gray-600 group-hover:text-white text-xl transition-colors"></i>
            </a>
            <a href="#" className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-blue-600 hover:scale-110 transition-all cursor-pointer group">
              <i className="ri-linkedin-fill text-gray-600 group-hover:text-white text-xl transition-colors"></i>
            </a>
            <a href="#" className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-blue-600 hover:scale-110 transition-all cursor-pointer group">
              <i className="ri-youtube-fill text-gray-600 group-hover:text-white text-xl transition-colors"></i>
            </a>
            <a href="#" className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-blue-600 hover:scale-110 transition-all cursor-pointer group">
              <i className="ri-tiktok-fill text-gray-600 group-hover:text-white text-xl transition-colors"></i>
            </a>
            <a href="#" className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center hover:bg-blue-600 hover:scale-110 transition-all cursor-pointer group">
              <i className="ri-instagram-fill text-gray-600 group-hover:text-white text-xl transition-colors"></i>
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-200 pt-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <p className="text-gray-500 text-sm">© 2026 Leadsia Inc. All rights reserved.</p>
            <p className="text-gray-500 text-sm">
              Powered by Leadsia Inc
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}