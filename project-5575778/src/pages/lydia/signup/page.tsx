import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

interface FormData {
  companyName: string;
  contactName: string;
  email: string;
  phone: string;
  plan: 'basic' | 'professional' | 'enterprise' | '';
}

const plans = [
  {
    id: 'basic',
    name: 'ベーシック',
    price: '¥298,000',
    features: ['営業統合の基本機能', 'データ分析', 'レポート作成', 'メールサポート']
  },
  {
    id: 'professional',
    name: 'プロフェッショナル',
    price: '¥598,000',
    features: ['高度な分析機能', '複数チーム対応', 'カスタムレポート', '優先サポート']
  },
  {
    id: 'enterprise',
    name: 'エンタープライズ',
    price: '¥998,000',
    features: ['大規模対応', 'API連携', 'フルカスタマイズ', '専任サポート']
  }
];

export default function LydiaSignupPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({
    companyName: '',
    contactName: '',
    email: '',
    phone: '',
    plan: ''
  });
  const [agreedToTerms, setAgreedToTerms] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handlePlanSelect = (planId: string) => {
    setFormData(prev => ({ ...prev, plan: planId as FormData['plan'] }));
  };

  const validateStep1 = () => {
    const { companyName, contactName, email, phone } = formData;
    if (!companyName || !contactName || !email || !phone) {
      alert('全ての項目を入力してください');
      return false;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      alert('正しいメールアドレスを入力してください');
      return false;
    }
    const phoneRegex = /^[0-9-]+$/;
    if (!phoneRegex.test(phone)) {
      alert('電話番号は数字とハイフンのみで入力してください');
      return false;
    }
    return true;
  };

  const validateStep2 = () => {
    if (!formData.plan) {
      alert('プランを選択してください');
      return false;
    }
    return true;
  };

  const handleNext = () => {
    if (step === 1 && !validateStep1()) return;
    if (step === 2 && !validateStep2()) return;
    setStep(prev => prev + 1);
  };

  const handleBack = () => {
    setStep(prev => prev - 1);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!agreedToTerms) {
      alert('利用規約に同意してください');
      return;
    }

    setIsSubmitting(true);

    try {
      const selectedPlan = plans.find(p => p.id === formData.plan);
      const formDataToSubmit = new URLSearchParams();
      formDataToSubmit.append('companyName', formData.companyName);
      formDataToSubmit.append('contactName', formData.contactName);
      formDataToSubmit.append('email', formData.email);
      formDataToSubmit.append('phone', formData.phone);
      formDataToSubmit.append('plan', `${selectedPlan?.name} - ${selectedPlan?.price}`);

      const response = await fetch('https://readdy.ai/api/form/d5i1mrpia7n1eqcqurvg', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
        body: formDataToSubmit.toString()
      });

      if (response.ok) {
        setSubmitSuccess(true);
        setTimeout(() => {
          navigate('/mypage/home');
        }, 3000);
      } else {
        alert('送信に失敗しました。もう一度お試しください。');
      }
    } catch (error) {
      alert('送信中にエラーが発生しました。');
    } finally {
      setIsSubmitting(false);
    }
  };

  const selectedPlan = plans.find(p => p.id === formData.plan);

  if (submitSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50 flex items-center justify-center px-4">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-xl p-8 text-center">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <i className="ri-check-line text-4xl text-white"></i>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 mb-4">お申し込みありがとうございます！</h2>
          <p className="text-gray-600 mb-6">
            確認メールを送信しました。<br />
            マイページへ移動します...
          </p>
          <div className="animate-spin w-8 h-8 border-4 border-blue-200 border-t-blue-500 rounded-full mx-auto"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <img 
              src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/d0703a8c0bf027980835b5dd8380aade.png" 
              alt="LYDIA" 
              className="h-20"
            />
          </div>
          <a 
            href="/"
            className="text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors cursor-pointer"
          >
            <i className="ri-home-line mr-2"></i>
            ホームに戻る
          </a>
        </div>
      </header>

      {/* Progress Bar */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-8">
          {[1, 2, 3, 4].map((num) => (
            <div key={num} className="flex items-center flex-1">
              <div className="flex flex-col items-center flex-1">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold transition-all ${
                  step >= num 
                    ? 'bg-gradient-to-br from-blue-500 to-blue-600 text-white' 
                    : 'bg-gray-200 text-gray-500'
                }`}>
                  {num}
                </div>
                <span className={`text-xs mt-2 whitespace-nowrap ${step >= num ? 'text-blue-600 font-semibold' : 'text-gray-500'}`}>
                  {num === 1 && '基本情報'}
                  {num === 2 && 'プラン選択'}
                  {num === 3 && '決済情報'}
                  {num === 4 && '確認・完了'}
                </span>
              </div>
              {num < 4 && (
                <div className={`h-1 flex-1 mx-2 transition-all ${
                  step > num ? 'bg-gradient-to-r from-blue-500 to-blue-600' : 'bg-gray-200'
                }`}></div>
              )}
            </div>
          ))}
        </div>

        <form onSubmit={handleSubmit} data-readdy-form className="max-w-3xl mx-auto">
          {/* Step 1: 基本情報 */}
          {step === 1 && (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">基本情報入力</h3>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    会社名 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="companyName"
                    value={formData.companyName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="株式会社〇〇"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    担当者名 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="contactName"
                    value={formData.contactName}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="山田 太郎"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    メールアドレス <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="example@company.com"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">※ログインIDとして使用されます</p>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    電話番号 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    placeholder="03-1234-5678"
                    required
                  />
                </div>
              </div>

              <div className="flex justify-end mt-8">
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all whitespace-nowrap cursor-pointer"
                >
                  次へ進む
                </button>
              </div>
            </div>
          )}

          {/* Step 2: プラン選択 */}
          {step === 2 && (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">プラン選択</h3>
              
              <div className="space-y-4">
                {plans.map((plan) => (
                  <div
                    key={plan.id}
                    onClick={() => handlePlanSelect(plan.id)}
                    className={`border-2 rounded-xl p-6 cursor-pointer transition-all ${
                      formData.plan === plan.id
                        ? 'border-blue-500 bg-blue-50'
                        : 'border-gray-200 hover:border-blue-300'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-1 ${
                        formData.plan === plan.id
                          ? 'border-blue-500 bg-blue-500'
                          : 'border-gray-300'
                      }`}>
                        {formData.plan === plan.id && (
                          <i className="ri-check-line text-white text-sm"></i>
                        )}
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-xl font-bold text-gray-900">{plan.name}</h4>
                          <span className="text-2xl font-bold text-blue-600">{plan.price}</span>
                        </div>
                        <p className="text-sm text-gray-600 mb-3">月額（税別）</p>
                        <div className="space-y-2">
                          <p className="text-sm font-semibold text-gray-700">含まれる機能：</p>
                          <ul className="space-y-1">
                            {plan.features.map((feature, index) => (
                              <li key={index} className="text-sm text-gray-600 flex items-center gap-2">
                                <i className="ri-check-line text-blue-500"></i>
                                {feature}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-between mt-8">
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-8 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-all whitespace-nowrap cursor-pointer"
                >
                  戻る
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all whitespace-nowrap cursor-pointer"
                >
                  次へ進む
                </button>
              </div>
            </div>
          )}

          {/* Step 3: 決済情報 */}
          {step === 3 && (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">決済情報</h3>
              
              <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 mb-6">
                <div className="flex items-start gap-3">
                  <i className="ri-information-line text-blue-500 text-xl flex-shrink-0"></i>
                  <div>
                    <p className="text-sm font-semibold text-blue-900 mb-1">月額自動引き落としについて</p>
                    <p className="text-sm text-blue-700">
                      毎月同じ日に自動的にクレジットカードから引き落とされます。<br />
                      いつでもマイページから解約可能です。
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    カード番号 <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    placeholder="1234 5678 9012 3456"
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      有効期限 <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="MM/YY"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      CVC <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      placeholder="123"
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                    />
                  </div>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <div className="flex items-center gap-2 mb-2">
                    <i className="ri-lock-line text-gray-600"></i>
                    <span className="text-sm font-semibold text-gray-700">安全な決済</span>
                  </div>
                  <p className="text-xs text-gray-600">
                    決済情報はStripeによって安全に暗号化されます
                  </p>
                </div>
              </div>

              <div className="flex justify-between mt-8">
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-8 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-all whitespace-nowrap cursor-pointer"
                >
                  戻る
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="px-8 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold rounded-lg hover:shadow-lg transition-all whitespace-nowrap cursor-pointer"
                >
                  次へ進む
                </button>
              </div>
            </div>
          )}

          {/* Step 4: 確認・完了 */}
          {step === 4 && (
            <div className="bg-white rounded-2xl shadow-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">お申し込み内容の確認</h3>
              
              <div className="space-y-6 mb-8">
                <div className="border-b border-gray-200 pb-4">
                  <h4 className="text-sm font-semibold text-gray-500 mb-3">基本情報</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between">
                      <span className="text-gray-600">会社名</span>
                      <span className="font-semibold text-gray-900">{formData.companyName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">担当者名</span>
                      <span className="font-semibold text-gray-900">{formData.contactName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">メールアドレス</span>
                      <span className="font-semibold text-gray-900">{formData.email}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">電話番号</span>
                      <span className="font-semibold text-gray-900">{formData.phone}</span>
                    </div>
                  </div>
                </div>

                <div className="border-b border-gray-200 pb-4">
                  <h4 className="text-sm font-semibold text-gray-500 mb-3">選択プラン</h4>
                  <div className="bg-blue-50 rounded-lg p-4">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-lg font-bold text-gray-900">{selectedPlan?.name}</span>
                      <span className="text-2xl font-bold text-blue-600">{selectedPlan?.price}</span>
                    </div>
                    <p className="text-sm text-gray-600 mb-3">月額（税別）</p>
                    <ul className="space-y-1">
                      {selectedPlan?.features.map((feature, index) => (
                        <li key={index} className="text-sm text-gray-600 flex items-center gap-2">
                          <i className="ri-check-line text-blue-500"></i>
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <h4 className="text-sm font-semibold text-gray-500 mb-3">決済情報</h4>
                  <div className="flex items-center gap-2 text-gray-600">
                    <i className="ri-bank-card-line text-xl"></i>
                    <span>クレジットカード（月額自動引き落とし）</span>
                  </div>
                </div>
              </div>

              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 mb-6">
                <label className="flex items-start gap-3 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreedToTerms}
                    onChange={(e) => setAgreedToTerms(e.target.checked)}
                    className="mt-1 w-5 h-5 text-blue-500 border-gray-300 rounded focus:ring-blue-500 cursor-pointer"
                  />
                  <span className="text-sm text-gray-700">
                    <a href="#" className="text-blue-600 hover:underline font-semibold">利用規約</a>
                    および
                    <a href="#" className="text-blue-600 hover:underline font-semibold">プライバシーポリシー</a>
                    に同意します
                  </span>
                </label>
              </div>

              <div className="flex justify-between">
                <button
                  type="button"
                  onClick={handleBack}
                  className="px-8 py-3 border border-gray-300 text-gray-700 font-semibold rounded-lg hover:bg-gray-50 transition-all whitespace-nowrap cursor-pointer"
                >
                  戻る
                </button>
                <button
                  type="submit"
                  disabled={!agreedToTerms || isSubmitting}
                  className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white font-bold rounded-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed whitespace-nowrap cursor-pointer"
                >
                  {isSubmitting ? '送信中...' : '申し込みを確定する'}
                </button>
              </div>
            </div>
          )}
        </form>
      </div>
    </div>
  );
}
