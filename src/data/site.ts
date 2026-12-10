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
  links: {
    whatsappNumber: '+55 94 9166-7518',
    whatsappUrl: `https://wa.me/559491667518?text=${encodeURIComponent('Olá, Kevin! Conheci seu portfólio e gostaria de conversar com você.')}`,
    github: 'https://github.com/kevinlucascosta?tab=repositories',
    instagram: 'https://www.instagram.com/kevinlucas07cs?hvrq=aHJ0MXRiNHA3eGZk',
    skytech: 'https://skytechbr.vercel.app/'
  }
} as const

export const projects = [
  { title: 'KCM — Client First Devs', description: 'Site de apresentação dos serviços de desenvolvimento web da equipe KCM.', href: 'https://client-first-devs.vercel.app/' },
  { title: 'Milhas Rotadas', description: 'Plataforma de apresentação de um curso sobre estratégias para acumular e utilizar milhas.', href: 'https://lary-milhas-rotadas.vercel.app/' },
  { title: 'Cifra de César', description: 'Projeto educativo e interativo para aprender sobre a cifra de César e testar a criptografia e a descriptografia de mensagens.', href: 'https://caesar-kcm.vercel.app/' },
  { title: 'KCM — Tecnologia feita para você', description: 'Site institucional da equipe KCM, com informações sobre os serviços, o processo de trabalho e projetos desenvolvidos.', href: 'https://bold-gibbon-flip.vercel.app/' }
] as const

export const skillGroups = [
  { title: 'Desenvolvimento e programação', copy: 'Trabalho com Python, HTML5, CSS3 e JavaScript, em programação web e projetos pessoais.', items: ['Python', 'HTML5', 'CSS3', 'JavaScript', 'Programação web', 'Desenvolvimento de projetos pessoais'], icon: 'code' },
  { title: 'Infraestrutura e suporte técnico', copy: 'Atuo com manutenção de computadores, diagnóstico e resolução de problemas, cabeamento de redes e conhecimentos de infraestrutura de TI.', items: ['Manutenção de computadores', 'Diagnóstico e resolução de problemas', 'Cabeamento de redes', 'Conhecimentos de infraestrutura de TI'], icon: 'server' },
  { title: 'Engenharia e organização de software', copy: 'Organizo projetos usando Arquitetura C4, diagramas e casos de uso, versionamento de código, gerenciamento de atividades, metodologias ágeis e Trello.', items: ['Arquitetura C4', 'Diagramas e casos de uso', 'Versionamento e organização de código', 'Gerenciamento de atividades', 'Metodologias ágeis', 'Utilização do Trello', 'Organização e acompanhamento de tarefas'], icon: 'layers' },
  { title: 'Banco de dados e hospedagem', copy: 'Uso Supabase e Vercel para banco de dados e hospedagem de aplicações e projetos.', items: ['Supabase', 'Vercel', 'Hospedagem de aplicações e projetos'], icon: 'database' },
  { title: 'Versionamento', copy: 'Uso o GitHub para versionar e organizar meu código.', items: ['GitHub'], icon: 'git' }
] as const

export const profileItems = [
  { title: 'Organização', copy: 'Estruturo atividades e projetos para acompanhar cada etapa com clareza.' },
  { title: 'Comprometimento', copy: 'Assumo as atividades com responsabilidade e atenção à qualidade.' },
  { title: 'Aprendizado contínuo', copy: 'Busco aprimorar meus conhecimentos em tecnologia e desenvolvimento.' },
  { title: 'Resolução de problemas', copy: 'Tenho interesse em entender problemas e buscar soluções tecnológicas.' }
] as const

export const certificates = [
  { title: 'Certificado Compeexi', image: '/certificates/certificado-compeexi.jpg', pdf: '/certificates/certificado-compeexi.pdf' },
  { title: 'Certificado da Olimpíada Brasileira de História', image: '/certificates/certificado-olimpiada-foto-corrigido.png', pdf: '/certificates/certificado-olimpiada-brasileira-de-historia.pdf' },
  { title: 'Certificado OBI', image: '/certificates/certificado-obi-foto-corrigido.png', pdf: '/certificates/certificado-obi.pdf' }
] as const
