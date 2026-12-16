export default {
  open: "Abrir o editor",
  start: "Corrigir fotos",
  navigation: "Navegação do site",
  privacy: "Privacidade",
  before: "Antes",
  after: "Depois",
  beforeAlt: "Slide fotografado de lado, com uma borda escura ao redor",
  afterAlt: "O mesmo slide em 16:9 com texto e gráficos alinhados",
  caption: "Resultado do ajuste dos quatro cantos. Para praticar, clique em “Testar com um exemplo” no editor.",
  notice: "No EEE, no Reino Unido e na Suíça, ou se a região for desconhecida, o Google Analytics só recebe dados de visita sem cookies até você decidir. Nos demais locais, os cookies de análise ficam ativos por padrão. Aceite para permitir esses cookies ou recuse para interromper a medição.",
  samplePdf: "Abrir PDF de exemplo",
  examples: {
    "slide-photos-to-pdf/": [
      "Três slides em perspectiva com curvas verde, azul e vermelha",
      "Três slides corrigidos em ordem de 01 a 03",
      "Os slides simulados formam um PDF de três páginas. Confira se o 01 aparece primeiro e se a curva vermelha do 03 está inteira.",
    ],
    "perspective-correction/": [
      "Três cantos visíveis e um quarto ponto abaixo da foto",
      "Gráfico nivelado com um triângulo branco no canto inferior esquerdo",
      "No esquema, a faixa escura fica fora da foto. As linhas tracejadas se encontram no ponto 4. A área branca mostra o que a câmera não captou.",
    ],
    "batch-slide-correction/": [
      "Três contornos numerados com mudança de ângulo na última foto",
      "Três gráficos com eixos horizontais após a correção",
      "No exemplo, os cantos dos slides 01 e 02 ficam na mesma posição. No slide 03, a borda superior se inclina para o outro lado. Ajuste o contorno separadamente.",
    ],
    "heic-to-pdf/": [
      "Foto HEIC inclinada de um slide sobre as fases da Lua",
      "Sete luas alinhadas em um slide corrigido para 16:9",
      "Observe a lua cheia no PDF. Se parecer oval, confira a proporção de origem antes de mover os cantos. A foto foi gerada por IA e processada pelo Slides Thief no navegador.",
    ],
    "whiteboard-to-pdf/": [
      "Quadro com raios coloridos e um reflexo no alto à direita",
      "Diagrama corrigido para 2:1 com setas coloridas e o reflexo ainda visível",
      "A bandeja ficou fora do recorte. O reflexo continua acima das setas. Se cobrir o texto, tire outra foto. A foto foi gerada por IA e processada pelo Slides Thief no navegador.",
    ],
    "document-scanner/": [
      "Folha de geometria com sombra sobre o exercício de baixo",
      "Digitalização A4 em preto e branco com triângulo e números visíveis",
      "Compare os números pequenos 12 e 13 na sombra. Se as linhas finas sumirem, mantenha a versão colorida. A foto foi gerada por IA e processada pelo Slides Thief no navegador.",
    ],
  },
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
      "Converter em PDF fotos HEIC de slides tiradas com o iPhone",
      "Importe fotos HEIC de aulas no próprio aparelho, corrija a projeção e confira se o PDF tem bordas cortadas ou figuras distorcidas.",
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
      "Reaproveite a posição dos cantos quando o enquadramento for o mesmo e confira as mudanças de ângulo no editor ou pela CLI do Python.",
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
      "Exemplos da CLI em Python para slides e apostilas",
      "Processe três fotos, revise os cantos, compare duas exportações e digitalize uma folha A4 em retrato.",
    ],
    "docs/output-schema/": [
      "Entradas e saídas em JSON",
      "Entenda o relatório de detecção e os dados de revisão. Saiba como usar as coordenadas da foto original no arquivo de correção manual.",
    ],
  },
} as const;
