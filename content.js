/* Edite este arquivo para atualizar preços, contato e fotos. */
window.SALON = {
  whatsapp: "5519999940347",
  phoneDisplay: "(19) 99994-0347",
  instagramHandle: "janete_jsouza",
  instagramUrl: "https://www.instagram.com/janete_jsouza?cnvx=MWZtc2kxZmJuZXQ0eA==",
  addressUrl: "https://maps.app.goo.gl/MkZafj3RT21iiaKj9?g_st=ic",
  mapsEmbedUrl: "https://maps.google.com/maps?q=JS+Studio+Sal%C3%A3o+de+Beleza%2C+Rua+Jos%C3%A9+Rodrigues%2C+120%2C+Sumar%C3%A9%2C+SP&ll=-22.815572%2C-47.1684303&z=19&t=k&output=embed&hl=pt-BR",
  wazeUrl: "https://waze.com/ul?ll=-22.815572,-47.1684303&navigate=yes",
  reviewUrl: "https://www.google.com/search?q=JS+Studio+Sal%C3%A3o+de+Beleza+-+Rua+Jos%C3%A9+Rodrigues+-+Jardim+Paraiso+II+%28Nova+Veneza%29%2C+Sumar%C3%A9+-+SP",
  gallery: [
    { image: "assets/cabelo-01.jpg", alt: "Cabelo escuro curto com corte em camadas e ondas" },
    { image: "assets/cabelo-02.jpg", alt: "Cabelo longo em tom acobreado com ondas" },
    { image: "assets/cabelo-03.jpg", alt: "Cabelo longo cobre com ondas e brilho" },
    { image: "assets/cabelo-04.jpg", alt: "Cabelo castanho com mechas claras e ondas" },
    { image: "assets/cabelo-05.jpg", alt: "Cabelo longo com camadas suaves" },
    { image: "assets/cabelo-06.jpg", alt: "Cabelo castanho longo com reflexos quentes" },
    { image: "assets/cabelo-07.jpg", alt: "Cabelo longo castanho com ondas e reflexos" },
    { image: "assets/cabelo-08.jpg", alt: "Cabelo longo loiro liso com corte reto" },
    { image: "assets/cabelo-09.jpg", alt: "Cabelo longo liso em tom ruivo" },
    { image: "assets/cabelo-10.jpg", alt: "Cabelo castanho claro com ondas suaves" },
    { image: "assets/cabelo-11.jpg", alt: "Cabelo castanho com camadas e franja" },
    { image: "assets/cabelo-12.jpg", alt: "Cabelo longo com reflexos claros e ondas" },
    { image: "assets/cabelo-13.jpg", alt: "Corte curto escuro com acabamento elegante" },
    { image: "assets/cabelo-14.jpg", alt: "Cabelo castanho longo com ondas" },
    { image: "assets/cabelo-15.jpg", alt: "Cabelo longo loiro acinzentado com ondas" },
    { image: "assets/cabelo-16.jpg", alt: "Cabelo médio liso castanho com mechas vermelhas vibrantes" }
  ],
  packages: [
    {
      title: "Cronograma Premium",
      eyebrow: "PROGRAMA DE TRATAMENTO",
      description: "Reconstrução, hidratação e nutrição, todas finalizadas com escova.",
      includes: ["Shampoo + máscara Olenka de brinde"],
      images: [{ src: "assets/packages/cronograma-premium-oferta.jpg", alt: "Cronograma Premium com modelo e shampoo e máscara Olenka de brinde", brinde: true }],
      pricePix: "R$ 350,00",
      priceCard: "R$ 370,00",
      detail: "Exceto cabelos extra longos ou volumosos"
    },
    {
      title: "Tratamento Capilar",
      eyebrow: "CUIDADO COMPLETO",
      description: "Três sessões quinzenais em um ritual personalizado para cuidar do couro cabeludo e dos fios.",
      includes: [],
      images: [
        { src: "assets/packages/argiloterapia.jfif", alt: "Argiloterapia para o couro cabeludo", label: "Argiloterapia" },
        { src: "assets/packages/reflexologia.webp", alt: "Reflexologia capilar", label: "Reflexologia" },
        { src: "assets/packages/laserterapia-card.jpg", alt: "Laserterapia capilar com luz LED", label: "Laserterapia LED" }
      ],
      services: [
        { name: "Argiloterapia", description: "Ajuda a controlar a oleosidade e cuida do couro cabeludo." },
        { name: "Reflexologia", description: "Massagem relaxante para estimular a circulação e cuidar dos fios." },
        { name: "Laserterapia (Photon LED)", description: "Tecnologia que complementa o ritual de tratamento." }
      ],
      pricePix: "Consulte o valor",
      priceCard: ""
    },
    {
      title: "Shake de Queratina + Corte + Escova",
      eyebrow: "RECONSTRUÇÃO E FINALIZAÇÃO",
      description: "Tratamento para fortalecer e reconstruir os fios, com corte e escova.",
      includes: [],
      images: [{ src: "assets/packages/shake-queratina.jpg", alt: "Shake de Queratina com corte e escova" }],
      pricePix: "R$ 150,00",
      priceCard: "R$ 159,90",
      detail: "Exceto cabelos extra longos ou volumosos"
    },
    {
      title: "Shake de Queratina + Escova",
      eyebrow: "PROMO ESPECIAL",
      description: "Tratamento que fortalece, recupera e devolve brilho aos fios.",
      includes: [],
      images: [{ src: "assets/packages/shake-queratina-promo.jpg", alt: "Promoção de Shake de Queratina com escova" }],
      pricePix: "R$ 110,00",
      priceCard: "R$ 117,90",
      detail: "Exceto cabelos extra longos ou volumosos"
    },
    {
      title: "Pacotes Mensais",
      eyebrow: "CUIDADO TODO MÊS",
      description: "Escolha a rotina que combina com você. São quatro visitas no mês.",
      includes: [],
      images: [{ src: "assets/packages/pacotes-mensais.jpg", alt: "Pacotes mensais para lavar e secar ou lavar e escovar" }],
      options: [
        { name: "Lavar e secar · 4 vezes", pricePix: "R$ 150,00", priceCard: "R$ 160,00" },
        { name: "Lavar e escovar · 4 vezes", pricePix: "R$ 220,00", priceCard: "R$ 226,00" }
      ],
      detail: "Exceto cabelos extra longos ou volumosos"
    },
    {
      title: "Hidratação + Corte + Escova",
      eyebrow: "OFERTA ESPECIAL",
      description: "Hidratação para recuperar o brilho, corte no seu estilo e finalização com escova.",
      includes: [],
      images: [{ src: "assets/packages/hidratacao-corte-escova.jpg", alt: "Oferta de hidratação, corte e escova" }],
      pricePix: "Consulte o valor",
      priceCard: ""
    },
    {
      title: "Tratamento para Cachos",
      eyebrow: "BELEZA DOS CABELOS CACHEADOS",
      description: "Programa de reconstrução, hidratação e nutrição pensado para cabelos cacheados.",
      includes: [],
      images: [{ src: "assets/packages/tratamento-cachos.jpg", alt: "Programa de tratamento para cabelos cacheados" }],
      pricePix: "R$ 210,00",
      priceCard: "R$ 225,00",
      paymentCardLabel: "no crédito",
      detail: "Exceto cabelos extra longos ou volumosos"
    }
  ],
  categories: [
    {
      name: "Cabelos",
      note: "Cuidado e estilo para os seus fios.",
      services: [
        ["Corte", "R$ 70,00"],
        ["Corte + Escova", "R$ 90,00"],
        ["Corte / Franja", "R$ 15,00"],
        ["Escova Simples", "R$ 60,00"],
        ["Baby Liss", "R$ 35,00"],
        ["Baby Liss após escova", "R$ 15,00"],
        ["Botox", "A partir de R$ 170,00"],
        ["Progressiva", "A partir de R$ 190,00"],
        ["Neutralização", "R$ 50,00"],
        ["Coloração", "A partir de R$ 120,00"],
        ["Mechas / Morena Iluminada", "A partir de R$ 450,00"],
        ["Penteado", "R$ 150,00"]
      ]
    },
    {
      name: "Tratamentos",
      note: "Rituais para nutrir e recuperar os fios.",
      services: [
        ["Reconstrução com escova", "R$ 130,00"],
        ["Hidratação com escova", "R$ 90,00"],
        ["Nutrição com escova", "R$ 105,00"],
        ["Shake de Queratina com Escova", "R$ 120,00"]
      ]
    },
    {
      name: "Sobrancelhas",
      note: "Realce delicado para o seu olhar.",
      services: [
        ["Design de Sobrancelha", "R$ 30,00"],
        ["Design + Henna", "R$ 40,00"],
        ["Sobrancelha + Buço", "R$ 40,00"],
        ["Sobrancelha + Buço + Henna", "R$ 50,00"],
        ["Rosto Completo – Depilação Egípcia", "R$ 45,00"],
        ["Buço – Depilação Egípcia", "R$ 15,00"]
      ]
    }
  ]
};

