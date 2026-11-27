const caixaPrincipal = document.querySelector(".caixa-principal");
const caixaPerguntas = document.querySelector(".caixa-perguntas");
const caixaAlternativas = document.querySelector(".caixa-alternativas");
const caixaResultado = document.querySelector(".caixa-resultado");
const textoResultado = document.querySelector(".texto-resultado");

const perguntas = [
  {
    enunciado:
      "O professor passou uma lista de exercícios de Matemática ou Ciências com um assunto que você ainda não entendeu bem. Como você usa a Inteligência Artificial nessa situação?",
    alternativas: [
      {
        texto: "Peço para a IA explicar o passo a passo da matéria com exemplos simples antes de eu tentar resolver.",
        afirmacao: "Você usa a IA como uma tutora particular para tirar dúvidas e realmente aprender o conteúdo."
      },
      {
        texto: "Copio as questões no chat e apenas transcrevo as respostas prontas para o caderno.",
        afirmacao: "Às vezes busca o caminho mais rápido, mas corre o risco de não fixar o aprendizado na hora da prova."
      }
    ]
  },
  {
    enunciado:
      "Durante uma pesquisa de História na escola, a IA gera um texto completo sobre um acontecimento, mas você percebe algumas datas estranhas. Qual é a sua atitude?",
    alternativas: [
      {
        texto: "Confiro as informações em livros didáticos ou sites confiáveis, pois sei que a IA pode cometer erros.",
        afirmacao: "Tem senso crítico e sabe que verificar fontes é essencial para não cair em informações falsas."
      },
      {
        texto: "Confio totalmente no texto gerado, já que a Inteligência Artificial sabe tudo da internet.",
        afirmacao: "Acredita muito na precisão das máquinas, o que mostra a importância de lembrar que IAs também erram."
      }
    ]
  },
  {
    enunciado:
      "A escola propôs um concurso de redação ou criação artística. Como você enxerga o papel da IA nesse momento?",
    alternativas: [
      {
        texto: "Uso a IA apenas para ter ideias iniciais, mas escrevo o texto com minhas próprias palavras e criatividade.",
        afirmacao: "Valoriza a autoria e entende que a tecnologia deve apoiar, e não substituir, a sua criatividade."
      },
      {
        texto: "Deixo a IA escrever a redação inteira e entrego como se fosse minha.",
        afirmacao: "Delega a criação totalmente à máquina, deixando de desenvolver sua própria voz e escrita."
      }
    ]
  },
  {
    enunciado:
      "Na aula de Tecnologia, a turma debate se o uso de IA na escola deveria ser proibido ou ensinado. Qual é a sua opinião?",
    alternativas: [
      {
        texto: "Deve ser ensinado com regras claras, preparando os estudantes para usar a ferramenta com ética.",
        afirmacao: "Enxerga a educação digital como o melhor caminho para preparar os jovens para o futuro."
      },
      {
        texto: "Deveria ser livre para qualquer uso, sem precisar de orientação dos professores.",
        afirmacao: "Defende a liberdade total no uso das ferramentas, mesmo sem limites definidos no ambiente escolar."
      }
    ]
  },
  {
    enunciado:
      "Um colega do seu grupo quer colocar dados pessoais (como nome completo, endereço e telefone da turma) em um site gratuito de IA para montar um formulário. O que você faz?",
    alternativas: [
      {
        texto: "Alerto o grupo sobre privacidade e segurança digital, evitando expor dados pessoais na plataforma.",
        afirmacao: "Demonstra responsabilidade digital e preocupação com a proteção de dados seus e dos colegas."
      },
      {
        texto: "Acho que não tem problema nenhum, pois esses dados ficam escondidos no sistema.",
        afirmacao: "Ainda está descobrindo os cuidados necessários com privacidade e segurança de dados na internet."
      }
    ]
  }
];

let atual = 0;
let perguntaAtual;
let historiaFinal = "";

function mostraPergunta() {
    if (atual >= perguntas.length) {
        mostraResultado();
        return;
    }
    perguntaAtual = perguntas[atual];
    caixaPerguntas.textContent = perguntaAtual.enunciado;
    caixaAlternativas.textContent = "";
    mostraAlternativas();
}

function mostraAlternativas() {
    for (const alternativa of perguntaAtual.alternativas) {
        const botaoAlternativas = document.createElement("button");
        botaoAlternativas.textContent = alternativa.texto;
        botaoAlternativas.addEventListener("click", () => respostaSelecionada(alternativa));
        caixaAlternativas.appendChild(botaoAlternativas);
    }
}

function respostaSelecionada(opcaoSelecionada) {
    const afirmacoes = opcaoSelecionada.afirmacao;
    historiaFinal += afirmacoes + " ";
    atual++;
    mostraPergunta();
}

function mostraResultado() {
    caixaPerguntas.textContent = "Sua reflexão sobre IA na escola...";
    textoResultado.innerHTML = historiaFinal;
    caixaAlternativas.innerHTML = "";
}

mostraPergunta();