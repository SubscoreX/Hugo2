// ============================================================
// CONTEÚDO EDITÁVEL DO PORTFÓLIO
// Altera apenas os valores deste ficheiro para atualizar o site.
// Nada aqui é inventado: os dados vêm do currículo fornecido.
// ============================================================

export const profile = {
  firstName: "Hugo",
  lastName: "Esperanço",
  fullName: "Hugo José Alves Esperanço",
  role: "Engenheiro Informático | IT Systems | Networking | Cybersecurity",
  shortRole: "Engenheiro Informático e de Telecomunicações",
  location: "Lamego, Viseu · Portugal",
  email: "hugoscore@gmail.com",
  phone: "+351 966 493 921",
  // Preenche os teus URLs reais para ativar os links do site.
  linkedin: "",
  github: "",
  website: "",
  tagline:
    "A tecnologia não é apenas uma ferramenta. É a capacidade de transformar problemas em soluções.",
  closing: "Always learning. Always evolving. Always securing the future.",
  availability: "Disponível para novos desafios em Cibersegurança, Redes e Cloud",
};

export const stats = [
  { value: "2003", label: "Início da carreira em TI" },
  { value: "9", label: "Certificações Cisco" },
  { value: "551h", label: "Formação Cisco concluída" },
  { value: "4", label: "Áreas de especialização" },
];

export const about = {
  intro:
    "Engenheiro Informático e de Telecomunicações com sólida experiência em suporte técnico de TI, manutenção de infraestruturas de hardware e software e gestão avançada de redes. Forte domínio dos princípios de redes (TCP/IP, encaminhamento, switching e segurança), com capacidade comprovada para diagnosticar e resolver problemas em ambientes complexos e heterogéneos.",
  paragraphs: [
    "A minha experiência inclui a implementação, configuração e otimização de sistemas, garantindo a máxima disponibilidade e desempenho. Sou proativo na identificação de oportunidades de melhoria e na aplicação de soluções inovadoras para reforçar a segurança e a eficiência dos sistemas.",
    "A nível formativo, destaco a conclusão do Junior Cybersecurity Analyst Career Path (Cisco), um percurso estruturado que abrange Cyber Threat Management, Endpoint Security, Ethical Hacking e Network Defense, complementado pelo Network Technician Career Path na área de redes e infraestrutura.",
    "Procuro uma oportunidade desafiante num ambiente inovador e colaborativo, onde possa aplicar competências técnicas e continuar a evoluir, com especial interesse em cibersegurança, cloud computing e redes de sistemas.",
  ],
  highlights: [
    "Administração de sistemas Windows e Windows Server",
    "Infraestruturas IT e virtualização (Hyper-V)",
    "Redes: TCP/IP, DNS, DHCP, VLANs, routing e switching",
    "Cibersegurança, análise e mitigação de riscos",
    "Segurança de endpoints e Network Defense",
    "Monitorização de sistemas e redes",
    "Resolução de problemas técnicos complexos",
    "Melhoria contínua de processos",
    "Liderança, formação e trabalho em equipa",
    "Aprendizagem contínua e adaptação",
  ],
};

export const expertiseAreas = [
  {
    id: "sistemas",
    icon: "server",
    title: "Sistemas e Infraestruturas IT",
    items: [
      "Administração de sistemas Windows",
      "Gestão de infraestruturas informáticas",
      "Manutenção e resolução de problemas",
      "Gestão de utilizadores e permissões",
      "Monitorização de sistemas",
    ],
  },
  {
    id: "redes",
    icon: "network",
    title: "Redes e Networking",
    items: [
      "Configuração de equipamentos de rede",
      "TCP/IP, DNS e DHCP",
      "VLANs",
      "Routing e Switching",
      "Diagnóstico e troubleshooting",
      "Segurança de redes",
    ],
  },
  {
    id: "cyber",
    icon: "shield",
    title: "Cibersegurança",
    items: [
      "Cybersecurity Fundamentals",
      "Ethical Hacking",
      "Cyber Threat Management",
      "Network Defense",
      "Endpoint Security",
      "Análise e mitigação de riscos",
      "Segurança da informação",
    ],
  },
  {
    id: "protecao",
    icon: "lock",
    title: "Segurança e Proteção",
    items: [
      "Proteção de infraestruturas",
      "Gestão de vulnerabilidades",
      "Segurança de endpoints",
      "Proteção de dados",
      "Monitorização de ameaças",
      "Boas práticas de segurança",
    ],
  },
];

