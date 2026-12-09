/* Guias locais da Biblioteca Apícola MAIA.
   Resumos educativos: confirma recomendações sanitárias e legais nas fontes oficiais. */
(() => {
  'use strict';

  const SOURCES = {
    fao: { label: 'FAO — Good beekeeping practices for sustainable apiculture', url: 'https://openknowledge.fao.org/3/cb5353en/cb5353en.pdf' },
    dgav: { label: 'DGAV — Doenças das abelhas e informação apícola', url: 'https://www.dgav.pt/animais/conteudo/animais-de-producao/abelhas/saude-animal/doencas-das-abelhas/' },
    varroa: { label: 'DGAV — Folheto técnico sobre varroose', url: 'https://www.dgav.pt/wp-content/uploads/2024/11/Varroose.pdf' },
    woah: { label: 'WOAH — Doenças das abelhas', url: 'https://www.woah.org/en/disease/diseases-of-bees/' },
    icnf: { label: 'ICNF — Vespa-velutina e espécies exóticas', url: 'https://www.icnf.pt/oquefazemos/materiaisinformativoseeducativos/especiesexoticas' },
    stopvespa: { label: 'ICNF — Plataforma STOPvespa', url: 'https://stopvespa.icnf.pt/' },
    hygiene: { label: 'DGAV — Higiene na produção de mel e produtos apícolas', url: 'https://www.dgav.pt/alimentos/conteudo/generos-alimenticios/regras-especificas-por-tipo-de-alimentos/mel/mel-obrigacoes-do-operador-produtor/l-higiene-dos-generos-alimenticios/' },
    traceability: { label: 'DGAV — Rastreabilidade e rotulagem do mel', url: 'https://www.dgav.pt/alimentos/conteudo/generos-alimenticios/regras-especificas-por-tipo-de-alimentos/mel/mel-obrigacoes-do-operador-produtor/n-rastreabilidade-e-rotulagem/' },
    bees: { label: 'Comissão Europeia — Saúde das abelhas', url: 'https://food.ec.europa.eu/animals/live-animal-movements/honey-bees_en' },
    pollinators: { label: 'Comissão Europeia — Polinizadores', url: 'https://environment.ec.europa.eu/topics/nature-and-biodiversity/pollinators_en' }
  };

  const guide = (id, title, summary, sections, tags, questions, refs = ['fao']) => ({
    id, title, summary, answer: summary, sections, tags, questions,
    references: refs.map(key => SOURCES[key])
  });

  window.MAIA_KNOWLEDGE = [
    // Primeiros passos e biologia
    guide('introducao', 'Primeiros passos na apicultura', 'Começa com formação prática, equipamento de proteção e observação regular. O maneio deve adaptar-se à região e à força da colónia.', [
      ['Antes de instalar colmeias', 'Aprende com um apicultor experiente e confirma junto da DGAV e do município as regras aplicáveis ao apiário, à vizinhança e à identificação.'],
      ['Aprender pela observação', 'Regista data, criação, reservas, comportamento e intervenções. Compara a mesma colónia ao longo do tempo, em vez de concluir a partir de uma visita isolada.'],
      ['Sanidade e segurança', 'Usa proteção adequada e não apliques tratamentos ou produtos sem autorização e orientação técnica.']
    ], ['iniciar', 'formação', 'primeira colmeia', 'apicultura'], ['Como começo na apicultura?', 'Que equipamento preciso para uma visita?', 'Que registos devo fazer?'], ['fao', 'dgav']),
    guide('colonia', 'Como funciona uma colónia', 'A colónia de Apis mellifera organiza-se em torno da criação, da rainha, das operárias e dos zangões. A população muda com a estação e os recursos.', [
      ['Organização', 'A rainha põe ovos; as operárias realizam a maioria das tarefas; os zangões têm papel reprodutor. A colónia depende do trabalho coletivo.'],
      ['Criação e reservas', 'No ninho encontram-se ovos, larvas e pupas, além de pólen e mel. A localização varia com a época e o estado da colónia.'],
      ['Observar o conjunto', 'Avalia população adulta, criação, reservas, comportamento e espaço. Um sinal isolado não confirma um problema.']
    ], ['colónia', 'rainha', 'operárias', 'zangões'], ['Como está organizada uma colónia?', 'Qual é a função de cada tipo de abelha?', 'O que devo observar?']),
    guide('ciclo', 'Ciclo de vida das abelhas', 'As abelhas passam por ovo, larva, pupa e adulto. A duração é aproximadamente 16 dias para a rainha, 21 para a operária e 24 para o zangão.', [
      ['Desenvolvimento', 'A rainha põe ovos; as larvas são alimentadas pelas operárias e depois desenvolvem-se em células operculadas até emergirem.'],
      ['Diferenças entre castas', 'Rainhas, operárias e zangões têm tempos de desenvolvimento diferentes. Os valores são aproximados e podem variar com as condições.'],
      ['Na inspeção', 'A observação de ovos, larvas e criação operculada ajuda a acompanhar a renovação da população, mas uma fase ausente numa visita não confirma falha da rainha.']
    ], ['ciclo', 'ovo', 'larva', 'pupa', 'criação'], ['Quanto tempo demora uma abelha a nascer?', 'Quais são as fases de desenvolvimento?', 'Como identifico ovos?']),
    guide('enxameacao', 'Enxameação', 'A enxameação é uma forma natural de reprodução da colónia. Congestão e realeiras podem ser sinais de preparação, mas devem ser interpretados em conjunto.', [
      ['Sinais possíveis', 'Procura congestão, falta de espaço, realeiras em desenvolvimento e alterações na postura. Um sinal isolado não garante a saída de um enxame.'],
      ['Prevenção pelo maneio', 'Acompanhar o crescimento, disponibilizar espaço no momento adequado e manter colónias equilibradas pode reduzir o risco.'],
      ['Se sair um enxame', 'Mantém distância de pessoas e animais e pede ajuda a um apicultor experiente. Não uses inseticidas nem destruas o enxame sem orientação.']
    ], ['enxameação', 'enxame', 'realeira'], ['Porque é que as abelhas enxameiam?', 'Como reconheço realeiras?', 'O que fazer quando sai um enxame?']),
    guide('rainha', 'A rainha', 'A rainha é a principal fêmea reprodutora e produz sinais químicos que influenciam a organização da colónia. A qualidade não se avalia por um único quadro.', [
      ['O que observar', 'Procura postura recente, criação adequada à época e operárias de várias idades. A rainha pode estar presente sem ser fácil de localizar.'],
      ['Realeiras', 'As colónias podem criar rainhas durante enxameação, substituição ou emergência. Interpreta a posição e o estado das realeiras no contexto.'],
      ['Intervenção', 'Antes de introduzir ou substituir uma rainha, confirma o estado da colónia e pede apoio se não tiveres experiência.']
    ], ['rainha', 'postura', 'realeira', 'feromonas'], ['Como sei se a rainha põe ovos?', 'O que são realeiras?', 'Quando substituir uma rainha?']),
    guide('operarias', 'Abelhas operárias', 'As operárias são fêmeas que cuidam da criação, constroem favos, limpam, defendem e recolhem recursos. As tarefas mudam ao longo da vida.', [
      ['Dentro da colmeia', 'As operárias mais jovens tendem a cuidar da criação e dos favos; mais tarde podem passar a tarefas de guarda e recolha. Esta divisão é flexível.'],
      ['Recolha', 'As campeiras transportam néctar, pólen, água e resinas. A atividade depende do tempo, das flores e das necessidades da colónia.'],
      ['Observação', 'Regista população, entrada de pólen e comportamento. Mortalidade ou desorientação em grande quantidade justificam aconselhamento técnico.']
    ], ['operárias', 'campeiras', 'tarefas', 'pólen'], ['O que fazem as operárias?', 'Quando começam a recolher?', 'Como reconheço atividade normal?']),
    guide('zangoes', 'Zangões', 'Os zangões são os machos da colónia e participam na reprodução. A sua quantidade varia conforme a época e o estado da colónia.', [
      ['Função', 'Os zangões participam no acasalamento com rainhas. Desenvolvem-se em células maiores e demoram mais a emergir do que as operárias.'],
      ['Variação sazonal', 'A colónia tende a criar zangões quando há condições para reprodução e recursos; a redução sazonal pode ser natural.'],
      ['Interpretação', 'A presença de criação de zangão não é, por si só, sinal de doença. Observa o padrão e outros sinais antes de intervir.']
    ], ['zangões', 'machos', 'acasalamento'], ['Qual é a função dos zangões?', 'Porque há mais zangões na primavera?', 'Criação de zangão significa doença?']),
    guide('comunicacao', 'Comunicação das abelhas', 'As abelhas comunicam através de feromonas, contacto e movimentos. As danças podem indicar direção e distância aproximada de recursos.', [
      ['Dança das campeiras', 'Movimentos no favo ajudam a orientar outras abelhas para fontes de alimento. A dança muda conforme a qualidade do recurso e as necessidades da colónia.'],
      ['Sinais químicos', 'Feromonas ajudam a coordenar tarefas e a responder a situações na colónia.'],
      ['Comportamento', 'Agitação e defensividade variam com clima, recursos, genética e maneio. Regista o contexto antes de interpretar uma mudança.']
    ], ['comunicação', 'dança', 'feromonas', 'comportamento'], ['Como comunicam as abelhas?', 'O que significa a dança?', 'Porque ficaram mais defensivas?']),

    // Doenças e sanidade
    guide('varroose', 'Varroose', 'A varroose é causada pelo ácaro Varroa destructor e pode enfraquecer colónias. A gestão combina monitorização, maneio e medicamentos veterinários autorizados.', [
      ['Monitorização', 'Usa um método reconhecido e regista data, colónia e resultado. A observação visual de algumas abelhas não substitui uma avaliação adequada.'],
      ['Plano sanitário', 'Segue o Programa Sanitário Apícola vigente e a lista DGAV de medicamentos autorizados. Respeita o folheto e pede orientação técnica; não improvises substâncias, doses ou calendários.'],
      ['Acompanhar resultados', 'Regista as intervenções e verifica a eficácia. A estratégia pode ter de considerar todas as colónias do apiário.']
    ], ['Varroa', 'ácaro', 'tratamento', 'monitorização'], ['Como se controla a varroose?', 'Como monitorizo a Varroa?', 'Que produto posso usar?'], ['dgav', 'varroa', 'woah']),
    guide('saude', 'Saúde geral das colónias', 'A saúde depende de parasitas, agentes infecciosos, nutrição, ambiente e maneio. A deteção precoce começa com observações e registos consistentes.', [
      ['Indicadores', 'Acompanha população adulta, criação, reservas, mortalidade, comportamento e evolução do peso. Compara a colónia consigo própria ao longo do tempo.'],
      ['Suspeita', 'Fotografa sinais e evita transportar quadros ou material entre apiários. Contacta técnico sanitário ou DGAV antes de movimentar colónias suspeitas.'],
      ['Prevenção', 'Mantém material limpo, evita pilhagem, acompanha Varroa e não reutilizes material de origem sanitária desconhecida sem aconselhamento.']
    ], ['saúde', 'sanidade', 'doença', 'mortalidade', 'prevenção'], ['Como saber se uma colónia está saudável?', 'O que fazer se encontrar abelhas mortas?', 'Como prevenir doenças?'], ['dgav', 'woah', 'fao']),
    guide('higiene', 'Higiene e biossegurança', 'A higiene reduz oportunidades de transmissão entre colónias. Limpa o material e segue orientações específicas perante suspeita sanitária.', [
      ['Durante visitas', 'Usa ferramentas limpas, evita trocar quadros sem necessidade e reduz derrames de mel que possam provocar pilhagem.'],
      ['Material', 'Guarda equipamento seco e protegido de pragas. Para desinfeção, usa apenas métodos adequados ao material e ao objetivo.'],
      ['Suspeitas', 'Não partilhes quadros ou equipamento de uma colónia suspeita. Contacta o técnico ou a autoridade veterinária.']
    ], ['higiene', 'limpeza', 'biossegurança', 'desinfeção'], ['Como limpar material apícola?', 'Posso trocar quadros?', 'O que faço com material de colmeia doente?'], ['dgav', 'fao']),
    guide('loques', 'Loque americana e loque europeia', 'As loques são doenças bacterianas da criação. Sinais suspeitos precisam de confirmação e orientação veterinária.', [
      ['Sinais possíveis', 'Criação irregular, larvas alteradas e opérculos afundados ou perfurados podem justificar suspeita, mas não confirmam a doença.'],
      ['O que fazer', 'Evita transportar material entre colónias e contacta prontamente a DGAV ou técnico sanitário. Regista e fotografa os sinais sem espalhar equipamento.'],
      ['Não improvisar', 'Não uses antibióticos, desinfetantes ou tratamentos caseiros. As medidas dependem do diagnóstico e das regras oficiais.']
    ], ['loque', 'loque americana', 'loque europeia', 'larvas'], ['Quais são os sinais de loque?', 'O que faço se suspeitar de loque?', 'Posso aproveitar quadros suspeitos?'], ['dgav', 'woah']),
    guide('colonia-sem-rainha', 'Suspeita de colónia sem rainha', 'A ausência de ovos recentes pode levantar suspeita, mas não confirma que a colónia esteja órfã. Considera o tempo e as condições da visita.', [
      ['Verificar', 'Observa ovos, larvas jovens, realeiras e comportamento. Uma rainha pode estar presente sem ser localizada.'],
      ['Confirmar', 'Regista a observação e pede ajuda experiente antes de introduzir uma rainha. Evita abrir repetidamente a colmeia em intervalos curtos.'],
      ['Postura irregular', 'Vários ovos por célula podem ter diferentes causas e não permitem um diagnóstico isolado.']
    ], ['sem rainha', 'órfã', 'sem ovos', 'postura'], ['Como confirmo que a colmeia não tem rainha?', 'Quanto espero antes de intervir?', 'O que significa haver vários ovos?']),
    guide('padrao-criacao', 'Padrão de criação', 'O padrão de criação é uma pista sobre a evolução da colónia, mas varia com época, rainha, alimento e saúde.', [
      ['Observar', 'Procura ovos, larvas, criação operculada, continuidade entre células e reservas próximas. Regista o quadro e a data.'],
      ['Falhas', 'Podem estar relacionadas com postura, ambiente, doença ou outras causas. A aparência sozinha não identifica o motivo.'],
      ['Pedir apoio', 'Se as falhas persistirem ou houver larvas alteradas, cheiro anormal ou mortalidade, consulta um técnico antes de mover material.']
    ], ['criação', 'padrão', 'alvéolos', 'falhas', 'larvas'], ['Como deve parecer a criação?', 'Porque há falhas?', 'Um padrão irregular significa doença?']),
    guide('nosemose', 'Nosemose', 'A nosemose é causada por microsporídios do género Nosema. Os sinais no campo são pouco específicos e a confirmação pode exigir análise laboratorial.', [
      ['Sinais e limites', 'Fraqueza ou manchas de fezes podem ter várias causas e não confirmam nosemose por si só.'],
      ['Diagnóstico', 'Regista a evolução e procura aconselhamento técnico. Consulta informação da DGAV e de laboratórios aprovados.'],
      ['Maneio', 'Mantém colónias com recursos adequados e material limpo. Não uses medicamentos sem indicação e autorização.']
    ], ['nosemose', 'Nosema', 'fraqueza', 'diagnóstico'], ['O que é a nosemose?', 'Como se confirma Nosema?', 'Manchas de fezes significam nosemose?'], ['dgav', 'woah']),
    guide('cria-giz', 'Cria-giz', 'A cria-giz é uma doença fúngica das larvas associada a Ascosphaera apis. A avaliação depende do conjunto de sinais.', [
      ['Aspeto possível', 'Larvas mumificadas, claras ou escuras, podem aparecer nas células ou à entrada. A confirmação cabe a técnico ou laboratório.'],
      ['Fatores de maneio', 'Acompanha força, estado da rainha, ventilação e humidade. Evita deixar colónias fracas com espaço excessivo.'],
      ['Intervenção', 'Regista a evolução e pede aconselhamento antes de substituir material ou aplicar produtos.']
    ], ['cria-giz', 'ascosferiose', 'fungo', 'larvas mumificadas'], ['O que é cria-giz?', 'Como reconheço larvas mumificadas?', 'Como ajudo uma colónia?'], ['dgav', 'fao']),

    // Pragas e ameaças
    guide('pragas', 'Pragas e predadores', 'Formigas, traças da cera, pequenos mamíferos e vespas podem afetar colmeias. A prevenção combina colónias equilibradas, equipamento em bom estado e observação.', [
      ['Inspeção', 'Verifica entrada, fundo, favos armazenados e sinais de roedura ou galerias. Identifica a espécie antes de decidir uma medida.'],
      ['Prevenção', 'Mantém o apiário organizado e guarda favos secos. Evita pesticidas ou armadilhas não seletivas.'],
      ['Praga desconhecida', 'Fotografa sem transportar o organismo ou material suspeito. Para espécies exóticas, contacta a DGAV.']
    ], ['pragas', 'predadores', 'formigas', 'traças', 'roedores'], ['Que pragas podem atacar a colmeia?', 'Como protejo favos guardados?', 'Como identifico uma praga?'], ['fao', 'dgav', 'woah']),
    guide('velutina', 'Vespa-velutina', 'A vespa-velutina pode capturar abelhas junto das colmeias. Suspeitas de ninhos devem ser comunicadas pelos canais oficiais; não tentes destruir o ninho.', [
      ['Observar', 'Regista local, data e fotografias a uma distância segura. Outras vespas nativas podem ser confundidas com a vespa-velutina.'],
      ['Comunicar', 'Usa a plataforma STOPvespa ou os canais indicados pelo ICNF e pelo município. A destruição de ninhos compete às entidades responsáveis.'],
      ['Armadilhas', 'Armadilhas não seletivas capturam polinizadores e insetos úteis. Não as coloques indiscriminadamente nem improvises misturas.']
    ], ['vespa velutina', 'vespa asiática', 'ninho', 'STOPvespa'], ['Como reconheço a vespa-velutina?', 'Onde comunico um ninho?', 'Devo destruir o ninho?'], ['icnf', 'stopvespa']),
    guide('aethina', 'Aethina tumida e pragas exóticas', 'Aethina tumida e Tropilaelaps são ameaças sanitárias reconhecidas. Uma suspeita deve ser tratada com prudência e comunicada às autoridades veterinárias.', [
      ['Identificação', 'Não concluas que um inseto é Aethina apenas por uma fotografia. Regista o local e evita transportar colmeias, quadros ou solo.'],
      ['Notificação', 'Contacta a DGAV ou o técnico sanitário para receber instruções. A deteção precoce apoia a vigilância oficial.'],
      ['Prevenção', 'Inspeciona colónias e material recebido e mantém registos da origem e movimentação.']
    ], ['Aethina tumida', 'escaravelho', 'Tropilaelaps', 'praga exótica'], ['O que é Aethina tumida?', 'O que faço perante um escaravelho desconhecido?', 'Que pragas exóticas existem?'], ['dgav', 'woah']),
    guide('traca', 'Traça da cera', 'As larvas de traças da cera danificam favos armazenados e podem proliferar em colónias fracas. Organizar o material ajuda a reduzir perdas.', [
      ['Sinais', 'Procura galerias, seda, resíduos e larvas em favos armazenados ou pouco ocupados.'],
      ['Prevenção', 'Guarda favos secos, inspeciona-os e evita armazenar material contaminado. Usa apenas métodos adequados ao equipamento.'],
      ['Colmeias ocupadas', 'Mantém o espaço proporcional à força da colónia. Não apliques produtos de armazenamento dentro de uma colmeia ocupada.']
    ], ['traça', 'Galleria mellonella', 'favos', 'armazenamento'], ['Como protejo favos da traça?', 'Que sinais deixa a traça?', 'A traça ataca colónias fortes?']),
    guide('pesticidas', 'Pesticidas e risco para abelhas', 'A exposição a produtos fitofarmacêuticos pode prejudicar polinizadores. Perante mortalidade anormal, regista os sinais e comunica o caso.', [
      ['Reduzir exposição', 'Mantém diálogo com agricultores vizinhos e acompanha avisos locais. Produtos fitofarmacêuticos devem respeitar autorizações e medidas oficiais de proteção.'],
      ['Suspeita', 'Fotografa, regista hora, tempo, culturas próximas e colmeias afetadas. Não recolhas resíduos sem orientação.'],
      ['Comunicar', 'Contacta DGAV, organização de apicultores ou técnico para saber como proceder e preservar informação útil.']
    ], ['pesticidas', 'intoxicação', 'mortalidade', 'fitofarmacêuticos'], ['O que faço se encontrar muitas abelhas mortas?', 'Como reduzo risco de pesticidas?', 'Como comunico uma suspeita?'], ['dgav', 'pollinators']),

    // Maneio do apiário
    guide('inspecao', 'Como fazer uma inspeção', 'Uma inspeção eficaz tem um objetivo, é breve e regista os elementos essenciais. Evita abrir a colmeia quando as condições são desfavoráveis.', [
      ['Preparar', 'Usa proteção limpa, prepara ferramentas com segurança e define o que queres verificar: criação, reservas, rainha, espaço ou um sinal específico.'],
      ['Observar', 'Trabalha com calma e evita esmagar abelhas. Observa população, criação, alimento, favos, pragas e comportamento.'],
      ['Registar e fechar', 'Anota data, colmeia, observações e intervenção. Fecha a colmeia e deixa o apiário seguro.']
    ], ['inspeção', 'visita', 'quadro', 'observação'], ['Como inspecionar uma colmeia?', 'O que observar numa visita?', 'Como registo uma inspeção?']),
    guide('estacoes', 'Maneio ao longo das estações', 'O calendário apícola em Portugal varia por região, altitude e meteorologia. Planeia pelas florações e pelas colónias, não apenas pelo mês.', [
      ['Primavera', 'Acompanha crescimento, criação, alimento e espaço. Uma floração pode ser seguida por escassez, por isso confirma reservas.'],
      ['Verão e fim de fluxo', 'Gere espaço e colheita com atenção à maturação do mel. Depois do fluxo, revê força, reservas e plano sanitário.'],
      ['Outono e inverno', 'Prepara as colónias para o período de menor atividade, verificando reservas, abrigo, ventilação e equipamento.']
    ], ['estações', 'calendário', 'primavera', 'verão', 'inverno'], ['O que fazer em cada estação?', 'Quando inspecionar na primavera?', 'O calendário é igual em todo o país?']),
    guide('reservas', 'Reservas de mel e pólen', 'As reservas sustentam a colónia quando há pouca entrada de alimento. A necessidade varia com população, duração da escassez, clima e colmeia.', [
      ['Avaliar', 'Observa favos com mel e pólen e acompanha o peso. O peso inclui equipamento, abelhas, criação e água, por isso compara a mesma colmeia ao longo do tempo.'],
      ['Não retirar em excesso', 'Considera fluxo e condições locais antes de colher. Não há um valor universal de reserva para todas as colmeias.'],
      ['Alimentação', 'Se as reservas forem insuficientes, decide tipo e momento com apoio experiente. Evita alimentação durante a colheita destinada ao consumo.']
    ], ['reservas', 'alimento', 'mel armazenado', 'pólen', 'fome'], ['Como sei se há reservas suficientes?', 'O peso indica a quantidade de mel?', 'Quanto mel deixar às abelhas?']),
    guide('apiario', 'Escolha do local do apiário', 'Um local adequado oferece água e recursos florais, abrigo e acesso seguro, respeitando pessoas, animais e regras locais.', [
      ['Terreno', 'Procura drenagem, proteção contra ventos fortes e acesso para manutenção. Considera sombra e exposição solar de acordo com o clima.'],
      ['Vizinhança', 'Orienta entradas para reduzir contacto com caminhos e zonas frequentadas. Confirma distâncias e obrigações legais junto da DGAV e do município.'],
      ['Ambiente', 'Regista florações, fontes de água, práticas agrícolas e sinais de predadores. A paisagem muda durante o ano.']
    ], ['local apiário', 'instalação', 'distâncias', 'localização'], ['Como escolher o local?', 'Que distâncias tenho de cumprir?', 'Que condições deve ter o terreno?'], ['fao', 'dgav']),
    guide('inverno', 'Preparação para o inverno', 'A preparação consiste em avaliar força, reservas, estado sanitário e proteção da colmeia, considerando o clima e a exposição do apiário.', [
      ['Antes do frio', 'Confirma população, reservas, espaço e plano sanitário. Revê estabilidade e proteção do equipamento.'],
      ['Abrigo e ventilação', 'Protege contra vento e entrada de água sem bloquear a ventilação necessária. Evita humidade persistente.'],
      ['Durante o inverno', 'Reduz perturbações. Observações externas e tendências de peso ajudam, mas não substituem avaliação se houver suspeita.']
    ], ['inverno', 'frio', 'reservas', 'ventilação'], ['Como preparar a colmeia?', 'Devo abrir a colmeia no inverno?', 'Como acompanhar reservas no frio?']),
    guide('forca-colonia', 'Avaliar a força da colónia', 'A força avalia-se pelo conjunto de abelhas adultas, criação, reservas e ocupação do espaço. Não há um número único válido para todos os modelos e épocas.', [
      ['Indicadores', 'Regista quadros cobertos de abelhas, extensão da criação, reservas e comportamento. Compara com observações anteriores.'],
      ['Mudanças', 'A colónia pode crescer ou diminuir com fluxo, enxameação, perda da rainha, doença ou meteorologia. Uma alteração rápida merece investigação.'],
      ['Apoio', 'Procura a causa antes de unir colónias, alimentar ou introduzir uma rainha. Pede aconselhamento para reduzir riscos sanitários.']
    ], ['força', 'colónia fraca', 'população', 'vigor'], ['Como avalio a força?', 'Quantos quadros deve ocupar?', 'O que fazer com uma colónia fraca?']),
    guide('agua-abelhas', 'Água para as abelhas', 'As abelhas usam água para várias necessidades da colónia. Uma fonte próxima pode reduzir a procura em locais indesejados.', [
      ['Fonte segura', 'Disponibiliza água limpa com pedras ou superfícies de pouso para reduzir afogamentos. Mantém a fonte estável e protegida de contaminação.'],
      ['Localização', 'Coloca a fonte antes de as abelhas criarem outra rotina. Se a mudares, observa se continuam a encontrá-la.'],
      ['Manutenção', 'Renova a água e limpa o recipiente. Evita água com pesticidas, fertilizantes ou detergentes.']
    ], ['água', 'bebedouro', 'fonte', 'afogamento'], ['As abelhas precisam de água?', 'Como fazer um bebedouro seguro?', 'Porque vão à piscina?']),
    guide('fluxo-nectar', 'Floração e fluxo de néctar', 'O fluxo de néctar depende das plantas, da meteorologia e do solo. A entrada de néctar e pólen varia entre apiários.', [
      ['Observar', 'Regista plantas em floração, atividade das campeiras e entrada de pólen. As abelhas podem recolher longe do apiário.'],
      ['Clima', 'Chuva, vento, calor extremo e secura alteram produção de néctar e atividade de voo. Uma floração abundante não garante fluxo estável.'],
      ['Planear', 'Usa observações locais para decidir sobre espaço, colheita ou apoio alimentar.']
    ], ['fluxo', 'floração', 'néctar', 'pólen'], ['Como sei se há fluxo de néctar?', 'Porque parou a entrada de mel?', 'Como planeio pelas florações?']),
    guide('nucleo', 'Núcleos de abelhas', 'Um núcleo é uma unidade pequena de colónia usada para criação, desenvolvimento ou transferência de abelhas.', [
      ['Antes de comprar', 'Confirma origem, estado sanitário, rainha, criação e reservas. Pergunta que documentação acompanha a unidade.'],
      ['Instalação', 'Usa equipamento compatível, reduz pilhagem e acompanha a aceitação e o crescimento sem abrir demasiado.'],
      ['Acompanhamento', 'Regista criação, população e reservas. Se houver sinais de doença, não transfiras quadros.']
    ], ['núcleo', 'nucleo', 'nuclei', 'compra de abelhas'], ['O que é um núcleo?', 'Como avaliar antes de comprar?', 'Como acompanhar o crescimento?']),
    guide('quadros-favos', 'Quadros e favos', 'Quadros e favos organizam criação e armazenamento. A sua posição, estado e higiene devem ser acompanhados.', [
      ['Inspeção', 'Observa criação, alimento, cera nova, deformações, resíduos e sinais de pragas. Mantém os quadros identificados.'],
      ['Renovação', 'Planeia substituir favos segundo estado e recomendações sanitárias. Não uses favos de origem duvidosa.'],
      ['Armazenamento', 'Guarda quadros secos, protegidos de contaminação e traças. Identifica origem e ano.']
    ], ['quadros', 'favos', 'cera', 'armazenamento'], ['Quando renovar os favos?', 'Como guardar quadros sem traça?', 'Posso passar um quadro para outra colmeia?']),
    guide('alimentacao-suplem', 'Alimentação suplementar', 'A alimentação pode ajudar quando faltam reservas, mas não substitui a avaliação da causa. A decisão deve proteger a colónia e a qualidade do mel.', [
      ['Confirmar necessidade', 'Avalia reservas, população, previsão de escassez e condições locais. Alimentação desnecessária pode estimular criação ou causar pilhagem.'],
      ['Escolher e aplicar', 'Escolhe alimento e momento com orientação experiente. Usa recipientes limpos e evita derrames.'],
      ['Separar da colheita', 'Não alimentes durante produção de mel destinado a colheita. Consulta regras sanitárias e rótulos se houver medicamento veterinário.']
    ], ['alimentação', 'suplemento', 'xarope', 'fondant'], ['Quando devo alimentar?', 'Que alimento suplementar usar?', 'Posso alimentar durante a colheita?'], ['fao', 'dgav', 'hygiene']),
    guide('divisao-colonia', 'Divisão de colónias', 'Dividir aumenta o número de unidades, mas reduz temporariamente a população e exige planeamento de rainha, criação, recursos e sanidade.', [
      ['Momento', 'Considera força, alimento, clima e estação. Não dividas uma colónia fraca ou suspeita de doença.'],
      ['Planeamento', 'Define como cada unidade ficará com criação, abelhas, reservas e uma solução reprodutiva. A técnica depende da experiência.'],
      ['Acompanhar', 'Regista a divisão e verifica aceitação da rainha, postura e evolução. Pede ajuda prática se necessário.']
    ], ['dividir', 'desdobramento', 'aumentar apiário'], ['Quando posso dividir?', 'Como evitar enfraquecer a colónia?', 'O que verificar depois?']),
    guide('uniao-colonias', 'União de colónias', 'A união pode ajudar em algumas situações, mas exige avaliar causa da fraqueza e estado sanitário das duas colónias.', [
      ['Antes de unir', 'Confirma que nenhuma tem suspeita de doença. Avalia rainha, criação, reservas e população.'],
      ['Riscos', 'Uma união mal planeada pode causar luta, perda de rainhas ou transmissão de agentes. Compatibilidade e método importam.'],
      ['Apoio', 'Pede orientação antes de intervir e regista quais colónias foram unidas.']
    ], ['unir colónias', 'junção', 'colónia fraca'], ['Quando unir colónias?', 'Posso unir uma colónia doente?', 'O que observar depois?'], ['fao', 'dgav']),

    // Colmeias e equipamento
    guide('equipamento', 'Equipamento de apicultura', 'O equipamento deve proteger o apicultor, permitir trabalhar com calma e estar limpo e em bom estado.', [
      ['Proteção', 'Véu, fato, luvas e calçado fechado devem ajustar-se e não ter rasgões. A proteção depende da tarefa e das colónias.'],
      ['Ferramentas', 'Formão, fumigador e material de registo são comuns. Limpa ferramentas entre apiários.'],
      ['Organização', 'Prepara tudo antes de abrir a colmeia e mantém calor e combustível afastados de materiais inflamáveis e alimentos.']
    ], ['equipamento', 'fato', 'véu', 'luvas', 'formão'], ['Que equipamento preciso?', 'Como escolher um fato?', 'Como manter ferramentas limpas?']),
    guide('componentes', 'Componentes de uma colmeia', 'Uma colmeia inclui partes que protegem a colónia, suportam quadros e organizam criação e armazenamento.', [
      ['Partes', 'Fundo, corpo ou ninho, quadros, alças, cobertura e entrada são componentes habituais. Alguns modelos têm excluidor de rainha.'],
      ['Funções', 'O ninho concentra criação e reservas próximas; as alças podem criar espaço para mel. A configuração varia conforme o modelo.'],
      ['Manutenção', 'Verifica estabilidade, madeira, encaixes, cobertura, drenagem e acessos de pragas.']
    ], ['fundo', 'ninho', 'alça', 'quadros', 'cobertura'], ['Quais são as partes da colmeia?', 'Para que serve a alça?', 'Como sei se precisa de reparação?']),
    guide('modelos-colmeia', 'Modelos de colmeia', 'Há vários modelos e formatos. A escolha depende da prática local, disponibilidade de peças e objetivo do apicultor.', [
      ['Escolher', 'Considera peso, formato dos quadros, facilidade de encontrar material e compatibilidade com o equipamento existente.'],
      ['Consistência', 'Manter um padrão facilita gestão e troca de componentes. Misturar formatos pode complicar inspeções e armazenamento.'],
      ['Aprendizagem', 'Aprende o maneio de um modelo com apicultor experiente antes de expandir.']
    ], ['Lusitana', 'Langstroth', 'modelos', 'padrão'], ['Qual é o melhor modelo?', 'O que considerar ao escolher?', 'Posso misturar formatos?']),

    // Ambiente e polinização
    guide('polinizacao', 'Polinização', 'Ao visitar flores, as abelhas transportam pólen e contribuem para a reprodução de muitas plantas. A polinização envolve também outros insetos.', [
      ['Importância', 'A polinização contribui para ecossistemas e para a produção de várias culturas. A dependência varia entre plantas.'],
      ['Boas práticas', 'Promove flora diversa, água segura e habitats de nidificação. Reduz exposição a pesticidas.'],
      ['Diversidade', 'A gestão de colmeias deve considerar a paisagem e os polinizadores nativos; mais colmeias não resolvem a perda de habitat.']
    ], ['polinização', 'polinizadores', 'flores', 'ecossistema'], ['Como ajudam na polinização?', 'Todas as plantas precisam de abelhas?', 'Como proteger polinizadores?'], ['pollinators', 'bees', 'fao']),
    guide('abelhas-nativas', 'Abelhas silvestres e nativas', 'Além da abelha-do-mel, existem muitas espécies silvestres com diferentes hábitos e locais de nidificação.', [
      ['Diversidade', 'Abelhas solitárias e sociais podem nidificar no solo, em cavidades ou em caules; muitas não vivem em colmeias manejadas.'],
      ['Apoiar habitats', 'Mantém flores variadas, solo e madeira adequados e reduz pesticidas. Evita perturbar ninhos naturais.'],
      ['Identificação', 'Nem todo inseto parecido é uma abelha melífera. Observa à distância e consulta guias de identificação antes de remover ninhos.']
    ], ['abelhas silvestres', 'nativas', 'solitárias', 'biodiversidade'], ['Quais são as abelhas nativas?', 'As solitárias produzem mel?', 'Como ajudar abelhas silvestres?'], ['pollinators', 'fao']),
    guide('flora', 'Flora útil para as abelhas', 'Uma paisagem com florações diversas ao longo do ano pode oferecer néctar e pólen em épocas diferentes.', [
      ['Diversidade', 'Considera espécies locais com épocas de floração distintas. A utilidade depende da região, do tempo e do acesso das abelhas.'],
      ['Planeamento', 'Regista florações e observa a atividade das colmeias. Um calendário local é mais útil do que uma lista genérica.'],
      ['Cuidados', 'Evita espécies invasoras e produtos perigosos para polinizadores. Consulta recomendações locais antes de plantar.']
    ], ['flora', 'plantas melíferas', 'néctar', 'pólen'], ['Que plantas ajudam as abelhas?', 'O que floresce ao longo do ano?', 'Como criar alimento para polinizadores?'], ['fao', 'pollinators']),

    // Mel e produtos da colmeia
    guide('mel', 'O que é o mel', 'O mel resulta da transformação e armazenamento pelas abelhas de néctar ou de outras secreções vegetais. A flora e a região influenciam aroma, cor e cristalização.', [
      ['Características', 'Cor, aroma, sabor e velocidade de cristalização variam naturalmente. Cristalizar não significa, por si só, que o mel esteja estragado.'],
      ['Qualidade', 'Maturação, higiene, manuseamento e armazenamento influenciam a qualidade. Evita contaminação e aquecimento excessivo.'],
      ['Venda', 'Se comercializares mel, confirma na DGAV as regras atuais de denominação, origem e rotulagem.']
    ], ['mel', 'cristalização', 'origem floral', 'qualidade'], ['Porque cristaliza o mel?', 'A cor indica qualidade?', 'Como guardar mel?'], ['hygiene', 'traceability', 'fao']),
    guide('produtos', 'Produtos da colmeia', 'A apicultura pode produzir mel, cera, pólen, própolis, geleia real e outros produtos, cada um com cuidados próprios.', [
      ['Origem e uso', 'Os produtos refletem a colónia e o ambiente. Não atribuas automaticamente efeitos médicos a um produto natural.'],
      ['Higiene', 'Usa utensílios limpos e recipientes adequados ao contacto com alimentos. Protege de calor, humidade e contaminação.'],
      ['Comercialização', 'Confirma na DGAV obrigações de produção, rastreabilidade, rotulagem e venda aplicáveis a cada produto.']
    ], ['produtos apícolas', 'mel', 'cera', 'pólen', 'própolis'], ['Que produtos se obtêm da colmeia?', 'Como os conservar?', 'Que regras existem para venda?'], ['dgav', 'hygiene', 'traceability']),
    guide('mel-higiene', 'Higiene na produção de mel', 'A extração e o acondicionamento do mel destinado ao consumo devem seguir boas práticas de higiene e prevenir contaminação.', [
      ['Espaço e utensílios', 'Usa local que permita limpeza, superfícies adequadas e utensílios próprios para contacto alimentar. Protege equipamentos de poeira, animais e químicos.'],
      ['Embalagens', 'Armazena embalagens limpas e fechadas. Materiais em contacto com mel não devem ser fonte de contaminação.'],
      ['Regras oficiais', 'A DGAV publica obrigações de higiene, rastreabilidade e rotulagem. Consulta a versão atual antes de iniciar atividade comercial.']
    ], ['higiene do mel', 'extração limpa', 'embalagem', 'contaminação'], ['Como manter extração higiénica?', 'Que embalagem posso usar?', 'Como evitar contaminar o mel?'], ['hygiene', 'traceability']),
    guide('colheita-mel', 'Colheita do mel', 'A colheita deve retirar mel maduro destinado à produção e deixar recursos para a colónia. O momento depende da floração e dos favos.', [
      ['Antes de colher', 'Confirma a maturação e evita colher favos com criação. Regista colmeia e data.'],
      ['Durante o trabalho', 'Evita contaminação e exposição prolongada. Usa ferramentas limpas e separa lotes quando necessário.'],
      ['Depois', 'Avalia reservas, força e estado sanitário. Armazena o mel em condições limpas e confirma obrigações oficiais.']
    ], ['colheita', 'mel maduro', 'extração', 'favos'], ['Quando posso colher?', 'Posso colher favos com criação?', 'Quanto mel deixar às abelhas?'], ['fao', 'hygiene', 'traceability']),
    guide('recolha-polen', 'Recolha de pólen', 'O pólen é uma fonte importante de proteína para a colónia. A recolha deve ser moderada e acompanhada.', [
      ['Avaliar', 'Considera população, criação, reservas de pólen, época e disponibilidade floral antes de usar um coletor.'],
      ['Higiene', 'Mantém o coletor limpo, reduz humidade e contaminação e conserva o produto adequadamente.'],
      ['Acompanhar', 'Observa a resposta da colónia e interrompe a recolha em períodos de escassez ou crescimento fraco.']
    ], ['pólen', 'coletor', 'proteína', 'recolha'], ['Como recolher sem prejudicar a colónia?', 'Quando não usar coletor?', 'Como conservar o pólen?'], ['fao', 'hygiene']),
    guide('cera-apicola', 'Cera de abelha', 'A cera é produzida pelas operárias e usada para construir favos. Renovação e armazenamento corretos ajudam a manter o material em boas condições.', [
      ['Favos', 'A cera sustenta criação e armazenamento. Alterações anormais devem ser avaliadas com atenção sanitária.'],
      ['Reciclagem', 'Separa cera limpa de material suspeito. Não mistures origens sem conhecer o histórico.'],
      ['Armazenamento', 'Protege de calor, pragas e contaminação. Usa processos adequados ao objetivo e à segurança do produto.']
    ], ['cera', 'favos velhos', 'reciclagem', 'armazenamento'], ['Quando renovar cera?', 'Como guardar cera?', 'Posso reaproveitar cera suspeita?'], ['fao', 'dgav']),
    guide('propolis', 'Própolis', 'A própolis é uma mistura resinosa recolhida pelas abelhas em plantas e usada para selar pequenas aberturas e revestir superfícies da colmeia.', [
      ['Função', 'A própolis contribui para a manutenção do ambiente interno. Quantidade e composição variam com flora e genética.'],
      ['Recolha', 'Usa equipamento próprio e evita danificar favos. Mantém a matéria-prima separada de resíduos e contaminantes.'],
      ['Alegações', 'Não assumas que um produto natural trata doenças. Para uso alimentar ou venda, consulta regras de segurança e rotulagem.']
    ], ['própolis', 'resina', 'recolha'], ['Para que usam própolis?', 'Como recolher?', 'Própolis é medicamento?'], ['fao', 'hygiene']),

    // Sensores, gestão e segurança
    guide('sensores', 'Sensores da MAIA: interpretar medições', 'Os sensores acompanham tendências de temperatura, humidade e peso, mas não fazem diagnóstico automático da colónia.', [
      ['Temperatura e humidade', 'Compara leituras feitas no mesmo local e pelo mesmo sensor. Posição, ventilação, sol, chuva e calibração alteram valores. Não escondas diferenças usando apenas a média.'],
      ['Peso', 'O peso inclui colmeia, equipamento, abelhas, criação, reservas e água. Regista colheitas, alimentação e mudanças de equipamento para interpretar a evolução.'],
      ['Limites', 'Uma leitura isolada não confirma doença, enxameação ou falta de rainha. Confirma o sensor e observa a colónia com segurança.']
    ], ['sensores', 'temperatura', 'humidade', 'peso', 'Arduino', 'ESP32', 'DHT11', 'DHT22', 'HX711'], ['O que significa a temperatura?', 'O peso mostra quanto mel existe?', 'Porque há diferença entre sensores?']),
    guide('registo', 'Registo e identificação de apiários', 'Identificação e registos ajudam a cumprir obrigações, localizar colmeias e acompanhar sanidade. Confirma formulários e prazos nas fontes oficiais atuais.', [
      ['Informação a manter', 'Organiza localização, identificação, existências, intervenções e contactos sanitários. Mantém cópias de segurança.'],
      ['Fontes oficiais', 'Consulta DGAV, SICOA e a direção regional competente para confirmar declarações, formulários, prazos e requisitos.'],
      ['Na MAIA', 'Os registos locais da MAIA não substituem declarações oficiais nem sistemas legais de rastreabilidade.']
    ], ['registo', 'declaração', 'SICOA', 'identificação'], ['Como registar um apiário?', 'Onde encontro formulários DGAV?', 'A MAIA substitui a declaração oficial?'], ['dgav', 'bees']),
    guide('transumancia', 'Movimentação e transumância', 'A movimentação de colmeias deve considerar sanidade, documentação, acesso ao terreno e regras oficiais. Confirma requisitos antes do transporte.', [
      ['Antes de deslocar', 'Verifica estabilidade, ventilação, meteorologia e saúde das colónias. Confirma autorização de acesso ao terreno de destino.'],
      ['Obrigações', 'A comunicação pode exigir formulário ou registo. Consulta DGAV e autoridade regional sobre procedimento e prazos vigentes.'],
      ['Depois', 'Regista data, origem, destino e colmeias. Observa adaptação, água disponível e comportamento.']
    ], ['transumância', 'movimentar', 'transporte', 'mudança de apiário'], ['Como deslocar colmeias?', 'Que formulário preciso?', 'O que verificar antes do transporte?'], ['dgav', 'fao']),
    guide('registos', 'Caderno de campo do apicultor', 'Um caderno de campo permite reconstruir o que aconteceu em cada colónia e comparar visitas, medições e intervenções.', [
      ['O que anotar', 'Regista data, colmeia, tempo, população, criação, reservas, sinais, medições e trabalho. Distingue observação de hipótese.'],
      ['Tratamentos e lotes', 'Anota produto, data e instruções oficiais, além dos períodos de segurança e lotes quando aplicável. Guarda a documentação exigida.'],
      ['Usar os dados', 'Compara tendências ao longo do tempo. A MAIA guarda dados neste navegador até ser ligada uma base de dados externa.']
    ], ['caderno de campo', 'histórico', 'visitas', 'tratamentos'], ['O que registar em cada visita?', 'Como acompanhar tratamentos?', 'Onde ficam os dados da MAIA?'], ['fao', 'dgav']),
    guide('picadas', 'Segurança perante picadas', 'Usa proteção e mantém pessoas e animais afastados da zona de voo. Dificuldade respiratória ou inchaço da face ou garganta é uma emergência.', [
      ['Prevenção', 'Usa fato e véu em bom estado, evita movimentos bruscos e mantém uma saída desimpedida. Se tens alergia conhecida, segue o plano do profissional de saúde.'],
      ['Depois de uma picada', 'Afasta-te e avisa um adulto ou responsável. Se houver dificuldade em respirar, sensação de desmaio ou inchaço da face ou garganta, liga 112 imediatamente.'],
      ['Limite da MAIA', 'A MAIA não substitui aconselhamento médico. Em reação grave, não adies a chamada de emergência.']
    ], ['picada', 'ferrão', 'alergia', 'anafilaxia', 'segurança'], ['O que faço se for picado?', 'Quando é uma emergência?', 'Como prevenir picadas?']),
    guide('fumigador', 'Uso seguro do fumigador', 'O fumigador pode ajudar a acalmar as abelhas quando usado com moderação. Como produz calor e fumo, exige atenção ao risco de incêndio.', [
      ['Uso', 'Usa fumo fresco e moderado. Evita excesso, que pode perturbar as abelhas e contaminar superfícies ou produtos.'],
      ['Incêndio', 'Acende e apaga numa zona segura, longe de vegetação seca e materiais inflamáveis. Confirma que está completamente extinto antes de guardar.'],
      ['Regras locais', 'Em períodos de risco podem existir restrições ao uso de fogo e equipamentos. Consulta avisos oficiais e regras do terreno.']
    ], ['fumigador', 'fumo', 'fogo', 'incêndio'], ['Como usar o fumigador?', 'Quanto fumo devo usar?', 'Posso usar em dia de risco de incêndio?'])
  ];

  window.MAIA_KNOWLEDGE = guides;
  window.MAIA_KNOWLEDGE_QUESTIONS = Object.fromEntries(guides.map(article => [article.id, article.questions]));
})();

