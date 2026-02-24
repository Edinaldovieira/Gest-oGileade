export type Perfil = 'admin' | 'morador';

export interface User {
  perfil: Perfil;
  nome: string;
  lote: number | null;
}

export interface Morador {
  id: number;
  nome: string;
  lote: number;
  fone: string;
  email: string;
  adimplente: boolean;
}

export interface Financeiro {
  id: string;
  mes: string;
  lote: number;
  valor: number;
  status: 'pago' | 'pendente';
  dataPag: string | null;
  comprovante: string | null;
}

export interface Despesa {
  id: string;
  descricao: string;
  valor: number;
  data: string;
  categoria: string;
  comprovante: string | null;
}

export interface Ocorrencia {
  id: number;
  titulo: string;
  desc: string;
  data: string;
  status: 'pendente' | 'andamento' | 'resolvido';
  abertura: string;
  loteAbertura: number;
}

export interface Reserva {
  id: number;
  espaco: string;
  data: string;
  morador: string;
  lote: number;
}

export interface Documento {
  nome: string;
  data: string;
  url: string;
  conteudo: string;
}

export interface Diagnostico {
  nome: string;
  lote: string;
  moradores: string;
  grupos: string;
  transparencia: string;
  satisfacao: string;
  melhorias: string;
  seguranca: string;
  infraPrioritaria: string;
  areaLazer: string;
  sugestaoLivre: string;
  comentario: string;
}

export const initialMoradores: Morador[] = [
  { id: 1, nome: "Rosineide Souza", lote: 37, fone: "62992028774", email: "rose@email.com", adimplente: true },
  { id: 2, nome: "Edinaldo Vieira", lote: 57, fone: "65992689589", email: "edinaldo@email.com", adimplente: true },
  { id: 3, nome: "Rodolfo Costa", lote: 73, fone: "65999536199", email: "rodolfo@email.com", adimplente: false },
  { id: 4, nome: "ELISANGELA FABRIS", lote: 21, fone: "65981371801", email: "fabris@email.com", adimplente: true },
];

export const initialFinanceiro: Financeiro[] = [
  { id: 'f1', mes: "Out/2025", lote: 37, valor: 180, status: "pago", dataPag: "05/10/2025", comprovante: "comprovante_37.pdf" },
  { id: 'f2', mes: "Out/2025", lote: 57, valor: 180, status: "pago", dataPag: "02/10/2025", comprovante: null },
  { id: 'f3', mes: "Out/2025", lote: 73, valor: 180, status: "pendente", dataPag: null, comprovante: null },
  { id: 'f4', mes: "Out/2025", lote: 21, valor: 180, status: "pago", dataPag: "01/10/2025", comprovante: "recibo_21.jpg" },
  { id: 'f5', mes: "Set/2025", lote: 37, valor: 180, status: "pago", dataPag: "05/09/2025", comprovante: null },
  { id: 'f6', mes: "Set/2025", lote: 57, valor: 180, status: "pago", dataPag: "03/09/2025", comprovante: null },
  { id: 'f7', mes: "Set/2025", lote: 21, valor: 180, status: "pago", dataPag: "02/09/2025", comprovante: null },
];

export const initialDespesas: Despesa[] = [
  { id: 'd1', descricao: "Manutenção portão eletrônico", valor: 350, data: "10/10/2025", categoria: "Manutenção", comprovante: "nota_portao.pdf" },
  { id: 'd2', descricao: "Conta de energia áreas comuns", valor: 520, data: "15/10/2025", categoria: "Utilidades", comprovante: null },
  { id: 'd3', descricao: "Material de limpeza", valor: 120, data: "05/10/2025", categoria: "Limpeza", comprovante: null },
  { id: 'd4', descricao: "Jardinagem", valor: 280, data: "20/09/2025", categoria: "Manutenção", comprovante: "recibo_jardim.pdf" },
];

export const initialOcorrencias: Ocorrencia[] = [
  { id: 101, titulo: "Portão quebrado", desc: "Motor do portão principal com defeito", data: "22/10/2025", status: "andamento", abertura: "20/10/2025", loteAbertura: 37 },
  { id: 102, titulo: "Iluminação apagada", desc: "Rua 3 com poste apagado", data: "23/10/2025", status: "resolvido", abertura: "18/10/2025", loteAbertura: 57 },
  { id: 103, titulo: "Coleta de lixo", desc: "Lixeira transbordando", data: "24/10/2025", status: "pendente", abertura: "22/10/2025", loteAbertura: 21 },
];