export const experience = [
  {
    company: "Cefosap / UGT",
    role: "Formador · Tecnologias de Informação",
    period: "08/04/2024 – 07/06/2024",
    location: "Portugal",
    summary:
      "Formação de duas disciplinas essenciais na área de Tecnologia da Informação, com componente teórica e laboratorial.",
    responsibilities: [
      "Arquitetura de Computadores (50h): estrutura e funcionamento das CPUs, hierarquia de memória, sistemas de entrada/saída, barramentos e interconexões, processamento paralelo e multicore",
      "Sistemas Operativos (50h): gestão de processos e threads, gestão de memória e armazenamento, sistemas de ficheiros, segurança e proteção, introdução à virtualização",
      "Aulas práticas com estudos de caso, exercícios laboratoriais e ambientes simulados",
    ],
    skills: ["Formação", "Comunicação técnica", "Arquitetura de computadores", "Sistemas operativos"],
    stack: ["Windows", "Linux", "Virtualização"],
  },
  {
    company: "Câmara Municipal de Lamego",
    role: "Engenheiro Informático e de Telecomunicações",
    period: "01/11/2014 – 30/10/2015",
    location: "Lamego, Viseu",
    summary:
      "Suporte técnico, manutenção de infraestruturas e gestão de redes num ambiente autárquico heterogéneo.",
    responsibilities: [
      "Análise e instalação de programas e configurações",
      "Verificação, instalação e modificação de hardware: impressoras, memórias, placas de rede, fontes de alimentação, motherboards, discos rígidos e processadores",
      "Colaboração nas aplicações da Medidata",
      "Manutenção e backups",
      "Apoio às ferramentas de trabalho do utilizador (Microsoft)",
      "Configuração de routers e do sistema VOIP",
      "Criação de um executável (MenuCML) com permissões de administrador para atualização e execução de software do Município",
      "Formador na ação “Literacia da Informação” sobre segurança informática",
    ],
    skills: ["Suporte técnico", "Backups", "VOIP", "Segurança informática"],
    stack: ["Windows", "Microsoft 365", "VOIP", "Redes"],
  },
  {
    company: "Câmara Municipal de Lamego",
    role: "Engenheiro Informático e de Telecomunicações",
    period: "Período anterior",
    location: "Lamego, Viseu",
    summary: "Manutenção de postos de trabalho, redes e sistemas de comunicação do município.",
    responsibilities: [
      "Resolução de problemas de rede e de postos de trabalho",
      "Configuração de routers e equipamentos de rede",
      "Assistência remota a utilizadores",
      "Criação de documentação e formulários em Excel / Word",
    ],
    skills: ["Troubleshooting", "Redes", "Documentação"],
    stack: ["Windows", "Redes", "Office"],
  },
  {
    company: "Exército Português · Centro de Tropas de Operações Especiais",
    role: "1.º Cabo de Transmissões",
    period: "12/06/2003 – 11/10/2009",
    location: "Portugal",
    summary:
      "Especialidade de Transmissões, com integração nas equipas de transmissões e de Cripto do CTOE.",
    responsibilities: [
      "Responsável pela gerência da messe de Sargentos do CTOE (cerca de um ano e meio)",
      "Curso de Material e Segurança Cripto",
      "Integração na equipa de transmissões e na equipa de Cripto do CTOE (cerca de quatro anos)",
      "Curso de Cabos e estágio do Curso Técnico de Telecomunicações e Redes (seis meses)",
      "Medalha de Comportamento Exemplar (grau cobre)",
    ],
    skills: ["Transmissões", "Criptografia", "Disciplina operacional", "Trabalho em equipa"],
    stack: ["Comunicações", "Cripto", "Redes"],
  },
];

