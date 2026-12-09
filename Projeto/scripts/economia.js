import { atualizarRodape, configurarMenuHamburguer } from "./comum.js";

document.addEventListener("DOMContentLoaded", () => {
    atualizarRodape();
    configurarMenuHamburguer();
    configurarFiltroEconomia();
});

function configurarFiltroEconomia() {
    const secao = document.querySelector(".necessidades-desejos");
    const botoes = document.querySelectorAll(".filtro-btn");

    if (!secao || botoes.length === 0) {
        return;
    }

    const artigos = secao.querySelectorAll("article");
    if (artigos.length >= 2) {
        artigos[0].dataset.categoria = "necessidades";
        artigos[1].dataset.categoria = "desejos";
    }

    botoes.forEach((botao) => {
        botao.addEventListener("click", () => {
            const filtroEscolhido = botao.dataset.filtro;

            botoes.forEach((b) => {
                const selecionado = b === botao;
                b.classList.toggle("ativo-filtro", selecionado);
                b.setAttribute("aria-pressed", String(selecionado));
            });

            artigos.forEach((artigo) => {
                const categoria = artigo.dataset.categoria;
                const deveMostrar = filtroEscolhido === "todos" || categoria === filtroEscolhido;
                artigo.classList.toggle("oculto-filtro", !deveMostrar);
            });
        });
    });
}