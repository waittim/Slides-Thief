export default {
  heading: "Aviso de privacidade",
  description: "O Slides Thief processa fotos e PDFs no navegador. Saiba como funcionam as estatísticas de uso, como alterar suas preferências e por quanto tempo os dados ficam armazenados.",
  sections: [
    [
      "Quem administra o site e como entrar em contato",
      "O Slides Thief é um projeto independente de Zekun Wang. Envie dúvidas ou solicitações sobre privacidade para {email}. Não publique informações pessoais em issues públicas do GitHub.",
    ],
    [
      "Fotos e PDFs",
      "O aplicativo web processa as fotos selecionadas e gera os PDFs no seu navegador. Ele não envia as fotos originais nem os PDFs gerados aos nossos servidores. A ferramenta de linha de comando em Python também processa os arquivos locais no seu dispositivo.",
    ],
    [
      "Estatísticas de uso",
      "Usamos o Google Analytics 4 no editor, nos guias e na documentação. A página independente de privacidade não carrega scripts de análise. Primeiro verificamos sua escolha salva. Se você ainda não escolheu, um serviço na borda da rede informa apenas se os cookies de análise devem ser ativados por padrão. O aplicativo não armazena seu país nem seu endereço IP. No Espaço Econômico Europeu (EEE), no Reino Unido e na Suíça, pedimos sua autorização antes de ativar esses cookies. Também perguntamos quando a localização é desconhecida ou o serviço falha. Nesses casos, até você decidir, o Google recebe apenas informações limitadas da visita, sem ler ou gravar cookies de análise. Nas demais regiões identificadas, incluindo Singapura e Hong Kong, os cookies de análise e a medição completa ficam ativos por padrão. Mesmo sem cookies, as solicitações ao Google podem incluir informações da rede e do navegador. Ao aceitar, você permite esses cookies e a medição completa. Ao recusar, você interrompe a medição. O armazenamento de dados para publicidade, o uso de dados do usuário para anúncios e a personalização de anúncios permanecem desativados.",
      "Na medição completa, enviamos visualizações de página e eventos do editor que registram a quantidade de imagens importadas, a presença de arquivos HEIC/HEIF, o número de páginas exportadas, o início de downloads, os ajustes dos cantos e códigos predefinidos de erros de processamento. Os parâmetros desses eventos não incluem nomes ou tamanhos de arquivos, mensagens de erro originais, pixels das fotos nem PDFs. O início de um download indica uma tentativa de baixar ou abrir o arquivo, sem confirmar se ele foi salvo.",
      "O Google Analytics também pode processar informações do navegador, do dispositivo e da rede e definir cookies de análise. Consulte a {policy} para saber como o Google trata esses dados. No fluxo de dados deste site, a medição otimizada do Google Analytics se limita às visualizações de página. A coleta automática de downloads, pesquisas no site, interações com formulários, cliques em links externos, rolagem e interações com vídeos está desativada.",
    ],
    [
      "Sua escolha e a retenção dos dados",
      "Você pode alterar sua escolha na janela “{about}” do editor ou em “{analytics}” nos guias e na documentação. O navegador salva sua escolha e a data localmente. Após 180 dias, é necessário renovar a autorização. A partir daí, até você decidir novamente, enviamos apenas sinais sem cookies. A recusa continua válida até você ativar a medição ou limpar os dados do site. Ao recusar, a medição é interrompida e os cookies acessíveis do Google Analytics são removidos. Uma tag já carregada permanece na página até que ela seja recarregada. Nas próximas visitas, a tag não será carregada se a recusa estiver salva.",
      "Nossa propriedade do Google Analytics retém os dados de eventos por 2 meses e os dados de usuários por 14 meses. Uma nova atividade do usuário reinicia o período de retenção dos dados desse usuário. Essas configurações não afetam a maioria dos relatórios agregados. A política indicada acima descreve o tratamento independente realizado pelo Google. Para tirar dúvidas sobre a retenção ou solicitar acesso ou exclusão quando aplicável, use o e-mail acima.",
    ],
    [
      "Seus direitos",
      "Dependendo da sua localização, você pode ter o direito de acessar, corrigir ou excluir dados pessoais, restringir o tratamento ou se opor a ele e retirar o consentimento quando aplicável. Envie sua solicitação em particular para o e-mail acima. Quando aplicável, você também pode apresentar uma reclamação à autoridade local de proteção de dados.",
    ],
  ],
} as const;
