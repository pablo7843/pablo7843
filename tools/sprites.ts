// Paleta única y sprites de toda la web. Cada letra es un color; el punto es transparente.
// Los usan tanto las escenas (canvas) como los iconos HTML (Px.astro).
export const PAL: Record<string, string> = {
  k: '#050a07', d: '#0d1f15', e: '#16432a', G: '#1f7a44', n: '#2bff6a', L: '#b6ffc4',
  H: '#2f6b4d', h: '#1b4432', J: '#26364a', j: '#18222f',
  a: '#d8a657', A: '#f0c674', b: '#7a4a22', B: '#472a14', y: '#ffe66d',
  r: '#ff4057', R: '#8f1d2f', c: '#66ccff', C: '#1f5f8f', p: '#a074ff', P: '#4a2f86',
  w: '#f4fff2', s: '#a5b5ab', S: '#5b6c62', m: '#e0a878', x: 'currentColor',
};

export const S: Record<string, string[]> = {
  trophy: ['..xxxxxxx..', 'xxxxxxxxxxx', 'x.xxxxxxx.x', 'x.xxxxxxx.x', '.xxxxxxxxx.', '...xxxxx...', '....xxx....', '.....x.....', '....xxx....', '...xxxxx...'],
  sound: ['...x.......', '..xx...x...', 'xxxx.x..x..', 'xxxx..x.x..', 'xxxx..x.x..', 'xxxx..x.x..', 'xxxx.x..x..', '..xx...x...', '...x.......'],
  mute: ['...x.......', '..xx.......', 'xxxx.x...x.', 'xxxx..x.x..', 'xxxx...x...', 'xxxx..x.x..', 'xxxx.x...x.', '..xx.......', '...x.......'],
  me: ['.....kkkkkk.....', '...kkHHHHHHkk...', '..kHHHHHHHHHHk..', '.kHHHhhhhhhHHHk.', '.kHHhkkkkkkhHHk.', 'kHHhkkkkkkkkhHHk', 'kHHkkkkkkkkkkHHk', 'kHHkknkkkknkkHHk', 'kHHknknkknknkHHk', 'kHHkkkkkkkkkkHHk', 'kHHkknkkkknkkHHk', '.kHHkknnnnkkHHk.', '.kHHhkkkkkkhHHk.', '..kHHhhhhhhHHk..', '.kHHHHaHHaHHHHk.', 'kHHHHHaHHaHHHHHk'],
  hacker: [
    '......kkkkk.........', '....kkHHHHHkk.......', '...kHHHHHHHHHk......', '..kHHHHhhhhhhk......', '..kHHHhkkkkkkk......', '..kHHhkkkkkkkk......',
    '..kHHhkkkkkkkk......', '..kHHhkkkkkkkk......', '..kHHhkkkkkkk.......', '..kHHHhkkkkk........', '...kHHHhhhk.........', '..kHHHHHHHk.........',
    '.kHHHHHHHHHk........', '.kHHHHHhHHHHkk......', '.kHHHHHhhHHHHHkk....', '.kHHHHHHhhhHHHHmk...', '.kHHHHHHHhhhhhhmmk..', '.kHHHHHHHHkkkkkkk...',
    '.kHHHHHHHHk.........', '.kJJJJJJJJkkkk......', '.kJJJJJJJJJJJJk.....', '..kkkkkkJJJJJJk.....', '........kkkJJJk.....', '..........kJJJk.....', '..........kwwwwk....', '..........kkkkkk....'],
  run1: [
    '.....kkkkk....', '....kHHHHHkk..', '...kHHHHhhhk..', '...kHHhkkkkk..', '...kHHhknknk..', '...kHHhkkkkk..', '...kHHHhkkk...', '.kkkHHHHHk....', 'kaaakHHHHHk...', 'kaAakHHhHHHkk.', 'kaaakHHHhhHmk.', '.kkkkHHHHkkk..', '....kJJJJk....', '...kJJJJJJk...', '..kJJk.kJJJk..', '.kwwk...kJwwk.', '.kkk.....kkk..'],
  run2: [
    '.....kkkkk....', '....kHHHHHkk..', '...kHHHHhhhk..', '...kHHhkkkkk..', '...kHHhknknk..', '...kHHhkkkkk..', '...kHHHhkkk...', '.kkkHHHHHk....', 'kaaakHHHHHk...', 'kaAakHHHhHk...', 'kaaakHHhhmk...', '.kkkkHHHHkk...', '....kJJJJk....', '....kJJJJk....', '....kJJJJk....', '....kJkwwk....', '....kwwkk.....'],
  back: [
    '....kkkkkk....', '...kHHHHHHk...', '..kHHHHHHHHk..', '..kHHHHHHHHk..', '..kHHhhhhHHk..', '..kHHHHHHHHk..', '...kHHHHHHk...', '..kkHHHHHHkk..', '.kHHHHhhHHHHk.', '.kHHHHhhHHHHk.', '.kHkHHhhHHkHk.', '.kmkHHHHHHkmk.', '..k.kJJJJk.k..', '....kJJJJk....', '....kJkkJk....', '....kJkkJk....', '...kwwkkwwk...'],
  cat: ['k..k......k.', 'kkkk.......k', 'knkn......kk', 'kkkkkkkkkkk.', '.kkkkkkkkk..', '.kkkkkkkkk..', '..k.k..k.k..', '..k.k..k.k..'],
  cat2: ['k..k......k.', 'kkkk.......k', 'knkn......kk', 'kkkkkkkkkkk.', '.kkkkkkkkk..', '.kkkkkkkkk..', '.k..k..k..k.', 'k..k....k..k'],
  catsit: ['k.....k..', 'kk...kk..', 'kkkkkkk..', 'knkkknk..', 'kkkkkkk..', '.kkkkk..k', '.kkkkkk.k', '.kkkkkkkk', '.k.k.kkk.'],
  pumpkin: ['......GG.....', '.....GG......', '..aAaaAaaAa..', '.aAaaaAaaaAa.', 'aAayaaAaayaAa', 'aAyyyaAayyyAa', 'aAaaaaAaaaaAa', 'aAyayyyyyayAa', '.aAyayyyayAa.', '..aAaaAaaAa..'],
  bat: ['x....x.x....x', 'xx...xxx...xx', 'xxxxxxxxxxxxx', '.xxxxxxxxxxx.', '..x..xxx..x..', '......x......'],
  bat2: ['.....x.x.....', '.....xxx.....', '..xxxxxxxxx..', '.xxxxxxxxxxx.', 'xx.x.xxx.x.xx', 'x.....x.....x'],
  tree: ['.......y.......', '......yyy......', '.......G.......', '......GGG......', '.....GGrGG.....', '....GGGGGGG....', '......GGG......', '.....GcGGG.....', '....GGGGGyG....', '...GGGrGGGGG...', '....GGGGGGG....', '...GGyGGGGGG...', '..GGGGGGGcGGG..', '.GGGrGGGGGGGGG.', 'GGGGGGGyGGGGrGG', '......bbb......', '......bbb......', '....RRRRRRR....', '....RRRRRRR....'],
  santa: ['....rrrr...', '..rrrrrrr..', '.rrrrrr.rr.', '.rrrrrr..ww', 'wwwwwwww.ww'],
  catsleep: ['.........k..k', '..kkkkkk.kkkk', '.kkkkkkkkkSkS', 'kkkkkkkkkkkkk', 'kkkkkkkkkkkk.'],
  skull: ['..xxxxxxx..', '.xxxxxxxxx.', 'xxxxxxxxxxx', 'xx..xxx..xx', 'xx..xxx..xx', 'xxxxx.xxxxx', '.xxxx.xxxx.', '..xxxxxxx..', '..x.x.x.x..', '..x.x.x.x..'],
  bug: ['.x.......x.', '..x.xxx.x..', '...xxxxx...', 'x.xx.x.xx.x', '.xxxxxxxxx.', '..xxxxxxx..', '.xxx.x.xxx.', 'x.xxxxxxx.x', '..xxxxxxx..', '.x..xxx..x.'],
  virus: ['.....x.....', '.x..xxx..x.', '..xxxxxxx..', '..xx.x.xx..', '.xxxxxxxxx.', 'xxx..x..xxx', '.xxxxxxxxx.', '..xx...xx..', '..xxxxxxx..', '.x..xxx..x.', '.....x.....'],
  worm: ['........xxx', '.......xx.x', '.xx....xxxx', 'xxxx..xxx..', 'xx.xxxxx...', '....xxx....'],
  key: ['.xxx.......', 'xx.xx......', 'x...xxxxxxx', 'xx.xx..x.xx', '.xxx...x..x'],
  lock: ['...xxxxx...', '..xx...xx..', '..x.....x..', '..x.....x..', 'xxxxxxxxxxx', 'xxxxxxxxxxx', 'xxxxx.xxxxx', 'xxxxx.xxxxx', 'xxxxxxxxxxx', 'xxxxxxxxxxx'],
  shield: ['.....x.....', '..xxxxxxx..', 'xxxxxxxxxxx', 'xxxxxxxx.xx', 'xxxxxxx.xxx', 'xx.xxx.xxxx', 'xxx.x.xxxxx', '.xxx.xxxxx.', '.xxxxxxxxx.', '..xxxxxxx..', '...xxxxx...', '.....x.....'],
  mail: ['xxxxxxxxxxxxx', 'xx.........xx', 'x.x.......x.x', 'x..xx...xx..x', 'x....xxx....x', 'x...........x', 'x...........x', 'xxxxxxxxxxxxx'],
  download: ['.....xx.....', '.....xx.....', '.....xx.....', '.....xx.....', '..x..xx..x..', '...x.xx.x...', '....xxxx....', '.....xx.....', 'xx........xx', 'xx........xx', 'xxxxxxxxxxxx'],
  github: ['.x........x.', '.xx.xxxx.xx.', '.xxxxxxxxxx.', 'xxxxxxxxxxxx', 'xx..xxxx..xx', 'xx..xxxx..xx', 'xxxxxxxxxxxx', '.xxxxxxxxxx.', '...xxxxxx...', 'xx..xxxx....', '.xxxxxxx....', '....x..x....'],
  linkedin: ['xx..........', 'xx..........', '............', 'xx.xx.xxx...', 'xx.xxxxxxx..', 'xx.xxx..xxx.', 'xx.xx....xx.', 'xx.xx....xx.', 'xx.xx....xx.', 'xx.xx....xx.'],
  globe: ['....xxxxx....', '..xx..x..xx..', '.x...x.x...x.', '.x..x...x..x.', 'x...x...x...x', 'xxxxxxxxxxxxx', 'x...x...x...x', '.x..x...x..x.', '.x...x.x...x.', '..xx..x..xx..', '....xxxxx....'],
  lamp: ['....xxxxxxx....', '......xxx......', '.......x.......', '.......x.......', '.......x.......', '......xxx......', '.....xxxxx.....', '....xxxxxxx....', '...xxxxxxxxx...', '..xxxxxxxxxxx..', '.xxxxxxxxxxxxx.', '.xxxxxxxxxxxxx.', '.....yyyyy.....', '.....yyyyy.....', '......yyy......'],
  arrow: ['x....', 'xx...', 'xxx..', 'xxxx.', 'xxx..', 'xx...', 'x....'],
  police: [
    '............rrcc..............', '..........kkkkkkkkk...........', '........kkccckcccckk..........', '.......kccccckccccckk.........', '.kkkkkkkkkkkkkkkkkkkkkkkkkk...', 'kwwwwwwwwwwwkwwwwwwwwwwwwwwkk.',
    'kwJJJJJJJJJJkJJJJJJJJJJJwwyyk.', 'kRwJJJJJJJJJkJJJJJJJJJJJwwwwk.', 'kwwwkkkkwwwwwwwwwwwkkkkwwwwwk.', 'kkkkkSSkkkkkkkkkkkkkSSkkkkkkk.', '...kSssSk.........kSssSk......', '....kSSk...........kSSk.......', '.....kk.............kk........'],
  heli: ['....SSSSSSSSSSSSSSSS......', '............kk............', 'kk.......kkkkkkkk.........', 'kSk....kkJJJJJJcckk.......', 'kkkkkkkkJJJJJJJcccck......', '.kJJJJJJJJJJJJJccccck.....', '..kkkkkkkJJJJJJJJJJJk.....', '........kkkkkkkkkkkk......', '..........k....k..........', '.........kkkkkkkkkk.......'],
  fish: ['...ccc.....', '.cccccc..cc', 'ckccccccccc', 'cccccccccc.', '.ccCCCc..cc', '...ccc.....'],
  drone: ['ss..ss...ss..ss', '.k...k...k...k.', '.kkkkkkkkkkkkk.', '...kSSSSSSSk...', '...kSkrrrkSk...', '....kkkkkkk....'],
  ball: ['..www..', '.wwsyy.', 'wwsyyye', 'wsyyyee', 'wsyyeee', '.wseee.', '..wee..'],
  folder: ['.kkkkk......', 'kaaaaakkkkk.', 'kAAAAAAAAAAk', 'kAwwwwwwwAAk', 'kAwSSSSSwAAk', 'kAAAAAAAAAAk', 'kaaaaaaaaaak', '.kkkkkkkkkk.'],
  envelope: ['kkkkkkkkkkkkk', 'kwwwwwwwwwwwk', 'kSwwwwwwwwwSk', 'kwSwwwwwwwSwk', 'kwwSSwwwSSwwk', 'kwwwwSrSwwwwk', 'kwwwwwwwwwwwk', 'kkkkkkkkkkkkk'],
  reticle: ['xxx...xxx', 'x.......x', 'x.......x', '.........', '....x....', '.........', 'x.......x', 'x.......x', 'xxx...xxx'],
  robot: ['.......kk.......', '.......yy.......', '..kkkkkkkkkkkk..', '.kppppppppppppk.', 'kppkkkkkkkkkkppk', 'kppkkkkkkkkkkppk', 'kppkknnkknnkkppk', 'kppkknnkknnkkppk', 'kppkkkkkkkkkkppk', 'kppkkknnnnkkkppk', 'kppkkkkkkkkkkppk', '.kppppppppppppk.', '..kkkkkkkkkkkk..', '...kPPPPPPPPk...'],
  xwing: ['r..............', 'kssssss........', '...kSSk........', '.kkkssskkkkk...', 'aksssssssccsskk', 'aksssssssssssss', '.kkkssskkkkk...', '...kSSk........', 'kssssss........', 'r..............'],
};

/** Path SVG con un cuadrado por píxel, agrupado por color. */
export function svgPaths(name: string) {
  const by: Record<string, string> = {};
  S[name].forEach((row, y) => { for (let x = 0; x < row.length; x++) { const c = row[x]; if (c === '.') continue; let n = 1; while (row[x + n] === c) n++; by[c] = (by[c] ?? '') + `M${x} ${y}h${n}v1h-${n}z`; x += n - 1; } });
  return { w: Math.max(...S[name].map(r => r.length)), h: S[name].length, paths: Object.entries(by).map(([c, d]) => ({ fill: PAL[c], d })) };
}
