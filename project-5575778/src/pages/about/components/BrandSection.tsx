export default function BrandSection() {
  return (
    <div className="space-y-16">
      {/* Leadsia Symbol Section */}
      <section className="space-y-8">
        <div className="flex flex-col items-center">
          <img 
            src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/5fdf64e644d8b51de2ce4c43302384e9.jpeg" 
            alt="Leadsia Logo" 
            className="h-32 mb-8"
          />
          <div className="text-gray-800 leading-relaxed max-w-4xl text-left space-y-6 text-lg font-semibold">
            <p>
              Leadsiaのシンボルマークは、<span className="font-bold">22個のドット</span>という、最小単位で「音声」を表現したものです。
            </p>
            <p>
              22は、古来より<span className="font-bold">「マスターナンバー」</span>と呼ばれ、壮大なビジョンを現実に具現化し<span className="font-bold">「AIで業務を変革する」</span>というLeadsiaの使命を象徴する数字です。
            </p>
            <p>
              <span className="font-bold">シアンからバイオレットへと変化するグラデーション</span>は、人間の声（シアン：冷静、信頼）がAIの知性（バイオレット：創造、変容）へと融合していく過程を表します。
            </p>
            <p>
              綴りはLeadsiaをはじめ、<span className="font-bold">SOPHIA、ALICE、LYDIA、MIRA</span>など、Leadsiaで使われる5つ全て、新たなムーブメントを生み出す<span className="font-bold">13画</span>で設計されています。
            </p>
            <p>
              13は<span className="font-bold">「死と再生」「古い秩序の破壊と新しい創造」</span>を象徴する数です。<br />
              さらに、5つの名前の<span className="font-bold">「5」</span>。6が「安定数」ならば、5は<span className="font-bold">「変革数」</span>です。
            </p>
            <p className="text-xl font-bold text-gray-900">
              5・13・22 — 変革のDNAがLeadsiaに刻まれています。
            </p>
          </div>
        </div>
      </section>

      {/* AI Agents Introduction */}
      <section className="space-y-8 pt-32">
        <p className="text-gray-900 leading-relaxed max-w-3xl mx-auto text-center font-bold text-lg">
          SOPHIA・ALICE・LYDIAは、正多面体とルーン文字を纏った3つのAIエージェント。<br />
          古代の叡智と最先端テクノロジーが融合した、新しい時代のゲームチェンジャーです。
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* SOPHIA */}
          <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-100">
            <div className="flex flex-col items-center mb-6">
              <img 
                src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/245dd27d66809d9d6e2fc6f743a9f1be.png" 
                alt="SOPHIA Logo" 
                className="h-32 mb-4"
              />
              <h3 className="text-2xl font-bold text-gray-900">8面体・ᚹ Wunjo「喜び」</h3>
            </div>
            <p className="text-gray-700 leading-snug text-left">
              正八面体は最も均整の取れた形。安定感と信頼の象徴です。ルーン「ᚹ」は喜び、調和、満足を意味します。SOPHIAはお客様との最初の接点として、心地よい体験を提供し、ビジネスの良好な関係の始まりを演出します。24時間365日、いつ電話しても変わらない品質で応対し、エンドユーザーに企業の顔として最高の印象を確実に届けます。確実に仕事をこなすことでお客様に満足と喜びをもたらします。
            </p>
          </div>

          {/* ALICE */}
          <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-100">
            <div className="flex flex-col items-center mb-6">
              <img 
                src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/41cb33a8a746a8de6e6f8e99d9aa985b.png" 
                alt="ALICE Logo" 
                className="h-32 mb-4"
              />
              <h3 className="text-2xl font-bold text-gray-900">12面体・ᛃ Jera「収穫」</h3>
            </div>
            <p className="text-gray-700 leading-snug text-left">
              正十二面体は古代から「宇宙」を象徴する形とされ、ルーン「ᛃ」は種を蒔き、育て、実りを得るサイクルの象徴であり、収穫(成果)の正しい時を待つことを意味します。
ALICEは見込み客との対話を重ね、信頼を育み、最適なタイミングでクロージングへ導きます。焦らず、じっくり、しかも確実に、商談という果実を収穫する、それがALICEです。
            </p>
          </div>

          {/* LYDIA */}
          <div className="bg-white rounded-lg p-8 shadow-sm border border-gray-100">
            <div className="flex flex-col items-center mb-6">
              <img 
                src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/d0703a8c0bf027980835b5dd8380aade.png" 
                alt="LYDIA Logo" 
                className="h-32 mb-4"
              />
              <h3 className="text-2xl font-bold text-gray-900">20面体・ᛗ Mannaz「人間」</h3>
            </div>
            <p className="text-gray-700 leading-snug text-center">
              正二十面体は正多面体の中で最も面が多く、最も球に近い形です。複雑さと完全性の融合、それが正二十面体です。ルーン「ᛗ」は人間、人間関係、相互依存を意味します。LYDIAは営業チーム全体を見渡し、人の動きを把握し、組織としての力を最大化します。データを通じて人を理解し、人を通じて成果を生み出す。AIでありながら、最も「人間的」な視点を持つ存在、それがLYDIAです。
            </p>
          </div>
        </div>
      </section>

      {/* Brand Statement Section */}
      <section className="space-y-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-8 text-center">Brand Statement</h2>

        <div className="space-y-8">
          <div className="bg-blue-50 rounded-lg p-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <i className="ri-eye-line text-2xl text-white"></i>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Vision - 私たちが描く未来</h3>
                <p className="text-lg font-bold text-blue-600 mb-3">AIとの共創を通じて、人類が"本当の豊かさ"を再発見する世界を実現する</p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed">
              テクノロジーの進化によって、私たちの社会はモノに溢れ、より早く、より便利になりました。しかしその繁栄とは裏腹に、人々の時間的な余裕や人間的な幸福感は失われつつあります。<br /><br />
              私たちが目指す世界は、人々がAIに仕事を奪われ、AIが人間に取って替わる、そんな世界ではありません。むしろ、AIインテリジェンスと共創することで、人間は本来持つ真の豊かさに目を向けられるようになると信じています。<br /><br />
              私たちは、AIと共に「人間が本質的に豊かに生きられる社会」を新たに定義し創造します。
            </p>
          </div>

          <div className="bg-blue-50 rounded-lg p-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <i className="ri-compass-line text-2xl text-white"></i>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Mission - 私たちの使命</h3>
                <p className="text-lg font-bold text-blue-600 mb-3">AIによって、人・企業・機会が最適につながるコミュニケーションの未来を創造する</p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed">
              私たちの使命は、AIインテリジェンスの力で「誰と、いつ、どうつながるべきか」を最適化し、営業や接客という行為そのものを進化させること。従来の「属人的・経験則によるコミュニケーション」から脱却し、企業の持つ価値や人材の才能が、正しく必要とされる相手に届く仕組みを提供します。営業・接客の常識を塗り替える、新しい時代の「価値ある最適なつながり方」を創出します。
            </p>
          </div>

          <div className="bg-blue-50 rounded-lg p-8">
            <div className="flex items-start gap-4 mb-4">
              <div className="w-12 h-12 bg-blue-600 rounded-lg flex items-center justify-center flex-shrink-0">
                <i className="ri-star-line text-2xl text-white"></i>
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Value - 私たちが届ける価値</h3>
                <p className="text-lg font-bold text-blue-600 mb-3">AIインテリジェンスでコミュニケーションの可能性を最大化し、顧客の成功を最短で実現する</p>
              </div>
            </div>
            <p className="text-gray-700 leading-relaxed">
              営業や接客などのコミュニケーションは、単なる商業活動ではなく、価値と価値の最適な橋渡しである、と私たちは考えます。私たちが開発した各種AIインテリジェンスは、営業・接客におけるコミュニケーションの精度・スピード・タイミング・内容、すべて最適化し、人間以上のパフォーマンスを常に発揮し続けることでクライアントのROIの最大化にコミットします。<br /><br />
              また、成約率を高めるだけでなく、営業の"無駄な時間"を限りなくゼロにすることで、人間はより人間らしい業務に集中できるようになり、真の豊かさである「創造性」「自由」「成長の機会と実感」を手に入れることができます。これこそが、私たちが届けたい真の価値です。
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}