import { useState } from 'react';

interface SimulatorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function SimulatorModal({ isOpen, onClose }: SimulatorModalProps) {
  const [step, setStep] = useState(1);
  const [answers, setAnswers] = useState({
    cost: '',
    services: [] as string[],
    employees: ''
  });
  const [result, setResult] = useState<any>(null);

  if (!isOpen) return null;

  const handleCostSelect = (value: string) => {
    setAnswers({ ...answers, cost: value });
  };

  const handleServiceToggle = (service: string) => {
    const newServices = answers.services.includes(service)
      ? answers.services.filter(s => s !== service)
      : [...answers.services, service];
    setAnswers({ ...answers, services: newServices });
  };

  const handleEmployeeSelect = (value: string) => {
    setAnswers({ ...answers, employees: value });
  };

  const calculateResult = () => {
    let currentCost = 0;
    let afterCost = 0;

    // Calculate based on cost range
    if (answers.cost === '50万円未満') currentCost = 400000;
    else if (answers.cost === '50-100万円') currentCost = 750000;
    else if (answers.cost === '100-300万円') currentCost = 2000000;
    else if (answers.cost === '300万円以上') currentCost = 4000000;

    // Calculate after cost based on services
    if (answers.services.includes('SOPHIA')) afterCost += 79800;
    if (answers.services.includes('ALICE')) afterCost += 198000;
    if (answers.services.includes('LYDIA')) afterCost += 298000;

    const monthlySavings = currentCost - afterCost;
    const yearlySavings = monthlySavings * 12;
    const roi = afterCost > 0 ? (afterCost / monthlySavings).toFixed(1) : '0';

    setResult({
      currentCost: currentCost.toLocaleString(),
      afterCost: afterCost.toLocaleString(),
      monthlySavings: monthlySavings.toLocaleString(),
      yearlySavings: yearlySavings.toLocaleString(),
      roi,
      recommendedPlans: answers.services
    });
  };

  const handleSubmit = () => {
    calculateResult();
    setStep(4);
  };

  const handleReset = () => {
    setStep(1);
    setAnswers({ cost: '', services: [], employees: '' });
    setResult(null);
  };

  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl max-w-3xl w-full p-8 shadow-2xl my-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-3xl font-black text-gray-900">💰 削減効果シミュレーター</h3>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors cursor-pointer"
          >
            <i className="ri-close-line text-xl text-gray-600"></i>
          </button>
        </div>

        {step < 4 && (
          <div className="mb-8">
            <div className="flex items-center gap-2">
              {[1, 2, 3].map((s) => (
                <div key={s} className="flex-1">
                  <div className={`h-2 rounded-full ${s <= step ? 'bg-blue-600' : 'bg-gray-200'}`}></div>
                </div>
              ))}
            </div>
            <p className="text-gray-600 text-sm mt-2">ステップ {step} / 3</p>
          </div>
        )}

        {step === 1 && (
          <div>
            <h4 className="text-xl font-bold text-gray-900 mb-6">Q1: 現在の人件費（受付・営業・業務）は月いくらですか？</h4>
            <div className="space-y-3">
              {['50万円未満', '50-100万円', '100-300万円', '300万円以上'].map((option) => (
                <label 
                  key={option}
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    answers.cost === option 
                      ? 'border-blue-600 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="cost"
                    value={option}
                    checked={answers.cost === option}
                    onChange={() => handleCostSelect(option)}
                    className="w-5 h-5 text-blue-600 cursor-pointer"
                  />
                  <span className="text-gray-800 font-medium text-lg">{option}</span>
                </label>
              ))}
            </div>
            <button
              onClick={() => setStep(2)}
              disabled={!answers.cost}
              className="mt-6 w-full py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
            >
              次へ
            </button>
          </div>
        )}

