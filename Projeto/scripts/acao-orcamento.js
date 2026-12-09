import {
    atualizarRodape,
    configurarMenuHamburguer,
    formatarMoedaBRL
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

    const valorNumero = Number.parseFloat(valorMetaRaw);
    const valorFormatado = Number.isFinite(valorNumero) && valorNumero > 0
        ? formatarMoedaBRL(valorNumero)
        : valorMetaRaw || "Não informado";

    container.innerHTML = `
        <div class="item-dado"><span>Nome</span><strong>${nome || "Não informado"}</strong></div>
        <div class="item-dado"><span>E-mail</span><strong>${email || "Não informado"}</strong></div>
        <div class="item-dado"><span>Objetivo financeiro</span><strong>${objetivo || "Não informado"}</strong></div>
        <div class="item-dado"><span>Valor estimado da meta</span><strong>${valorFormatado}</strong></div>
        <div class="item-dado"><span>Observações</span><strong>${observacoes || "Nenhuma observação informada"}</strong></div>
    `;
}