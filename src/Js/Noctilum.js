function entrarSite(){

const entrada = document.getElementById("entrada");

entrada.style.opacity = "0";

setTimeout(()=>{
entrada.style.display = "none";
},1000);

}

function trocarSecao(id){

document.querySelectorAll(".secao")
.forEach(sec=>sec.classList.remove("ativa"));

document.getElementById(id)
.classList.add("ativa");

trocarFundo(id);

}

function trocarSecao(id){

const secoes = document.querySelectorAll(".secao");

secoes.forEach(sec => sec.classList.remove("ativa"));

const atual = document.getElementById(id);
atual.classList.add("ativa");

/* 👇 pega o fundo direto da seção */
const bg = document.getElementById("background");
bg.style.backgroundImage = `url(${atual.dataset.bg})`;

}

trocarSecao("inicio");

let scrollAtual = 0;

function proximoLivro() {
    const container = document.querySelector(".livros");
    scrollAtual += 220;

    container.scrollTo({
        left: scrollAtual,
        behavior: "smooth"
    });
}

function voltarLivro() {
    const container = document.querySelector(".livros");
    scrollAtual -= 220;

    if (scrollAtual < 0) scrollAtual = 0;

    container.scrollTo({
        left: scrollAtual,
        behavior: "smooth"
    });
}

let scrollFragmentos = 0;

function proximoFragmento() {
    const container = document.querySelector(".fragmentos");
    scrollFragmentos += 220;

    container.scrollTo({
        left: scrollFragmentos,
        behavior: "smooth"
    });
}

function voltarFragmento() {
    const container = document.querySelector(".fragmentos");
    scrollFragmentos -= 220;

    if (scrollFragmentos < 0) scrollFragmentos = 0;

    container.scrollTo({
        left: scrollFragmentos,
        behavior: "smooth"
    });
}
