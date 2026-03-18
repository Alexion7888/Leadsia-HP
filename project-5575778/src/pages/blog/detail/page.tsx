import { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import Navigation from '../components/Navigation';
import Footer from '../../home/components/Footer';

interface BlogPost {
  id: string;
  title: string;
  category: string;
  date: string;
  thumbnail: string;
}

interface NotionBlock {
  id: string;
  type: string;
  [key: string]: any;
}

export default function BlogDetailPage() {
  const { id } = useParams();
  const [post, setPost] = useState<BlogPost | null>(null);
  const [blocks, setBlocks] = useState<NotionBlock[]>([]);
  const [relatedPosts, setRelatedPosts] = useState<BlogPost[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (id) {
      fetchBlogPost(id);
      fetchRelatedPosts();
    }
  }, [id]);

  const fetchBlogPost = async (pageId: string) => {
    try {
      setLoading(true);
      const response = await fetch(`${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/notion-blog?pageId=${pageId}`);
      const data = await response.json();
      
      if (data.page) {
        setPost({
          id: data.page.id,
          title: data.page.title,
          category: data.page.category,
          date: formatDate(data.page.date),
          thumbnail: data.page.thumbnail || `https://readdy.ai/api/search-image?query=AI%20technology%20and%20business%20innovation%20concept%2C%20modern%20professional%20workspace%2C%20blue%20and%20white%20color%20scheme%2C%20clean%20minimalist%20design%2C%20tech%20visualization&width=1200&height=675&seq=${data.page.id}&orientation=landscape`
        });
        setBlocks(data.blocks || []);
      }
    } catch (error) {
      console.error('ブログ記事の取得に失敗しました:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchRelatedPosts = async () => {
    try {
      const response = await fetch(`${import.meta.env.VITE_PUBLIC_SUPABASE_URL}/functions/v1/notion-blog`);
      const data = await response.json();
      
      if (data.posts) {
        const formattedPosts = data.posts
          .filter((p: any) => p.id !== id)
          .slice(0, 3)
          .map((p: any) => ({
            id: p.id,
            title: p.title,
            category: p.category,
            date: formatDate(p.date),
            thumbnail: p.thumbnail || `https://readdy.ai/api/search-image?query=AI%20technology%20and%20business%20innovation%20concept%2C%20modern%20professional%20workspace%2C%20blue%20and%20white%20color%20scheme%2C%20clean%20minimalist%20design%2C%20tech%20visualization&width=800&height=450&seq=${p.id}&orientation=landscape`
          }));
        setRelatedPosts(formattedPosts);
      }
    } catch (error) {
      console.error('関連記事の取得に失敗しました:', error);
    }
  };

  const formatDate = (dateString: string) => {
    if (!dateString) return '';
    const date = new Date(dateString);
    return `${date.getFullYear()}.${String(date.getMonth() + 1).padStart(2, '0')}.${String(date.getDate()).padStart(2, '0')}`;
  };

  const renderRichText = (richText: any[]) => {
    return richText.map((text, index) => {
      let content = text.plain_text;
      
      if (text.annotations.bold) {
        content = <strong key={index}>{content}</strong>;
      }
      if (text.annotations.italic) {
        content = <em key={`em-${index}`}>{content}</em>;
      }
      if (text.annotations.code) {
        content = <code key={`code-${index}`} className="bg-gray-100 px-2 py-1 rounded text-sm">{content}</code>;
      }
      
      return content;
    });
  };

  const renderBlock = (block: NotionBlock, index: number) => {
    switch (block.type) {
      case 'heading_1':
        return (
          <h2 key={index} className="text-3xl font-bold text-blue-600 mt-12 mb-6">
            {renderRichText(block.heading_1.rich_text)}
          </h2>
        );
      case 'heading_2':
        return (
          <h3 key={index} className="text-2xl font-bold text-gray-800 mt-10 mb-5">
            {renderRichText(block.heading_2.rich_text)}
          </h3>
        );
      case 'heading_3':
        return (
          <h4 key={index} className="text-xl font-bold text-gray-800 mt-8 mb-4">
            {renderRichText(block.heading_3.rich_text)}
          </h4>
        );
      case 'paragraph':
        return (
          <p key={index} className="text-gray-700 leading-relaxed mb-6" style={{ lineHeight: '1.8' }}>
            {renderRichText(block.paragraph.rich_text)}
          </p>
        );
      case 'bulleted_list_item':
        return (
          <li key={index} className="flex items-start gap-3 mb-3">
            <span className="w-2 h-2 bg-blue-600 rounded-full mt-2 flex-shrink-0"></span>
            <span className="text-gray-700" style={{ lineHeight: '1.8' }}>
              {renderRichText(block.bulleted_list_item.rich_text)}
            </span>
          </li>
        );
      case 'numbered_list_item':
        return (
          <li key={index} className="flex items-start gap-3 mb-3">
            <span className="w-6 h-6 bg-blue-600 text-white text-xs rounded-full flex items-center justify-center flex-shrink-0 mt-1">
              {index + 1}
            </span>
            <span className="text-gray-700" style={{ lineHeight: '1.8' }}>
              {renderRichText(block.numbered_list_item.rich_text)}
            </span>
          </li>
        );
      case 'image':
        const imageUrl = block.image.file?.url || block.image.external?.url;
        return (
          <div key={index} className="relative w-full h-80 rounded-2xl overflow-hidden my-10">
            <img
              src={imageUrl}
              alt="記事画像"
              className="w-full h-full object-cover object-top"
            />
          </div>
        );
      case 'quote':
        return (
          <blockquote key={index} className="border-l-4 border-blue-600 bg-gray-50 p-6 my-8 rounded-r-lg">
            <p className="text-gray-700 italic" style={{ lineHeight: '1.8' }}>
              {renderRichText(block.quote.rich_text)}
            </p>
          </blockquote>
        );
      default:
        return null;
    }
  };

  const groupListItems = (blocks: NotionBlock[]) => {
    const grouped: any[] = [];
    let currentList: NotionBlock[] = [];
    let currentListType = '';

    blocks.forEach((block, index) => {
      if (block.type === 'bulleted_list_item' || block.type === 'numbered_list_item') {
        if (currentListType !== block.type) {
          if (currentList.length > 0) {
            grouped.push({
              type: currentListType,
              items: currentList
            });
          }
          currentList = [block];
          currentListType = block.type;
        } else {
          currentList.push(block);
        }
      } else {
        if (currentList.length > 0) {
          grouped.push({
            type: currentListType,
            items: currentList
          });
          currentList = [];
          currentListType = '';
        }
        grouped.push(block);
      }
    });

    if (currentList.length > 0) {
      grouped.push({
        type: currentListType,
        items: currentList
      });
    }

    return grouped;
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />
        <div className="flex justify-center items-center py-40">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
        </div>
        <Footer />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen bg-white">
        <Navigation />
        <div className="text-center py-40">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">記事が見つかりませんでした</h1>
          <Link to="/blog" className="text-blue-600 hover:text-blue-700 cursor-pointer">
            ブログ一覧に戻る
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  const groupedBlocks = groupListItems(blocks);

  return (
    <div className="min-h-screen bg-white">
      <Navigation />

      {/* Article Header */}
      <section className="pt-32 pb-12 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          {/* Breadcrumb */}
          <nav className="flex items-center gap-2 text-sm text-gray-500 mb-8">
            <Link to="/" className="hover:text-blue-600 transition-colors cursor-pointer">
              ホーム
            </Link>
            <span>&gt;</span>
            <Link to="/blog" className="hover:text-blue-600 transition-colors cursor-pointer">
              ブログ
            </Link>
            <span>&gt;</span>
            <span className="text-blue-600">{post?.category}</span>
            <span>&gt;</span>
            <span className="text-gray-900">{post?.title}</span>
          </nav>

          {/* Category Badge */}
          <div className="inline-block px-4 py-1.5 bg-blue-600 text-white text-sm font-semibold rounded-full mb-6">
            {post?.category}
          </div>

          {/* Article Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {post?.title}
          </h1>

          {/* Publish Date */}
          <p className="text-gray-500 text-sm">
            公開日：{post?.date}
          </p>
        </div>
      </section>

      {/* Featured Image */}
      {post?.thumbnail && (
        <section className="pb-12">
          <div className="max-w-4xl mx-auto px-6">
            <div className="relative w-full h-96 rounded-2xl overflow-hidden">
              <img
                src={post.thumbnail}
                alt={post.title}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>
        </section>
      )}

      {/* Article Content */}
      <article className="pb-20">
        <div className="max-w-3xl mx-auto px-6">
          <div className="prose prose-lg max-w-none">
            {groupedBlocks.map((item, index) => {
              if (item.type === 'bulleted_list_item') {
                return (
                  <ul key={index} className="space-y-3 mb-8">
                    {item.items.map((block: NotionBlock, itemIndex: number) => 
                      renderBlock(block, itemIndex)
                    )}
                  </ul>
                );
              } else if (item.type === 'numbered_list_item') {
                return (
                  <ol key={index} className="space-y-3 mb-8">
                    {item.items.map((block: NotionBlock, itemIndex: number) => 
                      renderBlock(block, itemIndex)
                    )}
                  </ol>
                );
              } else {
                return renderBlock(item, index);
              }
            })}
          </div>
        </div>
      </article>

      {/* CTA Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            AI音声エージェントの導入をご検討ですか？
          </h2>
          <p className="text-lg text-gray-600 mb-10 max-w-2xl mx-auto" style={{ lineHeight: '1.8' }}>
            Leadsiaでは、受付・営業・管理を自動化する3つのAI音声エージェントを提供しています。<br />
            まずは無料で効果をシミュレーションしてみませんか？
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/"
              className="px-8 py-4 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg hover:shadow-xl cursor-pointer whitespace-nowrap"
            >
              削減効果をシミュレーションする
            </Link>
            <Link
              to="/contact"
              className="px-8 py-4 bg-white text-blue-600 font-bold rounded-xl border-2 border-blue-600 hover:bg-blue-50 transition-all cursor-pointer whitespace-nowrap"
            >
              お問い合わせ
            </Link>
          </div>
        </div>
      </section>

      {/* Related Posts */}
      {relatedPosts.length > 0 && (
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">
              関連記事
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {relatedPosts.map((relatedPost) => (
                <Link
                  key={relatedPost.id}
                  to={`/blog/${relatedPost.id}`}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-200 hover:border-blue-600 transition-all hover:shadow-xl cursor-pointer"
                >
                  <div className="relative w-full h-52 overflow-hidden">
                    <img
                      src={relatedPost.thumbnail}
                      alt={relatedPost.title}
                      className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <div className="inline-block px-3 py-1 bg-blue-600 text-white text-xs font-semibold rounded-full mb-3">
                      {relatedPost.category}
                    </div>
                    <h3 className="text-lg font-bold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600 transition-colors">
                      {relatedPost.title}
                    </h3>
                    <p className="text-sm text-gray-500">
                      {relatedPost.date}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <Footer />
    </div>
  );
}
