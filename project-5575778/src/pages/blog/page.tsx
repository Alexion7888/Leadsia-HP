import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import Navigation from './components/Navigation';
import Footer from '../home/components/Footer';

interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  thumbnail: string;
}

const categories = [
  'すべて',
  'AI導入の基礎知識',
  '導入検討・比較',
  '導入事例・成功事例',
  '運用・活用ノウハウ',
  '業界動向・最新情報'
];

export default function BlogPage() {
  const [selectedCategory, setSelectedCategory] = useState('すべて');
  const [currentPage, setCurrentPage] = useState(1);
  const [blogPosts, setBlogPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBlogPosts();
  }, []);

  const fetchBlogPosts = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/notion-blog`);
      const data = await response.json();
      
      if (data.posts) {
        const formattedPosts = data.posts.map((post: any) => ({
          id: post.id,
          title: post.title,
          category: post.category || 'その他',
          date: formatDate(post.date),
          thumbnail: post.thumbnail || `https://readdy.ai/api/search-image?query=AI%20technology%20and%20business%20innovation%20concept%2C%20modern%20professional%20workspace%2C%20blue%20and%20white%20color%20scheme%2C%20clean%20minimalist%20design%2C%20tech%20visualization&width=800&height=450&seq=${post.id}&orientation=landscape`
        }));
        
        setBlogPosts(formattedPosts);
      }
    } catch (error) {
      console.error('ブログ記事の取得に失敗しました:', error);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
  };

  // カテゴリーフィルタリング：完全一致で比較
  const filteredPosts = selectedCategory === 'すべて' 
    ? blogPosts 
    : blogPosts.filter(post => post.category.trim() === selectedCategory.trim());

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Hero Section */}
      <section className="relative bg-white pt-32 pb-20 overflow-hidden">
        {/* Animation Styles */}
        <style>{`
          @keyframes triangleFloat1 {
            0%, 100% { transform: rotate(0deg) translateY(0px); }
            50% { transform: rotate(180deg) translateY(-30px); }
          }
          @keyframes triangleFloat2 {
            0%, 100% { transform: rotate(45deg) translateY(0px); }
            50% { transform: rotate(225deg) translateY(20px); }
          }
          @keyframes triangleFloat3 {
            0%, 100% { transform: rotate(90deg) translateY(0px); }
            50% { transform: rotate(270deg) translateY(-25px); }
          }
          @keyframes triangleFloat4 {
            0%, 100% { transform: rotate(135deg) translateY(0px); }
            50% { transform: rotate(315deg) translateY(15px); }
          }
          @keyframes triangleFloat5 {
            0%, 100% { transform: rotate(180deg) translateY(0px); }
            50% { transform: rotate(360deg) translateY(-20px); }
          }
          @keyframes triangleFloat6 {
            0%, 100% { transform: rotate(225deg) translateY(0px); }
            50% { transform: rotate(405deg) translateY(25px); }
          }
          .animate-triangle-1 {
            animation: triangleFloat1 20s ease-in-out infinite;
          }
          .animate-triangle-2 {
            animation: triangleFloat2 15s ease-in-out infinite;
          }
          .animate-triangle-3 {
            animation: triangleFloat3 18s ease-in-out infinite;
          }
          .animate-triangle-4 {
            animation: triangleFloat4 22s ease-in-out infinite;
          }
          .animate-triangle-5 {
            animation: triangleFloat5 24s ease-in-out infinite;
          }
          .animate-triangle-6 {
            animation: triangleFloat6 19s ease-in-out infinite;
          }
        `}</style>

        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center relative">
            {/* Rotating Triangles Background */}
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <div className="relative w-[500px] h-[400px]">
                {/* Triangle 1 - Large */}
                <svg 
                  className="absolute top-[50px] left-[80px] animate-triangle-1"
                  width="180" 
                  height="156" 
                  viewBox="0 0 180 156"
                  style={{ opacity: 0.15 }}
                >
                  <defs>
                    <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00D4FF" />
                      <stop offset="100%" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                  <polygon 
                    points="90,0 180,156 0,156" 
                    fill="none" 
                    stroke="url(#gradient1)" 
                    strokeWidth="4"
                  />
                </svg>

                {/* Triangle 2 - Medium */}
                <svg 
                  className="absolute top-[120px] right-[60px] animate-triangle-2"
                  width="120" 
                  height="104" 
                  viewBox="0 0 120 104"
                  style={{ opacity: 0.2 }}
                >
                  <defs>
                    <linearGradient id="gradient2" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#00D4FF" />
                    </linearGradient>
                  </defs>
                  <polygon 
                    points="60,0 120,104 0,104" 
                    fill="none" 
                    stroke="url(#gradient2)" 
                    strokeWidth="4"
                  />
                </svg>

                {/* Triangle 3 - Small */}
                <svg 
                  className="absolute top-[200px] left-[40px] animate-triangle-3"
                  width="80" 
                  height="69" 
                  viewBox="0 0 80 69"
                  style={{ opacity: 0.25 }}
                >
                  <defs>
                    <linearGradient id="gradient3" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00D4FF" />
                      <stop offset="100%" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                  <polygon 
                    points="40,0 80,69 0,69" 
                    fill="none" 
                    stroke="url(#gradient3)" 
                    strokeWidth="4"
                  />
                </svg>

                {/* Triangle 4 - Medium-Small */}
                <svg 
                  className="absolute top-[80px] right-[120px] animate-triangle-4"
                  width="100" 
                  height="87" 
                  viewBox="0 0 100 87"
                  style={{ opacity: 0.18 }}
                >
                  <defs>
                    <linearGradient id="gradient4" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#00D4FF" />
                    </linearGradient>
                  </defs>
                  <polygon 
                    points="50,0 100,87 0,87" 
                    fill="none" 
                    stroke="url(#gradient4)" 
                    strokeWidth="4"
                  />
                </svg>

                {/* Triangle 5 - Large-Medium */}
                <svg 
                  className="absolute top-[180px] right-[20px] animate-triangle-5"
                  width="140" 
                  height="121" 
                  viewBox="0 0 140 121"
                  style={{ opacity: 0.12 }}
                >
                  <defs>
                    <linearGradient id="gradient5" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#00D4FF" />
                      <stop offset="100%" stopColor="#8B5CF6" />
                    </linearGradient>
                  </defs>
                  <polygon 
                    points="70,0 140,121 0,121" 
                    fill="none" 
                    stroke="url(#gradient5)" 
                    strokeWidth="4"
                  />
                </svg>

                {/* Triangle 6 - Small-Medium */}
                <svg 
                  className="absolute top-[260px] left-[160px] animate-triangle-6"
                  width="90" 
                  height="78" 
                  viewBox="0 0 90 78"
                  style={{ opacity: 0.22 }}
                >
                  <defs>
                    <linearGradient id="gradient6" x1="0%" y1="0%" x2="100%" y2="100%">
                      <stop offset="0%" stopColor="#8B5CF6" />
                      <stop offset="100%" stopColor="#00D4FF" />
                    </linearGradient>
                  </defs>
                  <polygon 
                    points="45,0 90,78 0,78" 
                    fill="none" 
                    stroke="url(#gradient6)" 
                    strokeWidth="4"
                  />
                </svg>
              </div>
            </div>

            {/* Text Content - Above triangles */}
            <div className="relative z-10">
              <h1 className="text-7xl font-bold mb-6 bg-gradient-to-r from-slate-900 via-slate-800 to-slate-900 bg-clip-text text-transparent">
                BLOG
              </h1>
              <p className="text-xl text-slate-600 max-w-2xl mx-auto">
                AI音声エージェントの最新情報、導入事例、活用ノウハウをお届けします
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-8 bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => {
                  setSelectedCategory(category);
                  setCurrentPage(1);
                }}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all cursor-pointer whitespace-nowrap ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white shadow-md'
                    : 'bg-white text-gray-600 border border-gray-300 hover:border-blue-600 hover:text-blue-600'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6">
          {loading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            </div>
          ) : filteredPosts.length === 0 ? (
            <div className="text-center py-20">
              <p className="text-gray-500 text-lg">記事が見つかりませんでした。</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {filteredPosts.map((post) => (
                <Link
                  key={post.id}
                  to={`/blog/${post.id}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-blue-600 transition-all hover:shadow-xl cursor-pointer"
                >
                  <div className="relative w-full h-52 overflow-hidden">
                    <img
                      src={post.thumbnail}
                      alt={post.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full mb-3">
                      {post.category}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {post.date}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          )}

          {/* Pagination */}
          {filteredPosts.length > 0 && (
            <div className="flex justify-center items-center gap-2 mt-16">
              <button className="px-4 py-2 text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap">
                ← 前へ
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-blue-600 text-white font-semibold text-sm cursor-pointer">
                1
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white text-gray-600 hover:bg-gray-100 font-semibold text-sm cursor-pointer">
                2
              </button>
              <button className="w-10 h-10 flex items-center justify-center rounded-lg bg-white text-gray-600 hover:bg-gray-100 font-semibold text-sm cursor-pointer">
                3
              </button>
              <span className="text-gray-400">...</span>
              <button className="px-4 py-2 text-sm font-semibold text-gray-600 hover:text-blue-600 transition-colors cursor-pointer whitespace-nowrap">
                次へ →
              </button>
            </div>
          )}
        </div>
      </section>

      <Footer />
    </div>
  );
}
