import { faUserGraduate, faHospital, faChartLine, faFlask, faChessBoard } from '@fortawesome/fontawesome-free-solid';

import ruidoR2 from '../img/projetos/ruido_r2.png';
import hhlTrotter from '../img/projetos/hhl_trotter_strang.png';
import hhlFidelity from '../img/projetos/hhl_fidelity.png';
import hhlComparacao from '../img/projetos/hhl_comparacao.png';
import sgpgDiagrama from '../img/projetos/sgpg_diagrama.jpg';

// Para mostrar um frame do Figma numa página, cole o link de compartilhamento
// do arquivo ou protótipo no campo "figma" (ex.: https://www.figma.com/design/... ou /proto/...).
// Deixe "" para não exibir o frame.

const projetos = [
  {
    slug: 'sgpg',
    icone: faUserGraduate,
    titulo: 'SGPG',
    subtitulo: 'Sistema de Gestão da Pós-Graduação em Ciências Médicas (UFF)',
    resumo:
      'Sistema web que centraliza a vida acadêmica da Pós-Graduação em Ciências Médicas da UFF: alunos, professores, disciplinas, matrículas, colegiado, eventos e relatórios.',
    problema:
      'A secretaria controlava alunos, bolsas, prazos e bancas em planilhas e documentos soltos, o que tornava lento responder a relatórios e acompanhar cada aluno.',
    solucao: [
      'Cadastro completo de alunos e professores, com formação, titulação, vínculo de trabalho e bolsa.',
      'Fluxo acadêmico: inscrição em disciplinas, matrícula, probatório, afastamentos, trabalho final e diploma.',
      'Módulos de colegiado e eventos, e geração de relatórios em PDF.',
      'Publicado na Vercel com banco PostgreSQL.',
    ],
    stack: ['Python', 'Django', 'PostgreSQL', 'ReportLab', 'Bootstrap', 'Vercel'],
    figma: '',
    imagens: [{ src: sgpgDiagrama, legenda: 'Diagrama de classes do domínio' }],
    links: [],
    nota: 'Repositório privado. Demonstração sob pedido.',
  },
  {
    slug: 'sag-afr',
    icone: faHospital,
    titulo: 'SAG-AFR e Prontuário Eletrônico',
    subtitulo: 'Sistemas internos da Associação Fluminense de Reabilitação (AFR)',
    resumo:
      'Conjunto de sistemas que uso e mantenho na AFR, organização de saúde com cerca de 100 funcionários e 7 mil pacientes em tratamento.',
    problema:
      'Prontuários, empréstimos de pastas físicas, avaliações e relatórios eram controlados à mão, com risco de perda e pouca visibilidade para a gestão.',
    solucao: [
      'Prontuário eletrônico (meu TCC): pacientes, profissionais, setores, avaliações clínicas e relatórios.',
      'SAG-AFR: plataforma modular em Django, com apps reutilizáveis de usuários, funcionários e setores.',
      'Módulo de Arquivo: controle de empréstimo e devolução de prontuários físicos, no estilo de uma biblioteca.',
      'Aplicação do departamento médico (Flask + MySQL), publicada como serviço no Windows Server (Waitress + NSSM), com testes de ponta a ponta em Selenium.',
    ],
    stack: ['Python', 'Django', 'Flask', 'SQLAlchemy', 'PostgreSQL', 'MySQL', 'Selenium', 'Windows Server'],
    figma: '',
    imagens: [],
    links: [],
    nota: 'Repositórios privados. Demonstração sob pedido.',
  },
  {
    slug: 'ruido-quantico',
    icone: faChartLine,
    titulo: 'Estimativa de Ruído Quântico com Machine Learning',
    subtitulo: 'Prever o erro de um circuito antes de rodá-lo no hardware da IBM',
    resumo:
      'Base de 1.893 circuitos executados em 11 backends da IBM e redes neurais que preveem o erro total e a fidelidade de Hellinger só a partir de características do circuito e do hardware.',
    problema:
      'Rodar em hardware quântico real custa tempo de fila e créditos. Saber antes se um backend vai corromper demais o resultado evita execuções desperdiçadas.',
    solucao: [
      'Geração do dataset: circuitos aleatórios de 3 a 9 qubits, rodados sem ruído e com o ruído de cada backend.',
      'Features de circuito (qubits, profundidade, portas CX/Z, medições) e de hardware (T1, T2, erro de leitura, porta nativa).',
      'Comparação entre SLP e MLPs com validação cruzada 5×3 (15 folds).',
      'Uso do modelo para aceitar ou recusar um backend real via Qiskit Runtime, por limiar de erro ou fidelidade.',
    ],
    resultados: [
      'MLP (32, 16, 8): R² = 0,86 para o erro total e 0,84 para a fidelidade de Hellinger.',
      'Baseline linear (SLP): R² = 0,66 e 0,75.',
    ],
    stack: ['Python', 'Qiskit', 'Qiskit Runtime', 'scikit-learn', 'pandas', 'NumPy', 'Matplotlib'],
    figma: '',
    imagens: [{ src: ruidoR2, legenda: 'R² por arquitetura (média ± desvio em 15 folds)' }],
    links: [{ texto: 'Código no GitHub', url: 'https://github.com/Lucas-Amaral-Santos/noise_estimation' }],
  },
  {
    slug: 'hhl',
    icone: faFlask,
    titulo: 'Simulação de Hamiltonianos Esparsos + HHL',
    subtitulo: 'Resolver sistemas lineares Ax = b em computador quântico',
    resumo:
      'Implementação explícita da simulação de Hamiltonianos esparsos e seu uso dentro do algoritmo HHL. Base da minha dissertação de mestrado e de um artigo em revisão na Springer Nature.',
    problema:
      'O HHL promete ganho exponencial, mas depende de simular e^{-iHt} de forma eficiente. Muitos trabalhos tratam essa etapa como caixa-preta.',
    solucao: [
      'Geração de matrizes d-esparsas simétricas positivas definidas, em dois regimes de condicionamento.',
      'Decomposição de H em termos 1-esparsos por coloração de arestas.',
      'Oráculos de permutação e rotações controladas para cada termo, combinados por Trotter (1ª ordem) e Strang (2ª ordem).',
      'Uso da evolução simulada dentro do HHL e comparação com a evolução exata, por fidelidade; validação no processador ibm_fez da IBM.',
    ],
    stack: ['Python', 'Qiskit', 'Qiskit Aer', 'NumPy', 'SciPy', 'Matplotlib'],
    figma: '',
    imagens: [
      { src: hhlTrotter, legenda: 'Erro de Trotter vs Strang conforme o número de passos (N = 8)' },
      { src: hhlFidelity, legenda: 'Fidelidade da saída do HHL vs número de passos' },
      { src: hhlComparacao, legenda: 'HHL com evolução exata vs HHL com a evolução simulada' },
    ],
    links: [{ texto: 'Código no GitHub', url: 'https://github.com/Lucas-Amaral-Santos/hamiltonian_simulation' }],
  },
  {
    slug: 'batalha-naval',
    icone: faChessBoard,
    titulo: 'Batalha Naval com Programação Inteira',
    subtitulo: 'Duas formulações MIP para o quebra-cabeça Battleship',
    resumo:
      'Implementação em Python das formulações por célula e por navio de Meuffels & den Hertog (2010), comparadas com os solvers Gurobi e CBC.',
    problema:
      'O quebra-cabeça tem contagens por linha e coluna, pistas e a regra de que navios não se tocam. Como a formulação muda o tempo de solução?',
    solucao: [
      'Modelo por célula: uma variável binária por célula e tipo de segmento.',
      'Modelo por navio: uma variável binária por posição e orientação possíveis de cada navio.',
      'Execução nas duas instâncias do artigo (15 × 10 e 30 × 20) com Gurobi e CBC.',
    ],
    resultados: [
      'Instância 30 × 20: o modelo por navio resolveu em 15,9 s (Gurobi) e 78 s (CBC); o modelo por célula levou 7.410 s no CBC.',
    ],
    stack: ['Python', 'Python-MIP', 'Gurobi', 'CBC'],
    figma: '',
    imagens: [],
    links: [{ texto: 'Código no GitHub', url: 'https://github.com/Lucas-Amaral-Santos/battleship_mip' }],
  },
];

export default projetos;