export const education = [
  {
    degree: "Mestrado em Sistemas e Tecnologias de Informação para as Organizações",
    level: "Nível VII",
    school: "Escola Superior de Tecnologia e Gestão de Viseu",
    institution: "Instituto Politécnico de Viseu",
    period: "2014 — em curso (congelado)",
    topics: [
      "Computação gráfica (OpenGL 3D)",
      "Segurança de Informação",
      "Gestão de Projetos",
      "Inovação e Empreendedorismo",
      "Redes de Telecomunicações Multiserviço",
    ],
  },
  {
    degree: "Licenciatura em Engenharia Informática e Telecomunicações",
    level: "Nível VI",
    school: "Escola Superior de Tecnologia e Gestão de Lamego",
    institution: "Instituto Politécnico de Viseu",
    period: "2007 — 2013",
    topics: [
      "Redes de Comunicações e Engenharia de Redes",
      "Sistemas Operativos (Linux / Ubuntu Server)",
      "Programação (C, C++, Java)",
      "Sistemas de Bases de Dados (SQL Server)",
      "Telecomunicações e Eletrónica",
      "Gestão e planeamento de Redes (Packet Tracer, Nmap, firewalls)",
      "Sistemas Distribuídos e Sistemas Inteligentes",
      "Arquitetura de Sistemas de Computadores",
    ],
  },
  {
    degree: "Especialização Tecnológica em Telecomunicações e Redes",
    level: "Nível V",
    school: "Escola Superior de Tecnologia e Gestão de Lamego",
    institution: "Instituto Politécnico de Viseu",
    period: "2006 — 2007",
    topics: [
      "Informática e Eletrónica",
      "Telecomunicações e Redes",
      "Microprocessadores e Microcontroladores",
      "Higiene e Segurança no Trabalho",
      "Relações Humanas",
    ],
  },
  {
    degree: "Formação Pedagógica Inicial de Formadores",
    level: "Certificado",
    school: "Formadoresca",
    institution: "Lamego",
    period: "2012",
    topics: ["Competências pedagógicas", "Conceção e dinamização de formação"],
  },
];

