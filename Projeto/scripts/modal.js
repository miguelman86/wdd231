export function criarControladorModal() {
    const dialogo = document.getElementById("modal-detalhe-item");
    const tituloEl = document.getElementById("modal-titulo");
    const categoriaEl = document.getElementById("modal-categoria");
    const tipoEl = document.getElementById("modal-tipo");
    const valorEl = document.getElementById("modal-valor");
    const prioridadeEl = document.getElementById("modal-prioridade");
    const dicaEl = document.getElementById("modal-dica");
    const btnFechar = document.getElementById("btn-fechar-modal");

    if (!dialogo || !tituloEl) {
        return { abrir: () => { }, fechar: () => { } };
    }

    function fechar() {
        if (dialogo.open) {
            dialogo.close();
        }
    }

    if (btnFechar) {
        btnFechar.addEventListener("click", fechar);
    }

    dialogo.addEventListener("click", (evento) => {
        if (evento.target === dialogo) {
            fechar();
        }
    });

    dialogo.addEventListener("keydown", (evento) => {
        if (evento.key === "Escape") {
            fechar();
        }
    });

    function abrir(item, formatarMoeda) {
        tituloEl.textContent = item.nome;
        if (categoriaEl) categoriaEl.textContent = item.categoria;
        if (tipoEl) tipoEl.textContent = item.tipo;
        if (valorEl) valorEl.textContent = formatarMoeda(item.valorReferencia);
        if (prioridadeEl) prioridadeEl.textContent = item.prioridade;
        if (dicaEl) dicaEl.textContent = item.dica;

        if (typeof dialogo.showModal === "function") {
            dialogo.showModal();
        } else {
            dialogo.setAttribute("open", "");
        }
    }

    return { abrir, fechar };
}