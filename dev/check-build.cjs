const fs=require('fs'),path=require('path'),vm=require('vm'),root=path.resolve(__dirname,'..');
const html=fs.readFileSync(path.join(root,'index.html'),'utf8');
const config=fs.readFileSync(path.join(root,'src/config.js'),'utf8');
const version=config.match(/VERSION:\s*'([^']+)'/);
if(!version||!html.includes(version[0]))throw Error('Generated HTML version differs from source');
let count=0;for(const m of html.matchAll(/<script[^>]*>([\s\S]*?)<\/script>/g)){new vm.Script(m[1]);count++;}
if(count<1||!html.includes('const EFFECT_DATA='))throw Error('Missing game scripts or embedded effects');
for(const [f,v] of [['src/dot76.js','const DOT_HERO_DATA ='],['src/dot76.js','const DOT_HERO_DATA2 ='],['src/dot77.js','const DOT_ENEMY_DATA ='],['src/dot79.js','const DOT_WORLD_DATA =']])if(fs.existsSync(path.join(root,f))&&!html.includes(v))throw Error('Missing dot data: '+v);   // 회차 107: build.sh·build.cjs 불일치 방지
console.log('Valid generated game: '+version[1]+' ('+count+' scripts)');
