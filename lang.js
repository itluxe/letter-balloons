// Letter Balloons: language data and every phrase the game says.
// gen-audio.py records each phrase once (so the voice sounds natural); the page plays the recordings.
(function(){
const L=s=>s.trim().split("\n").map(r=>r.trim().split("|"));
const LANGS={
 en:{name:"English",voice:"en",tts:"en-US-EmmaNeural",starAny:"You are a superstar!",letters:L(`
  A|A|Apple|🍎
  B|B|Ball|⚽
  C|C|Cat|🐱
  D|D|Dog|🐶
  E|E|Elephant|🐘
  F|F|Fish|🐟
  G|G|Giraffe|🦒
  H|H|House|🏠
  I|I|Ice cream|🍦
  J|J|Juice|🧃
  K|K|Kite|🪁
  L|L|Lion|🦁
  M|M|Moon|🌙
  N|N|Nose|👃
  O|O|Owl|🦉
  P|P|Pig|🐷
  Q|Q|Queen|👑
  R|R|Rainbow|🌈
  S|S|Sun|☀️
  T|T|Tree|🌳
  U|U|Umbrella|☂️
  V|V|Van|🚐
  W|W|Whale|🐳
  X|X|Fox|🦊
  Y|Y|Yo-yo|🪀
  Z|Z|Zebra|🦓`),
  nums:["zero","one","two","three","four","five","six","seven","eight","nine"],
  isFor:(n,w)=>`${n}. ${n} is for ${w}.`,likeIn:(n,w)=>`${n}, like in ${w}.`,
  findL:n=>`Find the letter ${n}`,findN:x=>`Find the number ${x}`,that:x=>`That's ${x}.`,again:"Try again!",
  praise:["Great job!","Yay!","You did it!","Super!","Awesome!","Well done!","Wow!","Hooray!"],
  star:n=>`${n} stars! You are a superstar!`,listen:"Listen…",zero:"zero, nothing!"},
 uk:{name:"Ukrainian",voice:"uk",tts:"uk-UA-PolinaNeural",starAny:"Ти суперзірка!",letters:L(`
  А|А|Ананас|🍍
  Б|бе|Банан|🍌
  В|ве|Вовк|🐺
  Г|ге|Гриб|🍄
  Ґ|ґе|Ґудзик|🔘
  Д|де|Дім|🏠
  Е|Е|Ескімо|🍦
  Є|Є|Єнот|🦝
  Ж|же|Жаба|🐸
  З|зе|Зебра|🦓
  И|И|Индик|🦃
  І|І|Іграшка|🧸
  Ї|Ї|Їжак|🦔
  Й|йот|Йогурт|🥛
  К|ка|Кіт|🐱
  Л|ел|Лев|🦁
  М|ем|Мишка|🐭
  Н|ен|Ніс|👃
  О|О|Олівець|✏️
  П|пе|Півень|🐓
  Р|ер|Риба|🐟
  С|ес|Сонце|☀️
  Т|те|Тигр|🐯
  У|У|Усмішка|😊
  Ф|еф|Фламінго|🦩
  Х|ха|Хліб|🍞
  Ц|це|Цукерка|🍬
  Ч|че|Черепаха|🐢
  Ш|ша|Шапка|🧢
  Щ|ща|Щеня|🐶
  Ь|м'який знак|Кінь|🐴
  Ю|Ю|Юла|🪀
  Я|Я|Яблуко|🍎`),
  nums:["нуль","один","два","три","чотири","п'ять","шість","сім","вісім","дев'ять"],
  isFor:(n,w)=>`${n}. ${n}, як ${w}.`,likeIn:(n,w)=>`${n}, як у слові ${w}.`,
  findL:n=>`Знайди літеру ${n}`,findN:x=>`Знайди цифру ${x}`,that:x=>`Це ${x}.`,again:"Спробуй ще!",
  praise:["Молодець!","Чудово!","Супер!","Ура!","Так тримати!","Браво!"],
  star:n=>`${n} зірочок! Ти суперзірка!`,listen:"Слухай…",zero:"нуль, нічого!"},
 fr:{name:"French",voice:"fr",tts:"fr-FR-DeniseNeural",starAny:"Tu es une super star !",fold:true,letters:L(`
  A|A|Abeille|🐝
  B|bé|Ballon|⚽
  C|cé|Chat|🐱
  D|dé|Dauphin|🐬
  E|E|Éléphant|🐘
  F|effe|Fraise|🍓
  G|gé|Girafe|🦒
  H|hache|Hibou|🦉
  I|I|Île|🏝️
  J|ji|Jus|🧃
  K|ka|Koala|🐨
  L|elle|Lion|🦁
  M|emme|Maison|🏠
  N|enne|Nuage|☁️
  O|O|Orange|🍊
  P|pé|Pomme|🍎
  Q|ku|Quille|🎳
  R|erre|Renard|🦊
  S|esse|Soleil|☀️
  T|té|Tortue|🐢
  U|U|Usine|🏭
  V|vé|Vache|🐮
  W|double vé|Wagon|🚃
  X|ixe|Taxi|🚕
  Y|i grec|Yoyo|🪀
  Z|zède|Zèbre|🦓`),
  nums:["zéro","un","deux","trois","quatre","cinq","six","sept","huit","neuf"],
  isFor:(n,w)=>`${n}. ${n} comme ${w}.`,likeIn:(n,w)=>`${n}, comme dans ${w}.`,
  findL:n=>`Trouve la lettre ${n}`,findN:x=>`Trouve le chiffre ${x}`,that:x=>`C'est ${x}.`,again:"Essaie encore !",
  praise:["Bravo !","Super !","Génial !","Bien joué !","Youpi !","Magnifique !"],
  star:n=>`${n} étoiles ! Tu es une super star !`,listen:"Écoute…",zero:"zéro, rien !"},
 es:{name:"Spanish",voice:"es",tts:"es-ES-ElviraNeural",starAny:"¡Eres una superestrella!",letters:L(`
  A|A|Avión|✈️
  B|be|Barco|⛵
  C|ce|Casa|🏠
  D|de|Dado|🎲
  E|E|Elefante|🐘
  F|efe|Fresa|🍓
  G|ge|Gato|🐱
  H|hache|Helado|🍦
  I|I|Isla|🏝️
  J|jota|Jirafa|🦒
  K|ka|Koala|🐨
  L|ele|León|🦁
  M|eme|Manzana|🍎
  N|ene|Nube|☁️
  Ñ|eñe|Piña|🍍
  O|O|Oso|🐻
  P|pe|Perro|🐶
  Q|cu|Queso|🧀
  R|erre|Ratón|🐭
  S|ese|Sol|☀️
  T|te|Tortuga|🐢
  U|U|Uvas|🍇
  V|uve|Vaca|🐮
  W|uve doble|Kiwi|🥝
  X|equis|Taxi|🚕
  Y|ye|Yoyó|🪀
  Z|zeta|Zapato|👟`),
  nums:["cero","uno","dos","tres","cuatro","cinco","seis","siete","ocho","nueve"],
  isFor:(n,w)=>`${n}. ${n} de ${w}.`,likeIn:(n,w)=>`${n}, como en ${w}.`,
  findL:n=>`Busca la letra ${n}`,findN:x=>`Busca el número ${x}`,that:x=>`Es ${x}.`,again:"¡Inténtalo otra vez!",
  praise:["¡Muy bien!","¡Genial!","¡Bravo!","¡Lo lograste!","¡Fantástico!","¡Súper!"],
  star:n=>`¡${n} estrellas! ¡Eres una superestrella!`,listen:"Escucha…",zero:"cero, ¡nada!"}
};
for(const l of Object.values(LANGS)){l.alpha=l.letters.map(x=>x[0]);l.by=Object.fromEntries(l.letters.map(x=>[x[0],x]))}
const isNum=c=>/\d/.test(c);
const fold=s=>s.normalize("NFD").replace(/[\u0300-\u036f]/g,"");
const nameOf=(lk,c)=>isNum(c)?LANGS[lk].nums[+c]:LANGS[lk].by[c]?.[1]??c;
function wordIdx(lk,c){const l=LANGS[lk],W=l.by[c][2].toUpperCase();let i=W.indexOf(c);if(i<0&&l.fold)i=fold(W).indexOf(c);return Math.max(i,0)}
const findLine=(lk,c)=>isNum(c)?LANGS[lk].findN(nameOf(lk,c)):LANGS[lk].findL(nameOf(lk,c));
function sayLine(lk,c){const l=LANGS[lk];
  if(isNum(c))return `${nameOf(lk,c)}. ${findLine(lk,c)}!`;
  const w=l.by[c][2],n=nameOf(lk,c);
  return `${wordIdx(lk,c)?l.likeIn(n,w):l.isFor(n,w)} ${findLine(lk,c)}`}
const STARS=[10,20,30,40,50];
// id -> text. Correct key: name|c + praise|i (or star|n); wrong key: that|c + find|target
function phrases(lk){const l=LANGS[lk],p={};
  for(const c of [...l.alpha,..."0123456789"]){p["say|"+c]=sayLine(lk,c);p["name|"+c]=nameOf(lk,c)+"!";p["that|"+c]=l.that(nameOf(lk,c));p["find|"+c]=findLine(lk,c)}
  l.praise.forEach((t,i)=>p["praise|"+i]=t);
  for(const n of STARS)p["star|"+n]=l.star(n);
  p["star|any"]=l.starAny;
  return p}
(typeof window!=="undefined"?window:globalThis).LB={LANGS,isNum,nameOf,wordIdx,findLine,sayLine,phrases,STARS};
})();