export const certifications = [
  {
    group: "Cibersegurança",
    name: "Junior Cybersecurity Analyst Career Path",
    issuer: "Cisco Networking Academy",
    hours: "120h",
    date: "13 maio 2024",
    url: "https://www.netacad.com/career-paths/cybersecurity",
    details:
      "Percurso estruturado que cobre Cyber Threat Management, Endpoint Security, Ethical Hacking e Network Defense.",
  },
  {
    group: "Cibersegurança",
    name: "Ethical Hacker",
    issuer: "Cisco Networking Academy",
    hours: "70h",
    date: "29 maio 2023",
    url: "https://www.netacad.com/courses/ethical-hacker",
    details: "Metodologias de teste de intrusão, reconhecimento, análise de vulnerabilidades e reporting.",
  },
  {
    group: "Cibersegurança",
    name: "Cyber Threat Management",
    issuer: "Cisco Networking Academy",
    hours: "16h",
    date: "13 março 2024",
    url: "https://www.netacad.com/courses/cyber-threat-management",
    details: "Gestão de ameaças, inteligência de ameaças e resposta a incidentes.",
  },
  {
    group: "Cibersegurança",
    name: "Network Defense",
    issuer: "Cisco Networking Academy",
    hours: "40h",
    date: "14 fev 2023",
    url: "https://skillsforall.com/course/network-defense",
    details: "Defesa de redes, monitorização e deteção de intrusões.",
  },
  {
    group: "Cibersegurança",
    name: "Endpoint Security",
    issuer: "Cisco Networking Academy",
    hours: "40h",
    date: "07 fev 2023",
    url: "https://skillsforall.com/course/endpoint-security",
    details: "Proteção de endpoints, antivírus, políticas e hardening de sistemas.",
  },
  {
    group: "Redes",
    name: "Network Technician Career Path",
    issuer: "Cisco Networking Academy",
    hours: "70h",
    date: "09 maio 2025",
    url: "https://www.netacad.com/career-paths/network-technician",
    details:
      "Percurso que integra Networking Basics, Networking Devices and Initial Configuration e Network Addressing and Basic Troubleshooting.",
  },
  {
    group: "Redes",
    name: "Networking Essentials",
    issuer: "Cisco Networking Academy",
    hours: "70h",
    date: "26 janeiro 2023",
    url: "https://www.netacad.com/courses/networking/networking-essentials",
    details: "Fundamentos de redes, endereçamento, protocolos e configuração básica.",
  },
  {
    group: "Redes",
    name: "Networking Basics",
    issuer: "Cisco Networking Academy",
    hours: "25h",
    date: "26 janeiro 2023",
    url: "https://skillsforall.com/course/networking-basics",
    details: "Modelos de rede, meios físicos, protocolos e comunicações.",
  },
  {
    group: "Redes",
    name: "Networking Devices and Initial Configuration",
    issuer: "Cisco Networking Academy",
    hours: "25h",
    date: "27 janeiro 2023",
    url: "https://skillsforall.com/course/networking-devices-and-initial-configuration",
    details: "Configuração inicial de switches, routers e dispositivos de rede.",
  },
  {
    group: "Redes",
    name: "Network Addressing and Basic Troubleshooting",
    issuer: "Cisco Networking Academy",
    hours: "18h",
    date: "29 janeiro 2023",
    url: "https://skillsforall.com/course/network-addressing-and-basic-troubleshooting",
    details: "IPv4/IPv6, sub-redes e diagnóstico de conectividade.",
  },
  {
    group: "Redes",
    name: "Operating Systems Basics",
    issuer: "Cisco Networking Academy",
    hours: "12h",
    date: "28 janeiro 2023",
    url: "https://skillsforall.com/course/operating-systems-basics",
    details: "Sistemas operativos Windows, Linux e macOS: gestão e suporte.",
  },
  {
    group: "Cibersegurança",
    name: "Introduction to Cybersecurity",
    issuer: "Cisco Networking Academy",
    hours: "15h",
    date: "09 janeiro 2023",
    url: "https://www.netacad.com/courses/cybersecurity/introduction-cybersecurity",
    details: "Panorama da cibersegurança, ameaças e boas práticas.",
  },
  {
    group: "Cibersegurança",
    name: "Cybersecurity Essentials",
    issuer: "Cisco Networking Academy",
    hours: "30h",
    date: "11 janeiro 2023",
    url: "https://www.netacad.com/courses/cybersecurity/cybersecurity-essentials",
    details: "Princípios de proteção de dados, controlo de acessos e defesa em profundidade.",
  },
  {
    group: "Sistemas",
    name: "Windows Server · Active Directory Domain Services",
    issuer: "Microsoft Learn",
    hours: "4h45",
    date: "31 julho 2025",
    url: "https://learn.microsoft.com/en-us/training/paths/active-directory-domain-services/",
    details:
      "AD DS, controladores de domínio e funções FSMO, Group Policy Objects e Active Directory Certificate Services.",
  },
  {
    group: "Sistemas",
    name: "Windows Server · Hyper-V e Virtualização",
    issuer: "Microsoft Learn",
    hours: "5h11",
    date: "29 agosto 2025",
    url: "https://learn.microsoft.com/en-us/training/paths/windows-server-hyper-v-virtualization/",
    details: "Gestão de Hyper-V, VMs, workloads seguros, containers e Kubernetes em Windows Server.",
  },
  {
    group: "Sistemas",
    name: "Deploy and manage identity infrastructure",
    issuer: "Microsoft Learn",
    hours: "6h17",
    date: "01 setembro 2025",
    url: "https://learn.microsoft.com/en-us/training/paths/deploy-manage-identity-infrastructure/",
    details: "Identidade híbrida com Windows Server e controladores de domínio AD em Azure IaaS.",
  },
  {
    group: "Sistemas",
    name: "Windows Server Network Infrastructure",
    issuer: "Microsoft Learn",
    hours: "5h11",
    date: "29 outubro 2026",
    url: "https://learn.microsoft.com/pt-pt/training/paths/windows-server-network-infrastructure/",
    details: "DHCP, DNS seguro, IPAM e acesso remoto em Windows Server.",
  },
  {
    group: "Sistemas",
    name: "Windows Server high availability",
    issuer: "Microsoft Learn",
    hours: "3h23",
    date: "30 setembro 2025",
    url: "https://learn.microsoft.com/en-us/training/paths/windows-server-high-availability/",
    details: "Hyper-V Replica, failover clustering e alta disponibilidade de VMs e ficheiros.",
  },
  {
    group: "Cibersegurança",
    name: "Gestão dos Riscos de Cibersegurança nas Organizações",
    issuer: "Formação certificada",
    hours: "10h",
    date: "22 julho 2025",
    url: "",
    details: "Análise, avaliação e mitigação de riscos de cibersegurança em contexto organizacional.",
  },
  {
    group: "Cibersegurança",
    name: "Privacidade e Segurança em Ambientes Digitais — Nível Avançado",
    issuer: "Formação certificada",
    hours: "25h",
    date: "18 janeiro 2023",
    url: "",
    details: "RGPD, proteção de dados e boas práticas de segurança em ambientes digitais.",
  },
  {
    group: "Cibersegurança",
    name: "Introdução à Segurança da Informação Classificada",
    issuer: "Formação certificada",
    hours: "6h",
    date: "28 maio 2025",
    url: "",
    details: "Classificação da informação e medidas de proteção associadas.",
  },
  {
    group: "Cibersegurança",
    name: "Be a White Hat Hacker and Pen Tester",
    issuer: "Eduonix",
    hours: "7,24h",
    date: "18 agosto 2025",
    url: "https://www.eduonix.com/courses/Software-Development/Be-A-White-Hat-Hacker-and-Pen-Tester",
    details: "Fundamentos de hacking ético e testes de penetração.",
  },
];

