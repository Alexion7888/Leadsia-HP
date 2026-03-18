import { useEffect, useState } from 'react';

interface VoiceModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function VoiceModal({ isOpen, onClose }: VoiceModalProps) {
  const [isRecording, setIsRecording] = useState(false);
  const [transcript, setTranscript] = useState<string[]>([]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) {
      document.addEventListener('keydown', handleEscape);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', handleEscape);
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleStartRecording = () => {
    setIsRecording(true);
    setTranscript([
      'AI: こんにちは！Leadsia AIエージェントです。どのようなご用件でしょうか？',
    ]);
    
    // Simulate conversation
    setTimeout(() => {
      setTranscript(prev => [...prev, 'あなた: 料金プランについて教えてください']);
    }, 2000);
    
    setTimeout(() => {
      setTranscript(prev => [...prev, 'AI: かしこまりました。Leadsiaでは3つのAIエージェントをご用意しております。SOPHIA(AI受付)は月額79,800円から、ALICE(AI営業)は月額198,000円から、LYDIA(AI営業統括)は月額298,000円からとなっております。']);
    }, 4000);
  };

  const handleStopRecording = () => {
    setIsRecording(false);
  };

  return (
    <div 
      className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-3xl max-w-2xl w-full p-8 shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-2xl font-black text-gray-900">AIエージェントと話す</h3>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors cursor-pointer"
          >
            <i className="ri-close-line text-xl text-gray-600"></i>
          </button>
        </div>

        <p className="text-gray-600 text-sm mb-6">
          マイクボタンをクリックして、AIエージェントとの会話を開始してください。
        </p>

        {/* Voice Visualizer */}
        <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 mb-6">
          <div className="flex items-center justify-center gap-2 mb-6">
            {[...Array(20)].map((_, i) => (
              <div
                key={i}
                className={`w-1.5 bg-gradient-to-t from-blue-500 to-blue-600 rounded-full transition-all ${
                  isRecording ? 'animate-pulse' : ''
                }`}
                style={{
                  height: isRecording ? `${Math.random() * 60 + 20}px` : '20px',
                  animationDelay: `${i * 0.1}s`
                }}
              ></div>
            ))}
          </div>

          <div className="text-center">
            {!isRecording ? (
              <button
                onClick={handleStartRecording}
                className="w-20 h-20 bg-gradient-to-r from-blue-500 to-blue-600 rounded-full flex items-center justify-center hover:shadow-2xl hover:shadow-blue-500/50 transition-all hover:scale-110 cursor-pointer mx-auto"
              >
                <i className="ri-mic-fill text-4xl text-white"></i>
              </button>
            ) : (
              <button
                onClick={handleStopRecording}
                className="w-20 h-20 bg-red-500 rounded-full flex items-center justify-center hover:shadow-2xl hover:shadow-red-500/50 transition-all hover:scale-110 cursor-pointer mx-auto animate-pulse"
              >
                <i className="ri-stop-fill text-4xl text-white"></i>
              </button>
            )}
            <p className="text-gray-600 text-sm mt-4">
              {isRecording ? '録音中... クリックして終了' : 'クリックして会話を開始'}
            </p>
          </div>
        </div>

        {/* Transcript */}
        {transcript.length > 0 && (
          <div className="bg-gray-50 rounded-2xl p-6 max-h-64 overflow-y-auto">
            <h4 className="text-sm font-bold text-gray-700 mb-3">会話履歴</h4>
            <div className="space-y-3">
              {transcript.map((text, index) => (
                <div 
                  key={index}
                  className={`p-3 rounded-xl ${
                    text.startsWith('AI:') 
                      ? 'bg-blue-50 text-gray-800' 
                      : 'bg-white text-gray-800'
                  }`}
                >
                  <p className="text-sm">{text}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        <div className="mt-6 flex items-center gap-2 text-gray-500 text-xs">
          <i className="ri-information-line"></i>
          <span>この音声体験はデモンストレーションです。実際のAIエージェントはさらに高度な会話が可能です。</span>
        </div>
      </div>
    </div>
  );
}
