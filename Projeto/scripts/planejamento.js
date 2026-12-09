import {
    atualizarRodape,
    configurarMenuHamburguer,
    formatarMoedaBRL,
    escaparHTML
} from "./comum.js";

const CHAVE_LANCAMENTOS = "financas_inteligentes_lancamentos";

document.addEventListener("DOMContentLoaded", () => {
    atualizarRodape();
    configurarMenuHamburguer();
    configurarSimuladorOrcamento();
});

function configurarSimuladorOrcamento() {
    const form = document.querySelector("#form-lancamento");
    const selectTipo = document.querySelector("#tipo-lancamento");
    const inputDescricao = document.querySelector("#descricao-lancamento");
    const inputValor = document.querySelector("#valor-lancamento");
    const btnExemplo = document.querySelector("#btn-exemplo-simulador");
    const btnLimpar = document.querySelector("#btn-limpar-simulador");
    const caixaErro = document.querySelector("#erro-simulador");

    const listaTbody = document.querySelector("#lista-lancamentos");
    const spanReceitas = document.querySelector("#total-receitas");
    const spanDespesas = document.querySelector("#total-despesas");
    const spanSaldo = document.querySelector("#valor-saldo");
    const spanPercentual = document.querySelector("#percentual-comprometido");
    const cardSaldo = document.querySelector("#card-saldo");
    const pMensagem = document.querySelector("#mensagem-simulador");

    if (!form || !listaTbody || !spanReceitas || !spanDespesas || !spanSaldo) {
        return;
    }

    let lancamentos = carregarLancamentos();

    function carregarLancamentos() {
        try {
            const salvo = localStorage.getItem(CHAVE_LANCAMENTOS);
            const dados = salvo ? JSON.parse(salvo) : [];
            return Array.isArray(dados) ? dados : [];
        } catch {
            return [];
        }
    }

    function salvarLancamentos() {
        try {
            localStorage.setItem(CHAVE_LANCAMENTOS, JSON.stringify(lancamentos));
        } catch {
            // Ignora falha de storage
        }
    }

    function mostrarErro(texto) {
        if (!caixaErro) return;
        caixaErro.hidden = !texto;
        caixaErro.textContent = texto || "";
    }

    function renderizar() {
        listaTbody.innerHTML = "";

        if (lancamentos.length === 0) {
            listaTbody.innerHTML = `
                <tr>
                    <td colspan="4" class="lista-vazia">Nenhum item adicionado ainda. Use o formulário acima para começar.</td>
                </tr>
            `;
        } else {
            lancamentos.forEach((item) => {
                const tr = document.createElement("tr");
                const descricaoSegura = escaparHTML(item.descricao);
                tr.innerHTML = `
                    <td>${descricaoSegura}</td>
                    <td><span class="tag-tipo ${item.tipo === "receita" ? "tag-receita" : "tag-despesa"}">${item.tipo === "receita" ? "Receita" : "Despesa"}</span></td>
                    <td>${formatarMoedaBRL(item.valor)}</td>
                    <td><button type="button" class="btn-remover" aria-label="Remover ${descricaoSegura}">Remover</button></td>
                `;

                tr.querySelector(".btn-remover").addEventListener("click", () => {
                    lancamentos = lancamentos.filter((l) => l.id !== item.id);
                    salvarLancamentos();
                    renderizar();
                });

                listaTbody.appendChild(tr);
            });
        }

        const totalReceitas = lancamentos
            .filter((item) => item.tipo === "receita")
            .reduce((soma, item) => soma + item.valor, 0);

        const totalDespesas = lancamentos
            .filter((item) => item.tipo === "despesa")
            .reduce((soma, item) => soma + item.valor, 0);

        const saldo = totalReceitas - totalDespesas;
        const percentual = totalReceitas > 0 ? (totalDespesas / totalReceitas) * 100 : 0;

        spanReceitas.textContent = formatarMoedaBRL(totalReceitas);
        spanDespesas.textContent = formatarMoedaBRL(totalDespesas);
        spanSaldo.textContent = formatarMoedaBRL(saldo);
        if (spanPercentual) {
            spanPercentual.textContent = `${percentual.toFixed(1).replace(".", ",")}%`;
        }

        if (cardSaldo) {
            cardSaldo.classList.remove("saldo-positivo", "saldo-negativo");
            if (saldo > 0) cardSaldo.classList.add("saldo-positivo");
            else if (saldo < 0) cardSaldo.classList.add("saldo-negativo");
        }

        if (pMensagem) {
            if (lancamentos.length === 0) {
                pMensagem.textContent = "Adicione uma receita e suas despesas para visualizar seu saldo.";
            } else if (saldo > 0) {
                pMensagem.textContent = `Excelente! Você tem ${formatarMoedaBRL(saldo)} disponíveis para reserva ou metas.`;
            } else if (saldo < 0) {
                pMensagem.textContent = `Atenção: suas despesas passam das receitas em ${formatarMoedaBRL(Math.abs(saldo))}. Revise onde cortar gastos.`;
            } else {
                pMensagem.textContent = "Orçamento empatado (saldo R$ 0,00). Tente separar uma margem para imprevistos.";
            }
        }
    }

    form.addEventListener("submit", (event) => {
        event.preventDefault();
        mostrarErro("");

        const tipo = selectTipo.value === "receita" ? "receita" : "despesa";
        const descricao = inputDescricao.value.trim();
        const valorTexto = inputValor.value.trim();
        const valor = valorTexto === "" ? Number.NaN : Number(valorTexto);

        if (!descricao) {
            mostrarErro("Informe em que o dinheiro entrou ou foi gasto (ex.: Salário, Mercado).");
            inputDescricao.focus();
            return;
        }

        if (!Number.isFinite(valor) || valor <= 0) {
            mostrarErro("Digite um valor numérico válido maior que zero.");
            inputValor.focus();
            return;
        }

        lancamentos.push({
            id: `${Date.now()}-${Math.random().toString(16).slice(2, 7)}`,
            tipo,
            descricao,
            valor
        });

        salvarLancamentos();
        renderizar();
        inputDescricao.value = "";
        inputValor.value = "";
        inputDescricao.focus();
    });

    if (btnExemplo) {
        btnExemplo.addEventListener("click", () => {
            mostrarErro("");
            lancamentos = [
                { id: "ex-1", tipo: "receita", descricao: "Salário mensal", valor: 3000 },
                { id: "ex-2", tipo: "despesa", descricao: "Moradia", valor: 900 },
                { id: "ex-3", tipo: "despesa", descricao: "Alimentação", valor: 600 },
                { id: "ex-4", tipo: "despesa", descricao: "Transporte", valor: 300 }
            ];
            salvarLancamentos();
            renderizar();
        });
    }

    if (btnLimpar) {
        btnLimpar.addEventListener("click", () => {
            mostrarErro("");
            lancamentos = [];
            salvarLancamentos();
            renderizar();
        });
    }

    renderizar();
}