export const otherTraining = [
  "Introdução à Inteligência Artificial (3h)",
  "Inteligência Artificial Generativa (4h)",
  "Estratégias de cibersegurança empresarial (8h)",
  "Blockchain para segurança empresarial (6h)",
  "Regulação Digital (8h)",
  "5G e tecnologias sem fios (3h)",
  "Introduction to IoT — Cisco (20h)",
  "Fundamentos de Bases de Dados (25h)",
  "Estruturas de Dados (25h)",
  "Algoritmos e Complexidade (25h)",
  "RGPD para Cidadãos Atentos (3h)",
  "Microsoft Azure — conceitos de nuvem (52min)",
  "Gestão de Informação e Conteúdos Digitais — Avançado (25h)",
  "Comunicar e Colaborar através de Tecnologias Digitais — Avançado (25h)",
  "Introdução à Realidade Virtual (3h)",
  "Marketing Digital (40h)",
];

export const projects = [
  {
    title: "Lab de Redes com Packet Tracer",
    category: "Networking Labs",
    status: "Placeholder",
    description:
      "Espaço reservado para documentar topologias de rede, VLANs, routing e switching. Substitui este texto pela descrição do teu laboratório real.",
    tech: ["Packet Tracer", "VLANs", "Routing"],
    goal: "Praticar desenho, configuração e troubleshooting de redes.",
    image: "",
    github: "",
    demo: "",
  },
  {
    title: "Hardening de Endpoints em Windows",
    category: "Cybersecurity Labs",
    status: "Placeholder",
    description:
      "Espaço reservado para um laboratório de segurança de endpoints: políticas, antivírus, gestão de patches e monitorização.",
    tech: ["Windows", "Group Policy", "Endpoint Security"],
    goal: "Reduzir a superfície de ataque em postos de trabalho.",
    image: "",
    github: "",
    demo: "",
  },
  {
    title: "Administração Windows Server e Active Directory",
    category: "Windows Administration",
    status: "Placeholder",
    description:
      "Espaço reservado para documentar a instalação de um domínio AD DS, GPOs, DNS/DHCP e gestão de utilizadores e permissões.",
    tech: ["Windows Server", "AD DS", "DNS", "DHCP"],
    goal: "Consolidar competências de administração de infraestrutura.",
    image: "",
    github: "",
    demo: "",
  },
  {
    title: "Virtualização com Hyper-V",
    category: "Infrastructure Projects",
    status: "Placeholder",
    description:
      "Espaço reservado para um projeto de virtualização: VMs, replicação, alta disponibilidade e containers.",
    tech: ["Hyper-V", "Windows Server", "Containers"],
    goal: "Praticar desenho de infraestrutura virtual e recuperação.",
    github: "",
    image: "",
    demo: "",
  },
  {
    id: "automation",
    title: "Automação com PowerShell",
    category: "Automation",
    description:
      "Espaço reservado para automação de tarefas administrativas: inventário, backups e gestão de utilizadores.",
    status: "Placeholder",
    goal: "Ganhar eficiência e consistência em tarefas repetitivas.",
    image: "",
    tech: ["PowerShell", "Windows"],
    github: "",
    demo: "",
  },
  {
    id: "analise",
    title: "Análise de Tráfego e Diagnóstico",
    category: "Security Analysis",
    status: "Placeholder",
    description:
      "Espaço reservado para análise de tráfego de rede e diagnóstico de incidentes com ferramentas de monitorização.",
    tech: ["Nmap", "Wireshark", "TCP/IP"],
    goal: "Detetar anomalias e resolver problemas de conectividade.",
    image: "",
    github: "",
    demo: "",
  },
];

