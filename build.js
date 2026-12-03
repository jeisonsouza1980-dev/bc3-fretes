// Gera a pasta public/ com as páginas e a configuração pública do Supabase.
// As variáveis vêm da integração Supabase do Vercel (nenhuma chave fica no código).
const fs = require('fs');
const env = process.env;
const url = env.NEXT_PUBLIC_SUPABASE_URL || env.SUPABASE_URL || '';
const key = env.NEXT_PUBLIC_SUPABASE_ANON_KEY || env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY || env.SUPABASE_ANON_KEY || '';
if (!url || !key) console.warn('Aviso: variáveis do Supabase não encontradas.');
fs.mkdirSync('public', { recursive: true });
for (const f of ['index.html', 'app.html']) fs.copyFileSync(f, 'public/' + f);
fs.writeFileSync('public/config.js', 'window.BC3_CONFIG=' + JSON.stringify({ url, key }) + ';\n');
console.log('Build concluído:', url ? 'Supabase configurado' : 'sem Supabase');
