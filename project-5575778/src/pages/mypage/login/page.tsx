import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';

export default function LoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [failedAttempts, setFailedAttempts] = useState(0);
  const [isLocked, setIsLocked] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // バリデーション
    if (!email) {
      setError('メールアドレスを入力してください');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setError('正しいメールアドレスを入力してください');
      return;
    }

    if (!password) {
      setError('パスワードを入力してください');
      return;
    }

    if (password.length < 8) {
      setError('パスワードは8文字以上で入力してください');
      return;
    }

    if (isLocked) {
      setError('アカウントがロックされています。サポートにお問い合わせください');
      return;
    }

    // デモ用: 簡易認証（実際はバックエンドで認証）
    if (email === 'demo@leadsia.ai' && password === 'demo1234') {
      // ログイン成功
      localStorage.setItem('leadsia_user', JSON.stringify({
        email,
        name: '山田 太郎',
        company: '株式会社サンプル',
        customerId: 'LD-2024-00001',
        contracts: ['sophia', 'alice']
      }));
      navigate('/mypage/home');
    } else {
      // ログイン失敗
      const newFailedAttempts = failedAttempts + 1;
      setFailedAttempts(newFailedAttempts);

      if (newFailedAttempts >= 5) {
        setIsLocked(true);
        setError('アカウントがロックされています。サポートにお問い合わせください');
      } else {
        setError('メールアドレスまたはパスワードが正しくありません');
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 flex items-center justify-center px-4 font-['Inter','Noto_Sans_JP',sans-serif]">
      <div className="w-full max-w-md">
        {/* ロゴ */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-block cursor-pointer">
            <img src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/5fdf64e644d8b51de2ce4c43302384e9.jpeg" alt="Leadsia" className="h-12 mx-auto mb-4" />
          </Link>
          <h1 className="text-2xl font-bold text-gray-900 mb-2">マイページログイン</h1>
          <p className="text-gray-600 text-sm">Leadsiaアカウントでログインしてください</p>
        </div>

        {/* ログインフォーム */}
        <div className="bg-white rounded-2xl shadow-xl p-8">
          <form onSubmit={handleLogin} className="space-y-6">
            {/* エラーメッセージ */}
            {error && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-start gap-3">
                <i className="ri-error-warning-fill text-red-500 text-xl flex-shrink-0 mt-0.5"></i>
                <p className="text-sm text-red-700">{error}</p>
              </div>
            )}

            {/* メールアドレス */}
            <div>
              <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                メールアドレス
              </label>
              <input
                type="email"
                id="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                placeholder="example@company.com"
                disabled={isLocked}
              />
            </div>

            {/* パスワード */}
            <div>
              <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-2">
                パスワード
              </label>
              <input
                type="password"
                id="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all text-sm"
                placeholder="8文字以上"
                disabled={isLocked}
              />
            </div>

            {/* パスワードを忘れた方 */}
            <div className="text-right">
              <a href="#" className="text-sm text-blue-600 hover:text-blue-700 font-medium cursor-pointer">
                パスワードを忘れた方
              </a>
            </div>

            {/* ログインボタン */}
            <button
              type="submit"
              disabled={isLocked}
              className="w-full px-6 py-3 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-all disabled:bg-gray-400 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
            >
              ログイン
            </button>
          </form>

          {/* デモ情報 */}
          <div className="mt-6 p-4 bg-blue-50 rounded-lg">
            <p className="text-xs text-blue-800 font-semibold mb-2">デモアカウント:</p>
            <p className="text-xs text-blue-700">メール: demo@leadsia.ai</p>
            <p className="text-xs text-blue-700">パスワード: demo1234</p>
          </div>

          {/* 新規登録 */}
          <div className="mt-6 text-center">
            <p className="text-sm text-gray-600">
              アカウントをお持ちでない方は{' '}
              <a href="#" className="text-blue-600 hover:text-blue-700 font-semibold cursor-pointer">
                新規登録
              </a>
            </p>
          </div>
        </div>

        {/* フッター */}
        <div className="mt-8 text-center">
          <a href="/" className="text-sm text-gray-600 hover:text-gray-800 cursor-pointer">
            ← トップページに戻る
          </a>
        </div>
      </div>
    </div>
  );
}
