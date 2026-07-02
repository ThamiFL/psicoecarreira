// =====================================================================
// Central do site: dados sobre a profissional,
//=======================================================================

export const profile = {
  name: 'Michele Gonçalves',
  role: 'Psicóloga Clínica & Mentora de Carreira',
  credentials:
    'Psicóloga formada pela Faculdade Integrada Maria Thereza (Niterói), com MBA em Desenvolvimento Gerencial Avançado e ênfase em Gestão de Pessoas pela UFF, formação em Psicopedagogia Institucional e em Coaching pela Sociedade Brasileira de Coaching, além de pós-graduação em andamento em Fundamentos da Clínica Psicanalítica.',
  bioShort:
    'Há mais de uma década dedicada a Recursos Humanos e ao desenvolvimento humano, uno escuta clínica e visão estratégica de carreira para ajudar pessoas e empresas a crescerem com mais clareza.',
  bioLong: [
    'Minha trajetória profissional começou em Recursos Humanos em 2007, passando por empresas de médio e grande porte nos setores de consultoria, engenharia, facilities, telecomunicações, varejo e saúde. Essa vivência me deu uma compreensão prática de como pessoas e organizações crescem juntas — e de onde costumam travar.',
    'Em 2017 criei um espaço de trabalho dedicado a potencializar pessoas a partir de três pilares: autoconhecimento, planejamento e estratégia. A partir dessa base, hoje ofereço consultoria estratégica de desenvolvimento, mentoria de carreira e de negócios, palestras corporativas e atendimento psicológico — online ou presencial.',
  ],
  mission:
    'Ajudar pessoas a alcançarem seus objetivos pessoais e profissionais com responsabilidade, empatia e comprometimento — consigo mesmas e com o mundo ao redor.',
  values: ['Respeito', 'Ética', 'Comprometimento', 'Empatia', 'Contribuição'],
  photo: '/images/profile.jpg',
};


export const contact = {
  email: 'michelegoncalves@psicoecarreira.com.br',
  phoneDisplay: '(21) 99702-6882',
  whatsappNumber: '5521997026882',
  whatsappMessage: 'Olá! Gostaria de agendar uma conversa inicial.',
  addressLabel: 'Niterói / São Gonçalo — RJ, atendimento presencial e online',
  mapEmbedSrc:
    'https://www.openstreetmap.org/export/embed.html?bbox=-43.13%2C-22.92%2C-43.05%2C-22.86&layer=mapnik',
};

export const socialLinks = [
  { id: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/michelegoncalvespsicologa'},
  { id: 'linkedin', label: 'LinkedIn', href: 'linkedin.com/in/michele-gonçalves-b4583823' },
  { id: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/channel/UCleb1rBnjmAawUDDc2CkoQA/videos' },
];

// Função para montar o link de WhatsApp com mensagem

export function buildWhatsappLink(customMessage) {
  const message = encodeURIComponent(customMessage || contact.whatsappMessage);
  return `https://wa.me/${contact.whatsappNumber}?text=${message}`;
}
