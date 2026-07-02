// =====================================================================
// gallery.js
// -----------------------------------------------------------------------
// Itens da galeria de eventos, palestras, cursos e workshops.
// Cada item aponta para uma imagem em /src/assets/images/gallery — em
// produção, basta trocar os arquivos mantendo os mesmos nomes ou
// atualizar o campo `image`.
// =====================================================================

export const galleryCategories = ['Todos', 'Palestras', 'Cursos', 'Workshops', 'Eventos'];

export const galleryItems = [
  {
    id: 1,
    category: 'Palestras',
    title: 'Palestra sobre Saúde Mental',
    caption: 'Encontro aberto à comunidade sobre saúde mental e bem-estar no trabalho.',
    image: '/images/gallery/palestra-saude-mental.jpg',
  },
  {
    id: 2,
    category: 'Cursos',
    title: 'Recrutamento por Competências',
    caption: 'Curso sobre recrutamento e seleção por competências e avaliação psicológica.',
    image: '/images/gallery/curso-recrutamento.jpg',
  },
  {
    id: 3,
    category: 'Cursos',
    title: 'Ferramentas de Liderança',
    caption: 'Curso prático com ferramentas de desenvolvimento e gestão de equipes.',
    image: '/images/gallery/curso-lideranca.jpg',
  },
  {
    id: 4,
    category: 'Eventos',
    title: 'Festival com foco em Saúde Mental',
    caption: 'Participação em evento comunitário com palestra sobre saúde mental.',
    image: '/images/gallery/evento-festival.jpg',
  },
  {
    id: 5,
    category: 'Workshops',
    title: 'Workshop de Liderança Aplicada',
    caption: 'Workshop in company com ferramentas práticas de gestão de pessoas.',
    image: '/images/gallery/workshop-lideranca.jpg',
  },
  {
    id: 6,
    category: 'Palestras',
    title: 'Empreenda Mulher',
    caption: 'Ciclo de palestras para empreendedoras em parceria com a prefeitura local.',
    image: '/images/gallery/palestra-empreenda-mulher.jpg',
  },
  {
    id: 7,
    category: 'Eventos',
    title: 'Instituto EnLife',
    caption: 'Palestra para empreendedoras promovida pelo Instituto EnLife.',
    image: '/images/gallery/evento-enlife.jpg',
  },
 
];
