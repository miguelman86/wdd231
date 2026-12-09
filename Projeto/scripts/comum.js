export function formatarMoedaBRL(valor) {
    return Number(valor || 0).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

export function escaparHTML(texto) {
    return String(texto ?? "")
        .replaceAll("&", "&amp;")
        .replaceAll("<", "&lt;")
        .replaceAll(">", "&gt;")
        .replaceAll('"', "&quot;")
        .replaceAll("'", "&#39;");
}

export function atualizarRodape() {
    const hoje = new Date();
    const ano = document.querySelector("#anoatual");
    if (ano) {
        ano.textContent = String(hoje.getFullYear());
    }

    const agora = document.querySelector("#ultimaAtualizacao");
    if (agora) {
        const dataModificacao = new Date(document.lastModified);
        const dataFormatada = Number.isNaN(dataModificacao.getTime())
            ? hoje.toLocaleDateString("pt-BR")
            : dataModificacao.toLocaleDateString("pt-BR");
        agora.textContent = `Última atualização: ${dataFormatada}`;
    }
}

export function configurarMenuHamburguer() {
    const navbtn = document.querySelector("#ham-btn");
    const barraNavegacao = document.querySelector("#barra-navegacao");

    if (!navbtn || !barraNavegacao) {
        return;
    }

    navbtn.addEventListener("click", () => {
        navbtn.classList.toggle("show");
        const menuAberto = barraNavegacao.classList.toggle("show");
        navbtn.setAttribute("aria-expanded", String(menuAberto));
    });
}