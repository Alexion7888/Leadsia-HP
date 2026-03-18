import { serve } from 'https://deno.land/std@0.168.0/http/server.ts';
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2.39.3';

const NOTION_API_KEY = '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';
const NOTION_DATABASE_ID = '2ea330c079fb8082b4a3d8d7557c637e';

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response('ok', { headers: corsHeaders });
  }

  try {
    const url = new URL(req.url);
    const pageId = url.searchParams.get('pageId');

    // ブログ記事一覧を取得
    if (!pageId) {
      const response = await fetch(`https://api.notion.com/v1/databases/${NOTION_DATABASE_ID}/query`, {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${NOTION_API_KEY}`,
          'Notion-Version': '2022-06-28',
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          sorts: [
            {
              property: '公開日',
              direction: 'descending'
            }
          ]
        })
      });

      const data = await response.json();

      const posts = data.results.map((page: any) => {
        const title = page.properties['タイトル']?.title?.[0]?.plain_text || '';
        const category = page.properties['カテゴリー']?.select?.name || '';
        const date = page.properties['公開日']?.date?.start || '';
        const thumbnail = page.properties['サムネイル画像']?.files?.[0]?.file?.url || 
                         page.properties['サムネイル画像']?.files?.[0]?.external?.url || '';

        return {
          id: page.id,
          title,
          category,
          date,
          thumbnail
        };
      });

      return new Response(JSON.stringify({ posts }), {
        headers: { ...corsHeaders, 'Content-Type': 'application/json' },
      });
    }

    // 記事詳細とブロックを取得
    const pageResponse = await fetch(`https://api.notion.com/v1/pages/${pageId}`, {
      headers: {
        'Authorization': `Bearer ${NOTION_API_KEY}`,
        'Notion-Version': '2022-06-28',
      },
    });

    const pageData = await pageResponse.json();

    const title = pageData.properties['タイトル']?.title?.[0]?.plain_text || '';
    const category = pageData.properties['カテゴリー']?.select?.name || '';
    const date = pageData.properties['公開日']?.date?.start || '';
    const thumbnail = pageData.properties['サムネイル画像']?.files?.[0]?.file?.url || 
                     pageData.properties['サムネイル画像']?.files?.[0]?.external?.url || '';

    // ブロックを取得（ページネーション対応）
    let allBlocks: any[] = [];
    let hasMore = true;
    let startCursor: string | undefined = undefined;

    while (hasMore) {
      const blocksUrl = startCursor 
        ? `https://api.notion.com/v1/blocks/${pageId}/children?start_cursor=${startCursor}`
        : `https://api.notion.com/v1/blocks/${pageId}/children`;

      const blocksResponse = await fetch(blocksUrl, {
        headers: {
          'Authorization': `Bearer ${NOTION_API_KEY}`,
          'Notion-Version': '2022-06-28',
        },
      });

      const blocksData = await blocksResponse.json();
      allBlocks = [...allBlocks, ...blocksData.results];
      hasMore = blocksData.has_more;
      startCursor = blocksData.next_cursor;
    }

    return new Response(JSON.stringify({
      page: {
        id: pageData.id,
        title,
        category,
        date,
        thumbnail
      },
      blocks: allBlocks
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });

  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    });
  }
});