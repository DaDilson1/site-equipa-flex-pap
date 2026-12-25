/* ============================================================
   Equipa Flex — JavaScript do site

   EDITAR AQUI:
   - TEMAS: os 4 cartões grandes com imagem
   - CAPITULOS: título, página, imagem e resumo de cada capítulo

   Ao clicar num cartão, abre a janela popup com a imagem
   em cima e o texto por baixo.
   ============================================================ */

const TEMAS = [
  {
    titulo: "Trabalhar bem, em qualquer lugar",
    imagem: "imagens/capa.webp",
    alt: "Equipa híbrida ligada entre escritório e casa",
    resumo: "O manual mostra como organizar o trabalho remoto e híbrido sem perder qualidade, ligação nem equilíbrio.",
    texto: "A ideia central é simples: mudar o local não chega. É preciso mudar regras, comunicação, liderança e avaliação. Quando isso é bem feito, as pessoas ganham flexibilidade e a empresa mantém resultados.",
    topicos: ["Regras claras", "Objetivos escritos", "Confiança com responsabilidade"],
    flex: "Na Equipa Flex: 24 trabalhadores elegíveis, 18 em regime híbrido e 6 em regime remoto."
  },
  {
    titulo: "As bases: modelos, dados e lei",
    imagem: "imagens/bases.webp",
    alt: "Trabalho em casa ligado ao escritório, com gráficos e documentos",
    resumo: "Primeiro percebe-se o que é o teletrabalho, o que dizem os números e o que a lei exige.",
    texto: "O híbrido é teletrabalho em alternância e precisa de acordo escrito. Os dados mostram que o modelo já é comum, mas os resultados dependem das condições. A lei protege direitos, despesas, privacidade, saúde e descanso.",
    topicos: ["Quatro modelos de trabalho", "Dados de Portugal e da Europa", "Código do Trabalho, arts. 165.º a 171.º"],
    flex: "Antes de começar, a empresa confirma acordos, local, horário, equipamentos e despesas."
  },
  {
    titulo: "Pessoas: tempo, comunicação e saúde",
    imagem: "imagens/pessoas.webp",
    alt: "Posto de trabalho ergonómico e pausa para bem-estar",
    resumo: "Autonomia só funciona com organização, comunicação clara e proteção da saúde.",
    texto: "Trabalhar à distância pede prioridades, mensagens completas, reuniões com propósito, ferramentas seguras e um posto ergonómico. Também pede limites: fora do horário, o descanso deve ser respeitado.",
    topicos: ["Organização do tempo", "Reuniões e mensagens claras", "Ergonomia e desconexão"],
    flex: "Cada pessoa tem prioridades semanais e a chefia acompanha obstáculos, não presença online."
  },
  {
    titulo: "Organização: cultura, liderança e plano",
    imagem: "imagens/organizacao.webp",
    alt: "Reunião híbrida com plano de implementação",
    resumo: "A cultura não se mantém sozinha: precisa de liderança, contacto deliberado e avaliação.",
    texto: "O manual propõe preparar, testar com um piloto e só depois alargar. Assim, a empresa corrige problemas cedo e decide com indicadores, não com impressões.",
    topicos: ["Liderar sem vigiar", "Cultura e integração", "Plano de 90 dias"],
    flex: "Piloto de 11 de janeiro a 10 de abril de 2027, com metas e revisão no fim."
  },
  {
    titulo: "Futuro: colaborar e melhorar",
    imagem: "imagens/futuro.webp",
    alt: "Equipa a colaborar e a atender clientes entre casa e escritório",
    resumo: "No fim, o manual olha para colaboração, atendimento, perguntas frequentes e visão de gestão.",
    texto: "A conclusão é equilibrada: o híbrido bem organizado pode melhorar satisfação e permanência; mal organizado cria isolamento e injustiça. Por isso, o manual deve ser revisto todos os anos.",
    topicos: ["Colaboração entre equipas", "Atendimento ao público", "Visão da proprietária"],
    flex: "A Equipa Flex avalia prazos, qualidade, clientes, bem-estar e custos antes de decidir o ciclo seguinte."
  }
];

