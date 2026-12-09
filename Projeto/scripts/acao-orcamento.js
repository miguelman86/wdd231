import {
    atualizarRodape,
    configurarMenuHamburguer,
    formatarMoedaBRL,
    escaparHTML
} from "./comum.js";

document.addEventListener("DOMContentLoaded", () => {
    atualizarRodape();
    configurarMenuHamburguer();
    exibirDadosFormularioAcao();
});

function exibirDadosFormularioAcao() {
    const container = document.querySelector("#dados-enviados");
    if (!container) {
        return;
    }

    const params = new URLSearchParams(window.location.search);
    const nome = params.get("nome")?.trim() || "";
    const email = params.get("email")?.trim() || "";
    const objetivo = params.get("objetivo")?.trim() || "";
    const valorMetaRaw = params.get("valorMeta")?.trim() || "";
    const observacoes = params.get("observacoes")?.trim() || "";

    if (!nome && !email && !objetivo && !valorMetaRaw && !observacoes) {
        container.innerHTML = `<p>Nenhum dado foi enviado pela URL ainda. Preencha o formulário na página de Planejamento.</p>`;
        return;
    }

    const valorNumero = valorMetaRaw === "" ? Number.NaN : Number(valorMetaRaw);
    const valorFormatado = Number.isFinite(valorNumero) && valorNumero > 0
        ? formatarMoedaBRL(valorNumero)
        : escaparHTML(valorMetaRaw) || "Não informado";

    container.innerHTML = `
        <div class="item-dado"><span>Nome</span><strong>${escaparHTML(nome) || "Não informado"}</strong></div>
        <div class="item-dado"><span>E-mail</span><strong>${escaparHTML(email) || "Não informado"}</strong></div>
        <div class="item-dado"><span>Objetivo financeiro</span><strong>${escaparHTML(objetivo) || "Não informado"}</strong></div>
        <div class="item-dado"><span>Valor estimado da meta</span><strong>${valorFormatado}</strong></div>
        <div class="item-dado"><span>Observações</span><strong>${escaparHTML(observacoes) || "Nenhuma observação informada"}</strong></div>
    `;
}