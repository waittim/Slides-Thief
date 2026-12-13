export default {
  open: "Abrir editor",
  start: "Corrigir fotos",
  navigation: "Navegação do site",
  privacy: "Privacidade",
  before: "Antes",
  after: "Depois",
  beforeAlt: "Slide fotografado de lado, com uma borda escura ao redor",
  afterAlt: "O mesmo slide em 16:9 com texto e gráficos alinhados",
  caption: "Resultado do ajuste dos quatro cantos. Abra a imagem de exemplo no editor para praticar.",
  notice: "Ao aceitar, você permite que o Google Analytics use cookies. Eles ficam ativos por padrão nos EUA, na Austrália e na Nova Zelândia. Nos demais locais ou se a região for desconhecida, o Google recebe apenas sinais de visita sem cookies até sua escolha. A recusa interrompe a medição.",
  pages: {
    "guides/": [
      "Guias de correção de fotos e criação de PDFs",
      "Encontre o passo a passo para corrigir fotos de uma folha, dos slides de uma aula inteira ou das anotações no quadro.",
    ],
    "slide-photos-to-pdf/": [
      "Juntar as fotos dos slides de uma aula em um PDF",
      "Corrija e ordene os slides e escolha o tamanho das páginas para ler na tela ou imprimir o material.",
    ],
    "perspective-correction/": [
      "Corrigir a perspectiva com quatro cantos",
      "Ajuste uma foto em forma de trapézio, estime a posição de um canto fora da foto e evite distorções no texto.",
    ],
    "heic-to-pdf/": [
      "Converter fotos HEIC do iPhone em PDF no próprio aparelho",
      "Combine fotos HEIC, HEIF e JPG no navegador. Veja como lidar com lotes grandes e manter a proporção de páginas na vertical.",
    ],
    "document-scanner/": [
      "Digitalizar documentos de papel no navegador",
      "Endireite a folha, reduza sombras e escolha entre cores e preto e branco para imprimir o PDF em A4 ou Carta.",
    ],
    "whiteboard-to-pdf/": [
      "Salvar anotações do quadro branco em PDF",
      "Evite reflexos, mantenha os traços coloridos legíveis e defina a proporção de um quadro muito largo.",
    ],
    "batch-slide-correction/": [
      "Corrigir em lote slides fotografados do mesmo lugar",
      "Reutilize os cantos quando o enquadramento for o mesmo e confira as mudanças de ângulo no editor ou pela CLI do Python.",
    ],
    "docs/": [
      "Documentação",
      "Consulte os formatos de imagem aceitos, o processamento em lote com Python, a revisão manual e os relatórios JSON.",
    ],
    "docs/faq/": [
      "Perguntas frequentes",
      "Tire dúvidas sobre privacidade, formatos, tamanhos de página, idiomas, correção manual e ajustes de imagem.",
    ],
    "docs/cli/": [
      "Corrigir slides pela linha de comando com Python",
      "Processe uma pasta de fotos com o Slides Thief. Confira as entradas, os arquivos gerados, as proporções e todas as opções.",
    ],
    "docs/examples/": [
      "Exemplos de processamento em lote",
      "Processe um conjunto de slides em 16:9 e repita a operação com as coordenadas dos cantos revisadas à mão.",
    ],
    "docs/output-schema/": [
      "Entradas e saídas em JSON",
      "Entenda o relatório de detecção e os dados de revisão. Saiba como usar as coordenadas da foto original no arquivo de correção manual.",
    ],
  },
} as const;