const IMAGENS = {
  bases: "imagens/bases.webp",
  pessoas: "imagens/pessoas.webp",
  organizacao: "imagens/organizacao.webp",
  processos: "imagens/organizacao.webp",
  aprofundar: "imagens/futuro.webp",
  fecho: "imagens/futuro.webp"
};

const PARTES = {
  bases: "Bases",
  pessoas: "Pessoas",
  organizacao: "Organização",
  processos: "Processos",
  aprofundar: "Aprofundar",
  fecho: "Fecho"
};

/* Cada capítulo: n = número, parte, pagina, titulo, resumo curto,
   texto da janela popup, topicos e aplicação na Equipa Flex. */
const CAPITULOS = [
  {n:1,parte:"bases",pagina:6,titulo:"Conceitos e modelos de organização do trabalho",resumo:"Teletrabalho não é só trabalhar em casa.",texto:"Define teletrabalho, explica o regime híbrido e apresenta quatro modelos: presencial, remoto, híbrido fixo e híbrido flexível.",topicos:["Local do acordo","Quatro modelos","Mitos frequentes"],flex:"Escolher o modelo conforme as tarefas de cada função."},
  {n:2,parte:"bases",pagina:11,titulo:"O que dizem os dados",resumo:"Um em cada cinco trabalhadores já trabalhou a partir de casa.",texto:"Resume dados portugueses e europeus e estudos sobre satisfação, desempenho e saúde, sempre com os limites de cada fonte.",topicos:["20,3% em Portugal","44,4% em híbrido regular","O que os números não mostram"],flex:"Comparar dados externos com indicadores internos antes e depois do piloto."},
  {n:3,parte:"bases",pagina:13,titulo:"Enquadramento legal em Portugal",resumo:"A lei do teletrabalho, artigo a artigo.",texto:"Explica acordo escrito, direitos especiais, duração, equipamentos, despesas, privacidade, saúde, desconexão e fiscalização.",topicos:["Arts. 165.º a 171.º","Desconexão: art. 199.º-A","Despesas compensadas"],flex:"Confirmar acordo, local, horário, meios e despesas antes de autorizar."},
  {n:4,parte:"pessoas",pagina:19,titulo:"Competências para trabalhar à distância",resumo:"Autonomia e comunicação escrita treinam-se.",texto:"Mostra as competências de trabalhadores e chefias: organização, literacia digital, mensagens completas e responsabilidade.",topicos:["Autonomia","Comunicação escrita","Formação"],flex:"Formação curta antes do arranque e formação extra para chefias."},
  {n:5,parte:"pessoas",pagina:23,titulo:"Organização do tempo e produtividade",resumo:"Proteger a fronteira do dia de trabalho.",texto:"Propõe prioridades, blocos de concentração, pausas e avaliação por resultados, não por horas online.",topicos:["Três prioridades","Concentração","Resultados"],flex:"Prioridades semanais acordadas com a chefia."},
  {n:6,parte:"pessoas",pagina:26,titulo:"Comunicação em equipas remotas",resumo:"Decisões importantes ficam escritas.",texto:"Define canais para cada assunto, reuniões úteis, reuniões híbridas em igualdade e feedback claro.",topicos:["Canal certo","Reuniões com agenda","Decisões registadas"],flex:"Urgências no canal acordado e decisões sempre com histórico."},
  {n:7,parte:"pessoas",pagina:29,titulo:"Ferramentas digitais e utilização segura",resumo:"Só ferramentas aprovadas e bem protegidas.",texto:"Organiza ferramentas por função e explica segurança, fraudes, incidentes e proteção de dados pessoais.",topicos:["Ferramentas aprovadas","Autenticação multifator","Incidentes e RGPD"],flex:"Informática prepara o conjunto autorizado e apoia os trabalhadores."},
  {n:8,parte:"pessoas",pagina:34,titulo:"Bem-estar, saúde e risco psicossocial",resumo:"O efeito na saúde depende das condições.",texto:"Trata ergonomia, isolamento, sobrecarga, sinais de alerta e direito à desconexão.",topicos:["Posto ergonómico","Isolamento","Descanso protegido"],flex:"Verificação ergonómica e atenção à carga e ao isolamento."},
  {n:9,parte:"organizacao",pagina:39,titulo:"Cultura organizacional à distância",resumo:"O que não está escrito deixa de circular.",texto:"Explica como manter cultura, aprendizagem, coesão e integração de novos colegas sem convivência diária.",topicos:["Conhecimento partilhado","Integração","Equidade"],flex:"Partilhar objetivos, critérios e resultados com toda a equipa."},
  {n:10,parte:"organizacao",pagina:42,titulo:"Liderança em equipas distribuídas",resumo:"Acompanhar sem controlar.",texto:"Mostra como definir objetivos, fazer reuniões individuais e remover obstáculos em vez de vigiar presença.",topicos:["Objetivos mensuráveis","Reuniões individuais","Confiança"],flex:"Avaliar entregas e obstáculos, não localização."},
  {n:11,parte:"organizacao",pagina:45,titulo:"Políticas internas e adaptação das regras",resumo:"Regras antigas precisam de revisão.",texto:"Atualiza elegibilidade, privacidade, controlo, equipamentos, despesas, incidentes e alterações ao regime.",topicos:["Critérios objetivos","Privacidade","Revisão periódica"],flex:"Política interna clara, comunicada e revista quando necessário."},
  {n:12,parte:"processos",pagina:49,titulo:"Implementação em 90 dias",resumo:"Preparar, pilotar e consolidar.",texto:"Junta tudo num plano de três fases, com piloto, responsáveis, prazos e critérios para alargar.",topicos:["Dias 1–30: preparar","Dias 31–60: pilotar","Dias 61–90: consolidar"],flex:"Piloto com grupo reduzido antes de alargar a todos."},
  {n:13,parte:"processos",pagina:53,titulo:"Estudo de caso: a OutSystems",resumo:"Um caso real português, só com fontes públicas.",texto:"Analisa uma empresa tecnológica distribuída e separa o que se sabe do que não se pode concluir.",topicos:["Caso real","Fontes públicas","Limites"],flex:"Adaptar princípios à dimensão da Equipa Flex, sem copiar."},
  {n:14,parte:"processos",pagina:55,titulo:"Erros comuns e como os evitar",resumo:"Falhas frequentes e soluções concretas.",texto:"Lista erros de formalização, critérios, reuniões, informação desigual e confiança, com formas de os evitar.",topicos:["Acordos incompletos","Decisões sem critérios","Silêncio não é ausência"],flex:"Respeitar tempos de resposta e períodos de concentração."},
  {n:15,parte:"aprofundar",pagina:57,titulo:"Vantagens e desvantagens: análise comparada",resumo:"Benefícios e riscos lado a lado.",texto:"Compara desempenho, satisfação, saúde, relações e custos, separando evidência forte de temas em debate.",topicos:["Vantagens","Riscos","Temas em discussão"],flex:"Comparar vantagens e riscos função a função."},
  {n:16,parte:"aprofundar",pagina:62,titulo:"Colaboração entre equipas distribuídas",resumo:"Evitar a erosão lenta da informação.",texto:"Propõe registos partilhados, dependências claras, sessões conjuntas e documentação do conhecimento.",topicos:["Decisões registadas","Dependências","Ajuda entre equipas"],flex:"Registo partilhado de decisões, responsáveis e prazos."},
  {n:17,parte:"aprofundar",pagina:65,titulo:"Boas práticas de gestão à distância",resumo:"Guia rápido do que funciona.",texto:"Reúne práticas antes, durante e depois da implementação, com ligação aos capítulos de cada tema.",topicos:["Antes","Durante","Avaliar"],flex:"Objetivos claros, reuniões curtas e avaliação periódica."},
  {n:18,parte:"aprofundar",pagina:68,titulo:"Registo de tempos de trabalho e assiduidade",resumo:"Registar o tempo sem vigiar a pessoa.",texto:"Explica a obrigação legal de registo, a conservação por cinco anos e os limites de uso dos dados.",topicos:["Art. 202.º","Cinco anos de conservação","Privacidade"],flex:"Registo simples de início, pausas relevantes e fim."},
  {n:19,parte:"aprofundar",pagina:70,titulo:"Teletrabalho na Administração Pública",resumo:"Regime geral com adaptações ao setor público.",texto:"Compara base legal, adesão, equipamentos, despesas, saúde e fiscalização na Administração Pública.",topicos:["LTFP arts. 68.º e 69.º","Adesão por regulamento","Fiscalização"],flex:"Confirmar regras específicas quando há serviços a entidades públicas."},
  {n:20,parte:"aprofundar",pagina:71,titulo:"Medicina do trabalho e vigilância da saúde",resumo:"Avaliar o posto sem invadir a vida privada.",texto:"Liga exames de saúde, ergonomia, acesso ao local remoto e confidencialidade dos dados de saúde.",topicos:["Exames anuais","Ergonomia","Confidencialidade"],flex:"Articular com serviços de saúde e segurança competentes."},
  {n:21,parte:"aprofundar",pagina:74,titulo:"Contratação coletiva e negociação do regime",resumo:"O teletrabalho também se negoceia coletivamente.",texto:"Explica instrumentos coletivos, matérias negociáveis e a regra de só afastar a lei em sentido mais favorável.",topicos:["Convenções coletivas","Consulta","Matérias negociáveis"],flex:"Verificar instrumentos coletivos antes de formalizar a política."},
  {n:22,parte:"aprofundar",pagina:77,titulo:"Teletrabalho em funções de atendimento ao público",resumo:"Separar presença física de atendimento digital.",texto:"Analisa tarefas e horários para criar escalas híbridas com cobertura e histórico do cliente protegido.",topicos:["Tarefas e canais","Escalas","Histórico do cliente"],flex:"Alternar canais digitais com presença quando o equipamento exige."},
  {n:23,parte:"fecho",pagina:81,titulo:"Perguntas frequentes",resumo:"Dúvidas reais, respostas curtas.",texto:"Responde a perguntas sobre dias, recusas, despesas, equipamento, outro país, vigilância e descanso.",topicos:["Direitos","Despesas","Desconexão"],flex:"Usar nas sessões de esclarecimento com os trabalhadores."},
  {n:24,parte:"fecho",pagina:83,titulo:"Conclusão",resumo:"O sucesso depende de decisões, não só de tecnologia.",texto:"Conclui que regras escritas, objetivos claros, comunicação explícita, contacto deliberado e descanso são o essencial.",topicos:["Equilíbrio","Sem atalhos","Revisão anual"],flex:"Comparar resultados do primeiro ciclo e decidir o seguinte."},
  {n:25,parte:"fecho",pagina:84,titulo:"A minha visão enquanto proprietária da Equipa Flex",resumo:"Confiança, responsabilidade, igualdade e qualidade.",texto:"Capítulo pessoal de gestão: modelo remoto e híbrido com números, orçamento, dificuldades previstas e plano para doze meses.",topicos:["Modelo com números","Orçamento ilustrativo","Plano de 12 meses"],flex:"Dirigir por prioridades e indicadores, nunca por presença online."}
];

