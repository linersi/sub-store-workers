/**
 * CORS 白名单。
 *
 * 上游 2.38.x 起默认不再是 '*'（见 Sub-Store backend/src/utils/cors.js），
 * Workers 版此前仍返回 '*'，任意网站都能在浏览器里读到后端响应。
 * 这里收紧为白名单：自有前端 + 上游默认四项。
 * 请求 Origin 在白名单内时回显该 Origin；不在白名单则不返回
 * Access-Control-Allow-Origin，浏览器读不到响应。
 * 非浏览器客户端（订阅拉取等）不受 CORS 影响。
 *
 * 注意文件名不能叫 cors.js：@/utils/cors 是上游模块，Workers 的
 * src/utils 优先于上游解析，同名会把上游模块遮蔽掉。
 */
export const CORS_ALLOWED_ORIGINS = [
    // 自有前端
    'https://sub.lune.asso.eu.org',
    // 上游默认白名单
    'https://sub-store.vercel.app',
    'http://substore.stash',
    'https://substore.stash',
    'https://sub.xream.eu.org',
];

/**
 * 根据请求 Origin 生成 CORS 响应头。
 *
 * @param {Request} [request]
 * @returns {Object} 响应头对象
 */
export function corsHeaders(request) {
    const origin = request?.headers?.get?.('Origin');
    if (origin && CORS_ALLOWED_ORIGINS.includes(origin)) {
        return {
            'Access-Control-Allow-Origin': origin,
            Vary: 'Origin',
        };
    }
    return { Vary: 'Origin' };
}