        {step === 2 && (
          <div>
            <h4 className="text-xl font-bold text-gray-900 mb-6">Q2: どの業務を自動化したいですか？（複数選択可）</h4>
            <div className="space-y-3">
              {[
                { id: 'SOPHIA', label: '受付電話対応（SOPHIA）', emoji: '🎤' },
                { id: 'ALICE', label: '電話営業（ALICE）', emoji: '📞' },
                { id: 'LYDIA', label: 'メール&電話営業（LYDIA）', emoji: '♓' }
              ].map((option) => (
                <label 
                  key={option.id}
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    answers.services.includes(option.id)
                      ? 'border-blue-600 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="checkbox"
                    checked={answers.services.includes(option.id)}
                    onChange={() => handleServiceToggle(option.id)}
                    className="w-5 h-5 text-blue-600 rounded cursor-pointer"
                  />
                  <span className="text-2xl">{option.emoji}</span>
                  <span className="text-gray-800 font-medium text-lg">{option.label}</span>
                </label>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setStep(1)}
                className="flex-1 py-4 border-2 border-gray-300 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-all cursor-pointer whitespace-nowrap"
              >
                戻る
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={answers.services.length === 0}
                className="flex-1 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
              >
                次へ
              </button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div>
            <h4 className="text-xl font-bold text-gray-900 mb-6">Q3: 従業員数は？</h4>
            <div className="space-y-3">
              {['10名未満', '10-50名', '50-200名', '200名以上'].map((option) => (
                <label 
                  key={option}
                  className={`flex items-center gap-4 p-4 rounded-xl border-2 cursor-pointer transition-all ${
                    answers.employees === option 
                      ? 'border-blue-600 bg-blue-50' 
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <input
                    type="radio"
                    name="employees"
                    value={option}
                    checked={answers.employees === option}
                    onChange={() => handleEmployeeSelect(option)}
                    className="w-5 h-5 text-blue-600 cursor-pointer"
                  />
                  <span className="text-gray-800 font-medium text-lg">{option}</span>
                </label>
              ))}
            </div>
            <div className="flex gap-3 mt-6">
              <button
                onClick={() => setStep(2)}
                className="flex-1 py-4 border-2 border-gray-300 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-all cursor-pointer whitespace-nowrap"
              >
                戻る
              </button>
              <button
                onClick={handleSubmit}
                disabled={!answers.employees}
                className="flex-1 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer whitespace-nowrap"
              >
                診断結果を見る
              </button>
            </div>
          </div>
        )}

        {step === 4 && result && (
          <div>
            <div className="text-center mb-8">
              <div className="text-6xl mb-4">🎯</div>
              <h4 className="text-3xl font-black text-gray-900 mb-2">あなたの削減効果予測</h4>
            </div>

            <div className="grid grid-cols-3 gap-4 mb-6">
              <div className="bg-gray-50 rounded-xl p-6 text-center border border-gray-200">
                <p className="text-gray-600 text-sm mb-2">現在のコスト</p>
                <p className="text-3xl font-black text-gray-900">¥{result.currentCost}</p>
              </div>
              <div className="bg-blue-50 rounded-xl p-6 text-center border border-blue-200">
                <p className="text-gray-600 text-sm mb-2">Leadsia導入後</p>
                <p className="text-3xl font-black text-blue-600">¥{result.afterCost}</p>
              </div>
              <div className="bg-blue-600 rounded-xl p-6 text-center">
                <p className="text-white/90 text-sm mb-2">月間削減効果</p>
                <p className="text-3xl font-black text-white">¥{result.monthlySavings}</p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-blue-50 to-blue-100 rounded-2xl p-8 mb-6 text-center border border-blue-200">
              <p className="text-gray-700 text-lg mb-2">年間削減効果</p>
              <p className="text-5xl font-black text-blue-600 mb-2">¥{result.yearlySavings}</p>
              <p className="text-gray-600">投資回収期間: <strong className="text-blue-600">{result.roi}ヶ月</strong></p>
            </div>

            <div className="bg-white border-2 border-blue-600 rounded-2xl p-6 mb-6">
              <h5 className="text-lg font-bold text-gray-900 mb-4">推奨プラン:</h5>
              <div className="space-y-2">
                {result.recommendedPlans.map((plan: string) => (
                  <div key={plan} className="flex items-center gap-3">
                    <i className="ri-checkbox-circle-fill text-blue-600 text-xl"></i>
                    <span className="text-gray-800 font-semibold">
                      {plan === 'SOPHIA' && '🎤 SOPHIA ベーシック（受付自動化）'}
                      {plan === 'ALICE' && '📞 ALICE ベーシック（営業自動化）'}
                      {plan === 'LYDIA' && '♓ LYDIA ベーシック（営業統括自動化）'}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={handleReset}
                className="flex-1 py-4 border-2 border-gray-300 text-gray-700 font-bold rounded-xl hover:bg-gray-50 transition-all cursor-pointer whitespace-nowrap"
              >
                もう一度診断
              </button>
              <button
                onClick={onClose}
                className="flex-1 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 hover:shadow-lg transition-all cursor-pointer whitespace-nowrap"
              >
                3分無料体験を開始
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