const popup = document.getElementById("popup");
const popupImagem = document.getElementById("popupImagem");
const popupMeta = document.getElementById("popupMeta");
const popupTitulo = document.getElementById("popupTitulo");
const popupTexto = document.getElementById("popupTexto");
const popupTopicos = document.getElementById("popupTopicos");
const popupFlex = document.getElementById("popupFlex");

function abrirPopup({ imagem, alt, meta, titulo, texto, topicos, flex }) {
  popupImagem.src = imagem;
  popupImagem.alt = alt || titulo;
  popupMeta.textContent = meta;
  popupTitulo.textContent = titulo;
  popupTexto.textContent = texto;
  popupTopicos.innerHTML = topicos.map((topico) => `<li>${topico}</li>`).join("");
  popupFlex.textContent = flex;
  popup.showModal();
}

function abrirTema(indice) {
  const tema = TEMAS[indice];
  abrirPopup({
    imagem: tema.imagem,
    alt: tema.alt,
    meta: "Em resumo",
    titulo: tema.titulo,
    texto: tema.texto,
    topicos: tema.topicos,
    flex: tema.flex
  });
}

function abrirCapitulo(capitulo) {
  abrirPopup({
    imagem: IMAGENS[capitulo.parte],
    alt: `Imagem do capítulo ${capitulo.n}: ${capitulo.titulo}`,
    meta: `Capítulo ${capitulo.n} · ${PARTES[capitulo.parte]} · PDF p. ${capitulo.pagina}`,
    titulo: capitulo.titulo,
    texto: capitulo.texto,
    topicos: capitulo.topicos,
    flex: `Na Equipa Flex: ${capitulo.flex}`
  });
}

