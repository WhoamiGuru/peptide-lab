// Сборка клиентской части. Результат (папка public) копируется в проект с бэкендом (ЛР4).
export default {
    // Картинки и 3D-модель лежат в static/ и копируются в корень сборки как есть
    publicDir: 'static',
    build: {
        outDir: './public',
        emptyOutDir: true,
        chunkSizeWarningLimit: 900, // three.js попадает в бандл целиком
    },
    server: {
        // в режиме разработки запросы к API уходят на бэкенд (ЛР4), поэтому CORS не мешает
        proxy: {
            '/peptides': 'http://localhost:3000',
        },
    },
};
