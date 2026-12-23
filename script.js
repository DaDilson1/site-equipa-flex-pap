/* ============================================================
   Equipa Flex — JavaScript do site da PAP
   EDITAR AQUI: os textos dos capítulos estão na lista CHAPTERS
   (título, parte, página e resumo de cada capítulo).
   ============================================================ */

var PARTS = {
  bases: "Parte I · As bases",
  pessoas: "Parte II · As pessoas",
  organizacao: "Parte III · A organização",
  processos: "Parte IV · Os processos",
  aprofundar: "Parte V · Aprofundar temas específicos",
  fecho: "Parte VI · Perguntas e conclusão"
};
var PART_SUB = {
  bases: "conceitos, dados e enquadramento legal",
  pessoas: "competências, tempo, comunicação, bem-estar e segurança",
  organizacao: "cultura, liderança e políticas internas",
  processos: "implementação, caso real e erros a evitar",
  aprofundar: "comparações, colaboração, tempos, setor público, saúde, negociação e atendimento",
  fecho: "dúvidas frequentes, conclusão e visão pessoal de gestão"
};
var CHAPTERS = [
{n:1,part:"bases",page:6,t:"Conceitos e modelos de organização do trabalho",s:"O que é afinal o teletrabalho — e porque não é simplesmente «trabalhar em casa».",
 d:"Define teletrabalho pela subordinação jurídica e pelo local não determinado pelo empregador (art. 165.º), explica que o híbrido é teletrabalho em alternância e que o local indicado no acordo é o local de trabalho para todos os efeitos legais, incluindo acidentes. Apresenta os quatro modelos (presencial, remoto integral, híbrido com dias fixos e híbrido flexível), o que muda quando o trabalho sai do escritório — coordenação, visibilidade, comunicação, ajuda, integração e fronteira trabalho/vida — e desmonta seis mitos frequentes.",
 topics:["Trabalho remoto ≠ trabalhar em casa","Os quatro modelos e quando cada um faz sentido","Mitos: «trabalhar à distância é trabalhar menos», «tenho de responder a qualquer hora»…"],
 flex:"A direção distingue os modelos por função: informática pode estar sobretudo à distância, o apoio ao cliente alterna, e as tarefas dependentes de equipamento do escritório exigem presença — antes de fixar dias, os RH registam as tarefas de cada função."},
{n:2,part:"bases",page:11,t:"O que dizem os dados",s:"Um em cada cinco trabalhadores em Portugal já trabalhou a partir de casa.",
 d:"Reúne os dados do INE (análise da Randstad Research, 3.º trimestre de 2026) e da Eurofound: 20,3% da população empregada trabalhou a partir de casa com tecnologias; entre quem trabalhou em casa, 44,4% em híbrido regular e 23,8% sempre em casa — denominadores diferentes, que não se multiplicam entre si. Cerca de 24% dos trabalhadores da UE estão em regime híbrido. Inclui a meta-análise de Gajendran & Harrison (2007) sobre mais de 2,5 dias por semana, os limites de transferência do ensaio da Nature (Bloom et al., 2024) e do estudo de Perelman et al. (2024), e uma secção de rigor sobre o que os números não mostram.",
 topics:["Portugal: um em cada cinco","O contexto europeu e a autonomia","O que as estatísticas não medem"],
 flex:"A Equipa Flex não assume que os resultados publicados se aplicam automaticamente: compara os dados nacionais com indicadores internos (prazos, satisfação de clientes, absentismo, bem-estar) antes e depois do piloto."},
{n:3,part:"bases",page:13,t:"Enquadramento legal em Portugal",s:"Artigos 165.º a 171.º do Código do Trabalho, explicados um a um.",
 d:"O capítulo jurídico do manual: acordo escrito e seu conteúdo, direitos especiais do art. 166.º-A, duração e cessação (art. 167.º), equipamentos e compensação integral de despesas (valores-limite da Portaria n.º 292-A/2023: 0,10 €, 0,40 € e 0,50 € por dia completo), igualdade de direitos e representação coletiva (art. 169.º), reuniões sem ligação permanente (art. 169.º-A), contactos presenciais (art. 169.º-B), desconexão (arts. 199.º-A e 169.º-B — exceção só por força maior), privacidade (arts. 170.º e 20.º), segurança e saúde (art. 170.º-A), fiscalização (art. 171.º) e direito europeu aplicável.",
 topics:["Quadro legal artigo a artigo (165.º a 171.º, 199.º-A, 202.º, 20.º)","Direitos especiais do art. 166.º-A e cessação (art. 167.º)","Compensação de despesas: 264 dias × 0,50 € = 132 €/mês no cenário-base"],
 flex:"Antes de autorizar o regime, os RH confirmam acordo escrito, local habitual, horário, meios de contacto, equipamentos, despesas e procedimento em caso de acidente — validando cada situação na legislação consolidada."},
{n:4,part:"pessoas",page:19,t:"Competências para trabalhar à distância",s:"Autonomia, organização e comunicação escrita são hábitos que se treinam.",
 d:"Trabalhar à distância exige competências próprias — e a formação que as sustenta não é um acessório, é a condição que torna o regime viável. O capítulo trata da autonomia (a competência central), da organização pessoal, da comunicação escrita completa (ação, responsável e prazo), da literacia digital e das competências específicas de quem chefia.",
 topics:["Autonomia e sinais dela no dia a dia","Comunicação escrita sem contexto de proximidade","Competências de quem chefia à distância"],
 flex:"Plano de formação curto antes do arranque: plataformas aprovadas, mensagens claras, prioridades e proteção de informação; as chefias têm formação extra em objetivos e sinais de isolamento."},
{n:5,part:"pessoas",page:23,t:"Organização do tempo e produtividade",s:"O que se perde à distância não é produtividade: é a fronteira do dia.",
 d:"Sem as marcas naturais do escritório (chegada, almoço, saída), o trabalho tende a ocupar o espaço que encontra. O capítulo propõe um dia de trabalho-tipo, um método para definir prioridades (três tarefas principais), regras de concentração, pausas e interrupções, e formas de medir produtividade sem contar horas.",
 topics:["Um dia de trabalho-tipo, período a período","Definir prioridades: nunca mais de três por dia","Medir resultados, não presença digital"],
 flex:"Cada colaborador começa a semana com três prioridades acordadas com a chefia; a empresa não exige câmara ligada nem respostas imediatas e avalia entregas, qualidade e obstáculos."},
{n:6,part:"pessoas",page:26,t:"Comunicação em equipas remotas",s:"Nenhuma decisão importante deve viver só numa conversa — fica escrita onde a equipa a encontra.",
 d:"Define onde comunicar cada assunto (reunião geral, reunião diária de 15 minutos, conversação, correio eletrónico, gestão de tarefas, documentação partilhada, telefone), como conduzir uma reunião remota, como lidar com reuniões híbridas — o formato mais difícil —, como dar e receber feedback e como evitar o erro mais frequente: decidir sem quem está à distância.",
 topics:["Um canal para cada tipo de assunto","Reuniões híbridas em igualdade","Feedback e decisões registadas"],
 flex:"Pedidos urgentes pelo canal acordado, decisões com histórico por escrito, reuniões com objetivo, agenda e ata breve; nas híbridas, todos entram individualmente na plataforma."},
{n:7,part:"pessoas",page:29,t:"Ferramentas digitais e utilização segura",s:"Cada ferramenta com uma função — e só ferramentas aprovadas.",
 d:"Mapa de ferramentas por função (videochamadas, mensagens, tarefas, documentos na nuvem, assinatura digital, apoio técnico, gestor de palavras-passe), preparação de um dia de trabalho à distância, o que fazer se algo falhar, segurança da informação, fraudes e pedidos de urgência falsos, resposta a incidentes — incluindo a notificação de violação de dados pessoais à CNPD sem demora injustificada e, quando possível, até 72 horas (art. 33.º do RGPD, complementado pela Lei n.º 58/2019) — e proteção de dados pessoais.",
 topics:["Que ferramenta serve para quê","Fraudes e urgências falsas: como reconhecer","Violação de dados: notificação à CNPD até 72 horas (art. 33.º do RGPD)"],
 flex:"A informática prepara o conjunto autorizado de ferramentas; cada trabalhador verifica ligação, atualizações e autenticação multifator e nunca envia documentos profissionais para contas pessoais."},
{n:8,part:"pessoas",page:34,t:"Bem-estar, saúde e risco psicossocial",s:"O teletrabalho não é bom nem mau para a saúde: depende das condições.",
 d:"O capítulo com mais evidência científica: fatores que agravam e fatores que protegem, o posto de trabalho em casa, lesões musculoesqueléticas e visão, risco psicossocial, isolamento — o risco mais documentado —, direito à desconexão e sinais de alerta. Quase todos os fatores de proteção dependem de decisões da organização, não do indivíduo.",
 topics:["Autonomia e apoio protegem; sobrecarga e vigilância prejudicam","Ergonomia do posto em casa","Desconexão (arts. 199.º-A e 169.º-B): exceção só por força maior"],
 flex:"Lista de verificação ergonómica (cadeira, mesa, iluminação, ecrã, pausas) e uma pergunta sobre carga e isolamento nas reuniões individuais, com encaminhamento confidencial para saúde e segurança."},
{n:9,part:"organizacao",page:39,t:"Cultura organizacional à distância",s:"O que não estiver escrito deixa simplesmente de circular.",
 d:"A cultura transmitia-se pelo que está escrito e pelo que se aprende por convivência; à distância, o segundo canal desaparece. O capítulo analisa o que se perde (ajuda informal, aprendizagem por observação, coesão), apresenta evidência mais matizada, mecanismos que mantêm a cultura viva, integração de novos colaboradores e uma nota sobre diversidade e equidade.",
 topics:["Conhecimento tácito em risco","Mecanismos deliberados de cultura","Acolhimento de novos colegas sem imersão presencial"],
 flex:"A direção partilha objetivos, critérios de decisão e resultados, organiza integração de novos colegas e garante que formação e progressão chegam a quem está remoto."},
{n:10,part:"organizacao",page:42,t:"Liderança em equipas distribuídas",s:"Liderar à distância exige mais escrita e mais clareza — acompanhar sem controlar.",
 d:"Cinco passos para desenhar o regime, como combinar objetivos mensuráveis escritos e aceites por ambos, como acompanhar sem controlar (reuniões individuais quinzenais com perguntas certas) e o que a investigação recomenda à chefia. O papel deixa de ser supervisionar tarefas e passa a ser remover obstáculos.",
 topics:["Objetivos escritos e o que conta como concluído","Acompanhar sem vigiar","Perguntas para a reunião individual"],
 flex:"Objetivos acordados no início de cada ciclo e reunião individual para obstáculos e feedback; se algo atrasa, analisa-se primeiro prioridades, dependências e recursos — não a localização."},
{n:11,part:"organizacao",page:45,t:"Políticas internas e adaptação das regras",s:"Não é acrescentar uma regra: é rever políticas escritas para um só lugar.",
 d:"Privacidade e limites ao controlo à distância — primeiro a lei (arts. 20.º, 169.º-A e 170.º do Código do Trabalho, RGPD e Lei n.º 58/2019); as orientações da CNPD são de abril de 2020, anteriores à lei atual, e consideram não admitidas as soluções de controlo do desempenho. Elegibilidade, dias de presença, alterações ao regime formalizadas, equipamentos, despesas, incidentes e revisão periódica da política interna.",
 topics:["Limites ao controlo e privacidade","Critérios de elegibilidade objetivos","Alterar o regime: adenda e prazos"],
 flex:"A política interna define quem propõe, como se avalia a elegibilidade, dias de presença, equipamentos, despesas, incidentes, monitorização e desconexão — comunicada a todos e revista quando a lei ou a operação mudam."},
{n:12,part:"processos",page:49,t:"Implementação em 90 dias",s:"Preparar, pilotar, consolidar — o plano completo num só capítulo.",
 d:"Junta os passos dos capítulos anteriores num cronograma de três fases de 30 dias, com proposta de calendário: piloto de 11 de janeiro a 10 de abril de 2027, com 8 trabalhadores (6 híbridos, 2 remotos) nos dias 31–60 e critérios de passagem para alargar (100% de acordos e exames, ≥95% de tarefas no prazo, sem incidentes críticos). Serve para implementar do zero ou como lista de verificação de lacunas.",
 topics:["Dias 1–30: preparar","Dias 31–60: pilotar com uma equipa","Dias 61–90: consolidar e alargar"],
 flex:"Diagnóstico e projeto-piloto em vez de mudança simultânea para todos: inventário e consulta nos dias 1–15, acordos e formação nos 16–30, piloto com 8 trabalhadores, correção e alargamento gradual só se os critérios forem atingidos — cada fase com responsável, prazo e evidência."},
{n:13,part:"processos",page:53,t:"Estudo de caso: a OutSystems",s:"Um caso real português, analisado só a partir de fontes públicas.",
 d:"Analisa a empresa tecnológica portuguesa OutSystems como referência de trabalho distribuído, a partir de comunicações da empresa, imprensa especializada e dados de mercado — dizendo expressamente onde não existe informação verificável, em vez de a supor.",
 topics:["Porque é um caso relevante","O que as fontes públicas permitem afirmar","O que não se pode concluir"],
 flex:"Referência externa, não modelo a copiar: a Equipa Flex adapta princípios (autonomia, documentação, clareza) à sua dimensão e recursos."},
{n:14,part:"processos",page:55,t:"Erros comuns e como os evitar",s:"As falhas mais frequentes na implementação, organizadas por área.",
 d:"Regime sem acordo escrito ou com acordo incompleto, decisões caso a caso sem critérios, reuniões sem objetivo, informação desigual entre escritório e remoto, confundir silêncio com ausência, alterações frequentes de regras — cada erro com a forma concreta de o evitar.",
 topics:["Formalização e critérios","Comunicação e reuniões","Confiança e tempos de resposta"],
 flex:"Se um colaborador não responde durante um período de concentração, a chefia consulta o estado da tarefa e respeita os tempos acordados, em vez de concluir que está ausente."},
{n:15,part:"aprofundar",page:57,t:"Vantagens e desvantagens: análise comparada",s:"O que a evidência permite afirmar — separado do que continua em discussão.",
 d:"Análise comparada por dimensão (desempenho, satisfação, permanência, saúde, relações, custos), distinguindo vantagens com evidência consistente de riscos documentados e de temas ainda em debate, sempre com a fonte indicada.",
 topics:["Vantagens bem documentadas","Desvantagens e riscos","O que permanece em discussão"],
 flex:"Vantagens e riscos comparados por função: flexibilidade ajuda a informática, o atendimento exige escala e canais, e documentos físicos podem exigir digitalização ou presença."},
{n:16,part:"aprofundar",page:62,t:"Colaboração entre equipas distribuídas",s:"Nada se rompe de um dia para o outro: é uma erosão lenta que se previne.",
 d:"Como contrariar a erosão da colaboração: registo partilhado de decisões, dependências e responsáveis, sessões de trabalho conjunto para tarefas interdependentes, canais para pedir ajuda e documentação do conhecimento importante fora das conversas informais.",
 topics:["Erosão lenta da informação","Dependências entre equipas","Documentar para não perder conhecimento"],
 flex:"Registo partilhado de decisões e dependências, sessões conjuntas quando há tarefas interdependentes e momentos próprios para pedir ajuda."},
{n:17,part:"aprofundar",page:65,t:"Boas práticas de gestão à distância",s:"O guia operativo: práticas organizadas por momento de intervenção.",
 d:"Reúne num só lugar as práticas que a evidência associa a melhores resultados — antes de implementar (definir e escrever o modelo, critérios objetivos, acordo único, compensação, formação das chefias), durante e na avaliação — com remissão para o capítulo de cada prática.",
 topics:["Antes de implementar","Durante o regime","Avaliar e melhorar"],
 flex:"Objetivos claros, reuniões curtas, documentação acessível, apoio técnico, formação e avaliação periódica — sem medir desempenho por mensagens ou tempo de câmara ligada."},
{n:18,part:"aprofundar",page:68,t:"Registo de tempos de trabalho e assiduidade",s:"A obrigação de registar o tempo não depende do local onde se trabalha.",
 d:"O Código do Trabalho (arts. 202.º e seguintes) exige o registo dos tempos de trabalho também em teletrabalho; muda a forma, que assenta em soluções controladas pelo trabalhador. Os registos conservam-se durante cinco anos (art. 202.º, n.º 4) — não é um prazo a definir pela empresa — e servem também como prova do respeito pelo direito à desconexão. Os dados não servem para avaliar desempenho e a solução deve ser consultada com o encarregado de proteção de dados.",
 topics:["O que a lei exige","Conservação dos registos por cinco anos (art. 202.º)","Registar sem vigiar"],
 flex:"Sistema onde o trabalhador regista início, pausas relevantes e fim; não é usado para exigir disponibilidade fora do horário e as chefias consultam-no só para finalidades legítimas."},
{n:19,part:"aprofundar",page:70,t:"Teletrabalho na Administração Pública",s:"O regime geral aplica-se ao setor público, com as necessárias adaptações.",
 d:"A Lei n.º 83/2021 determina a aplicação à Administração Pública central, regional e local, articulada com os arts. 68.º e 69.º da Lei Geral do Trabalho em Funções Públicas (LTFP); a fiscalização cabe às inspeções setoriais, sem prejuízo da Inspeção-Geral das Finanças. O capítulo compara as especificidades com o setor privado: base legal, adesão por despacho ou regulamento, equipamentos, despesas e segurança e saúde.",
 topics:["Especificidades face ao setor privado","Fiscalização e adesão","Confirmar o regime de cada serviço"],
 flex:"Se prestar serviços a entidades públicas, a Equipa Flex analisa as regras específicas de cada entidade e função, distinguindo esse contexto do regime geral privado."},
{n:20,part:"aprofundar",page:71,t:"Medicina do trabalho e vigilância da saúde",s:"Avaliar o posto remoto sem invadir a vida privada.",
 d:"Articulação com os serviços de segurança e saúde no trabalho (Lei n.º 102/2009 e art. 170.º-A): exames de saúde antes da implementação e depois anuais, acesso ao local de teletrabalho entre as 9h e as 19h dentro do horário acordado e nos limites legais, avaliação do posto à distância, ergonomia e tratamento dos dados de saúde com especial reserva — a chefia direta não precisa de informação clínica desnecessária.",
 topics:["Avaliação do posto de trabalho remoto","Dados de saúde e confidencialidade","Encaminhamento de situações"],
 flex:"Avaliação articulada com os serviços competentes, orientações de ergonomia ao trabalhador e reserva especial no tratamento de dados de saúde."},
{n:21,part:"aprofundar",page:74,t:"Contratação coletiva e negociação do regime",s:"Grande parte das condições de trabalho negoceia-se coletivamente — o teletrabalho também.",
 d:"Onde a lei chama a negociação coletiva: pelo art. 3.º do Código do Trabalho, as normas de teletrabalho só podem ser afastadas por convenção coletiva em sentido mais favorável ao trabalhador. Convenções e acordos de empresa podem regular matérias do regime, incluindo a majoração de 50% dos limites de compensação de despesas quando resultam de instrumento coletivo negocial.",
 topics:["Instrumentos de regulamentação coletiva","Matérias negociáveis do regime","Consulta e informação aos representantes"],
 flex:"Antes de formalizar a política, verifica-se se existe instrumento coletivo aplicável e se há matérias que exigem consulta ou negociação, registando as decisões."},
{n:22,part:"aprofundar",page:77,t:"Teletrabalho em funções de atendimento ao público",s:"A distinção certa não é atendimento ou não: é presença física ou meios digitais.",
 d:"Há atendimento que exige presença e atendimento que se presta à distância por telefone, correio eletrónico ou plataforma. Essa distinção, tarefa a tarefa e hora a hora, determina a elegibilidade em organizações de serviços, com escalas híbridas que asseguram cobertura e transferência de pedidos sem perder o histórico do cliente.",
 topics:["Analisar o atendimento por tarefas","Escalas e cobertura do serviço","Histórico do cliente entre colegas"],
 flex:"Solicitações tratadas por telefone, e-mail ou plataforma alternam com presença quando há equipamento local; a escala assegura cobertura durante todo o horário de serviço."},
{n:23,part:"fecho",page:81,t:"Perguntas frequentes",s:"Dezasseis dúvidas reais, respostas curtas, situações-problema e remissão para o capítulo certo.",
 d:"Posso escolher os dias? A empresa pode recusar o meu pedido? Tenho de responder depois das 18h? Quem paga a internet? Posso trabalhar de outro país? Um acidente em casa conta? As perguntas que aparecem sempre que uma organização discute o regime — mais quatro situações-problema de aplicação integrada (pedido legal, avaria, piloto e descanso) para treinar o raciocínio da defesa. Resumidas também na secção de perguntas deste site.",
 topics:["Direitos e recusas","Despesas, equipamento e local","Desconexão, vigilância e reuniões híbridas"],
 flex:"Nas sessões de esclarecimento, as respostas assentam na política interna e na lei; casos de direitos legais são encaminhados para os recursos humanos."},
{n:24,part:"fecho",page:83,t:"Conclusão",s:"O sucesso do regime não depende de tecnologia: depende de decisões organizacionais.",
 d:"O trabalho à distância deixou de ser uma experiência. Bem organizado, o híbrido não prejudica o desempenho e melhora satisfação e permanência; mal organizado, produz isolamento, cansaço e injustiça percebida. Regras escritas, objetivos claros, comunicação explícita, contacto deliberado e respeito pelo descanso são o essencial — as obrigações legais são o mínimo, não o ideal. O manual deve ser revisto anualmente e sempre que a lei, a tecnologia ou as pessoas mudarem.",
 topics:["Conclusão equilibrada da evidência","Advertência sobre atalhos e controlo por presença","Revisão anual do manual"],
 flex:"No fim do primeiro ciclo, compara prazos, qualidade, satisfação de clientes, bem-estar, falhas técnicas e custos com a situação inicial, e comunica as decisões para o ciclo seguinte."},
{n:25,part:"fecho",page:84,t:"A minha visão enquanto proprietária da Equipa Flex",s:"Se a autora dirigisse a empresa: confiança, responsabilidade, igualdade e qualidade do serviço.",
 d:"O capítulo pessoal e de gestão da PAP: como organizaria o regime remoto (6 trabalhadores, integração de quatro semanas, objetivos semanais sem vigilância permanente) e o híbrido (18 trabalhadores, 2 dias remotos e 3 presenciais, três grupos de seis em rotação, 6 presenciais com oportunidades equivalentes), como dirigiria a empresa (prioridades semanais, indicadores mensais, consulta trimestral, nunca avaliar por presença online), o investimento ilustrativo — 18 600 € iniciais e 672 €/mês recorrentes, 26 664 € no primeiro ano, com análise de sensibilidade —, como reagiria a dificuldades e o plano para os primeiros doze meses.",
 topics:["Modelo de gestão remota e híbrida com números concretos","Orçamento: 18 600 € + 672 €/mês (cenário pedagógico)","Decisões perante atrasos, conflitos, violação de dados e piloto insuficiente"],
 flex:"É a própria Equipa Flex vista da cadeira da proprietária: missão, prioridades (qualidade, continuidade, sustentabilidade, pessoas), responsabilidades delegadas em RH, informática e chefias, e avaliação anual que distingue simulações de resultados reais."}
];
var FAQ = [
["Posso escolher os dias que trabalho à distância?","Depende do modelo adotado. No híbrido com dias fixos, não; no híbrido flexível, sim, dentro das regras acordadas. (Capítulo 1)"],
["A organização pode recusar o meu pedido de teletrabalho?","Se o pedido partir de si e a atividade for compatível, a recusa tem de ser escrita e fundamentada. Nas situações previstas na lei, o direito tem prioridade sobre os critérios internos. (Capítulo 3)"],
["E se a proposta partir da empresa e eu não quiser?","Pode opor-se, sem ter de fundamentar — e a oposição não pode ser causa de despedimento ou de sanção. (Capítulo 3)"],
["Tenho de responder a mensagens depois das 18h?","Não existe dever geral de responder durante o descanso. O empregador deve abster-se de contactar, salvo força maior (arts. 199.º-A e 169.º-B). (Capítulo 8)"],
["Quem paga a internet e a eletricidade?","As despesas adicionais do teletrabalho são compensadas integralmente pelo empregador. A Portaria n.º 292-A/2023 fixa os valores-limite isentos de imposto e contribuições (0,10 € + 0,40 € + 0,50 € por dia). (Capítulo 3)"],
["O equipamento tem de ser fornecido pela organização?","Sim: a organização responde pela disponibilização dos equipamentos e sistemas necessários, e esse ponto consta do acordo escrito. (Capítulos 3 e 7)"],
["Posso trabalhar de outra cidade ou de outro país?","A alteração do local habitual deve ser formalizada no acordo. Trabalhar noutro país exige ainda analisar lei aplicável, segurança social, fiscalidade, seguros e proteção de dados antes de autorizar. (Capítulo 3)"],
["A organização pode instalar software de vigilância no meu computador?","A CNPD considera que as soluções tecnológicas de controlo à distância do desempenho não são admitidas, por recolherem dados em excesso. (Capítulo 11)"],
["Como sei que estou a produzir o suficiente?","Pelos objetivos acordados, não pelas horas. Se não existirem objetivos escritos, o primeiro problema a resolver não é seu. (Capítulos 5 e 10)"],
["E se não tiver um espaço adequado em casa?","Comunique à chefia. As condições do posto são um fator de risco de saúde e de produtividade e podem ajustar-se — por exemplo, com dias alternados nas instalações. (Capítulo 8)"],
["Um acidente em casa conta como acidente de trabalho?","Os acidentes na prestação de teletrabalho seguem o regime geral de reparação; o local identificado no acordo é determinante na qualificação. (Capítulo 3)"],
["Quantos dias por semana à distância são razoáveis?","Não existe um número universal. A Equipa Flex propõe dois dias remotos para funções híbridas, sujeitos a avaliação; a meta-análise de Gajendran & Harrison (2007) associa mais de 2,5 dias a piores relações entre colegas. (Capítulos 2 e 12)"],
["Um colega novo pode começar já em regime híbrido?","É possível, mas exige um percurso de integração desenhado, com acompanhamento dedicado. A integração por imersão não acontece à distância. (Capítulos 9 e 12)"],
["Quando pode existir contacto durante o descanso?","A exceção ao dever de abstenção de contacto é a força maior (art. 199.º-A). Uma urgência operacional comum — mesmo classificada como urgente pelo cliente — não basta. (Capítulos 3 e 8)"],
["Como se faz uma reunião em que uns estão na sala e outros à distância?","Todos os participantes usam o próprio computador e quem conduz faz uma ronda nominal antes de fechar decisões. (Capítulo 6)"],
["Podemos alterar o regime depois de estar em vigor?","As alterações acordadas devem ser formalizadas. O art. 167.º regula a duração (determinada até seis meses, renovável, ou indeterminada), a denúncia nos primeiros 30 dias e a cessação, salvaguardando os direitos legais especiais. (Capítulos 3 e 11)"]
];
var ANNEX = {
a:[["A","Lista de verificação do posto de trabalho"],["B","Lista de verificação de segurança informática"],["C","Modelo de acordo de teletrabalho"],["D","Glossário"],["E","Fontes dos dados utilizados"]],
f:[["F","Modelo de análise de custos e recursos"],["G","Quadro de indicadores e avaliação"],["H","Questionário de diagnóstico aos trabalhadores"],["I","Guião de reunião individual entre chefia e trabalhador"],["J","Procedimento de resposta a incidentes e continuidade"],["K","Matriz de riscos da transição"],["L","Plano de comunicação da mudança"],["M","Matriz de elegibilidade das funções"]]
};
function esc(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;");}
function renderChapters(){
  var host=document.getElementById("chapters"), html="", lastPart="";
  CHAPTERS.forEach(function(c){
    if(c.part!==lastPart){
      lastPart=c.part;
      html+='<h3 class="part" data-part-head="'+c.part+'">'+PARTS[c.part]+' <span>— '+PART_SUB[c.part]+'</span></h3>';
    }
    var topics=c.topics.map(function(t){return "<li>"+esc(t)+"</li>";}).join("");
    var search=(c.t+" "+c.s+" "+c.d+" "+c.topics.join(" ")).toLowerCase();
    html+='<details class="ch" data-part="'+c.part+'" data-search="'+esc(search)+'">'
      +'<summary><span class="ch-num">'+c.n+'</span>'
      +'<span class="ch-title"><h3>'+esc(c.t)+'</h3><p>'+esc(c.s)+'</p></span>'
      +'<span class="ch-page">PDF p. '+c.page+'</span><span class="chev" aria-hidden="true">›</span></summary>'
      +'<div class="ch-body"><p>'+esc(c.d)+'</p><ul>'+topics+'</ul>'
      +'<div class="flex-box"><strong>Na Equipa Flex:</strong> '+esc(c.flex)+'</div></div></details>';
  });
  host.innerHTML=html;
}
function renderFaq(){
  document.getElementById("faq").innerHTML=FAQ.map(function(f){
    return '<details class="faq"><summary>'+esc(f[0])+'<span class="chev" aria-hidden="true">›</span></summary><div class="a"><p>'+esc(f[1])+'</p></div></details>';
  }).join("");
}
function renderAnnex(){
  ["a","f"].forEach(function(k){
    document.getElementById("annex-"+k).innerHTML=ANNEX[k].map(function(a){
      return '<div class="annex"><b>Anexo '+a[0]+'</b><span>'+esc(a[1])+'</span></div>';
    }).join("");
  });
}
var activePart="all";
function applyFilter(){
  var q=document.getElementById("q").value.trim().toLowerCase();
  var visible=0, partVisible={};
  document.querySelectorAll("details.ch").forEach(function(el){
    var ok=(activePart==="all"||el.getAttribute("data-part")===activePart)
      &&(!q||el.getAttribute("data-search").indexOf(q)>-1);
    el.style.display=ok?"":"none";
    if(ok){visible++;partVisible[el.getAttribute("data-part")]=true;}
  });
  document.querySelectorAll("[data-part-head]").forEach(function(h){
    h.style.display=partVisible[h.getAttribute("data-part-head")]?"":"none";
  });
  document.getElementById("empty").style.display=visible?"none":"block";
}
renderChapters(); renderFaq(); renderAnnex();
document.getElementById("q").addEventListener("input",applyFilter);
document.getElementById("filters").addEventListener("click",function(e){
  var b=e.target.closest("button"); if(!b)return;
  activePart=b.getAttribute("data-part");
  this.querySelectorAll("button").forEach(function(x){x.setAttribute("aria-pressed",x===b?"true":"false");});
  applyFilter();
});