/* Cartões grandes da secção "Em resumo" (o primeiro tema é a imagem principal) */
document.getElementById("temas").innerHTML = TEMAS.slice(1).map((tema, i) => `
  <button class="theme-card" type="button" data-tema="${i + 1}">
    <img src="${tema.imagem}" alt="${tema.alt}" loading="lazy">
    <span class="card-body">
      <strong>${tema.titulo}</strong>
      <p>${tema.resumo}</p>
      <span class="card-link">Clica para abrir →</span>
    </span>
  </button>
`).join("");

document.querySelectorAll("[data-tema]").forEach((botao) => {
  botao.addEventListener("click", () => abrirTema(Number(botao.dataset.tema)));
});

/* Cartões dos capítulos */
const lista = document.getElementById("listaCapitulos");
const pesquisa = document.getElementById("pesquisa");
const semResultados = document.getElementById("semResultados");
let parteAtiva = "todas";

function mostrarCapitulos() {
  const termo = pesquisa.value.trim().toLowerCase();
  const visiveis = CAPITULOS.filter((capitulo) => {
    const textoPesquisa = `${capitulo.titulo} ${capitulo.resumo} ${capitulo.texto}`.toLowerCase();
    return (parteAtiva === "todas" || capitulo.parte === parteAtiva)
      && (!termo || textoPesquisa.includes(termo));
  });

  lista.innerHTML = visiveis.map((capitulo) => `
    <button class="chapter-card" type="button" data-capitulo="${capitulo.n}">
      <img src="${IMAGENS[capitulo.parte]}" alt="" loading="lazy">
      <span class="card-body">
        <span class="chapter-meta"><span>Capítulo ${capitulo.n}</span><span>p. ${capitulo.pagina}</span></span>
        <strong>${capitulo.titulo}</strong>
        <p>${capitulo.resumo}</p>
        <span class="card-link">Ver resumo →</span>
      </span>
    </button>
  `).join("");

  semResultados.hidden = visiveis.length > 0;

  lista.querySelectorAll("[data-capitulo]").forEach((botao) => {
    botao.addEventListener("click", () => {
      const capitulo = CAPITULOS.find((item) => item.n === Number(botao.dataset.capitulo));
      abrirCapitulo(capitulo);
    });
  });
}

pesquisa.addEventListener("input", mostrarCapitulos);
document.getElementById("filtros").addEventListener("click", (evento) => {
  const botao = evento.target.closest("button");
  if (!botao) return;
  parteAtiva = botao.dataset.parte;
  document.querySelectorAll("#filtros button").forEach((item) => {
    item.classList.toggle("active", item === botao);
  });
  mostrarCapitulos();
});
mostrarCapitulos();

/* Fechar popup: botão ×, clique fora da janela ou tecla Esc (automático no <dialog>) */
document.getElementById("fecharPopup").addEventListener("click", () => popup.close());
popup.addEventListener("click", (evento) => {
  if (evento.target === popup) popup.close();
});

/* Mostrar/esconder o leitor do PDF */
const pdfFrame = document.getElementById("pdfFrame");
document.getElementById("mostrarPdf").addEventListener("click", (evento) => {
  pdfFrame.hidden = !pdfFrame.hidden;
  evento.currentTarget.textContent = pdfFrame.hidden ? "Ler aqui" : "Esconder leitor";
  if (!pdfFrame.hidden) pdfFrame.scrollIntoView({ behavior: "smooth", block: "start" });
});
