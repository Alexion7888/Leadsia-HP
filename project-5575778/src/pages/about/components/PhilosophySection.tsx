import { useEffect, useRef } from 'react';

export default function PhilosophySection() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Set canvas size
    const resizeCanvas = () => {
      canvas.width = canvas.offsetWidth;
      canvas.height = canvas.offsetHeight;
    };
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Particle class
    class Particle {
      x: number;
      y: number;
      size: number;
      speedY: number;
      speedX: number;
      opacity: number;
      color: string;

      constructor() {
        this.x = Math.random() * canvas.width;
        this.y = Math.random() * canvas.height; // Changed: Start from random position across entire height
        this.size = Math.random() * 2 + 2; // 2-4px
        this.speedY = Math.random() * 0.5 + 0.3; // Slow upward movement
        this.speedX = (Math.random() - 0.5) * 0.3; // Slight horizontal drift
        this.opacity = Math.random() * 0.3 + 0.3; // 0.3-0.6
        this.color = Math.random() > 0.5 ? '#00D4FF' : '#8B5CF6'; // Cyan or Violet
      }

      update() {
        this.y -= this.speedY;
        this.x += this.speedX;

        // Reset particle when it goes off screen
        if (this.y < -10) {
          this.y = canvas.height + 10;
          this.x = Math.random() * canvas.width;
        }
        if (this.x < -10 || this.x > canvas.width + 10) {
          this.x = Math.random() * canvas.width;
        }
      }

      draw() {
        if (!ctx) return;
        ctx.fillStyle = this.color;
        ctx.globalAlpha = this.opacity;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }
    }

    // Create particles (30-50)
    const particleCount = Math.floor(Math.random() * 21) + 30;
    const particles: Particle[] = [];
    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    // Animation loop
    let animationFrameId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      particles.forEach(particle => {
        particle.update();
        particle.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div className="space-y-16">
      {/* Story Section */}
      <section className="relative">
        {/* Particle Canvas Background */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 w-full h-full pointer-events-none"
          style={{ zIndex: 0 }}
        />
        
        {/* Content */}
        <div className="relative" style={{ zIndex: 1 }}>
          <h2 className="text-3xl font-bold text-gray-900 mb-8">Story</h2>
          
          <div className="space-y-6">
            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">時代の転換点で見えた可能性</h3>
              <p className="text-gray-700 leading-relaxed">
                私たちは今、歴史的な転換点に立っています。<br />
                顧客自らが情報を収集し、非対面での商談が当たり前となった現代。従来型のビジネス手法は明らかに限界を迎えています。同時に、AIの急速な進歩により「人間を超えるパフォーマンス」が現実のものとなり、企業は効率追求だけでなく、人間らしさの回帰を求められるようになっています。働く人々もまた「仕事の意味」と「自己実現」を何よりも重視するようになり、時代の流れは加速し続けています。<br />
                これらすべての要素が重なり合う、今この瞬間こそ、まったく新しいパラダイムを生み出す絶好のタイミングでした。
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">私たちの選択</h3>
              <p className="text-gray-700 leading-relaxed">
                多くの企業がAIを「便利なツール」として捉える中、私たちはAIを「最大級の結果を出す最も信頼できるパートナー」と位置付け、委ねるべきところは委ね、やるべきことは自ら率先して行う、という働き方を選択しました。<br />
                AIに任せるべきは任せ、人間は大切な集中すべきことだけに全力で集中する、考えるのではなく感じる。これが新しい時代のスタンダードになると確信しています。
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">限界を突破する</h3>
              <p className="text-gray-700 leading-relaxed">
                Leadsiaは単なる効率化ソリューションではありません。AIインテリジェンス技術の圧倒的な分析力・実行力と、人間の直感・創造性・関係構築力を融合させることで、ビジネスコミュニケーションの限界を突破します。<br />
                私たちが目指すのは、人間が本来持つ創造性を最大化し、真の豊かさを再発見できる世界です。AIが全ての定型業務を担うことで、人間は戦略思考、関係構築、価値創造といった、最も人間らしく、最も価値ある領域にのみ集中できるようになります。
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">未来を創造する</h3>
              <p className="text-gray-700 leading-relaxed">
                これはビジネスの未来を変えるだけでなく、働き方そのもの、そして人間の可能性を再定義する挑戦です。この明確な役割分担により、私たちはこれまでにない驚異的なパフォーマンスを実現し、AIインテリジェンス分野のパイオニアとして新しい時代を切り開きます。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* AI First Management Section */}
      <section className="bg-gray-50 rounded-lg p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6 text-center">LeadsiaはAIファーストマネジメントを提唱し推進します</h2>
        <p className="text-gray-700 leading-relaxed mb-8 text-center max-w-4xl mx-auto">
          AIファーストマネジメントとは、AIエージェントを企業経営の中核に位置づけ、AI営業システムが提示する最適解を基に意思決定を行う次世代型のマネジメント手法です。従来の「人間主導・AI補助」から「AI主導・人間承認」への根本的なパラダイムシフトを意味します。
        </p>

        <div className="bg-white rounded-lg p-6 shadow-sm">
          <h3 className="text-lg font-bold text-gray-900 mb-6 text-center">従来型マネジメントとの差異</h3>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b-2 border-gray-200">
                  <th className="text-left py-3 px-4 font-bold text-gray-900">項目</th>
                  <th className="text-left py-3 px-4 font-bold text-gray-900">従来型マネジメント</th>
                  <th className="text-left py-3 px-4 font-bold text-blue-600">AIファーストマネジメント</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 font-semibold text-gray-900">意思決定の主体</td>
                  <td className="py-3 px-4 text-gray-700">人間が主導、AIは補助</td>
                  <td className="py-3 px-4 text-gray-900">AIが最適解を提示、人間が承認</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 font-semibold text-gray-900">データ活用</td>
                  <td className="py-3 px-4 text-gray-700">過去データの参照程度</td>
                  <td className="py-3 px-4 text-gray-900">リアルタイム分析と予測</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 font-semibold text-gray-900">営業活動</td>
                  <td className="py-3 px-4 text-gray-700">人間が架電・商談を実施</td>
                  <td className="py-3 px-4 text-gray-900">AIが自動実行、人間は戦略立案</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 font-semibold text-gray-900">改善サイクル</td>
                  <td className="py-3 px-4 text-gray-700">月次・四半期レビュー</td>
                  <td className="py-3 px-4 text-gray-900">リアルタイム自動最適化</td>
                </tr>
                <tr className="border-b border-gray-100">
                  <td className="py-3 px-4 font-semibold text-gray-900">人間の役割</td>
                  <td className="py-3 px-4 text-gray-700">実務作業が中心</td>
                  <td className="py-3 px-4 text-gray-900">戦略思考と関係構築に集中</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-semibold text-gray-900">成果の再現性</td>
                  <td className="py-3 px-4 text-gray-700">属人的で不安定</td>
                  <td className="py-3 px-4 text-gray-900">AIによる標準化で安定</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <p className="text-gray-700 leading-relaxed mt-6 text-center">
          AIインテリジェンス技術により、人間は戦略的思考に集中し、AIが実行と最適化を担う。これが次世代マネジメントのスタンダードになると私たちは信じています。
        </p>
      </section>
    </div>
  );
}
