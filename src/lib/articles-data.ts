export interface Article {
  slug: string;
  title: string;
  subtitle: string;
  category:
    | 'Segurança'
    | 'Legislação'
    | 'Dicas para Pais'
    | 'Para Condutores'
    | 'Contratos';
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  author: {
    name: string;
    role: string;
  };
  excerpt: string;
  tags: string[];
  content: string;
}

export const ARTICLES: Article[] = [
  {
    slug: 'como-escolher-transporte-escolar-seguro',
    title:
      'Como escolher um transporte escolar seguro para seu filho: Guia Completo',
    subtitle:
      'Confira o checklist indispensável de vistorias, credenciais, equipamentos de segurança e dicas para contratar com tranquilidade.',
    category: 'Segurança',
    publishedAt: '2026-08-15',
    updatedAt: '2026-09-10',
    readTime: '9 min de leitura',
    author: {
      name: 'Equipe Editorial Alô Tio',
      role: 'Especialistas em Mobilidade e Transporte Escolar',
    },
    excerpt:
      'Saiba o que avaliar antes de contratar a van escolar do seu filho. Checklist completo com documentação obrigatória, vistorias, equipamentos do veículo e direitos dos pais.',
    tags: [
      'transporte escolar seguro',
      'van escolar',
      'segurança infantil',
      'contratar van escolar',
      'checklist para pais',
    ],
    content: `A escolha do transporte escolar é uma das decisões mais importantes que as famílias tomam a cada início de ano letivo ou mudança de escola. Colocar a segurança e o bem-estar de uma criança sob a responsabilidade de um terceiro exige cuidado, pesquisa prévia e verificação criteriosa de documentos.

No Brasil, o transporte escolar é uma atividade rigorosamente regulamentada pelo Código de Trânsito Brasileiro (CTB) e supervisionada pelos órgãos municipais de trânsito (como secretarias municipais de transportes ou autarquias como DTP, BHTrans, EPTC e similares). No entanto, a presença de veículos não autorizados ainda representa um risco silencioso em diversas cidades.

Para ajudar você a tomar a decisão correta e garantir a integridade dos seus filhos, elaboramos este guia detalhado com o passo a passo completo para a contratação segura.

---

## 1. Verificação da Autorização e Alvará do Município

O primeiro passo antes de qualquer contratação é conferir se tanto o motorista quanto o veículo possuem autorização válida expedida pelo órgão competente da sua cidade.

- **Alvará de Licença:** O município emite um termo ou autorização de tráfego que comprova que o veículo está cadastrado na frota oficial de transporte escolar.
- **Selo de Vistoria Semestral:** Por lei (Art. 136 do CTB), todo veículo escolar deve passar por inspeção técnica a cada seis meses. Geralmente, essa vistoria é identificada por um adesivo oficial afixado no para-brisa dianteiro com indicação do ano e semestre de validade.
- **Consulta Pública:** Na maioria dos municípios, as secretarias de transporte disponibilizam páginas na internet ou canais telefônicos onde os pais podem digitar a placa do veículo ou o número de cadastro (prefixo) para checar se a situação está regular.

> **Dica de Ouro:** Nunca feche negócio apenas por indicação verbal sem antes ver fisicamente a autorização municipal em dia ou consultar o prefixo no órgão de trânsito local.

---

## 2. Requisitos e Qualificações do Condutor

Quem conduz seu filho precisa atender a exigências legais muito específicas para estar habilitado ao transporte de estudantes:

1. **Carteira Nacional de Habilitação (CNH):** O condutor deve possuir CNH na categoria D ou E, além de constar a observação de que exerce atividade remunerada (EAR).
2. **Curso Especializado:** É obrigatória a conclusão e reciclagem periódica de curso específico para condutor de transporte escolar, homologado pelo Conselho Nacional de Trânsito (CONTRAN).
3. **Certidões Negativas:** O motorista deve apresentar certidão negativa do registro de distribuição criminal relativa aos crimes de homicídio, roubo, estupro e corrupção de menores (Art. 329 do CTB), renovada a cada cinco anos.
4. **Idade Mínima:** Ter idade igual ou superior a 21 anos.
5. **Histórico de Infrações:** Não ter cometido nenhuma infração gravíssima nos últimos 12 meses.

Converse abertamente com o condutor, pergunte há quanto tempo atua naquela rota e observe a atenção e cordialidade com que responde às suas dúvidas.

---

## 3. Itens Obrigatórios de Segurança no Veículo

Ao visitar a van ou o micro-ônibus escolar, faça uma checagem minuciosa dos seguintes itens:

- **Cintos de Segurança Individuais:** Deve haver um cinto de segurança em perfeitas condições para cada assento. O número de passageiros nunca pode ultrapassar a lotação máxima registrada no documento do veículo.
- **Tacógrafo (Registrador de Velocidade):** Dispositivo obrigatório que registra a velocidade praticada e os tempos de parada. O disco ou fita do tacógrafo deve estar em funcionamento regular com aferição em dia pelo INMETRO.
- **Faixa Amarela Padronizada:** Pintura ou adesivagem de faixa horizontal amarela na meia altura das laterais e traseira, com largura de 40 cm e os dizeres "ESCOLAR" em letras pretas (ou faixa preta com letras amarelas se a van for amarela).
- **Luzes Superiores:** Lanternas de luz branca, fosca ou amarela na parte dianteira superior e lanternas vermelhas na traseira superior.
- **Extintor de Incêndio:** Em conformidade com as normas vigentes de trânsito, com carga e dentro do prazo de validade.
- **Janelas com Travas de Segurança:** As aberturas dos vidros não devem permitir que a criança coloque a cabeça ou o corpo para fora (abertura máxima recomendada de 10 cm).

---

## 4. O Papel do Acompanhante / Monitor Escolar

Em muitos municípios, a legislação exige a presença de um(a) monitor(a) ou assistente de bordo para veículos que transportam crianças da Educação Infantil (geralmente menores de 7 anos). Mesmo onde não é obrigatório por lei, a presença do monitor é um grande diferencial de segurança:

- Ajuda no embarque e desembarque, garantindo que a criança desça sempre pelo lado da calçada.
- Assegura que todas as crianças permaneçam com o cinto de segurança afivelado durante todo o trajeto.
- Evita distrações do motorista com o comportamento das crianças na parte traseira, permitindo foco total na direção defensiva.
- Entrega a criança em mãos para o responsável ou profissional da escola credenciado.

---

## 5. Itinerário e Tempo Máximo de Percurso

Um erro comum é contratar o transporte sem avaliar a posição da sua residência na rota do motorista. 

- **Tempo Máximo Recomendado:** Especialistas em desenvolvimento infantil recomendam que a criança não fique mais do que 40 a 60 minutos dentro do veículo em cada viagem.
- **Ordem de Recolhimento:** Pergunte quem é o primeiro e o último aluno a ser pego e entregue. Uma criança que acorda às 5h30 para uma aula que começa às 7h30 terá seu rendimento e disposição prejudicados ao longo do ano.
- **Paradas Seguras:** Certifique-se de que o motorista para em locais seguros e não comete infrações como fila dupla em frente à escola.

---

## Checklist Rápido para os Pais

Antes de assinar o contrato, marque mentalmente ou no papel:

- [ ] Motorista possui CNH categoria D/E com observação de transporte escolar?
- [ ] Vistoria municipal está válida (selo no para-brisa conferido)?
- [ ] O veículo possui um cinto de segurança individual para cada lugar?
- [ ] Há tacógrafo com certificado de calibração do Inmetro?
- [ ] A van possui faixa escolar regulamentada de 40 cm?
- [ ] Há monitor(a) acompanhante para crianças pequenas?
- [ ] O tempo total de percurso é compatível com a rotina do seu filho?
- [ ] As referências com outros pais ou com a coordenação da escola foram favoráveis?
- [ ] Foi formalizado um contrato de prestação de serviços com regras claras?

Contratar com atenção e critério é a melhor forma de garantir a segurança dos pequenos e o sono tranquilo dos pais todos os dias letivos.`,
  },
  {
    slug: 'legislacao-transporte-escolar-ctb',
    title:
      'Legislação do Transporte Escolar no Brasil: O que diz o CTB e as Prefeituras',
    subtitle:
      'Entenda os artigos 136 a 139 do Código de Trânsito Brasileiro e as regras municipais para a condução de estudantes.',
    category: 'Legislação',
    publishedAt: '2026-08-20',
    updatedAt: '2026-09-08',
    readTime: '8 min de leitura',
    author: {
      name: 'Equipe Editorial Alô Tio',
      role: 'Especialistas em Legislação de Trânsito',
    },
    excerpt:
      'Conheça em detalhes o que a lei brasileira exige dos veículos e condutores de transporte escolar. Normas do CTB, vistorias obrigatórias e penalidades para irregulares.',
    tags: [
      'legislação trânsito',
      'CTB transporte escolar',
      'artigo 136 CTB',
      'regras van escolar',
      'detran escolar',
    ],
    content: `O transporte de estudantes no Brasil é regido principalmente pela Lei Federal nº 9.503/1997, o Código de Trânsito Brasileiro (CTB), especificamente em seu Capítulo XIII (Artigos 136 a 139), complementado por Resoluções do Conselho Nacional de Trânsito (CONTRAN) e legislações municipais próprias.

O objetivo do legislador ao criar um capítulo exclusivo para a condução coletiva de escolares foi blindar as crianças e adolescentes contra a negligência mecânica e condutores desqualificados. 

A seguir, dissecamos o que cada artigo da lei estabelece e quais são as obrigações legais de quem presta esse serviço.

---

## O Veículo: Exigências do Artigo 136 do CTB

De acordo com o Artigo 136 do CTB, os veículos especialmente destinados à condução coletiva de escolares somente poderão circular nas vias públicas com autorização emitida pelo órgão ou entidade executiva de trânsito dos Estados e do Distrito Federal (DETRAN), devendo cumprir os seguintes requisitos:

1. **Registro como Veículo de Aluguel:** O veículo precisa ser registrado na categoria aluguel, caracterizado pelas tradicionais placas vermelhas ou pelas placas padrão Mercosul com caracteres vermelhos sobre fundo branco.
2. **Pintura de Faixa Horizontal:** Pintura de faixa horizontal amarela na meia altura da carroceria, com 40 centímetros de largura, contendo a palavra "ESCOLAR" grafada em preto. Se o veículo tiver a carroceria originalmente amarela, a faixa deverá ser preta com a inscrição em amarelo.
3. **Inspeção Semestral Obrigatória:** Realização semestral de vistoria para verificação dos equipamentos de segurança e de freios, suspensão e sistemas mecânicos.
4. **Tacógrafo (Registrador Inalterável de Velocidade):** Equipamento registrador instantâneo inalterável de velocidade e tempo, aferido e lacrado periodicamente por técnicos credenciados pelo INMETRO.
5. **Lanternas de Identificação Escolar:** Lanternas de luz branca, fosca ou amarela dispostas nas extremidades da parte superior dianteira e lanternas de luz vermelha na extremidade da parte superior traseira.
6. **Cintos de Segurança em Número Igual à Lotação:** É expressamente proibido o transporte de escolares em pé ou sem cinto. O número de cintos de segurança deve corresponder exatamente ao número de passageiros autorizados.

---

## O Condutor: Exigências do Artigo 138 do CTB

Nem todo motorista habilitado pode conduzir transporte escolar. O Artigo 138 impõe barreiras rigorosas de qualificação pessoal e profissional:

- **Idade Mínima:** Ter idade igual ou superior a 21 anos.
- **Habilitação Categoria D:** O profissional deve estar habilitado, no mínimo, na categoria D (que permite a condução de passageiros com mais de 8 lugares além do condutor).
- **Sem Infrações Graves Recentes:** Não ter cometido nenhuma infração gravíssima nos últimos doze meses.
- **Curso de Formação Especializada:** Ser aprovado em curso específico para condutores de veículos de transporte escolar, ministrado por instituições credenciadas pelo DETRAN, com carga horária e matriz curricular definidas pelo CONTRAN, com atualização periódica a cada cinco anos.
- **Certidão Negativa de Antecedentes Criminais:** Conforme o Artigo 329 do CTB, é indispensável a apresentação de certidão negativa criminal pelos crimes de homicídio, roubo, estupro e corrupção de menores.

---

## A Competência Municipal

Enquanto o CTB define os parâmetros nacionais mínimos de segurança do veículo e do motorista, a Constituição Federal (Art. 30, V) atribui aos **Municípios** a competência para organizar e prestar os serviços de transporte de interesse local.

Por essa razão, a maioria das cidades brasileiras edita Leis Municipais ou Decretos que regulamentam:
- A idade máxima permitida para a van ou micro-ônibus (geralmente entre 10 e 15 anos de fabricação).
- O cadastramento de monitores escolares no veículo.
- Os pontos e bolsões de parada permitidos em frente às escolas públicas e particulares.
- O alvará anual de funcionamento e a tabela de taxas municipais.

---

## Consequências e Penalidades para o Transporte Clandestino

Conduzir veículo escolar sem a autorização exigida pelo Artigo 136 constitui infração gravíssima (Artigo 231, VIII do CTB e atualizações da Lei 13.855/2019):

- **Multa Gravíssima multiplicada.**
- **Remoção do Veículo ao Pátio:** O veículo é apreendido imediatamente.
- **Responsabilidade Civil e Criminal:** Em caso de acidente ou incidente com passageiros a bordo, o condutor clandestino responde civilmente por todos os danos e criminalmente por expor a vida ou a saúde de terceiros a perigo direto e iminente (Art. 132 do Código Penal).

Conhecer a legislação é o primeiro passo para exigir dos prestadores de serviço aquilo que a lei garante: o transporte seguro, responsável e digno para todas as crianças.`,
  },
  {
    slug: 'contrato-transporte-escolar-cuidados',
    title:
      'Contrato de Transporte Escolar: Direitos dos Pais, Deveres e Cuidados Essenciais',
    subtitle:
      'Veja quais cláusulas são indispensáveis, como funciona a cobrança nas férias escolares e o que o Código de Defesa do Consumidor diz sobre multas.',
    category: 'Contratos',
    publishedAt: '2026-08-25',
    updatedAt: '2026-09-05',
    readTime: '8 min de leitura',
    author: {
      name: 'Equipe Editorial Alô Tio',
      role: 'Especialistas em Direitos do Consumidor',
    },
    excerpt:
      'Tudo o que pais e transportadores precisam saber sobre o contrato de van escolar: pagamento nas férias, cancelamento, quebra do veículo e direitos do consumidor.',
    tags: [
      'contrato van escolar',
      'férias escolares pagamento',
      'procon transporte escolar',
      'direitos do consumidor',
      'mensalidade van',
    ],
    content: `A contratação do transporte escolar é uma relação jurídica de prestação de serviços enquadrada perfeitamente no Código de Defesa do Consumidor (Lei Federal nº 8.078/1990). Isso significa que os pais são consumidores e o transportador escolar (seja ele autônomo, MEI ou pessoa jurídica) é o fornecedor do serviço.

Apesar da relação de confiança e proximidade que comumente se estabelece entre as famílias e o "tio da van", a formalização de um contrato por escrito é fundamental para proteger ambas as partes, evitando desentendimentos futuros sobre valores, horários, férias e cancelamentos.

---

## 1. Cláusulas Indispensáveis no Contrato

Todo contrato de transporte escolar deve conter, com clareza e precisão:

- **Qualificação das Partes:** Nome completo, RG, CPF/CNPJ, endereço residencial/comercial e telefone tanto do contratante quanto do prestador de serviço.
- **Dados do Veículo:** Modelo, ano, placa e número do alvará municipal ou prefixo de autorização.
- **Itinerário e Horários:** Endereço exato de recolhimento da criança, endereço da escola de destino, turno (manhã ou tarde) e tolerância máxima de atraso pactuada para ambas as partes.
- **Preço e Forma de Pagamento:** Valor da mensalidade, data fixa de vencimento, modalidade de quitação (boleto, Pix ou transferência) e índice de reajuste anual.
- **Substituição em Caso de Pane:** Como será feito o transporte da criança se o veículo principal apresentar defeito mecânico ou estiver em manutenção.

---

## 2. A Cobrança nos Meses de Férias (Julho e Janeiro)

Uma das maiores fontes de dúvidas entre as famílias é a cobrança das mensalidades nos períodos de recesso escolar (julho) e férias de fim de ano (dezembro e janeiro).

### O que o PROCON e a Justiça estabelecem?
A cobrança durante as férias **é legal**, desde que esteja claramente prevista no contrato inicial e que corresponda ao plano anual de pagamento.

O custo da prestação do serviço de transporte escolar é calculado anualmente (incluindo seguro, impostos, amortização do veículo, manutenção preventiva e remuneração do profissional ao longo dos 12 meses). O prestador tem duas formas transparentes de cobrar esse valor:
1. **Em 10 parcelas:** Cobrança apenas de fevereiro a novembro (com parcelas de valor mensal maior).
2. **Em 12 parcelas iguais:** Diluição do custo anual de janeiro a dezembro (com parcelas mensais menores, inclusive nos meses de férias).

> **Atenção:** O que o transportador **não pode** fazer é cobrar as férias de forma surpresa ou impor uma cobrança extra sem que o contrato tenha estipulado previamente o número de parcelas que compõem a anuidade do serviço.

---

## 3. O que Acontece Quando a Van Quebra?

Falhas mecânicas imprevistas podem ocorrer com qualquer veículo. No entanto, a obrigação de garantir o transporte da criança continua existindo:

- O transportador deve providenciar um veículo substituto que atenda aos mesmos requisitos legais de segurança e conforto (van regularizada com cinto para todos).
- Caso o transportador não consiga providenciar outro veículo e os pais precisem arcar com táxi, aplicativo ou outro meio para levar e buscar o filho, o valor despendido deve ser reembolsado pelo prestador ou abatido na mensalidade seguinte mediante apresentação de recibo.

---

## 4. Faltas do Aluno e Cancelamento do Serviço

- **Faltas por Motivo Pessoal ou Saúde:** Se a criança adoecer ou faltar às aulas por qualquer motivo exclusivo da família, o transportador continua tendo o direito de receber a mensalidade integral. O veículo esteve disponível, a vaga foi reservada na rota e o trajeto continuou sendo percorrido.
- **Cancelamento e Multa Rescisória:** Se a família mudar de bairro ou de escola e precisar cancelar o contrato antes do término do ano letivo, o contrato pode prever multa rescisória. Contudo, essa multa **não pode ser abusiva**. O PROCON considera desproporcionais e nulas multas superiores a 10% ou 20% do valor restante das parcelas até o final do ano.

---

## Dica Final: Guarde Sempre uma Via Assinada

Nunca assine contratos em branco ou concorde com cláusulas verbais que alterem o que está escrito. Mantenha uma via física ou digitalizada assinada por ambas as partes e solicite recibos ou comprovantes a cada mensalidade paga. Essa organização garante a tranquilidade de todos e mantém o foco no que realmente importa: o trajeto seguro e feliz das crianças.`,
  },
  {
    slug: 'transporte-escolar-legalizado-vs-clandestino',
    title:
      'Transporte Escolar Legalizado vs. Clandestino: Os Riscos Invisíveis para as Crianças',
    subtitle:
      'Por que o transporte irregular cobra menos e quais perigos ele esconde por trás do preço baixo.',
    category: 'Segurança',
    publishedAt: '2026-08-30',
    updatedAt: '2026-09-02',
    readTime: '7 min de leitura',
    author: {
      name: 'Equipe Editorial Alô Tio',
      role: 'Especialistas em Trânsito e Mobilidade',
    },
    excerpt:
      'Entenda a diferença real entre o transporte escolar legalizado e o clandestino. Riscos de acidentes, falta de seguro para passageiros e como denunciar vans irregulares.',
    tags: [
      'transporte clandestino',
      'van clandestina',
      'segurança escolar',
      'perigo transporte irregular',
      'fiscalização detran',
    ],
    content: `Em muitas cidades e portas de colégios, pais se deparam com ofertas de transporte escolar com mensalidades significativamente inferiores às cobradas pela média do mercado. À primeira vista, a economia mensal pode parecer tentadora no orçamento doméstico. Mas você já parou para pensar em como o transporte clandestino consegue cobrar tão pouco?

A resposta é alarmante: o desconto no preço é obtido abrindo mão diretamente da segurança, das vistorias técnicas, do seguro dos passageiros e da checagem de antecedentes. 

Neste artigo, explicamos em detalhes os perigos invisíveis a que as famílias expõem seus filhos ao contratar um transporte irregular.

---

## 1. A Ausência de Vistoria Mecânica Obrigatória

Um veículo escolar regularizado é obrigado por lei federal a passar por **duas vistorias minuciosas por ano** nos postos credenciados pelo DETRAN e pelas prefeituras. Nessas inspeções são checados:
- Estado real do sistema de freios, discos e pastilhas.
- Integridade da suspensão, pivôs, terminais de direção e amortecedores.
- Estado dos pneus (proibição de pneus carecas ou remoldados em eixo dianteiro).
- Funcionamento do registrador inalterável de velocidade (tacógrafo).
- Fixação dos bancos e integridade dos cintos de segurança.

Os veículos clandestinos nunca passam por essas vistorias. Muitas vezes são vans com mais de 20 anos de uso, com manutenções precárias, que rodam até o limite da quebra mecânica, aumentando exponencialmente o risco de capotamentos e colisões graves.

---

## 2. A Inexistência de Seguro contra Acidentes a Passageiros (APP)

Para obter e renovar a licença de transporte escolar, o profissional legalizado é obrigado a contratar uma apólice de **Seguro de Acidentes Pessoais a Passageiros (APP)**. 

Esse seguro cobre:
- Despesas médicas e hospitalares de emergência em caso de acidente.
- Indenizações por invalidez temporária ou permanente.
- Amparo financeiro imediato aos familiares sem necessidade de disputas judiciais desgastantes.

No transporte clandestino, **não existe qualquer seguro de passageiros**. Se a van irregular se envolver em um acidente grave, o motorista muitas vezes não tem patrimônio para arcar com os tratamentos médicos necessários, deixando a família da criança completamente desamparada no momento mais crítico.

---

## 3. Quem Está Dirigindo? Falta de Checagem de Antecedentes

O condutor legalizado precisa comprovar idoneidade moral e ausência de antecedentes criminais específicos a cada renovação, além de passar por curso de direção defensiva e atendimento a emergências de saúde infantil.

No transporte clandestino:
- Não há qualquer garantia sobre o histórico do motorista ou de quem ele coloca dentro do veículo para ajudar.
- O motorista pode ter a CNH suspensa ou cassada por excesso de pontos ou infrações de embriaguez ao volante.
- Não há controle sobre lotação: crianças frequentemente são transportadas espremidas em número muito superior ao permitido, sentadas umas sobre as outras ou em banquetas improvisadas sem qualquer cinto de segurança.

---

## 4. O Constrangimento e Risco de Apreensão com Crianças a Bordo

As operações de fiscalização de trânsito (Polícia Militar, Guarda Municipal e órgãos de trânsito) são constantes nas imediações de colégios. 

Quando uma van clandestina é interceptada em blitz:
- O veículo é imediatamente autuado e removido por guincho ao depósito público.
- As crianças passam pelo trauma e constrangimento de presenciar a abordagem policial, ficando retidas até que os pais sejam localizados para buscá-las no local da blitz ou em postos policiais.
- O condutor irregular responde administrativamente e penalmente.

---

## Quadro Comparativo: Legalizado vs. Clandestino

| Critério | Transporte Legalizado | Transporte Clandestino |
| :--- | :--- | :--- |
| **Vistoria Técnica** | Semestral obrigatória em órgãos credenciados | Nenhuma fiscalização mecânica |
| **Seguro de Passageiros (APP)** | Apólice ativa obrigatória | Inexistente |
| **Antecedentes Criminais** | Certidões negativas periódicas exigidas | Sem checagem |
| **Equipamentos de Segurança** | Cintos para todos, tacógrafo lacrado, extintor | Frequente superlotação e sem cintos |
| **Identificação Visual** | Faixa de 40 cm "ESCOLAR" e número do alvará | Descaracterizado ou com adesivos falsos |
| **Embarque e Desembarque** | Locais autorizados pela prefeitura | Paradas irregulares com risco de atropelamento |

A vida e a segurança dos seus filhos não têm preço. O valor ligeiramente menor da mensalidade nunca compensará o risco incalculável de um acidente sem amparo ou de um trajeto sem segurança.`,
  },
  {
    slug: 'dicas-para-condutores-de-van-escolar',
    title:
      'Guia para Condutores Escolares: Gestão de Rotas, Manutenção e Confiança das Famílias',
    subtitle:
      'Boas práticas para profissionais de transporte escolar: como fidelizar clientes, reduzir custos com combustível e dirigir com excelência.',
    category: 'Para Condutores',
    publishedAt: '2026-09-01',
    updatedAt: '2026-09-09',
    readTime: '8 min de leitura',
    author: {
      name: 'Equipe Editorial Alô Tio',
      role: 'Especialistas em Gestão de Frotas e Transporte',
    },
    excerpt:
      'Dicas práticas para motoristas de transporte escolar melhorarem a gestão do seu negócio: planejamento de rotas, manutenção preventiva, pontualidade e relacionamento com os pais.',
    tags: [
      'dicas motorista van',
      'gestão transporte escolar',
      'manutenção van escolar',
      'rotas van escolar',
      'atendimento aos pais',
    ],
    content: `A profissão de condutor escolar — carinhosamente chamado de "Tio" ou "Tia" da van — é uma das mais nobres e de maior responsabilidade no trânsito urbano. Mais do que transportar passageiros do ponto A ao ponto B, o profissional cuida diariamente do bem mais precioso de dezenas de famílias.

Com o aumento dos custos operacionais (combustível, pneus, manutenção e licenciamentos), o transportador que deseja manter sua van cheia e ter um negócio sustentável e lucrativo precisa aliar direção segura a uma boa gestão financeira e de relacionamento.

Neste guia, reunimos as melhores práticas recomendadas por condutores experientes para transformar o seu serviço em referência na sua cidade.

---

## 1. Planejamento Inteligente de Rotas

O combustível e o desgaste mecânico representam as maiores fatias dos custos de uma van escolar. Uma rota mal planejada queima dinheiro e estressa as crianças com tempos excessivos no trânsito.

- **Agrupamento Geográfico Rigoroso:** Ao montar a turma do ano letivo, priorize alunos que residam no mesmo quadrante ou corredor viário. É preferível recusar um aluno muito distante da sua área natural de atendimento do que alongar o percurso de todos os outros em 30 minutos.
- **Teste de Horários Reais:** Antes do primeiro dia de aula, percorra a rota exatamente nos horários de pico em que você irá circular. O trânsito das 6h45 pode ser completamente diferente do trânsito das 7h15.
- **Rotas Alternativas Mapeadas:** Tenha sempre rotas de escape previamente estudadas para desviar de alagamentos, obras ou acidentes comuns nas vias arteriais da sua cidade.

---

## 2. Manutenção Preventiva: A Regra de Ouro da Economia

Esperar uma peça quebrar para consertar é a maneira mais cara e perigosa de gerenciar um veículo escolar. Além do prejuízo financeiro com reboque e diárias de oficina, a van parada causa transtorno imediato a dezenas de clientes.

- **Checklist Diário Matinal:**
  - Conferir a pressão dos pneus (sempre a frio) e inspecionar o estepe.
  - Checar o nível de óleo do motor e líquido de arrefecimento.
  - Testar todas as luzes: faróis, setas, luz de freio e lanternas superiores escolares.
  - Verificar a integridade e travamento de todos os fechos de cintos de segurança.
- **Revisão Periódica Programada:** Siga rigorosamente o manual do fabricante para troca de fluidos de freio, filtros de combustível, pastilhas, correia dentada e suspensão. Um motor bem regulado consome até 15% menos diesel ou gasolina.
- **Higienização Constante:** Mantenha o interior da van limpo, aspirado e bem ventilado. Um ambiente agradável causa uma impressão excelente nos pais nas primeiras semanas de aula.

---

## 3. Comunicação Transparente com os Pais

A pontualidade e a comunicação são os fatores que mais geram confiança e retenção de contratos ano após ano.

- **Canal de Avisos no WhatsApp:** Crie uma lista de transmissão ou grupo somente com permissão de administradores enviarem mensagens para avisar imprevistos.
- **Transparência em Caso de Atrasos:** Se houver um congestionamento anormal decorrente de acidente, envie um aviso breve aos pais com previsão de horário. O que gera ansiedade nas famílias não são 10 minutos de atraso, mas a falta de informação.
- **Trato Afetuoso e Respeitoso:** Conheça o nome de cada criança, seus hábitos e preferências. Crianças que se sentem felizes e acolhidas na van são as maiores promotoras do seu trabalho para novos pais.

---

## 4. Gestão Financeira e Formalização

Tratar o transporte escolar como uma empresa profissional protege seu patrimônio pessoal e abre portas:

- **Formalização como MEI:** O transportador escolar pode se cadastrar como Microempreendedor Individual (MEI - CNAE de transporte escolar), garantindo cobertura previdenciária (aposentadoria, auxílio-doença) e facilidade na emissão de notas fiscais para famílias que solicitam comprovação no Imposto de Renda.
- **Contratos Claros:** Sempre firme contratos com regras de vencimento, formas de cobrança nas férias e política de cancelamento. Isso elimina o estresse de inadimplência e estabelece profissionalismo desde o primeiro contato.

Ao manter seu veículo impecável, suas autorizações em dia e um relacionamento transparente com as famílias, sua vaga no transporte escolar se tornará concorrida e sua reputação crescerá organicamente por indicação.`,
  },
  {
    slug: 'direitos-dos-pais-no-transporte-escolar',
    title:
      'Direitos do Consumidor no Transporte Escolar: Dúvidas Mais Frequentes',
    subtitle:
      'O que o PROCON diz sobre pagamentos em feriados, rescisão de contrato, reajustes e cancelamento unilateral.',
    category: 'Dicas para Pais',
    publishedAt: '2026-09-03',
    updatedAt: '2026-09-11',
    readTime: '7 min de leitura',
    author: {
      name: 'Equipe Editorial Alô Tio',
      role: 'Consultoria Jurídica e Direitos do Consumidor',
    },
    excerpt:
      'Tire suas dúvidas sobre os direitos dos pais na contratação do transporte escolar: Procon, cancelamento, reajuste de mensalidades e responsabilidades do condutor.',
    tags: [
      'direitos dos pais',
      'procon van escolar',
      'dúvidas transporte escolar',
      'reajuste mensalidade van',
      'código defesa consumidor',
    ],
    content: `A contratação do transporte escolar envolve questões financeiras e contratuais que costumam gerar atritos entre contratantes e prestadores de serviço quando as regras não são previamente compreendidas.

Com o objetivo de esclarecer dúvidas recorrentes de pais e responsáveis, reunimos as respostas fundamentadas nas orientações dos órgãos de proteção ao consumidor (PROCON) e no Código de Defesa do Consumidor (CDC).

---

## 1. O motorista pode recusar pegar a criança na porta de casa?

Em regra, o transporte escolar convencional opera no sistema "porta a porta", recolhendo a criança na residência informada no contrato e deixando-a na escola.

Entretanto, há exceções legítimas:
- Se a rua da residência for de difícil acesso geométrico para o porte da van (vias muito estreitas, sem saída, ladeiras perigosas com risco de tombamento ou sem área de manobra).
- Em condomínios fechados onde a administração interna proíbe a circulação de veículos de grande porte, combinando-se o embarque na portaria principal.

Nesses casos excepcionais, o ponto de encontro deve ser expressamente acordado e delimitado no contrato de prestação de serviços para que ambas as partes concordem antes do início do ano letivo.

---

## 2. A criança adoeceu e faltou duas semanas. Tenho direito a desconto?

**Não.** Se a interrupção no comparecimento do aluno decorrer de motivo pessoal, doença ou viagem familiar, o valor da mensalidade deve ser pago integralmente.

Isso ocorre porque o transporte escolar não cobra por quilômetro rodado individualmente, mas sim pela disponibilização contínua da vaga na rota. Enquanto o aluno esteve ausente, o motorista manteve o assento reservado (não podendo preenchê-lo com outro estudante) e continuou tendo os mesmos custos fixos para percorrer o itinerário.

---

## 3. O transportador pode mudar o horário de passagem sem avisar?

**Não.** Alterações significativas no itinerário ou no horário fixado em contrato devem ser comunicadas com antecedência razoável aos responsáveis.

Atrasos pontuais ocasionados por intempéries climáticas ou acidentes de trânsito imprevisíveis são toleráveis dentro de uma margem razoável, mas a alteração sistemática de horários sem prévio consentimento pode configurar falha na prestação do serviço, permitindo a rescisão do contrato sem cobrança de multa para a família.

---

## 4. O contrato pode prever reajuste no meio do ano?

Em contratos com duração de um ano, o valor das mensalidades deve ser mantido fixo durante todo o período contratado, não sendo permitidos reajustes semestrais ou aleatórios sem previsão legal (Art. 2º da Lei Federal nº 10.192/2001).

O reajuste da anuidade só deve ocorrer ao término do período de 12 meses ou na renovação para o ano letivo seguinte, com base em índices oficiais de inflação (como IPCA ou INPC) ou aumentos devidamente justificados de custos operacionais pactuados em contrato.

---

## 5. Como agir se o serviço não estiver sendo prestado adequadamente?

Se o veículo estiver constantemente atrasado, apresentar problemas mecânicos repetitivos, transportar crianças sem cinto de segurança ou infringir regras municipais, a família deve:
1. **Registrar a reclamação formalmente:** Por mensagem escrita ou e-mail com o transportador, dando prazo para adequação.
2. **Rescindir com justa causa:** Se a falha persistir, o contrato pode ser rompido imediatamente sem o pagamento de multa rescisória, com base no Artigo 20 do Código de Defesa do Consumidor.
3. **Acionar os órgãos competentes:** Notificar o PROCON municipal para mediação de valores e comunicar o órgão de fiscalização de trânsito caso haja risco à segurança das crianças.

A relação entre família e condutor deve ser sempre pautada pelo diálogo respeitoso e pela priorização absoluta da segurança física e emocional dos pequenos passageiros.`,
  },
  {
    slug: 'checklist-vistoria-van-escolar-equipamentos-obrigatorios',
    title:
      'Checklist de Vistoria de Van Escolar: Conheça os Equipamentos Obrigatórios por Lei',
    subtitle:
      'Do cronotacógrafo aos cintos individuais, veja quais itens são exigidos pelo CTB e órgãos municipais para autorização do veículo.',
    category: 'Segurança',
    publishedAt: '2026-09-15',
    updatedAt: '2026-10-18',
    readTime: '10 min de leitura',
    author: {
      name: 'Equipe Editorial Alô Tio',
      role: 'Especialistas em Mobilidade e Transporte Escolar',
    },
    excerpt:
      'Guia técnico completo com todos os equipamentos obrigatórios exigidos em veículos de transporte escolar pelo Código de Trânsito Brasileiro e secretarias de transporte.',
    tags: [
      'vistoria escolar',
      'equipamentos obrigatorios',
      'cronotacografo',
      'cinto de seguranca',
      'artigo 136 ctb',
      'seguranca veicular',
    ],
    content: `A prestação do serviço de transporte coletivo de escolares é uma atividade de alta responsabilidade pública. Para que uma van, micro-ônibus ou ônibus escolar possa circular legalmente pelas ruas brasileiras, o Código de Trânsito Brasileiro (CTB), em seu Artigo 136, impõe requisitos rigorosos de segurança ativa e passiva.

Tanto pais quanto condutores devem conhecer em detalhes quais equipamentos e condições técnicas são indispensáveis para garantir que o trajeto diário ocorra sem riscos.

---

## 1. Faixa Amarela com Inscrição ESCOLAR

O primeiro elemento visual e obrigatório de identificação é a faixa horizontal na cor amarela, com 40 centímetros de largura, à meia altura da carroçaria ao longo de toda a extensão das partes laterais e traseira do veículo.

- **Cor e contraste:** A inscrição **ESCOLAR** deve ser feita com caracteres pretos de 20 centímetros de altura.
- **Veículos de cor amarela:** Caso a carroceria do veículo já seja amarela, a faixa deve ser obrigatoriamente preta com as letras em amarelo.
- **Proibição de publicidade:** A faixa não pode ser encoberta por propagandas, adesivos promocionais ou placas informativas.

---

## 2. Registrador Instantâneo e Inalterável de Velocidade e Tempo (Cronotacógrafo)

O cronotacógrafo é a "caixa preta" do transporte escolar. Ele registra de forma contínua a velocidade desenvolvida, a distância percorrida, os períodos de movimentação e as paradas do veículo.

- **Certificado do Inmetro:** O equipamento deve ser certificado pelo Inmetro e passar por aferição periódica obrigatória.
- **Preservação de registros:** Os discos diagrama ou registros digitais devem ser mantidos sob guarda do condutor ou empresa à disposição da fiscalização de trânsito em caso de auditorias ou perícias de acidentes.

---

## 3. Cintos de Segurança Individuais para Todos os Ocupantes

É expressamente proibido transportar crianças no colo ou compartilhar o mesmo cinto de segurança entre dois passageiros.

- Todo assento deve dispor de cinto de segurança individual em perfeito estado de funcionamento e retração.
- O veículo não pode transportar passageiros acima do limite homologado no Certificado de Registro e Licenciamento do Veículo (CRLV).
- Em vans escolares convencionais, a lotação deve respeitar a quantidade exata de bancos instalados de fábrica ou devidamente regularizados perante o Inmetro/Detran.

---

## 4. Lanternas de Advertência no Teto (Luzes de Embarque e Desembarque)

O veículo deve possuir lanternas de luz branca, fosca ou amarela na parte dianteira superior do teto, e lanternas de luz vermelha na parte traseira superior.

- Essas luzes intermitentes acionam-se para advertir os motoristas que trafegam na mesma via durante os momentos de parada para entrada ou descida de estudantes.
- Essa sinalização alerta os veículos vizinhos a reduzirem a velocidade e redobrarem a atenção com pedestres infantis nas proximidades.

---

## 5. Limitadores de Abertura de Janelas

Por medida preventiva contra quedas e projeção de membros do corpo para o exterior da van, as janelas corrediças devem possuir travas limitadoras:
- A abertura máxima dos vidros das janelas laterais não pode ultrapassar **10 centímetros**.
- Travas quebradas ou modificadas resultam em reprovação imediata na vistoria municipal.

---

## 6. Dispositivos de Visibilidade Adicional e Espelhos Auxiliares

Pontos cegos representam o maior perigo em veículos de grande porte ao redor de crianças:
- **Espelhos convexos adicionais:** Posicionados estrategicamente para enxergar pontos cegos na lateral direita e traseira.
- **Sensores ou câmeras de ré:** Equipamentos altamente recomendados e já obrigatórios em muitas legislações municipais para manobras seguras nas imediações das portas das escolas.

---

## 7. Extintor de Incêndio com Carga e Manômetro em Dia

Diferente de veículos de passeio leves comuns, veículos destinados ao transporte de passageiros continuam tendo a obrigatoriedade de extintor de incêndio com carga de pó químico ABC dentro do prazo de validade e com o ponteiro na faixa verde operacional.`,
  },
  {
    slug: 'adaptacao-escolar-e-primeira-viagem-de-van',
    title:
      'Primeira Vez na Van Escolar: Como Preparar a Criança e Facilitar a Adaptação',
    subtitle:
      'Estratégias práticas, acolhimento pelo monitor e orientações aos pais para uma transição tranquila e alegre no início do trajeto escolar.',
    category: 'Dicas para Pais',
    publishedAt: '2026-09-20',
    updatedAt: '2026-10-18',
    readTime: '8 min de leitura',
    author: {
      name: 'Equipe Editorial Alô Tio',
      role: 'Especialistas em Mobilidade e Transporte Escolar',
    },
    excerpt:
      'Como preparar os pequenos para a rotina da van escolar. Dicas de diálogo, familiarização prévia, regras de convivência e a importância do acolhimento do monitor.',
    tags: [
      'adaptacao escolar',
      'primeira viagem de van',
      'rotina escolar',
      'dicas para pais',
      'monitor escolar',
      'seguranca emocional',
    ],
    content: `O início da utilização da van escolar representa um marco importante na vida de uma criança e de seus responsáveis. Para muitos pequenos, é a primeira experiência de deslocamento diário sem a presença física direta dos pais, o que pode gerar uma mistura natural de entusiasmo, curiosidade e insegurança.

Uma transição bem planejada e amorosa transforma a van escolar em um espaço seguro de socialização, independência saudável e alegria.

---

## 1. Visita Prévia e Apresentação do Condutor e Monitor

Antes do primeiro dia letivo, agende um momento para apresentar a criança ao motorista e ao monitor (ou monitora) que farão o acompanhamento no trajeto:
- **Conhecer o veículo por dentro:** Deixe a criança subir na van vazia, sentar no banco e experimentar o cinto de segurança.
- **Criar laço de confiança:** Apresente o profissional com afeto (*"Este é o Tio Carlos e a Tia Juliana, que vão cuidar de você com todo carinho no caminho da escola"*).
- **Reduzir o medo do desconhecido:** Ao reconhecer o rosto do condutor e a cor do veículo no primeiro dia, o nível de estresse da criança cai drasticamente.

---

## 2. Alinhamento da Rotina Matinal sem Ansiedade

A pressa matinal é um dos maiores gatilhos de choro e ansiedade infantil:
- **Organize o material na véspera:** Mochila pronta, uniforme separado e lanches organizados evitam correria e estresse antes do horário previsto.
- **Esteja pronto 5 minutos antes:** Esperar a van na calçada ou portaria com tranquilidade evita a sensação de urgência que assusta a criança.
- **Despedidas curtas e afetuosas:** Despedidas excessivamente prolongadas ou com tom de apreensão comunicam insegurança para a criança. Um abraço caloroso, um sorriso confiante e um *"Boa aula, no final da tarde o Tio traz você de volta pra gente brincar!"* bastam.

---

## 3. Ensinando as Regras de Ouro de Segurança

Converse com a criança em linguagem simples e lúdica sobre as regras de convivência e segurança do veículo:
- **Cinto sempre afivelado:** O cinto só pode ser solto quando a monitora autorizar, após o veículo estacionar completamente na porta da escola.
- **Permanecer sentado:** Nunca se levantar com o veículo em movimento para pegar brinquedos ou conversar com colegas de outros bancos.
- **Braços e cabeça dentro do veículo:** Jamais colocar as mãos ou cabeça para fora da janela.
- **Respeito aos colegas:** Não gritar, não jogar objetos dentro da van e respeitar as orientações do condutor e monitor.

---

## 4. O Papel do Monitor Escolar na Adaptação

O monitor de transporte escolar desempenha função indispensável:
- Auxiliar no embarque, afivelar cintos e posicionar mochilas em locais seguros.
- Acolher crianças que estejam chorando com palavras de carinho, brinquedos ou músicas infantis durante o trajeto.
- Acompanhar os alunos da porta da van até a entrada da escola, entregando-os em mãos aos inspetores ou professores responsáveis.

Com paciência, diálogo e parceria sólida entre família e equipe da van, em poucos dias a viagem escolar se torna um dos momentos mais divertidos do dia da criança!`,
  },
  {
    slug: 'seguro-transporte-escolar-app-rcf-coberturas',
    title:
      'Seguro para Transporte Escolar: Entenda APP, RCF e as Coberturas Indispensáveis',
    subtitle:
      'Como funciona o seguro de acidentes pessoais a passageiros, limites de indenização e a importância dessa proteção para pais e transportadores.',
    category: 'Para Condutores',
    publishedAt: '2026-09-25',
    updatedAt: '2026-10-18',
    readTime: '9 min de leitura',
    author: {
      name: 'Equipe Editorial Alô Tio',
      role: 'Especialistas em Seguros e Mobilidade Urbana',
    },
    excerpt:
      'Tudo sobre seguros no transporte escolar: coberturas de APP (passageiros), DMHO (despesas médicas) e RCF-V (terceiros). Proteja seu patrimônio e seus alunos.',
    tags: [
      'seguro transporte escolar',
      'seguro app passageiros',
      'rcf-v terceiros',
      'cobertura dmho',
      'protecao veicular',
      'gestao de frotas',
    ],
    content: `A atividade do transporte escolar lida diariamente com vidas humanas insubstituíveis. Mesmo os motoristas mais experientes e cautelosos estão sujeitos a imprevistos, falhas mecânicas repentinas e imprudência de outros condutores no trânsito das cidades.

Ter uma apólice de seguro adequada não é apenas uma exigência da maioria dos órgãos reguladores municipais, mas sim um pilar de sobrevivência financeira para o condutor e de tranquilidade inegociável para as famílias atendidas.

---

## 1. O que é o Seguro APP (Acidentes Pessoais a Passageiros)?

O Seguro APP é a modalidade voltada exclusivamente para indenizar os passageiros transportados em caso de sinistro:
- **Morte Acidental:** Indenização financeira para a família do passageiro.
- **Invalidez Permanente Total ou Parcial por Acidente:** Suporte financeiro para custeio de reabilitação e adaptações necessárias.
- **Despesas Médicas, Hospitalares e Odontológicas (DMHO):** Cobertura fundamental que reembolsa ou arca com atendimento médico, exames, internações e medicamentos emergenciais logo após o acidente.

---

## 2. Responsabilidade Civil Facultativa de Veículos (RCF-V)

Enquanto o APP atende os passageiros que estão dentro da van, a cobertura de RCF protege contra danos provocados a pessoas e bens fora do veículo:
- **Danos Materiais:** Cobertura de colisões contra outros automóveis, postes, muros ou patrimônio público e privado.
- **Danos Corporais a Terceiros:** Indenização a pedestres, ciclistas ou ocupantes de outros veículos atingidos em um eventual sinistro.
- **Danos Morais:** Protege o transportador contra condenações judiciais por abalo moral decorrente do acidente.

---

## 3. Limites de Cobertura Recomendados

Em transporte escolar, apólices com valores de cobertura muito baixos podem ser insuficientes em ocorrências que envolvam múltiplos passageiros:
- A apólice de APP deve ter limite contratado **por assento homologado**, garantindo que todas as crianças a bordo estejam cobertas simultaneamente.
- Especialistas recomendam limites mínimos de R$ 50.000 a R$ 100.000 por passageiro para morte/invalidez, além de pelo menos R$ 10.000 a R$ 20.000 por ocupante em despesas médicas imediatas (DMHO).

---

## 4. O Seguro como Ferramenta de Credibilidade Comercial

Para o transportador autônomo, apresentar a apólice de seguro vigente durante a negociação com as famílias é um dos diferenciais mais persuasivos:
- Demonstra profissionalismo e respeito à vida das crianças.
- Gera segurança psicológica imediata para pais que estão indecisos entre concorrentes.
- Pode ser mencionado no próprio contrato de prestação de serviços com o número da apólice e nome da seguradora credenciada.`,
  },
  {
    slug: 'transporte-escolar-educacao-infantil-regras-cuidados',
    title:
      'Transporte Escolar na Educação Infantil: Regras de Embarque, Monitor e Cuidados',
    subtitle:
      'Diretrizes de segurança para crianças de creche e pré-escola, papel do auxiliar de bordo e procedimentos de entrega segura na escola.',
    category: 'Legislação',
    publishedAt: '2026-09-30',
    updatedAt: '2026-10-18',
    readTime: '9 min de leitura',
    author: {
      name: 'Equipe Editorial Alô Tio',
      role: 'Especialistas em Legislação de Trânsito',
    },
    excerpt:
      'Regras específicas para o transporte de crianças pequenas na educação infantil: exigência de monitor, dispositivos de retenção, procedimentos de portaria e segurança.',
    tags: [
      'educacao infantil',
      'transporte escolar criancas',
      'monitor escolar obrigatorio',
      'portaria da escola',
      'legislacao municipal',
      'seguranca na creche',
    ],
    content: `O transporte de crianças na faixa da primeira infância (de 0 a 5 anos, compreendendo creches e pré-escolas) requer cuidados operacionais muito superiores aos de estudantes mais velhos dos Ensinos Fundamental e Médio.

Crianças pequenas ainda não possuem percepção de risco formada, têm menor coordenação motora e necessitam de supervisão humana constante desde o momento em que saem do portão de casa até a entrega aos educadores na sala de aula.

---

## 1. A Obrigatoriedade do Monitor Escolar

Em diversas cidades brasileiras (como São Paulo, Curitiba, Belo Horizonte e Rio de Janeiro), as legislações municipais determinam a presença obrigatória de um monitor ou auxiliar de transporte escolar nos veículos que transportam crianças da Educação Infantil.

As principais atribuições do monitor incluem:
- Realizar o embarque e desembarque seguro, auxiliando na descida dos degraus da van.
- Conferir e travar os cintos de segurança de todas as crianças antes do veículo iniciar a marcha.
- Manter a ordem interna e o bem-estar emocional das crianças durante todo o percurso.
- Não permitir que qualquer criança se levante ou coloque membros para fora das janelas.
- Conduzir as crianças pessoalmente até a portaria interna ou dependências designadas pela direção da escola.

---

## 2. Protocolo de Identificação e Entrega das Crianças

Um dos momentos mais sensíveis no transporte da Educação Infantil é a transição de custódia na portaria:
- **Entrega nominal:** O motorista ou monitor só pode entregar o aluno a professores, coordenadores ou funcionários previamente autorizados pela escola.
- **Retorno para casa:** No desembarque da tarde, a criança nunca deve ser deixada sozinha na calçada. Ela só deve ser liberada perante a presença física do pai, mãe ou adulto formalmente autorizado em ficha de cadastro.
- **Caso não haja responsável em casa:** O condutor não pode deixar a criança com vizinhos sem autorização expressa prévia dos pais. O procedimento padrão é tentar contato telefônico e, em último caso, manter a criança em segurança na van até o término da rota para novo contato.

---

## 3. Dispositivos de Retenção e Resoluções do CONTRAN

Para veículos de transporte escolar da categoria micro-ônibus e ônibus com Peso Bruto Total (PBT) superior a 3,5 toneladas, as normas federais do CONTRAN estabelecem especificidades sobre o uso de cadeirinhas convencionais de automóveis de passeio, focando nos cintos de segurança adequados e na presença do monitor. No entanto, para vans menores com cintos de 3 pontos, o uso de assentos de elevação ou dispositivos específicos para os menores é uma prática altamente benéfica recomendada por entidades pediátricas.

---

## 4. Comunicação Direta com os Pais

Na Educação Infantil, criar um canal ágil de comunicação (como grupo de avisos ou mensagens com o monitor) traz enorme tranquilidade para as famílias:
- Notificação de imprevistos de trânsito ou alterações de ordem de desembarque.
- Avisos caso a criança apresente indisposição, febre ou sonolência excessiva durante o caminho.
- Confirmação de que o pequeno foi devidamente entregue à escola no início da manhã.

A segurança no transporte da Educação Infantil é construída na soma de equipamentos adequados, vigilância ativa e carinho pelo desenvolvimento dos pequenos.`,
  },
  {
    slug: 'mei-motorista-transporte-escolar-cnae-impostos-direitos',
    title:
      'MEI para Motorista de Transporte Escolar: CNAE, Impostos, Nota Fiscal e Direitos Previdenciários',
    subtitle:
      'Guia completo de formalização para o condutor escolar autônomo: como abrir seu CNPJ MEI, limites de faturamento, cobertura do INSS e emissão de recibos e notas.',
    category: 'Para Condutores',
    publishedAt: '2026-10-05',
    updatedAt: '2026-10-20',
    readTime: '11 min de leitura',
    author: {
      name: 'Equipe Editorial Alô Tio',
      role: 'Especialistas em Gestão e Contabilidade para Transporte Escolar',
    },
    excerpt:
      'Saiba como formalizar sua van escolar como MEI: qual CNAE escolher, valor da guia DAS mensal, auxílio-doença, aposentadoria, emissão de nota fiscal e organização financeira.',
    tags: [
      'mei transporte escolar',
      'cnae transporte escolar',
      'impostos van escolar',
      'nota fiscal transporte escolar',
      'inss motorista escolar',
      'gestao financeira van',
    ],
    content: `A formalização empresarial é um dos passos mais importantes na carreira do transportador escolar autônomo. Atuar com um CNPJ próprio não apenas facilita a comprovação de renda para financiar uma van mais nova com taxas reduzidas e descontos de fábrica (venda direta), como também garante proteção previdenciária pelo INSS para o motorista e sua família.

Neste guia completo, explicamos em detalhes como funciona o regime de Microempreendedor Individual (MEI) para o condutor de transporte escolar, quais são os códigos CNAE corretos, obrigações fiscais e quando vale a pena migrar para Microempresa (ME).

---

## 1. Qual é o CNAE Correto para Transporte Escolar no MEI?

Ao abrir ou atualizar o registro de Microempreendedor Individual no Portal do Empreendedor, o transportador escolar deve selecionar a ocupação específica regulamentada pela Classificação Nacional de Atividades Econômicas (CNAE):

- **CNAE Principal: 4924-8/00 — Transporte escolar**
- **Descrição oficial no MEI:** Transportador(a) Escolar Independente.

### Atenção à abrangência municipal vs. intermunicipal
A ocupação de Transportador Escolar Independente no MEI contempla a prestação de serviço de transporte de estudantes dentro do município (ou conforme regulamentação da região metropolitana autorizada). É importante destacar que o CNPJ MEI **não substitui o alvará municipal (prefixo)**: após abrir o MEI, o condutor deve apresentar o Certificado da Condição de Microempreendedor Individual (CCMEI) à secretaria de transportes ou órgão gestor da sua prefeitura para manter seu cadastro de permissionário ou autônomo ativo.

---

## 2. Quanto Custa o Imposto Mensal (Guia DAS-MEI)?

Uma das maiores vantagens do MEI para o tio e a tia da van é a carga tributária fixa e reduzida. O recolhimento é feito por meio de uma única guia mensal chamada **DAS (Documento de Arrecadação do Simples Nacional)**, com vencimento todo dia 20 de cada mês.

A guia DAS do transportador escolar municipal é composta por:
1. **Contribuição Previdenciária (INSS):** Equivalente a 5% do salário-mínimo vigente.
2. **ISS (Imposto Sobre Serviços):** Valor fixo mensal de R$ 5,00 destinado ao município.

Independentemente de você emitir 10 ou 30 recibos/contratos no mês (desde que dentro do teto anual de faturamento do MEI), o valor do boleto DAS permanece exatamente o mesmo.

---

## 3. Direitos Previdenciários (INSS) do Transportador MEI

Quem trabalha ao volante sabe que um problema de saúde, uma cirurgia ortopédica ou um afastamento médico pode comprometer imediatamente a renda familiar. Ao manter a guia DAS paga em dia, o motorista escolar passa a ter cobertura previdenciária oficial:

- **Auxílio por Incapacidade Temporária (antigo Auxílio-Doença):** Garantido após 12 meses de carência (ou sem carência em caso de acidente de qualquer natureza).
- **Salário-Maternidade:** Para as condutoras e monitoras formalizadas como MEI (carência de 10 contribuições mensais).
- **Aposentadoria por Idade:** Contagem de tempo de contribuição para aposentadoria junto ao INSS.
- **Pensão por Morte e Auxílio-Reclusão:** Proteção financeira para os dependentes legais do transportador.

> **Dica de planejamento:** Caso o transportador deseje se aposentar com valor superior a um salário-mínimo ou aproveitar a contagem para aposentadoria por tempo de contribuição, é possível realizar a complementação mensal de 15% por meio de guia GPS específica (código 1910), sob orientação contábil.

---

## 4. Contratação de Monitor(a) Escolar pelo MEI

O Microempreendedor Individual tem direito legal de contratar **até 1 (um) empregado registrado** (CLT) recebendo um salário-mínimo ou o piso salarial da categoria definido em convenção coletiva.

Isso é ideal para o transportador que precisa de um(a) **monitor(a) ou auxiliar de transporte escolar** fixo na van para atender crianças da Educação Infantil, recolhendo apenas 3% de INSS patronal e 8% de FGTS sobre a folha do auxiliar.

---

## 5. Emissão de Nota Fiscal (NFS-e) e Contratos com Pais e Empresas

- **Para pessoas físicas (pais e responsáveis):** A legislação do MEI dispensa a emissão obrigatória de Nota Fiscal eletrônica para consumidor pessoa física, a menos que o responsável solicite. Na prática, o contrato anual de prestação de serviços acompanhado dos comprovantes de pagamento mensal (PIX ou boleto bancário) já formaliza a relação jurídica.
- **Para pessoas jurídicas (escolas, prefeituras ou empresas que subsidiam auxílio-transporte aos filhos de funcionários):** A emissão da Nota Fiscal de Serviços Eletrônica (NFS-e) é obrigatória e hoje é realizada gratuitamente pelo Portal Nacional de Emissão de NFS-e ou pelo aplicativo NFS-e Mobile com o login Gov.br.

---

## 6. Organização Financeira: Separando Conta Pessoal e Conta da Van

Um erro comum entre transportadores autônomos é misturar o dinheiro das mensalidades recebidas no início do mês com as despesas domésticas da família, ficando sem caixa nos meses de vistoria, troca de pneus ou IPVA.

Boas práticas para manter sua operação saudável:
1. **Tenha uma conta bancária exclusiva para a van (PJ ou separada):** Receba todos os PIX de mensalidades nessa conta e pague combustível, oficina, seguro e monitor por ela.
2. **Crie o Fundo de Reserva de Férias e Vistoria:** Separe mensalmente de 10% a 15% do faturamento bruto em uma aplicação de liquidez diária (CDB 100% CDI) para cobrir as revisões semestrais de janeiro e julho.
3. **Emita a Declaração Anual (DASN-SIMEI):** Até o dia 31 de maio de cada ano, informe à Receita Federal o faturamento bruto total recebido no ano anterior para manter seu CNPJ 100% regular.`,
  },
  {
    slug: 'transporte-escolar-inclusivo-criancas-autistas-tea-pcd',
    title:
      'Transporte Escolar Inclusivo: Cuidados, Rotina e Adaptação para Crianças Autistas (TEA) e com Deficiência',
    subtitle:
      'Como preparar a rotina da van escolar, a comunicação com a família e o acolhimento sensorial para estudantes neurodivergentes e com mobilidade reduzida.',
    category: 'Dicas para Pais',
    publishedAt: '2026-10-09',
    updatedAt: '2026-10-22',
    readTime: '10 min de leitura',
    author: {
      name: 'Equipe Editorial Alô Tio',
      role: 'Especialistas em Educação Inclusiva e Segurança Infantil',
    },
    excerpt:
      'Guia prático para pais, condutores e monitores sobre transporte escolar inclusivo para crianças no espectro autista (TEA), TDAH e PCD: previsibilidade, estímulos sensoriais e segurança.',
    tags: [
      'transporte escolar inclusivo',
      'crianca autista van escolar',
      'tea transporte escolar',
      'inclusao escolar',
      'monitor transporte escolar',
      'acolhimento infantil',
    ],
    content: `O trajeto entre a casa e a escola faz parte da jornada pedagógica e emocional de toda criança. Para estudantes no Transtorno do Espectro Autista (TEA), com Transtorno do Déficit de Atenção com Hiperatividade (TDAH), síndrome de Down ou outras especificidades do neurodesenvolvimento e mobilidade, a viagem na van escolar pode ser um momento de grande autonomia e socialização — desde que conduzida com preparo, empatia e previsibilidade.

Neste artigo, reunimos orientações práticas para famílias, transportadores escolares e monitores construírem uma experiência segura, acolhedora e tranquila no transporte escolar inclusivo.

---

## 1. A Ficha de Acolhimento e Anamnese Sensorial

Antes do primeiro dia de aula, é fundamental que os pais e o transportador (junto com o monitor ou monitora da van) realizem uma conversa detalhada. Cada criança neurodivergente é única, e conhecer seus hábitos evita gatilhos de estresse durante o trânsito:

- **Hipersensibilidade auditiva:** A criança se incomoda com música alta no rádio, buzinas, sirenes ou conversas muito agitadas dentro da van? O uso de abafadores auriculares (fones redutores de ruído) durante o percurso costuma ajudar imensamente.
- **Sensibilidade térmica e tátil:** Algumas crianças sentem desconforto com o vento direto do ar-condicionado ou com o toque da faixa transversal do cinto de segurança no pescoço (o uso de protetores acolchoados macios de cinto resolve grande parte desse incômodo).
- **Comunicação verbal e não verbal:** Caso a criança seja não verbal ou utilize comunicação alternativa (CAA), o motorista e o monitor devem conhecer os sinais básicos que ela utiliza para expressar sede, calor, dor, vontade de ir ao banheiro ou desconforto.

---

## 2. Previsibilidade e Assento Fixo na Van

Crianças no espectro autista geralmente se sentem muito mais seguras quando a rotina segue um padrão previsível e estruturado:

1. **Assento fixo todos os dias:** Reservar sempre o mesmo banco na van escolar (preferencialmente próximo ao monitor ou em local com menor fluxo de passagem de outros colegas) reduz drasticamente a ansiedade no embarque.
2. **História Social (Social Story) antes do início das aulas:** Apresentar fotos da van, do motorista e da monitora para a criança nos dias que antecedem o início do transporte ajuda a criança a reconhecer rostos e ambientes familiares.
3. **Avisos prévios sobre mudanças na rota:** Se houver obra na rua, chuva forte que atrase o horário ou substituição temporária do veículo para manutenção, avise os pais com antecedência para que possam preparar a criança verbalmente ou visualmente em casa.

---

## 3. O Papel do Objeto de Transição e Regulação

Permitir que a criança leve consigo um objeto de autorregulação seguro (como um brinquedo macio, mordedor sensorial ou livro de figuras, evitando objetos rígidos ou pontiagudos que ofereçam risco em caso de frenagem brusca) ajuda a manter o foco e a calma durante congestionamentos.

O monitor escolar deve ser orientado a:
- Falar sempre em tom de voz calmo, claro e objetivo.
- Evitar segurar ou conter a criança bruscamente sem necessidade de segurança, explicando cada ação antes de realizá-la (*"Agora a tia vai fechar o seu cinto para a van começar a andar"*).
- Observar sinais iniciais de sobrecarga sensorial (como tapar os ouvidos, balançar o corpo com aflição ou choro) e agir preventivamente reduzindo o volume da TV/rádio e oferecendo acolhimento.

---

## 4. Prevenção de Fugas (Elopement) no Embarque e Desembarque

Muitas crianças pequenas ou neurodivergentes podem agir por impulso ao ver o portão da escola ou de casa aberto e correr em direção à calçada ou à via. Por isso, o protocolo de porta da van escolar deve ser rigoroso:

- A porta corrediça da van só deve ser aberta após o veículo estar **totalmente estacionado com freio de estacionamento acionado**.
- O monitor desce primeiro ou posiciona-se na base do degrau, segurando a mão da criança antes que o cinto seja destravado.
- A transição de entrega na portaria da escola deve ser feita **mão a mão** com o profissional de apoio escolar ou inspetor designado pelo colégio.

---

## 5. Parceria Transparente entre Família, Escola e Tio da Van

O sucesso do transporte inclusivo nasce da comunicação diária sem julgamentos. Quando a criança teve uma noite difícil de sono ou está passando por ajuste de medicação ou rotina terapêutica (ABA, fonoaudiologia, terapia ocupacional), um breve aviso pelo WhatsApp ao transportador pela manhã permite que toda a equipe da van redobre o carinho e a atenção naquele dia.`,
  },
  {
    slug: 'primeiros-socorros-protocolos-emergencia-transporte-escolar',
    title:
      'Primeiros Socorros e Protocolos de Emergência no Transporte Escolar: Guia Completo',
    subtitle:
      'Como agir diante de mal-estar súbito, engasgo, sangramento nasal, crise convulsiva ou pane mecânica durante a rota com estudantes a bordo.',
    category: 'Segurança',
    publishedAt: '2026-10-12',
    updatedAt: '2026-10-25',
    readTime: '11 min de leitura',
    author: {
      name: 'Equipe Editorial Alô Tio',
      role: 'Especialistas em Segurança Viária e Prevenção de Acidentes',
    },
    excerpt:
      'Procedimentos essenciais de emergência para condutores e monitores de vans escolares: manobra de desengasgo, convulsão, febre, pane na via e telefones de socorro.',
    tags: [
      'primeiros socorros transporte escolar',
      'protocolo emergencia van escolar',
      'seguranca infantil',
      'lei lucas primeiros socorros',
      'curso transporte escolar',
      'direcao defensiva',
    ],
    content: `Transportar dezenas de crianças e adolescentes todos os dias exige muito mais do que habilidade ao volante. O condutor escolar e seu monitor são os adultos responsáveis pela integridade física dos alunos durante todo o trajeto entre a residência e a instituição de ensino.

Inspirado nas diretrizes da **Lei Lucas (Lei Federal nº 13.722/2018)** — que tornou obrigatória a capacitação em noções básicas de primeiros socorros para profissionais da educação básica — e nos módulos do Curso Especializado para Condutores de Veículos de Transporte Escolar (SENATRAN/SEST SENAT), este guia detalha os protocolos fundamentais de prevenção e resposta a emergências a bordo.

---

## 1. Regra Número Um: Estacionar com Segurança Antes de Agir

Diante de qualquer intercorrência médica ou comportamental dentro da van (vômito, engasgo, choro intenso, sangramento nasal ou discussão entre alunos), o motorista **jamais deve tentar atender a criança enquanto dirige**.

O protocolo padrão de segurança viária determina:
1. Acionar imediatamente a seta e o pisca-alerta.
2. Reduzir a velocidade gradualmente e encostar o veículo em local seguro, fora da faixa de rolamento (recuo, rua lateral tranquila ou posto de combustível).
3. Acionar o freio de estacionamento e manter os demais alunos afivelados em seus bancos enquanto presta o auxílio junto ao monitor.

---

## 2. Como Agir nas Ocorrências Infantis Mais Comuns

### A) Engasgo (Obstrução de Vias Aéreas por Corpo Estranho — OVACE)
Por segurança, a recomendação principal nas vans escolares é **não consumir alimentos, balas, pirulitos ou chicletes com o veículo em movimento**, pois uma frenagem ou lombada pode causar aspiração e engasgo grave.
- **Engasgo parcial (a criança tosse, chora ou consegue emitir sons):** Incentive a criança a continuar tossindo com força e não dê tapas nas costas nem ofereça água, pois isso pode deslocar o alimento para uma obstrução total.
- **Engasgo total (a criança não emite som, leva as mãos ao pescoço ou apresenta lábios arroxeados):** Peça imediatamente para o monitor ou passageiro mais velho ligar para o **192 (SAMU)** ou **193 (Corpo de Bombeiros)** e aplique a **Manobra de Heimlich** (compressões abdominais em "J" para dentro e para cima, logo acima do umbigo e abaixo do osso esterno, posicionando-se ajoelhado atrás da criança) até a desobstrução.

### B) Sangramento Nasal (Epistaxe)
Muito comum em dias de tempo seco ou calor intenso dentro do veículo:
- **O que fazer:** Mantenha a criança sentada com a cabeça levemente inclinada **para a frente** (nunca incline a cabeça para trás, para evitar que a criança engula ou aspire o sangue, o que provoca náuseas e vômitos).
- Comprima suavemente a parte macia da narina afetada com gaze ou lenço limpo por 5 a 10 minutos contínuos e avise os pais.

### C) Crise Convulsiva ou Febril
Caso uma criança apresente crise convulsiva durante o percurso:
- **Proteja a cabeça:** Apoie a cabeça da criança sobre uma mochila macia ou casaco dobrado para evitar traumas contra a estrutura do banco ou janela.
- **Lateralize o corpo:** Vire a criança delicadamente de lado (posição lateral de segurança) para evitar que a saliva ou eventual vômito bloqueie a respiração.
- **O que NUNCA fazer:** Jamais tente puxar ou segurar a língua da criança, não coloque dedos ou objetos dentro da boca e não ofereça água ou medicamentos durante ou logo após a crise.
- Cronometre o tempo da crise, acione o **SAMU (192)** imediatamente e comunique a família.

### D) Enjoo de Movimento (Cinetose) e Vômito
- Crianças com tendência a enjoo no trânsito devem viajar nos **bancos dianteiros da área de passageiros**, onde a percepção de balanço lateral é menor e há visão do horizonte.
- Mantenha sempre sacos plásticos higiênicos impermeáveis, lenços umedecidos, papel-toalha e álcool 70% em compartimento de fácil acesso do monitor.

---

## 3. Protocolo em Caso de Pane Mecânica ou Pneu Furado na Rota

Se o veículo apresentar falha mecânica, superaquecimento ou pneu furado com alunos a bordo:
1. Estacione em local seguro e sinalize a via com o triângulo de segurança a pelo menos 30 metros (ou mais, conforme a velocidade da via).
2. **Avalie o risco do entorno:** Em vias urbanas tranquilas, manter as crianças sentadas com cinto afivelado dentro da van costuma ser mais seguro do que desembarcá-las em calçadas estreitas. Já em rodovias ou vias expressas com risco de colisão traseira, todos os passageiros devem desembarcar pela porta lateral voltada para o acostamento sob condução do monitor e aguardar em área protegida além da defensa metálica (guard-rail), longe da pista.
3. Acione o colega transportador de **apoio mútuo (van parceira credenciada)** da mesma região e avise imediatamente os pais no grupo ou lista de transmissão sobre o transbordo seguro e a previsão atualizada de chegada.

---

## 4. A Ficha de Emergência de Bordo

Todo transportador escolar profissional deve manter uma ficha impressa plastificada (e também salva offline no celular) contendo para cada aluno:
- Nome completo da criança, data de nascimento e escola/turno.
- Telefones do pai, da mãe e de um terceiro contato de emergência (avós ou tios).
- Informação sobre plano de saúde, hospital de referência, alergias graves informadas pela família e medicamentos de uso contínuo.
- Telefones rápidos de emergência: **192 (SAMU)**, **193 (Bombeiros)** e **190 (Polícia Militar)**.`,
  },
  {
    slug: 'como-calcular-preco-mensalidade-transporte-escolar-planilha-custos',
    title:
      'Como Calcular o Preço da Mensalidade Escolar: Planilha de Custos Fixos, Variáveis e Margem',
    subtitle:
      'Aprenda a precificar corretamente a mensalidade da sua van escolar sem trabalhar no prejuízo: cálculo de custo por quilômetro, depreciação da frota e ponto de equilíbrio.',
    category: 'Para Condutores',
    publishedAt: '2026-10-16',
    updatedAt: '2026-10-28',
    readTime: '12 min de leitura',
    author: {
      name: 'Equipe Editorial Alô Tio',
      role: 'Especialistas em Economia e Gestão de Transporte Escolar',
    },
    excerpt:
      'Passo a passo matemático para calcular a mensalidade do transporte escolar: como somar diesel, pneus, manutenção, depreciação, seguro, monitor e pró-labore por aluno.',
    tags: [
      'calcular mensalidade transporte escolar',
      'preco van escolar',
      'planilha custos transporte escolar',
      'custo por km van escolar',
      'lucro transporte escolar',
      'reajuste anual van escolar',
    ],
    content: `Uma das maiores armadilhas financeiras no transporte escolar é definir o preço da mensalidade apenas copiando o valor cobrado pelo colega da mesma escola — ou, pior ainda, baixando o preço sem conhecer o próprio custo real por quilômetro rodado.

Quando o transportador considera apenas o gasto imediato com óleo diesel e esquece de incluir a **depreciação da van**, o desgaste de pneus, o fundo de manutenção mecânica e o seu próprio salário (pró-labore), ele corre o risco de acumular prejuízo silencioso e não ter capital para trocar de veículo quando atingir o limite de idade da prefeitura.

Neste guia prático, ensinamos a metodologia profissional de formação de preços aplicada ao transporte escolar (que você também pode simular gratuitamente na nossa **[Calculadora de Custos e Mensalidade](/ferramentas/calculadora-mensalidade)**).

---

## 1. Entendendo a Diferença entre Custos Fixos e Custos Variáveis

Na contabilidade do transporte escolar, todas as despesas da operação dividem-se em dois grandes grupos:

### A) Custos Fixos Mensais (Existem mesmo com a van parada nas férias)
São aqueles que você paga todos os meses ou anualmente (divididos por 12 meses), independentemente da quilometragem rodada:
1. **Remuneração do Monitor(a) Escolar:** Salário mensal + encargos (FGTS, INSS, provisão de 13º salário e férias, equivalentes a cerca de 1/12 avos adicionais por mês).
2. **Seguro do Veículo + Seguro APP/RCF:** Valor anual da apólice ou proteção veicular dividido por 12.
3. **Impostos e Taxas de Licenciamento:** IPVA anual, taxas de vistoria semestral da prefeitura/DETRAN, aferição bienal do tacógrafo (INMETRO), guia DAS-MEI ou Simples Nacional e mensalidade do sindicato/associação, tudo rateado por 12 meses.
4. **Depreciação Mensal da Van:** Todo veículo comercial perde valor de mercado com o uso e o passar dos anos. Se uma van avaliada em R$ 180.000 desvaloriza cerca de 8% a 10% ao ano, isso representa **R$ 1.200 a R$ 1.500 por mês** que precisam retornar na mensalidade para que você consiga renovar a frota no futuro.
5. **Pró-Labore do Condutor:** O valor justo pelo seu trabalho diário como motorista profissional e gestor das rotas.

### B) Custos Variáveis (Proporcionais aos quilômetros rodados)
Variam diretamente conforme a extensão das rotas nos turnos da manhã, meio-dia e tarde:
1. **Combustível (Diesel S10):** Calculado pela fórmula: *(Quilometragem mensal total ÷ Consumo médio da van em km/L) × Preço do litro do diesel*.
2. **Pneus:** Um jogo de 4 pneus de carga (linha comercial "C" de 8 ou 10 lonas) dura em média de 45.000 a 55.000 km. Divida o custo de um jogo novo pela vida útil em km e multiplique pela quilometragem mensal.
3. **Manutenção Preventiva e Corretiva:** Troca de óleo e filtros a cada 10.000 km, pastilhas e discos de freio, kit de embreagem, suspensão, correia dentada e bateria.

---

## 2. Exemplo Prático de Cálculo de Mensalidade

Imagine uma van escolar de **15 lugares** que roda **100 km por dia letivo** (cerca de 2.200 km por mês em 22 dias úteis), com consumo urbano médio de **8,5 km/L** de Diesel S10 a **R$ 6,10/L**:

- **Gasto mensal com Diesel:** (2.200 ÷ 8,5) × R$ 6,10 = **R$ 1.578,80**
- **Provisão mensal de Manutenção e Pneus:** **R$ 1.150,00**
- **Taxas, IPVA, Vistoria, Seguro APP/Casco e MEI (média mensal):** **R$ 950,00**
- **Depreciação / Reserva para troca de frota:** **R$ 1.300,00**
- **Auxiliar / Monitora (meio período ou integral + provisões):** **R$ 1.900,00**
- **Pró-labore desejado pelo condutor:** **R$ 5.500,00**

**Custo Operacional Total Mensal:** **R$ 12.378,80**

### Quantos alunos pagantes você atende nos turnos?
Se a van opera em **2 turnos completos** com taxa de ocupação média saudável de **26 alunos transportados** (considerando capacidade de 15 lugares por viagem com pequena margem de vacância):
- **Custo de equilíbrio por aluno:** R$ 12.378,80 ÷ 26 alunos = **R$ 476,10**
- Adicionando **15% de margem de segurança operacional** (para inadimplência eventual, reajustes repentinos do diesel no meio do ano e investimentos):
- **Mensalidade ideal sugerida para essa rota:** **R$ 547,50 a R$ 560,00 por aluno**.

---

## 3. Critérios para Precificação Diferenciada por Rota ou Turno

Nem todo passageiro gera o mesmo custo operacional para a van escolar. Você pode estruturar sua tabela comercial com critérios transparentes:
- **Raio de distância (Zonas de embarque):** Alunos que moram a menos de 3 km da escola em ruas de acesso direto têm custo menor de tempo e combustível do que alunos em condomínios afastados que adicionam 15 minutos e 6 km extras ao roteiro.
- **Transporte em período integral ou meio trecho (só ida ou só volta):** Muitos transportadores aplicam desconto de apenas 20% a 30% na modalidade "só ida" ou "só volta" quando não é possível preencher a outra metade da vaga com outro aluno no mesmo turno.
- **Desconto para irmãos:** É prática tradicional conceder de 5% a 10% de desconto na segunda mensalidade para irmãos que embarcam no mesmo endereço, pois há economia real de tempo de parada única na porta da residência.

> **Teste agora com os números reais da sua van:** Acesse gratuitamente a nossa **[Calculadora de Custos e Mensalidade](/ferramentas/calculadora-mensalidade)** para simular seu preço ideal por aluno em menos de 1 minuto.`,
  },
  {
    slug: 'regras-prefeituras-vans-escolares-capitais-dtp-bhtrans-urbs-eptc-smtr',
    title:
      'Regras das Prefeituras para Vans Escolares nas Capitais: DTP-SP, BHTrans, URBS, EPTC e SMTR-RJ',
    subtitle:
      'Panorama comparativo das exigências municipais de idade máxima da frota, identidade visual, vistoria semestral e obrigatoriedade de monitor nas principais capitais.',
    category: 'Legislação',
    publishedAt: '2026-10-19',
    updatedAt: '2026-10-30',
    readTime: '12 min de leitura',
    author: {
      name: 'Equipe Editorial Alô Tio',
      role: 'Especialistas em Legislação Municipal de Transporte Escolar',
    },
    excerpt:
      'Compare as regras municipais para transporte escolar em São Paulo (DTP), Belo Horizonte (BHTrans/Sumob), Curitiba (URBS), Porto Alegre (EPTC) e Rio de Janeiro (SMTR).',
    tags: [
      'dtp sp transporte escolar',
      'bhtrans transporte escolar',
      'urbs curitiba van escolar',
      'eptc porto alegre escolar',
      'smtr rj transporte escolar',
      'idade maxima van escolar',
    ],
    content: `Embora os Artigos 136 a 139 do Código de Trânsito Brasileiro (CTB) estabeleçam a base legal nacional para o transporte coletivo de escolares, o Artigo 139 do próprio CTB determina expressamente que **os municípios têm competência para editar normas complementares** sobre o licenciamento, a idade máxima dos veículos, a padronização visual e as regras de operação local.

Na prática, isso significa que um veículo ou procedimento aprovado em uma cidade pode ter exigências adicionais na cidade vizinha. Neste guia comparativo, reunimos os principais requisitos dos órgãos gestores das maiores capitais brasileiras para orientar tanto os transportadores quanto as famílias que desejam verificar a regularidade da van escolar.

---

## 1. São Paulo / SP — DTP (Departamento de Transportes Públicos)

Na capital paulista, o serviço é regulamentado pela Secretaria Municipal de Mobilidade e Trânsito (SMT) por meio do **DTP**, sendo conhecido tradicionalmente pela sigla **TEG** (na rede pública gratuita) e pelo transporte escolar particular credenciado:

- **Identificação oficial:** Todo veículo regularizado possui o **CRM (Certificado de Registro Municipal)** da van e o **CMC (Cadastro Municipal de Condutores)** do motorista, além do número de prefixo estampado na carroceria e selo de vistoria no para-brisa.
- **Monitor escolar:** A legislação municipal paulistana exige a presença de acompanhante (monitor) maior de 18 anos devidamente cadastrado para o transporte de alunos da Educação Infantil e séries iniciais.
- **Limite de idade da frota:** O município estabelece limites máximos de vida útil conforme a categoria do veículo (vans, micro-ônibus e ônibus), com regras específicas de transição e vistorias técnicas periódicas em organismos de inspeção acreditados pelo INMETRO/DTP.

---

## 2. Belo Horizonte / MG — Sumob / BHTrans

Em Belo Horizonte, a gestão do transporte escolar é conduzida pela Superintendência de Mobilidade do Município de Belo Horizonte (**Sumob / BHTrans**):

- **Autorização e Registro:** Os veículos autorizados recebem número de registro visível nas laterais e traseira, seguindo o padrão visual com faixa amarela e inscrição "ESCOLAR".
- **Acompanhante obrigatório:** A regulamentação municipal de Belo Horizonte exige a presença de acompanhante (monitor) cadastrado na viagem sempre que houver transporte de crianças de até 12 anos incompletos ou conforme as diretrizes do Regulamento do Serviço de Transporte Escolar municipal.
- **Vistorias semestrais:** Duas inspeções obrigatórias por ano (geralmente concentradas antes do início do 1º e do 2º semestres letivos) verificam estado de conservação dos bancos, cintos, tacógrafo, pneus e parte elétrica.

---

## 3. Curitiba / PR — URBS (Urbanização de Curitiba S.A.)

Curitiba possui uma das regulamentações de transporte escolar mais tradicionais do país, gerida pela **URBS**:

- **Identidade visual característica:** Os veículos autorizados seguem rigorosa padronização visual definida pela URBS, com número de prefixo destacado e selo de vistoria semestral.
- **Curso e Cadastro de Condutores e Monitores:** Tanto o permissionário quanto os motoristas colaboradores e monitores precisam manter cadastro ativo na URBS, com certidões negativas criminais atualizadas e curso especializado averbado na CNH.
- **Consulta pública:** A prefeitura disponibiliza canais para que os pais consultem a situação cadastral do prefixo do veículo antes da contratação.

---

## 4. Porto Alegre / RS — EPTC (Empresa Pública de Transporte e Circulação)

Na capital gaúcha, a fiscalização e o credenciamento cabem à **EPTC**:

- **Prefixo e Selo de Vistoria:** As vans escolares autorizadas pela EPTC passam por vistorias periódicas rigorosas que avaliam mais de 100 itens mecânicos, estruturais e de segurança interna.
- **Operação nas portas das escolas:** A EPTC mantém áreas exclusivas de embarque e desembarque sinalizadas nas portas dos colégios, onde apenas veículos com prefixo escolar regularizado têm permissão de parada rápida nos horários de entrada e saída de turno.

---

## 5. Rio de Janeiro / RJ — SMTR (Secretaria Municipal de Transportes) e DETRAN-RJ

No município do Rio de Janeiro, o transporte escolar é fiscalizado pela **SMTR** em conjunto com as vistorias do **DETRAN-RJ**:

- **Numeração e Faixa Padrão:** Os veículos ostentam a faixa horizontal amarela padrão CTB e o número de autorização municipal da SMTR, além do cartão de identificação do permissionário fixado em local visível no interior do veículo.
- **Calendário anual de vistoria:** O permissionário deve comparecer anualmente/semestralmente conforme calendário oficial publicado no Diário Oficial do Município por final de placa ou número de autorização.

---

## 6.Transporte Escolar Intermunicipal: O que Muda?

Quando o estudante mora em um município da Região Metropolitana e estuda em uma escola localizada na cidade vizinha (por exemplo, mora em São Bernardo do Campo ou Guarulhos e estuda em São Paulo, ou mora em Nova Lima e estuda em Belo Horizonte), o transporte cruza limites municipais.

Nesses casos, além de observar as normas municipais de origem e destino para circulação e parada nas escolas, o transportador deve verificar as exigências da agência reguladora estadual de transporte intermunicipal (como **ARTESP/EMTU** em São Paulo, **DER-MG** em Minas Gerais, **DER/AMEP** no Paraná ou **DETRO-RJ** no Rio de Janeiro). No **Alô Tio**, os perfis que atendem rotas entre duas cidades exibem claramente o selo **Intermunicipal** para facilitar a busca das famílias.`,
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ARTICLES.find((a) => a.slug === slug);
}

export function getAllArticleSlugs(): string[] {
  return ARTICLES.map((a) => a.slug);
}
