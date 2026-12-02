import { readFile, writeFile } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { createRequire } from 'node:module';

const require=createRequire(import.meta.url);
let esbuild;
try {esbuild=require('esbuild');}
catch {esbuild=require('./.deployment-tools/node_modules/esbuild');}

const jsFiles=['assets.js','products-data.js','detail-images.js','product-translations.js','app-screens.js','products.js','promotion.js','app.js','paging.js'];
const cssFiles=['styles.css','products.css','paging.css','promotion.css','responsive.css'];
const [jsSources,cssSources]=await Promise.all([
  Promise.all(jsFiles.map(file=>readFile(file,'utf8'))),
  Promise.all(cssFiles.map(file=>readFile(file,'utf8')))
]);
const [js,css]=await Promise.all([
  esbuild.transform(jsSources.join('\n;\n'),{loader:'js',minify:true,target:'es2020',charset:'utf8',legalComments:'none'}),
  esbuild.transform(cssSources.join('\n'),{loader:'css',minify:true,charset:'utf8',legalComments:'none'})
]);
await Promise.all([writeFile('site.min.js',js.code),writeFile('site.min.css',css.code)]);
const hash=text=>createHash('sha256').update(text).digest('hex').slice(0,12);
let html=await readFile('index.html','utf8');
html=html.replace(/site\.min\.js\?v=[^"\s]+/g,'site.min.js?v='+hash(js.code));
html=html.replace(/site\.min\.css\?v=[^"\s]+/g,'site.min.css?v='+hash(css.code));
await writeFile('index.html',html);
console.log(`JavaScript: ${Buffer.byteLength(js.code)} bytes; CSS: ${Buffer.byteLength(css.code)} bytes`);
