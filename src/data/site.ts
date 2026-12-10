export const site = {
  name: 'KEVIN COSTA',
  professionalTitle: 'Desenvolvedor em formação | Técnico em Informática.',
  headline: 'Transformando ideias em soluções através da tecnologia, programação e inovação.',
  heroDescription: 'Sou Kevin Costa, estudante de Informática e entusiasta da tecnologia, com interesse em desenvolvimento de software, programação web e soluções digitais.',
  about: 'Tenho 18 anos e estou em fase de conclusão da minha formação técnica em Informática pelo Instituto Federal do Pará (IFPA), com previsão de conclusão em dezembro de 2026.\n\nDurante minha formação, desenvolvi conhecimentos em programação, desenvolvimento web, manutenção de computadores, infraestrutura de redes e organização de projetos de software.\n\nTenho interesse em criar soluções tecnológicas, desenvolver aplicações e aprimorar continuamente meus conhecimentos.\n\nSou uma pessoa organizada, dedicada e focada nas atividades que assumo, buscando executar tarefas com responsabilidade e qualidade.',
  education: { institution: 'Instituto Federal do Pará (IFPA)', course: 'Ensino Médio integrado ao Curso Técnico em Informática', completion: 'Conclusão prevista: Dezembro de 2026' },
  projectsText: 'Meus projetos pessoais representam minha evolução como desenvolvedor, reunindo experiências práticas, experimentações e soluções desenvolvidas durante minha trajetória de aprendizado.',
  contactTitle: 'Vamos construir algo juntos?',
  contactText: 'Estou aberto a conhecer novas oportunidades, compartilhar conhecimentos, participar de projetos e desenvolver soluções através da tecnologia.',
  sections: { about: 'Sobre', education: 'Formação', skills: 'Habilidades', tools: 'Ferramentas', certificates: 'Certificados', projects: 'Projetos', profile: 'Perfil', contact: 'Contato' },
  sectionTitles: { about: 'Sobre mim', education: 'Formação', skills: 'Habilidades', tools: 'Ferramentas', certificates: 'Certificados', projects: 'Meus Projetos', profile: 'Perfil profissional' },
  navigation: [['Sobre mim', 'sobre'], ['Formação', 'formacao'], ['Habilidades', 'habilidades'], ['Certificados', 'certificados'], ['Projetos', 'projetos'], ['Contato', 'contato']] as const,
  interests: ['Programação', 'Desenvolvimento web', 'Manutenção de computadores', 'Infraestrutura de redes', 'Organização de projetos de software'] as const,
  tools: ['Python', 'HTML5', 'CSS3', 'JavaScript', 'GitHub', 'Supabase', 'Vercel', 'Trello'] as const,
  profileDescriptions: {
    'Organização': 'Organização: busco manter esse princípio nas atividades que assumo.',
    'Gerenciamento de atividades': 'Gerenciamento de atividades: busco manter esse princípio nas atividades que assumo.',
    'Comprometimento': 'Comprometimento: busco manter esse princípio nas atividades que assumo.',
    'Foco e concentração': 'Foco e concentração: busco manter esse princípio nas atividades que assumo.',
    'Dedicação na execução de tarefas': 'Dedicação na execução de tarefas: busco manter esse princípio nas atividades que assumo.',
    'Interesse em tecnologia': 'Interesse em tecnologia: busco manter esse princípio nas atividades que assumo.',
    'Facilidade de aprendizado': 'Facilidade de aprendizado: busco manter esse princípio nas atividades que assumo.',
    'Interesse em resolução de problemas': 'Interesse em resolução de problemas: busco manter esse princípio nas atividades que assumo.',
    'Busca por desenvolvimento profissional': 'Busca por desenvolvimento profissional: busco manter esse princípio nas atividades que assumo.'
  },
  ui: {
    skipContent: 'Pular para o conteúdo', backToStart: 'Voltar ao início', openMenu: 'Abrir menu', closeMenu: 'Fechar menu', photoAlt: 'Fotografia de Kevin Costa',
    institution: 'Instituto Federal do Pará (IFPA)', certificateExpand: 'Ampliar', closePreview: 'Fechar visualização', openOriginalPdf: 'Abrir PDF original', externalLinkSuffix: 'abre em nova aba', footerNav: 'Navegação do rodapé', skytech: 'Skytech', whatsapp: 'WhatsApp', github: 'GitHub', instagram: 'Instagram', heroTrajectory: 'Conhecer minha trajetória', heroProjects: 'Visualizar meus projetos', projectsAvailability: 'Todos os meus projetos pessoais estão disponíveis no meu GitHub.', exploreGithub: 'Explorar todos os projetos no GitHub', talkWhatsApp: 'Conversar no WhatsApp'
  },
  links: {
    whatsappNumber: '+55 94 9166-7518',
    whatsappUrl: `https://wa.me/559491667518?text=${encodeURIComponent('Olá, Kevin! Conheci seu portfólio e gostaria de conversar com você.')}`,
    github: 'https://github.com/kevinlucascosta?tab=repositories',
    instagram: 'https://www.instagram.com/kevinlucas07cs?hvrq=aHJ0MXRiNHA3eGZk',
    skytech: 'https://skytechbr.vercel.app/'
  }
} as const

