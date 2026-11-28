import ruidoR2 from '../img/projetos/ruido_r2.png';
import hhlTrotter from '../img/projetos/hhl_trotter_strang.png';
import hhlFidelity from '../img/projetos/hhl_fidelity.png';
import hhlComparacao from '../img/projetos/hhl_comparacao.png';
import sgpgDiagrama from '../img/projetos/sgpg_diagrama.jpg';

// Each project page shows one Figma frame per entry in "figma".
// Use the prototype share link (Share → Copy link). The Figma file must allow
// "anyone with the link can view", otherwise visitors see an empty frame.

const projetos = [
  {
    slug: 'sgpg',
    titulo: 'SGPG',
    subtitulo: "Graduate program management system for UFF's Medical Sciences program",
    resumo:
      "Web system that centralizes the academic life of UFF's graduate program in Medical Sciences: students, professors, courses, enrollments, committees, events and reports.",
    problema:
      'The office tracked students, scholarships, deadlines and thesis committees in scattered spreadsheets and documents, which made reports slow and follow-up hard.',
    solucao: [
      'Full records for students and professors, including education, degrees, employment and scholarships.',
      'Academic workflow: course registration, enrollment, probation, leaves of absence, final thesis and diploma.',
      'Committee and event modules, and PDF report generation.',
      'Deployed on Vercel with a PostgreSQL database.',
    ],
    stack: ['Python', 'Django', 'PostgreSQL', 'ReportLab', 'Bootstrap', 'Vercel'],
    figma: [
      { titulo: 'SGPG screens', url: 'https://www.figma.com/proto/iAl2l2mpdTj64cca8QNDt9?node-id=0-1' },
    ],
    imagens: [{ src: sgpgDiagrama, legenda: 'Domain class diagram' }],
    links: [],
    nota: 'Private repository. Demo available on request.',
  },
  {
    slug: 'sag-afr',
    titulo: 'SAG-AFR & Electronic Medical Records',
    subtitulo: 'Internal systems for AFR, a rehabilitation institution',
    resumo:
      'Systems I build and maintain at AFR, a healthcare organization with about 100 employees and 7,000 patients in treatment.',
    problema:
      'Patient records, loans of physical record folders, assessments and reports were handled by hand, with risk of loss and little visibility for management.',
    solucao: [
      'Electronic medical record (my BSc capstone): patients, professionals, departments, clinical assessments and reports.',
      'SAG-AFR: a modular Django platform with reusable user, staff and department apps.',
      'Archive module: tracks check-out and return of physical patient files, library-style.',
      'Medical department app (Flask + MySQL) running as a Windows Server service (Waitress + NSSM), with Selenium end-to-end tests.',
    ],
    stack: ['Python', 'Django', 'Flask', 'SQLAlchemy', 'PostgreSQL', 'MySQL', 'Selenium', 'Windows Server'],
    figma: [
      { titulo: 'Electronic medical record', url: 'https://www.figma.com/proto/um8VeOBGfVKtRAE0TV8Qjk?node-id=0-1' },
      { titulo: 'SAG-AFR — Archive module', url: 'https://www.figma.com/proto/EvpVLScsdjPe7wzWjnEtRD?node-id=0-1' },
    ],
    imagens: [],
    links: [],
    nota: 'Private repositories. Demo available on request.',
  },
  {
    slug: 'ruido-quantico',
    titulo: 'Quantum Noise Estimation with ML',
    subtitulo: "Predicting a circuit's error before running it on IBM quantum hardware",
    resumo:
      'A dataset of 1,893 circuits run on 11 IBM backends, and neural networks that predict total error and Hellinger fidelity from circuit and hardware features alone.',
    problema:
      'Running on real quantum hardware costs queue time and credits. Knowing in advance whether a backend will corrupt the result too much avoids wasted runs.',
    solucao: [
      "Dataset generation: random circuits with 3 to 9 qubits, run noise-free and with each backend's noise model.",
      'Circuit features (qubits, depth, CX/Z gates, measurements) and hardware features (T1, T2, readout error, native gate).',
      'Comparison of SLP and MLPs with 5×3 repeated cross-validation (15 folds).',
      'The model accepts or rejects a real backend through Qiskit Runtime, by error or fidelity threshold.',
    ],
    resultados: [
      'MLP (32, 16, 8): R² = 0.86 for total error and 0.84 for Hellinger fidelity.',
      'Linear baseline (SLP): R² = 0.66 and 0.75.',
    ],
    stack: ['Python', 'Qiskit', 'Qiskit Runtime', 'scikit-learn', 'pandas', 'NumPy', 'Matplotlib'],
    figma: [],
    imagens: [{ src: ruidoR2, legenda: 'R² by architecture (mean ± std over 15 folds)' }],
    links: [{ texto: 'Code on GitHub', url: 'https://github.com/Lucas-Amaral-Santos/noise_estimation' }],
  },
  {
    slug: 'hhl',
    titulo: 'Sparse Hamiltonian Simulation + HHL',
    subtitulo: 'Solving linear systems Ax = b on a quantum computer',
    resumo:
      'An explicit implementation of sparse Hamiltonian simulation and its use inside the HHL algorithm. The basis of my MSc dissertation and of a paper under review at Springer Nature.',
    problema:
      'HHL promises an exponential speedup, but it depends on simulating e^{-iHt} efficiently. Many works treat this step as a black box.',
    solucao: [
      'Generation of d-sparse symmetric positive-definite matrices in two conditioning regimes.',
      'Decomposition of H into 1-sparse terms by edge colouring.',
      'Permutation oracles and controlled rotations for each term, combined with Trotter (1st order) and Strang (2nd order) splitting.',
      "The simulated evolution runs inside HHL and is compared with the exact one by fidelity; validated on IBM's ibm_fez processor.",
    ],
    stack: ['Python', 'Qiskit', 'Qiskit Aer', 'NumPy', 'SciPy', 'Matplotlib'],
    figma: [],
    imagens: [
      { src: hhlTrotter, legenda: 'Trotter vs Strang error as the number of steps grows (N = 8)' },
      { src: hhlFidelity, legenda: 'HHL output fidelity vs number of steps' },
      { src: hhlComparacao, legenda: 'HHL with exact evolution vs HHL with the simulated evolution' },
    ],
    links: [{ texto: 'Code on GitHub', url: 'https://github.com/Lucas-Amaral-Santos/hamiltonian_simulation' }],
  },
  {
    slug: 'batalha-naval',
    titulo: 'Battleship Puzzle as Integer Programming',
    subtitulo: 'Two MIP formulations for the Battleship puzzle',
    resumo:
      'Python implementation of the cell-based and ship-based formulations by Meuffels & den Hertog (2010), benchmarked with the Gurobi and CBC solvers.',
    problema:
      'The puzzle has row and column counts, clues, and the rule that ships cannot touch. How much does the formulation change solve time?',
    solucao: [
      'Cell-based model: one binary variable per cell and segment type.',
      'Ship-based model: one binary variable per possible position and orientation of each ship.',
      "Runs on the paper's two instances (15 × 10 and 30 × 20) with Gurobi and CBC.",
    ],
    resultados: [
      '30 × 20 instance: the ship-based model solved in 15.9 s (Gurobi) and 78 s (CBC); the cell-based model took 7,410 s on CBC.',
    ],
    stack: ['Python', 'Python-MIP', 'Gurobi', 'CBC'],
    figma: [],
    imagens: [],
    links: [{ texto: 'Code on GitHub', url: 'https://github.com/Lucas-Amaral-Santos/battleship_mip' }],
  },
];

export default projetos;
