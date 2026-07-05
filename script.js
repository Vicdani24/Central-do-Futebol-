async function traduzir(texto){

const resposta = await fetch(

'https://libretranslate.de/translate',

{

method:'POST',

headers:{

'Content-Type':'application/json'

},

body:JSON.stringify({

q:texto,

source:'en',

target:'pt'

})

}

);

const dados =
await resposta.json();

return dados.translatedText;

}

const campo = document.getElementById("time");

const nome = document.getElementById("nome");

const escudo = document.getElementById("escudo");

const liga = document.getElementById("liga");

const pais = document.getElementById("pais");

const fundacao = document.getElementById("fundacao");

const estadio = document.getElementById("estadio");

const estadioImg =
document.getElementById("estadioImg");

const linkTime =
document.getElementById("linkTime");


campo.addEventListener(
"change",
buscarTime
);


async function buscarTime(){

const time = campo.value.trim();

if(!time) return;


const url =

`https://www.thesportsdb.com/api/v1/json/3/searchteams.php?t=${encodeURIComponent(time)}`;


try{

const resposta =
await fetch(url);

const dados =
await resposta.json();


if(dados.teams){

const clube =
dados.teams[0];


nome.innerText =
clube.strTeam || "";


escudo.src =
clube.strBadge;

escudo.style.display =
"block";


liga.innerText =
"🏆 Liga: " +
(clube.strLeague || "-");


pais.innerText =
"🌎 País: " +
(clube.strCountry || "-");


fundacao.innerText =
"📅 Fundação: " +
(clube.intFormedYear || "-");


estadio.innerText =
"🏟️ Estádio: " +
(clube.strStadium || "-");


if(clube.strStadiumThumb){

estadioImg.src =
clube.strStadiumThumb;

estadioImg.style.display =
"block";

}else{

estadioImg.style.display =
"none";

}


if(clube.strWebsite){

linkTime.href =

clube.strWebsite.startsWith("http")

? clube.strWebsite

: "https://" +
clube.strWebsite;

}else{

linkTime.href = "#";

}

}else{


nome.innerText =
"Time não encontrado";


escudo.style.display =
"none";


liga.innerText = "";

pais.innerText = "";

fundacao.innerText = "";

estadio.innerText = "";

estadioImg.style.display =
"none";

linkTime.href = "#";

}


}catch(erro){

console.log(erro);

nome.innerText =
"Erro ao carregar";

}

}

const siteBtn =
document.getElementById("siteBtn");

siteBtn.onclick = ()=>{

if(linkTime.href !== "#"){

window.open(

linkTime.href,

"_blank"

);

}

}
