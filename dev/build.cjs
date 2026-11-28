// Cross-platform equivalent of build.sh. Keep its explicit source order authoritative.
const fs=require('fs'),path=require('path'),root=path.resolve(__dirname,'..');
const sh=fs.readFileSync(path.join(root,'build.sh'),'utf8');
const { packEngineerArt } = require('./pack-engineer-art.cjs');
const { packChronoArt } = require('./pack-chrono-art.cjs');
const { packMageArt } = require('./pack-mage-art.cjs');
const { packSummonerArt } = require('./pack-summoner-art.cjs');
const { packPriestArt } = require('./pack-priest-art.cjs');
const { packDruidArt } = require('./pack-druid-art.cjs');
const { packHeroOutfits } = require('./pack-hero-outfits.cjs');
const { packSummonUnitArt } = require('./pack-summon-unit-art.cjs');
const { packJobStatusArt } = require('./pack-job-status-art.cjs');
const { packInstallationArt } = require('./pack-installation-art.cjs');
const { packMiscArt } = require('./pack-misc-art.cjs');
const { packBasicWeaponArt } = require('./pack-basic-weapon-art.cjs');
const { packSovereignArt } = require('./pack-sovereign-art.cjs');
const { execFileSync } = require('child_process');
const dotData = name => execFileSync(process.execPath, [path.join(__dirname, name)], { maxBuffer: 1 << 28 }).toString();   // 0.76~ 도트 묶음 (build.sh와 같은 위치)
const files=[...sh.matchAll(/src\/[\w-]+\.(?:html|js)/g)].map(x=>x[0]);
fs.writeFileSync(path.join(root,'index.html'),files.map(file => {
  const source = fs.readFileSync(path.join(root, file), 'utf8');
  if (file === 'src/effect-art.js') return packBasicWeaponArt() + source;
  if (file === 'src/art-theme.js') return packHeroOutfits() + source;
  if (file === 'src/engineer-art.js') return packEngineerArt() + source;
  if (file === 'src/chrono-art.js') return packChronoArt() + source;
  if (file === 'src/mage-art.js') return packMageArt() + source;
  if (file === 'src/summoner-art.js') return packSummonerArt() + source;
  if (file === 'src/priest-art.js') return packPriestArt() + source;
  if (file === 'src/druid-art.js') return packDruidArt() + source;
  if (file === 'src/summon-unit-art.js') return packSummonUnitArt() + source;
  if (file === 'src/job-status-art.js') return packJobStatusArt() + source;
  if (file === 'src/installation-art.js') return packInstallationArt() + source;
  if (file === 'src/misc-art.js') return packMiscArt() + source;
  if (file === 'src/sovereign-art.js') return packSovereignArt() + source;
  if (file === 'src/dot76.js') return dotData('pack-dot-heroes.cjs') + source;
  if (file === 'src/dot77.js') return dotData('pack-dot-enemies.cjs') + source;
  return source;
}).join('')+'\n</script>\n');
console.log('Built '+files.length+' sources.');