export const skillGroups = [
  { title: 'Desenvolvimento e programação', copy: 'Trabalho com Python, HTML5, CSS3 e JavaScript, em programação web e projetos pessoais.', items: ['Python', 'HTML5', 'CSS3', 'JavaScript', 'Programação web', 'Desenvolvimento de projetos pessoais'], icon: 'code' },
  { title: 'Infraestrutura e suporte técnico', copy: 'Atuo com manutenção de computadores, diagnóstico e resolução de problemas, cabeamento de redes e conhecimentos de infraestrutura de TI.', items: ['Manutenção de computadores', 'Diagnóstico e resolução de problemas', 'Cabeamento de redes', 'Conhecimentos de infraestrutura de TI'], icon: 'server' },
  { title: 'Engenharia e organização de software', copy: 'Organizo projetos usando Arquitetura C4, diagramas e casos de uso, versionamento de código, gerenciamento de atividades, metodologias ágeis e Trello.', items: ['Arquitetura C4', 'Diagramas e casos de uso', 'Versionamento e organização de código', 'Gerenciamento de atividades', 'Metodologias ágeis', 'Utilização do Trello', 'Organização e acompanhamento de tarefas'], icon: 'layers' },
  { title: 'Banco de dados e hospedagem', copy: 'Uso Supabase e Vercel para banco de dados e hospedagem de aplicações e projetos.', items: ['Supabase', 'Vercel', 'Hospedagem de aplicações e projetos'], icon: 'database' },
  { title: 'Versionamento', copy: 'Uso o GitHub para versionar e organizar meu código.', items: ['GitHub'], icon: 'git' }
] as const

export const profileItems = ['Organização','Gerenciamento de atividades','Comprometimento','Foco e concentração','Dedicação na execução de tarefas','Interesse em tecnologia','Facilidade de aprendizado','Interesse em resolução de problemas','Busca por desenvolvimento profissional'] as const

export const certificates = [
  { title: 'Certificado Compeexi', image: '/certificates/certificado-compeexi.jpg', pdf: '/certificates/certificado-compeexi.pdf', width: 3821, height: 2685 },
  { title: 'Certificado da Olimpíada Brasileira de História', image: '/certificates/certificado-olimpiada-foto-corrigido.png', pdf: '/certificates/certificado-olimpiada-brasileira-de-historia.pdf', width: 951, height: 896 },
  { title: 'Certificado OBI', image: '/certificates/certificado-obi-foto-corrigido.png', pdf: '/certificates/certificado-obi.pdf', width: 953, height: 903 }
] as const
