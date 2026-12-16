import type { PostId, PostQA } from "@/lib/blog/types";

// Pontos principais (no início de cada guia) e perguntas frequentes (no fim,
// com dados estruturados FAQ).
const qa: Record<PostId, PostQA> = {
  "dissertation-length": {
    takeaways: [
      "Um TCC costuma ter 30 a 60 páginas, uma dissertação de mestrado 80 a 150 páginas e uma tese de doutorado 150 a 300 páginas ou mais.",
      "Uma página tem cerca de 275 palavras em espaço duplo, 410 em espaço 1,5 e 550 em espaço simples.",
      "Divisão comum: introdução 10%, referencial teórico 20–30%, metodologia 10–15%, resultados e discussão 15–20% cada, considerações finais 5–10%.",
      "Elementos pré-textuais, referências, apêndices e anexos geralmente não contam; vale o manual da sua instituição.",
    ],
    faqs: [
      {
        question: "Quantas páginas tem um TCC?",
        answer: "Geralmente de 30 a 60 páginas de texto, sem contar elementos pré-textuais e referências. Confira o regulamento do seu curso.",
      },
      {
        question: "Quantas páginas tem uma dissertação de mestrado?",
        answer: "Em média 80 a 150 páginas, ou cerca de 25.000 a 45.000 palavras, dependendo da área e do programa.",
      },
      {
        question: "Qual espaçamento a ABNT exige?",
        answer: "Espaçamento 1,5 no texto, fonte 12 e margens de 3 cm (esquerda e superior) e 2 cm (direita e inferior). Citações longas e notas usam espaçamento simples.",
      },
      {
        question: "As referências contam no número de páginas?",
        answer: "Normalmente não: referências, apêndices, anexos e elementos pré-textuais ficam de fora da contagem de texto.",
      },
    ],
  },
  "thesis-statement": {
    takeaways: [
      "A tese é o ponto de vista que o seu texto defende, expresso em uma ou duas frases no fim da introdução.",
      "Uma boa tese é discutível, específica e delimitada o suficiente para ser defendida no tamanho exigido.",
      "Formule em três passos: transforme o tema em pergunta, responda em uma frase e acrescente argumentos e limites.",
      "Revise a tese no final para que corresponda à argumentação que você realmente desenvolveu.",
    ],
    faqs: [
      {
        question: "Onde fica a tese na redação?",
        answer: "Normalmente no fim da introdução, depois da contextualização do tema.",
      },
      {
        question: "A tese pode ser uma pergunta?",
        answer: "Não. A pergunta apresenta o problema; a tese é a sua resposta a ele.",
      },
      {
        question: "Qual a diferença entre tese e argumento?",
        answer: "A tese é a ideia principal que você defende; os argumentos são as razões e provas que a sustentam nos parágrafos de desenvolvimento.",
      },
      {
        question: "Quantas linhas deve ter a tese?",
        answer: "Uma ou duas frases bastam. Em uma redação de 30 linhas, ela costuma ocupar de duas a três linhas.",
      },
    ],
  },
  "methodology-chapter": {
    takeaways: [
      "A metodologia explica o que você fez para responder à pergunta de pesquisa e por que essa abordagem era adequada.",
      "Inclui tipo de pesquisa, amostra, coleta e análise de dados, aspectos éticos e limitações.",
      "Cada escolha precisa ser justificada, de preferência com autores de metodologia.",
      "Costuma ocupar de 10 a 15% do trabalho e é escrita no passado.",
    ],
    faqs: [
      {
        question: "Qual o tamanho da metodologia?",
        answer: "Cerca de 10 a 15% do trabalho: de 4 a 6 páginas em um TCC de 40 páginas.",
      },
      {
        question: "Qual a diferença entre método e metodologia?",
        answer: "O método é a ferramenta concreta, como questionário ou entrevista; a metodologia é a abordagem geral e a justificativa dessas escolhas.",
      },
      {
        question: "Preciso de aprovação do comitê de ética?",
        answer: "No Brasil, pesquisas com seres humanos geralmente precisam ser submetidas a um comitê de ética pela Plataforma Brasil. Confirme com seu orientador.",
      },
      {
        question: "Onde coloco o questionário ou roteiro de entrevista?",
        answer: "Nos apêndices, com referência no capítulo de metodologia, que descreve como ele foi construído.",
      },
    ],
  },
  "data-analysis-method": {
    takeaways: [
      "Escolha o método de análise primeiro pela pergunta de pesquisa, depois pelos dados e o software por último.",
      "Perguntas de quantidade ou efeito pedem análise quantitativa; perguntas sobre experiências e significados, análise qualitativa.",
      "SPSS serve para começar em ciências sociais, R e Python para análises avançadas, Stata para economia e saúde, NVivo ou IRaMuTeQ para dados qualitativos.",
      "Verifique sempre os pressupostos de cada teste e interprete os resultados à luz da sua pergunta.",
    ],
    faqs: [
      {
        question: "SPSS ou R para o TCC?",
        answer: "O SPSS é mais fácil de aprender e comum em psicologia, educação e enfermagem. O R é gratuito e mais poderoso, mas exige programação. Use o do seu departamento.",
      },
      {
        question: "O que é a análise de conteúdo de Bardin?",
        answer: "Um método qualitativo muito usado no Brasil, que organiza o material em pré-análise, exploração e tratamento dos resultados, com categorias sistemáticas.",
      },
      {
        question: "Preciso do NVivo para analisar entrevistas?",
        answer: "Não. Ele ajuda quando há muitas entrevistas, mas poucas entrevistas podem ser codificadas com rigor no Word ou no Excel.",
      },
      {
        question: "Qual teste uso para comparar dois grupos?",
        answer: "O teste t se os dados forem aproximadamente normais; caso contrário, o teste de Mann-Whitney. Para três ou mais grupos, ANOVA ou Kruskal-Wallis.",
      },
    ],
  },
  "reviewer-response": {
    takeaways: [
      "Responda a cada comentário dos revisores ponto a ponto, copiando o comentário antes da resposta.",
      "Em cada mudança, diga o que mudou e onde, com página e linhas do manuscrito revisado.",
      "Você pode discordar de um revisor, mas com cordialidade e evidências.",
      "Mantenha um tom grato e objetivo: o editor também lê a sua carta.",
    ],
    faqs: [
      {
        question: "Qual o tamanho da carta de resposta aos revisores?",
        answer: "O necessário para responder com clareza a cada comentário: curta nos pontos menores e completa nas mudanças importantes.",
      },
      {
        question: "Posso recusar uma sugestão do revisor?",
        answer: "Sim, se justificar com literatura ou dados e, quando possível, acrescentar um esclarecimento ao manuscrito.",
      },
      {
        question: "Quanto tempo tenho para enviar a revisão?",
        answer: "Em geral de 30 a 90 dias para revisões maiores e menos para as menores. Peça prorrogação antes do prazo, se precisar.",
      },
      {
        question: "Revisões maiores significam que o artigo será aceito?",
        answer: "Não automaticamente, mas a revista tem interesse. Uma revisão cuidadosa e bem documentada aumenta muito as chances.",
      },
    ],
  },
  "research-problem": {
    takeaways: [
      "O problema de pesquisa é a lacuna ou contradição que o seu trabalho enfrenta; é mais específico que o tema.",
      "Você o encontra lendo revisões recentes e as sugestões de estudos futuros das pesquisas da sua área.",
      "Escreva o problema em um parágrafo: o que se sabe, o que falta e por que isso importa.",
      "Transforme-o em uma pergunta de pesquisa focada e viável, muitas vezes com como, por que ou de que forma.",
    ],
    faqs: [
      {
        question: "Qual a diferença entre tema e problema de pesquisa?",
        answer: "O tema é a área estudada; o problema é a questão precisa, ainda sem resposta, que o trabalho vai investigar.",
      },
      {
        question: "Como sei se minha pergunta é ampla demais?",
        answer: "Se você não conseguir respondê-la por completo no prazo e na extensão previstos. Delimite população, local ou período.",
      },
      {
        question: "Onde fica o problema de pesquisa no TCC?",
        answer: "Na introdução, depois da contextualização e antes dos objetivos e da justificativa.",
      },
      {
        question: "Qual a diferença entre problema e hipótese?",
        answer: "O problema é a pergunta; a hipótese é uma resposta provisória a ela, que a pesquisa vai testar.",
      },
    ],
  },
  "systematic-review": {
    takeaways: [
      "A revisão de literatura dá uma visão temática de um assunto; a revisão sistemática responde a uma pergunta precisa com todos os estudos relevantes.",
      "A revisão sistemática segue um protocolo com busca documentada em várias bases, critérios explícitos de inclusão e avaliação da qualidade.",
      "Os resultados costumam ser apresentados com um fluxograma PRISMA e, às vezes, combinados em uma metanálise.",
      "Para o referencial teórico do TCC basta uma revisão narrativa; a sistemática é usada quando a revisão é o próprio estudo.",
    ],
    faqs: [
      {
        question: "Revisão sistemática é um tipo de revisão de literatura?",
        answer: "Sim, é a forma mais rigorosa, com método definido previamente e reprodutível.",
      },
      {
        question: "O que é revisão integrativa?",
        answer: "Uma revisão que reúne estudos de diferentes desenhos, experimentais e não experimentais, muito usada na enfermagem no Brasil.",
      },
      {
        question: "O que é PRISMA?",
        answer: "Uma diretriz para relatar revisões sistemáticas. O fluxograma mostra quantos estudos foram encontrados, triados, excluídos e incluídos.",
      },
      {
        question: "Quanto tempo leva uma revisão sistemática?",
        answer: "Muitas vezes vários meses. Para um TCC ou dissertação, de 3 a 6 meses de trabalho é o mais realista.",
      },
    ],
  },
  "dissertation-structure": {
    takeaways: [
      "Pela ABNT, o trabalho acadêmico tem elementos pré-textuais, textuais (introdução, desenvolvimento e conclusão) e pós-textuais.",
      "O desenvolvimento costuma ter referencial teórico, metodologia, resultados e discussão.",
      "Proporções comuns: introdução 10%, referencial teórico 20–30%, metodologia 10–15%, resultados e discussão 15–20% cada, conclusão 5–10%.",
      "Escreva o resumo por último e siga sempre o manual da sua instituição.",
    ],
    faqs: [
      {
        question: "Quais são as partes de um TCC?",
        answer: "Elementos pré-textuais (capa, folha de rosto, resumo, sumário), textuais (introdução, desenvolvimento, conclusão) e pós-textuais (referências, apêndices, anexos).",
      },
      {
        question: "Qual a diferença entre apêndice e anexo?",
        answer: "O apêndice é material elaborado por você, como o questionário; o anexo é material de outros autores incluído para apoiar o texto.",
      },
      {
        question: "Por qual capítulo começo a escrever?",
        answer: "Muitos começam pelo referencial teórico e pela metodologia e deixam introdução, conclusão e resumo para o final.",
      },
      {
        question: "TCC e dissertação têm a mesma estrutura?",
        answer: "Em geral sim; mudam a extensão e a profundidade, não as partes.",
      },
    ],
  },
  "literature-review": {
    takeaways: [
      "A revisão de literatura mostra o que se sabe sobre um tema, como os estudos se relacionam e onde está a lacuna da sua pesquisa.",
      "Ela é feita em seis passos: delimitar, buscar com método, avaliar, identificar temas e lacunas, escolher uma estrutura e escrever de forma crítica.",
      "Organize por temas ou debates, não como uma lista de resumos.",
      "Em um TCC ou dissertação, costuma ocupar de 20 a 30% do total.",
    ],
    faqs: [
      {
        question: "Quantas fontes uma revisão de literatura precisa?",
        answer: "Muitas vezes 20 a 40 em um TCC, 40 a 80 em uma dissertação e mais em uma tese. Relevância importa mais que quantidade.",
      },
      {
        question: "Referencial teórico e revisão de literatura são a mesma coisa?",
        answer: "Estão ligados: a revisão resume as pesquisas anteriores e o referencial apresenta as teorias que guiam o estudo. Muitos trabalhos os reúnem em um capítulo.",
      },
      {
        question: "Como estruturar uma revisão de literatura?",
        answer: "Quase sempre por temas, às vezes de forma cronológica ou metodológica. Cada seção compara estudos e termina com o que ainda falta saber.",
      },
      {
        question: "Posso dar minha opinião na revisão?",
        answer: "Você faz uma avaliação crítica baseada em evidências: quais estudos são mais sólidos, onde divergem e o que falta, não uma opinião pessoal.",
      },
    ],
  },
  "citation-styles": {
    takeaways: [
      "No Brasil, a ABNT (NBR 6023 para referências e NBR 10520 para citações) é a norma padrão na maioria das instituições.",
      "APA é comum em psicologia e em artigos internacionais; Vancouver na área da saúde; Harvard em algumas escolas de negócios.",
      "Siga a norma indicada pelo seu curso ou revista e use-a de forma consistente.",
      "Gerenciadores como Zotero, Mendeley ou EndNote economizam tempo e evitam erros.",
    ],
    faqs: [
      {
        question: "Qual norma de citação usar no TCC?",
        answer: "Na maioria das instituições brasileiras, a ABNT. Algumas áreas, como psicologia e saúde, adotam APA ou Vancouver; confira o manual do seu curso.",
      },
      {
        question: "Qual a diferença entre citação direta e indireta?",
        answer: "A direta copia o texto do autor entre aspas, com página; a indireta reescreve a ideia com suas palavras, também com a fonte indicada.",
      },
      {
        question: "Qual a diferença entre ABNT e APA?",
        answer: "Ambas usam autor e ano no texto, mas diferem na formatação das referências: a ABNT escreve o sobrenome em maiúsculas, a APA não.",
      },
      {
        question: "Preciso citar uma ideia parafraseada?",
        answer: "Sim. Toda ideia, dado ou resultado tirado de uma fonte deve ser citado, mesmo reescrito com suas palavras.",
      },
    ],
  },
  "research-proposal": {
    takeaways: [
      "Um projeto de pesquisa mostra que o seu trabalho é relevante, original, viável e bem planejado.",
      "Inclui em geral tema, problema, objetivos, justificativa, referencial teórico, metodologia, cronograma e referências.",
      "Um projeto de TCC costuma ter de 5 a 15 páginas; um projeto para seleção de mestrado ou doutorado, de 10 a 20 páginas.",
      "Seja concreto na metodologia e no cronograma: planos vagos são a principal causa de reprovação.",
    ],
    faqs: [
      {
        question: "Quantas páginas tem um projeto de pesquisa?",
        answer: "Geralmente de 5 a 15 páginas para um TCC e de 10 a 20 para seleção de pós-graduação. Respeite o limite do edital.",
      },
      {
        question: "Qual a parte mais importante do projeto?",
        answer: "O problema de pesquisa e a metodologia: a banca quer ver uma pergunta clara e um caminho realista para respondê-la.",
      },
      {
        question: "Posso mudar o tema depois de aprovar o projeto?",
        answer: "Ajustes são normais. Para mudanças grandes, converse com o orientador e explique-as na metodologia.",
      },
      {
        question: "O projeto precisa de referências?",
        answer: "Sim, na norma do curso, geralmente ABNT, citando os estudos que mostram a lacuna e apoiam o método.",
      },
    ],
  },
  "essay-introduction": {
    takeaways: [
      "A introdução apresenta o tema, contextualiza o assunto e termina com a tese ou o objetivo do texto.",
      "Em uma redação de até 30 linhas, ocupa de 5 a 7 linhas; em um ensaio acadêmico, cerca de 10% do texto.",
      "Uma boa abertura usa um dado, um fato ou uma referência relacionada diretamente ao tema.",
      "Muitos redatores escrevem a versão final da introdução depois do desenvolvimento.",
    ],
    faqs: [
      {
        question: "Quantas linhas deve ter a introdução da redação?",
        answer: "Em uma redação de 30 linhas, de 5 a 7 linhas. Em ensaios acadêmicos, cerca de 10% do total.",
      },
      {
        question: "Como começar a introdução?",
        answer: "Com um dado, uma citação, um fato histórico ou uma alusão relacionada ao tema. Evite generalizações como \"desde os primórdios\".",
      },
      {
        question: "A tese precisa estar na introdução?",
        answer: "Sim. Na redação dissertativo-argumentativa, a tese deve aparecer na introdução para orientar o desenvolvimento.",
      },
      {
        question: "Posso escrever em primeira pessoa?",
        answer: "Na redação e na maioria dos ensaios acadêmicos, prefira a terceira pessoa ou a primeira do plural.",
      },
    ],
  },
};

export default qa;
