import {
    atualizarRodape,
    configurarMenuHamburguer,
    formatarMoedaBRL,
    escaparHTML
} from "./comum.js";
import {
    buscarItensFinanceiros,
    filtrarItensPorCategoria,
    somarValoresReferencia,
    mapearResumoItens
} from "./dados.js";
import { criarControladorModal } from "./modal.js";

const CHAVE_FILTRO_CAT = "financas_inteligentes_categoria_ativa";

document.addEventListener("DOMContentLoaded", () => {
    atualizarRodape();
    configurarMenuHamburguer();
    configurarCatalogoDinamico();
});

async function configurarCatalogoDinamico() {
    const container = document.querySelector("#catalogo-dinamico");
    const botoesFiltro = document.querySelectorAll(".btn-categoria-catalogo");
    const resumoEl = document.querySelector("#resumo-catalogo");

    if (!container) {
        return;
    }

    const modal = criarControladorModal();
    let todosItens = [];

    function obterCategoriaSalva() {
        try {
            return localStorage.getItem(CHAVE_FILTRO_CAT) || "Todos";
        } catch {
            return "Todos";
        }
    }

    function salvarCategoria(categoria) {
        try {
            localStorage.setItem(CHAVE_FILTRO_CAT, categoria);
        } catch {
            // Ignora restrição de armazenamento
        }
    }

    function renderizarLista(categoriaAtiva) {
        const filtrados = filtrarItensPorCategoria(todosItens, categoriaAtiva);
        const preparados = mapearResumoItens(filtrados);
        const totalReferencia = somarValoresReferencia(filtrados);

        botoesFiltro.forEach((btn) => {
            const ativo = btn.dataset.categoria === categoriaAtiva;
            btn.classList.toggle("ativo-filtro", ativo);
            btn.setAttribute("aria-pressed", String(ativo));
        });

        if (resumoEl) {
            resumoEl.textContent = `Exibindo ${preparados.length} de ${todosItens.length} itens — Soma de referência: ${formatarMoedaBRL(totalReferencia)}`;
        }

        container.innerHTML = "";

        preparados.forEach((item) => {
            const cartao = document.createElement("article");
            cartao.className = "card-item-catalogo";
            cartao.innerHTML = `
                <div class="card-topo">
                    <span class="badge-categoria">${escaparHTML(item.categoria)}</span>
                    <span class="badge-tipo-item">${escaparHTML(item.tipo)}</span>
                </div>
                <h3>${escaparHTML(item.nome)}</h3>
                <p class="valor-referencia">Referência: <strong>${formatarMoedaBRL(item.valorReferencia)}</strong></p>
                <p class="prioridade-item">Prioridade: <span>${escaparHTML(item.prioridade)}</span></p>
                <button type="button" class="btn-secundario btn-detalhes-item">Ver detalhes e dica</button>
            `;

            cartao.querySelector(".btn-detalhes-item").addEventListener("click", () => {
                modal.abrir(item, formatarMoedaBRL);
            });

            container.appendChild(cartao);
        });
    }

    botoesFiltro.forEach((btn) => {
        btn.addEventListener("click", () => {
            const cat = btn.dataset.categoria || "Todos";
            salvarCategoria(cat);
            renderizarLista(cat);
        });
    });

    container.innerHTML = `<p class="mensagem-carregando">Carregando guia interativo de finanças...</p>`;

    try {
        todosItens = await buscarItensFinanceiros();
        renderizarLista(obterCategoriaSalva());
    } catch {
        container.innerHTML = `<p class="erro-catalogo">Não foi possível carregar os itens financeiros agora. Tente recarregar a página.</p>`;
    }
}

// 