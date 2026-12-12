const URL_DADOS = "dados/itens-financeiros.json";

export async function buscarItensFinanceiros() {
    try {
        const resposta = await fetch(URL_DADOS);
        if (!resposta.ok) {
            throw new Error(`Erro HTTP ${resposta.status} ao carregar os itens.`);
        }
        const dados = await resposta.json();
        return Array.isArray(dados) ? dados : [];
    } catch (erro) {
        console.error("Falha na busca de dados financeiros:", erro);
        throw erro;
    }
}

export function filtrarItensPorCategoria(itens, categoria) {
    if (!categoria || categoria === "Todos") {
        return itens;
    }
    return itens.filter((item) => item.categoria === categoria);
}

export function somarValoresReferencia(itens) {
    return itens.reduce((total, item) => total + Number(item.valorReferencia || 0), 0);
}

export function mapearResumoItens(itens) {
    return itens.map((item) => ({
        ...item,
        tituloFormatado: `${item.nome} (${item.tipo})`
    }));
} 