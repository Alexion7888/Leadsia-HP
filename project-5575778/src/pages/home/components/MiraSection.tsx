
export default function MiraSection() {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center">
        <div className="w-20 h-20 mx-auto mb-6 rounded-full overflow-hidden">
          <img 
            src="https://static.readdy.ai/image/a53d3d7282894313914d374daebe2d49/b8f4309a5b2a8127035876b42341ae03.jpeg" 
            alt="MIRA AIアシスタント" 
            className="w-full h-full object-cover" 
          />
        </div>
        <h2 className="text-4xl font-bold text-gray-900 mb-6">
          AIアシスタント「MIRA」
        </h2>
        <p className="text-lg text-gray-700 mb-8">
          使い方がわからない？そんな時はMIRAにお任せ!!<br />
          導入から設定、運用までMIRAがなんでもサポートします。
        </p>

        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
          <div className="bg-white rounded-xl p-6 shadow-md">
            <i className="ri-mail-fill text-blue-600 text-3xl mb-3"></i>
            <h4 className="font-bold text-gray-900 mb-2">メール問い合わせ自動回答</h4>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <i className="ri-search-fill text-blue-600 text-3xl mb-3"></i>
            <h4 className="font-bold text-gray-900 mb-2">導入相談AI診断</h4>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <i className="ri-tools-fill text-blue-600 text-3xl mb-3"></i>
            <h4 className="font-bold text-gray-900 mb-2">トラブル解決支援</h4>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md">
            <i className="ri-book-open-fill text-blue-600 text-3xl mb-3"></i>
            <h4 className="font-bold text-gray-900 mb-2">使い方ガイダンス</h4>
          </div>
        </div>
      </div>
    </section>
  );
}
