import {locais} from "../dados/locais.mjs";

const CHAVE_ULTIMA_VISITA = "camara_ultima_visita_ms";
const MS_POR_DIA = 1000 * 60 * 60 * 24;

const lugares = document.getElementById('lista-itens')

const modal = document.getElementById('meu-modal')
const tituloModal = document.getElementById('titulo-modal')
const fecharModal = document.getElementById('fechar-modal')
const historiModal = document.getElementById('historia-modal')


function exibirMensagemVisita() {
    const elementoMensagem = document.querySelector("#mensagem-visita");
    if (!elementoMensagem) return;

    const agora = Date.now();
    const ultimaVisitaRaw = localStorage.getItem(CHAVE_ULTIMA_VISITA);

    if (ultimaVisitaRaw === null) {
        elementoMensagem.textContent = "Bem-vindo! Entre em contato conosco caso tenha alguma dúvida.";
    } else {
        const ultimaVisita = Number(ultimaVisitaRaw);
        const diferencaMs = Math.max(0, agora - ultimaVisita);

        if (diferencaMs < MS_POR_DIA) {
            elementoMensagem.textContent = "Já voltou? Que legal!";
        } else {
            const dias = Math.floor(diferencaMs / MS_POR_DIA);
            const unidade = dias === 1 ? "dia" : "dias";
            elementoMensagem.textContent = `Seu último acesso foi há ${dias} ${unidade}.`;
        }
    }

    localStorage.setItem(CHAVE_ULTIMA_VISITA, String(agora));
}

function exibirItens(locais) {
    locais.forEach(x => {
        const painel = document.createElement('div')

        const figura = document.createElement('figure')
        const foto = document.createElement('img')
        foto.src = `${x.imagem}`
        foto.alt = x.nome
        foto.loading = "lazy"
        figura.appendChild(foto)
        painel.appendChild(figura)

        const titulo = document.createElement('h2')
        titulo.innerText = x.nome
        painel.appendChild(titulo)

        const endereco = document.createElement('endereco')
        endereco.innerText = x.endereco
        painel.appendChild(endereco)

        const descricao = document.createElement('p')
        descricao.innerText = x.descricao
        painel.appendChild(descricao)

        const botao = document.createElement('button')
        botao.type = 'button'
        botao.className = 'btn-saiba-mais'
        botao.textContent = 'Saiba mais'
        botao.addEventListener('click', () => {
            tituloModal.textContent = x.nome
            historiModal.textContent = x.historia
            modal.showModal()
        })
        painel.appendChild(botao)

        lugares.appendChild(painel)

    });
}

fecharModal.addEventListener('click', () => modal.close())

exibirMensagemVisita();
exibirItens(locais);