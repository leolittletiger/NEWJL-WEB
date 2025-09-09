// Deno Deploy 入口文件
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const handler = async (req: Request): Promise<Response> => {
  const url = new URL(req.url);
  const pathname = url.pathname;

  // 设置 CORS 头部
  const corsHeaders = {
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Authorization',
  };

  // 处理 OPTIONS 请求
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 200, headers: corsHeaders });
  }

  try {
    // 路由处理
    if (pathname === '/' || pathname === '/index.html') {
      const html = await Deno.readTextFile('./index.html');
      return new Response(html, {
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          ...corsHeaders,
        },
      });
    }

    if (pathname === '/styles.css') {
      const css = await Deno.readTextFile('./styles.css');
      return new Response(css, {
        headers: {
          'Content-Type': 'text/css; charset=utf-8',
          ...corsHeaders,
        },
      });
    }

    if (pathname === '/script.js') {
      const js = await Deno.readTextFile('./script.js');
      return new Response(js, {
        headers: {
          'Content-Type': 'application/javascript; charset=utf-8',
          ...corsHeaders,
        },
      });
    }

    if (pathname === '/README.md') {
      const readme = await Deno.readTextFile('./README.md');
      return new Response(readme, {
        headers: {
          'Content-Type': 'text/markdown; charset=utf-8',
          ...corsHeaders,
        },
      });
    }

    // 处理静态资源
    if (pathname.startsWith('/assets/') || pathname.match(/\.(png|jpg|jpeg|gif|svg|ico|woff|woff2|ttf|eot)$/)) {
      try {
        const file = await Deno.readFile(`.${pathname}`);
        const contentType = getContentType(pathname);
        return new Response(file, {
          headers: {
            'Content-Type': contentType,
            ...corsHeaders,
          },
        });
      } catch {
        return new Response('File not found', { status: 404, headers: corsHeaders });
      }
    }

    // 404 处理
    return new Response('Page not found', { 
      status: 404, 
      headers: corsHeaders 
    });

  } catch (error) {
    console.error('Error:', error);
    return new Response('Internal Server Error', { 
      status: 500, 
      headers: corsHeaders 
    });
  }
};

// 获取文件 MIME 类型
function getContentType(pathname: string): string {
  const ext = pathname.split('.').pop()?.toLowerCase();
  
  const mimeTypes: Record<string, string> = {
    'html': 'text/html',
    'css': 'text/css',
    'js': 'application/javascript',
    'json': 'application/json',
    'png': 'image/png',
    'jpg': 'image/jpeg',
    'jpeg': 'image/jpeg',
    'gif': 'image/gif',
    'svg': 'image/svg+xml',
    'ico': 'image/x-icon',
    'woff': 'font/woff',
    'woff2': 'font/woff2',
    'ttf': 'font/ttf',
    'eot': 'application/vnd.ms-fontobject',
    'md': 'text/markdown',
  };

  return mimeTypes[ext || ''] || 'application/octet-stream';
}

// 启动服务器
console.log('🚀 李东澳个人简历网站已启动');
console.log('📱 支持响应式设计，完美适配移动端');
console.log('🎨 采用毛玻璃效果和高级动画');
console.log('🤖 集成AI聊天助手功能');

serve(handler, { port: 8000 });