export const initialReservas: Reserva[] = [
  { id: 201, espaco: "Quiosque 1", data: "26/10/2025", morador: "Rosineide Souza", lote: 37 },
  { id: 202, espaco: "Salão de Festas", data: "02/11/2025", morador: "Edinaldo Vieira", lote: 57 },
  { id: 203, espaco: "Quiosque 2", data: "05/11/2025", morador: "Rodolfo Costa", lote: 73 },
];

export const initialDocumentos: Documento[] = [
  { nome: "Convenção Condominial.pdf", data: "10/01/2025", url: "#", conteudo: "Conteúdo da convenção..." },
  { nome: "Regimento Interno.pdf", data: "15/03/2025", url: "#", conteudo: "Regras do condomínio..." },
  { nome: "Ata assembleia setembro.pdf", data: "30/09/2025", url: "#", conteudo: "Decisões da assembleia..." },
];

export const initialDiagnosticos: Diagnostico[] = [
  {
      nome: "Rosineide Ferreira Fernandes souza",
      lote: "37",
      moradores: "8-11",
      grupos: "Crianças, Adolescentes, Idosos",
      transparencia: "Ruim - Não me sinto informado(a)",
      satisfacao: "Não, estou insatisfeito",
      melhorias: "iluminação, mais informação, Quiosk com banheiro área de lazer",
      seguranca: "Ruim",
      infraPrioritaria: "Manutenção da rede elétrica e iluminação",
      areaLazer: "Mais Quiosques com Churrasqueira e Vestiários, Playground / Parque Infantil, Campo de Futebol Society, Piscina Pública",
      sugestaoLivre: "A escada pra descer ao rio.",
      comentario: "Gostaria q essa administração soubesse receber critica construtiva e q trabalharem junto com a comunidade seria bem melhor mais eles nao sabem ."
  },
  {
      nome: "Edinaldo Alves Vieira",
      lote: "57",
      moradores: "1-3",
      grupos: "Crianças",
      transparencia: "Excelente - Recebo todas as informações de forma clara",
      satisfacao: "Sim, estou satisfeito",
      melhorias: "",
      seguranca: "Boa",
      infraPrioritaria: "Todos estão em bom estado.",
      areaLazer: "Salão de Festas, Mais Quiosques com Churrasqueira e Vestiários",
      sugestaoLivre: "Melhoria no acesso ao rio.",
      comentario: ""
  },
  {
      nome: "Rodolfo Rodrigo do nascimento Costa",
      lote: "73",
      moradores: "4-7",
      grupos: "Crianças, Adolescentes",
      transparencia: "Boa, mas pode melhorar",
      satisfacao: "Sim, estou satisfeito",
      melhorias: "Portão, mas quiosque, iluminação",
      seguranca: "Boa",
      infraPrioritaria: "Coleta de lixo e limpeza geral",
      areaLazer: "Salão de Festas, Mais Quiosques com Churrasqueira e Vestiários, Playground / Parque Infantil, Campo de Futebol Society, Academia ao Ar Livre, Piscina Pública",
      sugestaoLivre: "",
      comentario: ""
  },
  {
      nome: "ELISANGELA FABRIS",
      lote: "21",
      moradores: "1-3",
      grupos: "Adolescentes",
      transparencia: "Boa, mas pode melhorar",
      satisfacao: "Mais ou menos, vejo espaço para melhorias",
      melhorias: "",
      seguranca: "Ruim",
      infraPrioritaria: "Manutenção da rede elétrica e iluminação",
      areaLazer: "Mais Quiosques com Churrasqueira e Vestiários, Playground / Parque Infantil",
      sugestaoLivre: "PISCINA VOLTAR A FUNCIONAR POIS A MESMA ESTAVA NO PANFLETO QUANDO COMPRAMOS O LOTE, E ORGANIZAR A PARTE DO CAMPO DE FUTEBOL POIS FOI TIRADA AS GRADES NO LUGAR DE MELHORAR FOI SÓ SE ACABANDO POR ISSO QUE A TURMA RECLAMA, APESAR QUE NÃO USO ESTÁ AREA MAS AS CRIANÇAS PODERIAM TER.",
      comentario: "PRECISAMOS DOS DOCUMENTOS, COMO FOI FALADO NA ULTIMA REUNIÃO.<br>ACREDITO QUE APÓS A DOCUMENTAÇÃO COM TODOS PAGANDO A MENSALIDADE FICA MAIS FÁCIL DE ORGANIZAR A CASA COMO SE DIZ.<br>DEVERIA TER REGRAS, COMO TODOS OS CONDOMINIOS, EXEMPLO CADA UM CUIDAR DO SEU TERRENO PROIBIR AQUELES MATOS DESTA FORMA NÃO TEMOS SEGURANÇA NENHUMA.<br>FAZER UMA RAMPA PARA DESCER AO RIO OU ATE MESMO UMA ESCADARIA POIS DAQUELA FORMA QUE SE ENCONTRA ( ESTOU FALANDO DE MIM NÃO SEI OS OUTROS NÃO CONSIGO DESCER POIS TENHO PROBLEMA DE COLUNA)<br>MELHORAR A AREA DE LASER PARA AS CRIANÇAS BRINCAREM FAZER UMAS MESAS COM BANCOS EM BAIXO DAS ARVORES ASSIM AS CRIANÇAS BRINCAM DE JOGOS E OS HOMENS DA PRA FAZER ATE JOGOS DE BARALHO, ATÉ MESMO SENTAR LÁ PARA RELAXAR <br>FAZER UMA REFORMA NOS BANHEIROS POIS SE SÃO PARA TODOS PRECISA QUE O MESMO ESTEJAM COM UMA BOA QUALIDADE, PARA QUE POSSA SER CONSERVADO OU ATE MESMO FAZER MAIS BANHEIRO SE FOR O CASO."
  },
  {
      nome: "Vander de Amorim Pinheiro",
      lote: "3",
      moradores: "1-3",
      grupos: "Nenhum",
      transparencia: "Boa, mas pode melhorar",
      satisfacao: "Não, estou insatisfeito",
      melhorias: "Controle de acesso de pessoas estranha, rigor na cobrança da taxa de condomínio e falta de melhorias no espaço comum",
      seguranca: "Ruim",
      infraPrioritaria: "",
      areaLazer: "Mais Quiosques com Churrasqueira e Vestiários",
      sugestaoLivre: "",
      comentario: ""
  },
  {
      nome: "Jorge Nogueira da Silva",
      lote: "47",
      moradores: "1-3",
      grupos: "Nenhum",
      transparencia: "Boa, mas pode melhorar",
      satisfacao: "Não, estou insatisfeito",
      melhorias: "Controle de entrada de pessoas que não são moradores, sujeira nas margens do rio e quiosques abandonados.",
      seguranca: "Ruim",
      infraPrioritaria: "Estado e conservação das ruas",
      areaLazer: "Mais Quiosques com Churrasqueira e Vestiários",
      sugestaoLivre: "",
      comentario: "Retirar a lixadeira da entrada do condomínio, e cada morador levar o lixo pra ser colocado em local adequado na cidade.. pois a coleta aí é muito difícil.... Leve seu lixo."
  },
  {
      nome: "Françoise Geise de Souza",
      lote: "22",
      moradores: "1-3",
      grupos: "Nenhum",
      transparencia: "Regular - Sinto que faltam informações",
      satisfacao: "Mais ou menos, vejo espaço para melhorias",
      melhorias: "O banheiro precisa de uma reforma, ter mais quiosques e limpeza da rua, e trocar por um portão elétrico.",
      seguranca: "Regular",
      infraPrioritaria: "Estado e conservação das ruas",
      areaLazer: "Mais Quiosques com Churrasqueira e Vestiários, Playground / Parque Infantil, Campo de Futebol Society",
      sugestaoLivre: "O acesso ao rio, poderia pensar em melhor o acesso, muito ruim o atual",
      comentario: "Placas de sinalização para os moradores e visitantes, do banheiro, levar seu lixo, acesso ao rio, de silêncio, não fazer churrasco na beira do rio, diminuir a velocidade na rua, etc"
  },
  {
      nome: "Leidiane Bernegozzi",
      lote: "126 e 127",
      moradores: "1-3",
      grupos: "Crianças, Adolescentes",
      transparencia: "Regular - Sinto que faltam informações",
      satisfacao: "Mais ou menos, vejo espaço para melhorias",
      melhorias: "Limpeza frente, segurança",
      seguranca: "Ruim",
      infraPrioritaria: "Coleta de lixo e limpeza geral",
      areaLazer: "Mais Quiosques com Churrasqueira e Vestiários, Playground / Parque Infantil, Campo de Futebol Society",
      sugestaoLivre: "Campo de vôlei e futebol",
      comentario: ""
  },
  {
      nome: "Marcos da costa Severino",
      lote: "38",
      moradores: "1-3",
      grupos: "Crianças, Idosos",
      transparencia: "Boa, mas pode melhorar",
      satisfacao: "Não, estou insatisfeito",
      melhorias: "Limpar o espaço comum e passar a patroa na rua roçar a frente do condomínio",
      seguranca: "Ruim",
      infraPrioritaria: "Sinalização de trânsito e velocidade",
      areaLazer: "Nenhuma das acima.",
      sugestaoLivre: "Não",
      comentario: ""
  },
  {
      nome: "Rosania L C Silva",
      lote: "09 e 11",
      moradores: "4-7",
      grupos: "Idosos, Pessoas com necessidades especiais ou mobilidade reduzida",
      transparencia: "Excelente - Recebo todas as informações de forma clara",
      satisfacao: "Sim, estou satisfeito",
      melhorias: "Portão eletrônico, se possível facial a melhor seguranca mais quiosque,",
      seguranca: "Ruim",
      infraPrioritaria: "Manutenção da rede elétrica e iluminação",
      areaLazer: "Salão de Festas, Mais Quiosques com Churrasqueira e Vestiários, Playground / Parque Infantil, Academia ao Ar Livre",
      sugestaoLivre: "Nao",
      comentario: "Colocar aviso até lá no rio sobre lixo, assar carne e outros"
  },
  {
      nome: "Leila Maria Saadeddine /Luis Xavier da Cruz",
      lote: "08",
      moradores: "1-3",
      grupos: "Crianças, Idosos",
      transparencia: "Boa, mas pode melhorar",
      satisfacao: "Mais ou menos, vejo espaço para melhorias",
      melhorias: "Entrada do condomínio muro necessita urgente manutenção pintura e uma entrada mais bonita, pintura do portão, iluminação pulblica nas ruas, manter as ruas abertos dos matos",
      seguranca: "Boa",
      infraPrioritaria: "Manutenção da rede elétrica e iluminação",
      areaLazer: "Mais Quiosques com Churrasqueira e Vestiários, Playground / Parque Infantil, Academia ao Ar Livre, Piscina Pública",
      sugestaoLivre: "Aos poucos creio que podemos organizar alguns eventos com moradores para que possamos interagir , como comemorações dia das crianças festa julina e outros, pois ha muitas pessoas que nem conhecemos",
      comentario: "Precisa com certa urgência iluminação pública, arrumar a frente do condomínio muro, dar uma entrada mais ajeitada pintar , pintar o portão, mais para frente possa ser colocado uma piscina boa para os condôminos, pous quando adquirimos o lote há uns 10 anos atrás, havia em contrato todas as melhorias e até o momento sem progresso infelizmente, sei que não é fácil devido não haver contribuição de muitos mais podemos buscar melhorias ok"
  },
  {
      nome: "Willian Cristiano Oliveira",
      lote: "123",
      moradores: "1-3",
      grupos: "Nenhum",
      transparencia: "Boa, mas pode melhorar",
      satisfacao: "Mais ou menos, vejo espaço para melhorias",
      melhorias: "1⁰. mas quiosques 2⁰ mas banheiro.um portão com motor",
      seguranca: "Regular",
      infraPrioritaria: "Estado e conservação das ruas",
      areaLazer: "Mais Quiosques com Churrasqueira e Vestiários, Piscina Pública",
      sugestaoLivre: "",
      comentario: "Na minha opinião,poderia colocar um motor no portão principal,tela facial e digital.<br>Um portão pequeno ao lado da guarita...com liberação,trava facial e digital. <br>Câmara de monitoramento...pra qualquer divergência."
  },
  {
      nome: "Creuseli Marçal",
      lote: "12",
      moradores: "1-3",
      grupos: "Nenhum",
      transparencia: "Ruim - Não me sinto informado(a)",
      satisfacao: "Não, estou insatisfeito",
      melhorias: "Transparência financeiro, infraestrutura do condomínio,",
      seguranca: "Ruim",
      infraPrioritaria: "Estado e conservação das ruas",
      areaLazer: "Mais Quiosques com Churrasqueira e Vestiários, Piscina Pública",
      sugestaoLivre: "",
      comentario: "Desde quando compramos de terceiros, tínhamos um grande sonho até de construir para moradia, só que desanimei com a falta de união dos proprietários que possuem lotes, de um passo que foi fazer a associação, só que já faz mas de um ano que essa associação foi criada e não vi melhoras, no condomínio. A taxa de condomínio nem todo mundo paga.<br>E ultimamente falta transparência com o dinheiro que estão sendo pago mensalmente."
  },
  {
      nome: "Reginaldo jesus de oliveira",
      lote: "45",
      moradores: "1-3",
      grupos: "Pessoas com necessidades especiais ou mobilidade reduzida",
      transparencia: "Boa, mas pode melhorar",
      satisfacao: "Mais ou menos, vejo espaço para melhorias",
      melhorias: "",
      seguranca: "Ruim",
      infraPrioritaria: "Sinalização de trânsito e velocidade",
      areaLazer: "Mais Quiosques com Churrasqueira e Vestiários",
      sugestaoLivre: "",
      comentario: ""
  },
  {
      nome: "Vanda Campos",
      lote: "L13",
      moradores: "1-3",
      grupos: "Nenhum",
      transparencia: "Boa, mas pode melhorar",
      satisfacao: "Mais ou menos, vejo espaço para melhorias",
      melhorias: "",
      seguranca: "Ruim",
      infraPrioritaria: "Coleta de lixo e limpeza geral",
      areaLazer: "Mais Quiosques com Churrasqueira e Vestiários",
      sugestaoLivre: "",
      comentario: ""
  },
  {
      nome: "Aylson José Vial",
      lote: "85",
      moradores: "1-3",
      grupos: "Nenhum",
      transparencia: "Excelente - Recebo todas as informações de forma clara",
      satisfacao: "Sim, estou satisfeito",
      melhorias: "",
      seguranca: "Boa",
      infraPrioritaria: "Estado e conservação das ruas",
      areaLazer: "Mais Quiosques com Churrasqueira e Vestiários, Piscina Pública",
      sugestaoLivre: "",
      comentario: "Se possível colocar porteiro aos finais de semana, com intuito de evitar entrada de pessoas estranhas no condomínio."
  },
  {
      nome: "Rosangela carlos de Oliveira Gomes",
      lote: "100",
      moradores: "1-3",
      grupos: "Adolescentes",
      transparencia: "Excelente - Recebo todas as informações de forma clara",
      satisfacao: "Sim, estou satisfeito",
      melhorias: "",
      seguranca: "Boa",
      infraPrioritaria: "Coleta de lixo e limpeza geral",
      areaLazer: "Salão de Festas, Mais Quiosques com Churrasqueira e Vestiários",
      sugestaoLivre: "uma piscina adulto e infantil",
      comentario: ""
  },
  {
      nome: "Marcelo Norberto",
      lote: "121",
      moradores: "1-3",
      grupos: "Nenhum",
      transparencia: "Boa, mas pode melhorar",
      satisfacao: "Mais ou menos, vejo espaço para melhorias",
      melhorias: "Limpeza do condomínio e dos lotes",
      seguranca: "Regular",
      infraPrioritaria: "Manutenção da rede elétrica e iluminação",
      areaLazer: "Mais Quiosques com Churrasqueira e Vestiários, Playground / Parque Infantil, Piscina Pública",
      sugestaoLivre: "",
      comentario: "Os donos dos lotes limpa seus lotes"
  }
];