export const skills = [
  {
    category: "Operating Systems",
    items: [
      { name: "Windows / Windows Server", value: 90 },
      { name: "Linux (Ubuntu Server)", value: 70 },
    ],
  },
  {
    category: "Networking",
    items: [
      { name: "TCP/IP, DNS, DHCP", value: 88 },
      { name: "Routing & Switching", value: 80 },
      { name: "VLANs", value: 75 },
    ],
  },
  {
    category: "Cybersecurity",
    items: [
      { name: "Network Defense", value: 80 },
      { name: "Endpoint Security", value: 80 },
      { name: "Ethical Hacking (fundamentos)", value: 70 },
    ],
  },
  {
    category: "Infrastructure",
    items: [
      { name: "Active Directory", value: 78 },
      { name: "Virtualização (Hyper-V)", value: 75 },
    ],
  },
  {
    category: "IT Support",
    items: [
      { name: "Suporte técnico e helpdesk", value: 92 },
      { name: "Manutenção de hardware", value: 88 },
    ],
  },
  {
    category: "Monitoring",
    items: [
      { name: "Monitorização de sistemas e redes", value: 75 },
      { name: "Backups e recuperação", value: 80 },
    ],
  },
  {
    category: "Troubleshooting",
    items: [{ name: "Diagnóstico e resolução de problemas", value: 90 }],
  },
  {
    category: "Risk Management",
    items: [{ name: "Análise e mitigação de riscos", value: 72 }],
  },
];

export const cvMeta = {
  version: "v2026.12",
  updatedLabel: "Dezembro 2026",
  note: "O documento completo fica disponível depois de iniciares sessão.",
};

export const navLinks = [
  { id: "sobre", label: "Sobre" },
  { id: "especialidades", label: "Especialidades" },
  { id: "experiencia", label: "Experiência" },
  { id: "formacao", label: "Formação" },
  { id: "certificacoes", label: "Certificações" },
  { id: "projetos", label: "Projetos" },
  { id: "terminal", label: "Terminal" },
  { id: "cv", label: "CV" },
  { id: "competencias", label: "Competências" },
  { id: "contacto", label: "Contacto" },
];