// Gerado por gerar-paginas.js — NÃO editar à mão.
// Edite dados/softwares.json e dados/detalhes.json, depois rode: node gerar-paginas.js
const CATALOGO = [
  {
    "id": 1,
    "name": "Gaussian",
    "area": "quimica-quantica",
    "applicability": [
      "desktop",
      "hpc"
    ],
    "price": "paid",
    "description": "Pacote completo de química quântica para cálculos de estrutura eletrônica, amplamente usado em pesquisa acadêmica e industrial.",
    "description_en": "Complete quantum chemistry package for electronic structure calculations, widely used in academic and industrial research.",
    "tags": [
      "DFT",
      "Hartree-Fock",
      "CCSD",
      "Estrutura Eletrônica"
    ],
    "license": "Comercial (Pago)",
    "license_en": "Commercial (Paid)",
    "website": "https://gaussian.com",
    "arquivo": "softwares/software-1-gaussian.html",
    "recursos": [
      "Hartree-Fock (HF)",
      "DFT",
      "MP2 e métodos de cluster acoplado (CCSD)",
      "CASSCF",
      "Métodos semiempíricos (AM1/PM3/PM6/PDDG)",
      "ONIOM (métodos multinível)",
      "Análise vibracional (IR/Raman/VCD/ROA)"
    ],
    "recursos_en": [
      "Hartree-Fock (HF)",
      "DFT",
      "MP2 and coupled cluster methods (CCSD)",
      "CASSCF",
      "Semiempirical methods (AM1/PM3/PM6/PDDG)",
      "ONIOM (multilevel methods)",
      "Vibrational analysis (IR/Raman/VCD/ROA)"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows",
      "Unix"
    ],
    "links": {
      "site": "https://gaussian.com/",
      "download": null,
      "documentacao": "https://gaussian.com/man/",
      "tutorial": null,
      "suporte": "https://gaussian.com/techsupport/",
      "codigo": null,
      "publicacao": "https://gaussian.com/citation/"
    }
  },
  {
    "id": 2,
    "name": "ORCA",
    "area": "quimica-quantica",
    "applicability": [
      "desktop",
      "hpc"
    ],
    "price": "academic",
    "description": "Programa de química quântica moderno e eficiente, especializado em química computacional de moléculas e materiais.",
    "description_en": "Modern and efficient quantum chemistry program, specialized in the computational chemistry of molecules and materials.",
    "tags": [
      "DFT",
      "Molecular Properties",
      "Spectroscopy"
    ],
    "license": "Grátis Acadêmico / Pago Comercial",
    "license_en": "Free for Academics / Paid Commercial",
    "website": "https://www.faccts.de/orca/",
    "arquivo": "softwares/software-2-orca.html",
    "recursos": [
      "Métodos semiempíricos",
      "DFT",
      "Perturbação de muitos corpos (MPn)",
      "Cluster acoplado (CC)",
      "Métodos multirreferenciais",
      "Propriedades espectroscópicas de sistemas de camada aberta"
    ],
    "recursos_en": [
      "Semiempirical methods",
      "DFT",
      "Many-body perturbation (MPn)",
      "Coupled cluster (CC)",
      "Multireference methods",
      "Spectroscopic properties of open-shell systems"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://www.faccts.de/orca/",
      "download": "https://www.faccts.de/docs/orca/6.1/manual/",
      "documentacao": "https://www.faccts.de/docs/orca/6.1/manual/",
      "tutorial": "https://www.faccts.de/docs/orca/6.0/tutorials/first_steps/install.html",
      "suporte": "https://orcaforum.kofo.mpg.de/",
      "codigo": null,
      "publicacao": "https://doi.org/10.1002/wcms.81"
    }
  },
  {
    "id": 3,
    "name": "Psi4",
    "area": "quimica-quantica",
    "applicability": [
      "desktop",
      "hpc",
      "cli"
    ],
    "price": "free",
    "description": "Pacote de química quântica open source com foco em métodos de estrutura eletrônica ab initio e DFT.",
    "description_en": "Open source quantum chemistry package focused on ab initio electronic structure methods and DFT.",
    "tags": [
      "Open Source",
      "Ab Initio",
      "Python API"
    ],
    "license": "GNU LGPL",
    "website": "https://psicode.org",
    "arquivo": "softwares/software-3-psi4.html",
    "recursos": [
      "DFT",
      "MP2",
      "SAPT",
      "Acoplado de cluster (CCSD(T))",
      "DLPNO e métodos com correlação explícita (F12)",
      "Density fitting",
      "Execução multi-core com driver Python"
    ],
    "recursos_en": [
      "DFT",
      "MP2",
      "SAPT",
      "Coupled cluster (CCSD(T))",
      "DLPNO and explicitly correlated methods (F12)",
      "Density fitting",
      "Multi-core execution with a Python driver"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://psicode.org/",
      "download": "https://psicode.org/installs/latest/",
      "documentacao": "https://psicode.org/psi4manual/master/index.html",
      "tutorial": "http://psicode.org/psi4manual/master/index_tutorials.html",
      "suporte": "http://forum.psicode.org",
      "codigo": "https://github.com/psi4/psi4/",
      "publicacao": "https://doi.org/10.1063/5.0006002"
    }
  },
  {
    "id": 4,
    "name": "GAMESS",
    "area": "quimica-quantica",
    "applicability": [
      "desktop",
      "hpc"
    ],
    "price": "academic",
    "description": "General Atomic and Molecular Electronic Structure System, usado para cálculos de estrutura eletrônica ab initio.",
    "description_en": "General Atomic and Molecular Electronic Structure System, used for ab initio electronic structure calculations.",
    "tags": [
      "Ab Initio",
      "DFT",
      "Semiempirical"
    ],
    "license": "Grátis Acadêmico",
    "license_en": "Free for Academics",
    "website": "https://www.msg.chem.iastate.edu/gamess",
    "arquivo": "softwares/software-4-gamess.html",
    "recursos": [
      "SCF/Hartree-Fock (RHF/ROHF/UHF)",
      "DFT",
      "MP2",
      "Métodos CI e CCSD",
      "CASSCF",
      "Semiempíricos (AM1/PM3/PM6/PDDG)",
      "Teoria do vínculo de valência (VB)"
    ],
    "recursos_en": [
      "SCF/Hartree-Fock (RHF/ROHF/UHF)",
      "DFT",
      "MP2",
      "CI and CCSD methods",
      "CASSCF",
      "Semiempirical (AM1/PM3/PM6/PDDG)",
      "Valence bond theory (VB)"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://www.msg.chem.iastate.edu/gamess/",
      "download": "https://www.msg.chem.iastate.edu/gamess/download.html",
      "documentacao": "https://www.msg.chem.iastate.edu/gamess/GAMESS_Manual/intro.pdf",
      "tutorial": "https://www.msg.chem.iastate.edu/tutorials/gamessintro.pdf",
      "suporte": "https://www.msg.chem.iastate.edu/gamess/",
      "codigo": null,
      "publicacao": "https://www.msg.chem.iastate.edu/gamess/references.html"
    }
  },
  {
    "id": 5,
    "name": "Q-Chem",
    "area": "quimica-quantica",
    "applicability": [
      "desktop",
      "hpc"
    ],
    "price": "paid",
    "description": "Pacote de química quântica comercial de alta performance para cálculos de moléculas e materiais.",
    "description_en": "High-performance commercial quantum chemistry package for calculations on molecules and materials.",
    "tags": [
      "DFT",
      "CC",
      "Solvation",
      "Excited States"
    ],
    "license": "Comercial",
    "license_en": "Commercial",
    "website": "https://q-chem.com",
    "arquivo": "softwares/software-5-q-chem.html",
    "recursos": [
      "DFT com mais de 200 funcionais",
      "MP2 de escala linear e DFT dupla-híbrida",
      "Estados excitados (CIS/TDDFT, MRSF-TDDFT)",
      "Espectroscopia de raios-X e RMN",
      "Modelos de solvatação e QM/MM",
      "ALMO-EDA e XSAPT",
      "Sólidos periódicos (QC-PBC)"
    ],
    "recursos_en": [
      "DFT with more than 200 functionals",
      "Linear-scaling MP2 and double-hybrid DFT",
      "Excited states (CIS/TDDFT, MRSF-TDDFT)",
      "X-ray spectroscopy and NMR",
      "Solvation models and QM/MM",
      "ALMO-EDA and XSAPT",
      "Periodic solids (QC-PBC)"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://q-chem.com/",
      "download": "https://www.q-chem.com/try",
      "documentacao": "https://manual.q-chem.com/",
      "tutorial": "https://www.q-chem.com/learn/start",
      "suporte": "https://talk.q-chem.com/",
      "codigo": null,
      "publicacao": null
    }
  },
  {
    "id": 6,
    "name": "VASP",
    "area": "dft-solidos",
    "applicability": [
      "hpc"
    ],
    "price": "paid",
    "description": "Vienna Ab initio Simulation Package para cálculos de DFT de sólidos, superfícies e materiais cristalinos.",
    "description_en": "Vienna Ab initio Simulation Package for DFT calculations of solids, surfaces and crystalline materials.",
    "tags": [
      "DFT",
      "Sólidos",
      "Superfícies",
      "Materiais"
    ],
    "license": "Comercial",
    "license_en": "Commercial",
    "website": "https://www.vasp.at",
    "arquivo": "softwares/software-6-vasp.html",
    "recursos": [
      "DFT com base de ondas planas",
      "Pseudopotenciais PAW e ultrasuaves",
      "Dinâmica molecular ab initio",
      "Funcionais de troca-correlação incluindo meta-GGA e híbridos",
      "Espectroscopia many-body (GW, BSE, XAS)",
      "Fónons e RMN de estado sólido",
      "Machine-learned force fields"
    ],
    "recursos_en": [
      "DFT with a plane-wave basis",
      "PAW and ultrasoft pseudopotentials",
      "Ab initio molecular dynamics",
      "Exchange-correlation functionals including meta-GGA and hybrids",
      "Many-body spectroscopy (GW, BSE, XAS)",
      "Phonons and solid-state NMR",
      "Machine-learned force fields"
    ],
    "plataformas": [],
    "links": {
      "site": "https://www.vasp.at",
      "download": "https://www.vasp.at/sign_in/registration_form/",
      "documentacao": "https://www.vasp.at/wiki/",
      "tutorial": "https://www.vasp.at/tutorials/latest/",
      "suporte": "https://www.vasp.at/forum/",
      "codigo": null,
      "publicacao": "https://www.vasp.at/learn/papers/"
    }
  },
  {
    "id": 7,
    "name": "Quantum ESPRESSO",
    "area": "dft-solidos",
    "applicability": [
      "hpc",
      "cli"
    ],
    "price": "free",
    "description": "Suíte open source de códigos para simulações de estrutura eletrônica de materiais usando DFT e planos de onda.",
    "description_en": "Open source suite of codes for electronic structure simulations of materials using DFT and plane waves.",
    "tags": [
      "Open Source",
      "DFT",
      "Planos de Onda",
      "Materiais"
    ],
    "license": "GNU GPL",
    "website": "https://www.quantum-espresso.org",
    "arquivo": "softwares/software-7-quantum-espresso.html",
    "recursos": [
      "DFT com ondas planas",
      "Pseudopotenciais (com banco de dados oficial)",
      "Modelagem de materiais na nanoescala",
      "Versões habilitadas para GPU",
      "Ecossistema de módulos e ferramentas integradas"
    ],
    "recursos_en": [
      "DFT with plane waves",
      "Pseudopotentials (with an official database)",
      "Nanoscale materials modeling",
      "GPU-enabled versions",
      "Ecosystem of modules and integrated tools"
    ],
    "plataformas": [],
    "links": {
      "site": "https://www.quantum-espresso.org",
      "download": "https://www.quantum-espresso.org/download-page/",
      "documentacao": "https://www.quantum-espresso.org/documentation/",
      "tutorial": "https://www.quantum-espresso.org/learn/",
      "suporte": "https://www.quantum-espresso.org/forum/",
      "codigo": "https://gitlab.com/QEF/q-e",
      "publicacao": "https://www.quantum-espresso.org/cite/"
    }
  },
  {
    "id": 8,
    "name": "CP2K",
    "area": "dft-solidos",
    "applicability": [
      "hpc",
      "desktop"
    ],
    "price": "free",
    "description": "Programa para simulações de estado sólido, líquido e molecular usando DFT e métodos de força.",
    "description_en": "Program for solid-state, liquid and molecular simulations using DFT and force methods.",
    "tags": [
      "DFT",
      "Mixed Quantum-Classical",
      "Materiais"
    ],
    "license": "GNU GPL",
    "website": "https://www.cp2k.org",
    "arquivo": "softwares/software-8-cp2k.html",
    "recursos": [
      "DFT com abordagem mista Gaussianas/plano de onda (GPW e GAPW)",
      "DFTB, LDA, GGA, MP2, RPA e semiempíricos (AM1, PM3, PM6, MNDO)",
      "Campos de força clássicos (AMBER, CHARMM)",
      "Dinâmica molecular ab initio, metadinâmica e Monte Carlo",
      "QM/MM (componentes Quickstep e FIST)",
      "Análise vibracional e otimização de estado de transição (NEB/dimer)",
      "Paralelismo com multithreading, MPI, CUDA e HIP"
    ],
    "recursos_en": [
      "DFT with the mixed Gaussian/plane-wave approach (GPW and GAPW)",
      "DFTB, LDA, GGA, MP2, RPA and semiempirical methods (AM1, PM3, PM6, MNDO)",
      "Classical force fields (AMBER, CHARMM)",
      "Ab initio molecular dynamics, metadynamics and Monte Carlo",
      "QM/MM (Quickstep and FIST components)",
      "Vibrational analysis and transition-state optimization (NEB/dimer)",
      "Parallelism with multithreading, MPI, CUDA and HIP"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://www.cp2k.org",
      "download": "https://www.cp2k.org/download",
      "documentacao": "http://manual.cp2k.org",
      "tutorial": "https://www.cp2k.org/exercises",
      "suporte": "https://github.com/cp2k/cp2k/issues",
      "codigo": "https://github.com/cp2k/cp2k",
      "publicacao": "https://doi.org/10.1063/5.0007045"
    }
  },
  {
    "id": 9,
    "name": "SIESTA",
    "area": "dft-solidos",
    "applicability": [
      "hpc"
    ],
    "price": "free",
    "description": "Spanish Initiative for Electronic Simulations with Thousands of Atoms, método DFT com orbitals de base local.",
    "description_en": "Spanish Initiative for Electronic Simulations with Thousands of Atoms, a DFT method with local basis orbitals.",
    "tags": [
      "DFT",
      "Orbitais Locais",
      "Materiais"
    ],
    "license": "GNU GPL v3",
    "website": "https://siesta-project.org/siesta",
    "arquivo": "softwares/software-9-siesta.html",
    "recursos": [
      "DFT de Kohn-Sham (LDA-LSD e GGA, com van der Waals)",
      "Pseudopotenciais norm-conserving não locais (Kleinman-Bylander)",
      "Orbitais atômicos localizados de suporte finito (múltiplos zeta, polarização)",
      "Escalonamento O(N)",
      "Dinâmica molecular com termostato de Nosé e célula de Parrinello-Rahman",
      "Fónons e TDDFT em tempo real",
      "TranSIESTA para transporte quântico em nanoescala"
    ],
    "recursos_en": [
      "Kohn-Sham DFT (LDA-LSD and GGA, with van der Waals)",
      "Non-local norm-conserving pseudopotentials (Kleinman-Bylander)",
      "Finite-support localized atomic orbitals (multiple zeta, polarization)",
      "O(N) scaling",
      "Molecular dynamics with Nosé thermostat and Parrinello-Rahman cell",
      "Phonons and real-time TDDFT",
      "TranSIESTA for nanoscale quantum transport"
    ],
    "plataformas": [],
    "links": {
      "site": "https://siesta-project.org/siesta",
      "download": "https://siesta-project.org/siesta/CodeAccess/",
      "documentacao": "https://siesta-project.org/siesta/Documentation/",
      "tutorial": null,
      "suporte": "https://siesta-project.org/siesta/support/",
      "codigo": "https://gitlab.com/siesta-project/siesta",
      "publicacao": "https://doi.org/10.1088/0953-8984/14/11/302"
    }
  },
  {
    "id": 10,
    "name": "CASTEP",
    "area": "dft-solidos",
    "applicability": [
      "hpc"
    ],
    "price": "academic",
    "description": "Código de DFT para simulações de estrutura eletrônica de materiais periódicos usando planos de onda.",
    "description_en": "DFT code for electronic structure simulations of periodic materials using plane waves.",
    "tags": [
      "DFT",
      "Planos de Onda",
      "Sólidos Periódicos"
    ],
    "license": "Gratuito para acadêmicos (STFC) / Comercial via BIOVIA",
    "license_en": "Free for academics (STFC) / Commercial via BIOVIA",
    "website": "https://www.castep.org",
    "arquivo": "softwares/software-10-castep.html",
    "recursos": [
      "DFT com ondas planas e pseudopotenciais",
      "Espectroscopia vibracional (IR/Raman)",
      "RMN de estado sólido",
      "Espectroscopias ópticas e de core-loss",
      "Propriedades estruturais e dinâmica",
      "Solucionadores eletrônicos e paralelismo"
    ],
    "recursos_en": [
      "DFT with plane waves and pseudopotentials",
      "Vibrational spectroscopy (IR/Raman)",
      "Solid-state NMR",
      "Optical and core-loss spectroscopies",
      "Structural properties and dynamics",
      "Electronic solvers and parallelism"
    ],
    "plataformas": [],
    "links": {
      "site": "https://www.castep.org",
      "download": "https://licenses.stfc.ac.uk/product/castep",
      "documentacao": "https://castep-docs.github.io/castep-docs",
      "tutorial": "https://castep-docs.github.io/castep-docs/",
      "suporte": "http://www.jiscmail.ac.uk/lists/CASTEP.html",
      "codigo": null,
      "publicacao": null
    }
  },
  {
    "id": 11,
    "name": "GROMACS",
    "area": "dinamica-molecular",
    "applicability": [
      "desktop",
      "hpc",
      "cli"
    ],
    "price": "free",
    "description": "Pacote de dinâmica molecular de alta performance para simulações de proteínas, lipídios e moléculas.",
    "description_en": "High-performance molecular dynamics package for simulations of proteins, lipids and molecules.",
    "tags": [
      "MD",
      "Proteínas",
      "Biomoléculas",
      "Open Source"
    ],
    "license": "GNU LGPL",
    "website": "https://www.gromacs.org",
    "arquivo": "softwares/software-11-gromacs.html",
    "recursos": [
      "Dinâmica molecular de alto desempenho",
      "Análise de saída e trajetórias",
      "Aceleração por GPU com CUDA, OpenCL e SYCL",
      "Otimização por SIMD em CPU",
      "Paralelismo MPI e Thread MPI",
      "Simulações em larga escala em supercomputadores"
    ],
    "recursos_en": [
      "High-performance molecular dynamics",
      "Analysis of output and trajectories",
      "GPU acceleration with CUDA, OpenCL and SYCL",
      "SIMD optimization on CPU",
      "MPI and Thread MPI parallelism",
      "Large-scale simulations on supercomputers"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://www.gromacs.org",
      "download": "https://manual.gromacs.org/current/download.html",
      "documentacao": "https://manual.gromacs.org/current/index.html",
      "tutorial": "https://tutorials.gromacs.org/md-intro-tutorial.html",
      "suporte": "http://forums.gromacs.org",
      "codigo": "https://gitlab.com/gromacs/gromacs",
      "publicacao": "https://doi.org/10.1016/j.softx.2015.06.001"
    }
  },
  {
    "id": 12,
    "name": "AMBER",
    "area": "dinamica-molecular",
    "applicability": [
      "desktop",
      "hpc"
    ],
    "price": "academic",
    "description": "Suite de simulação de dinâmica molecular de biomoléculas com campos de força bem estabelecidos.",
    "description_en": "Suite of molecular dynamics simulations of biomolecules with well-established force fields.",
    "tags": [
      "MD",
      "Proteínas",
      "Campos de Força"
    ],
    "license": "Grátis Acadêmico / Pago Comercial",
    "license_en": "Free for Academics / Paid Commercial",
    "website": "https://ambermd.org",
    "arquivo": "softwares/software-12-amber.html",
    "recursos": [
      "Campos de força para biomoléculas (ff19SB, OL24, OL3, GLYCAM_06j, lipids21, gaff2)",
      "Dinâmica molecular com sander e pmemd",
      "Aceleração por GPU (pmemd.cuda)",
      "Energia livre alquímica (potenciais softcore, Jarzynski/Crooks)",
      "Solvente implícito por Poisson-Boltzmann/GB",
      "REMD de temperatura e Hamiltoniano",
      "AmberTools com antechamber, tleap, cpptraj e sqm"
    ],
    "recursos_en": [
      "Force fields for biomolecules (ff19SB, OL24, OL3, GLYCAM_06j, lipids21, gaff2)",
      "Molecular dynamics with sander and pmemd",
      "GPU acceleration (pmemd.cuda)",
      "Alchemical free energy (soft-core potentials, Jarzynski/Crooks)",
      "Implicit solvent via Poisson-Boltzmann/GB",
      "Temperature and Hamiltonian REMD",
      "AmberTools with antechamber, tleap, cpptraj and sqm"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://ambermd.org",
      "download": "https://ambermd.org/GetAmber.php",
      "documentacao": "https://ambermd.org/Manuals.php",
      "tutorial": "https://ambermd.org/tutorials/",
      "suporte": "https://ambermd.org/MailingLists.php",
      "codigo": null,
      "publicacao": "https://ambermd.org/CiteAmber.php"
    }
  },
  {
    "id": 13,
    "name": "NAMD",
    "area": "dinamica-molecular",
    "applicability": [
      "desktop",
      "hpc"
    ],
    "price": "free",
    "description": "Programa de dinâmica molecular paralelo para simulações de grandes sistemas biomoleculares.",
    "description_en": "Parallel molecular dynamics program for simulations of large biomolecular systems.",
    "tags": [
      "MD",
      "Paralelo",
      "Biomoléculas",
      "NAMD"
    ],
    "license": "Grátis",
    "license_en": "Free",
    "website": "https://www.ks.uiuc.edu/Research/namd",
    "arquivo": "softwares/software-13-namd.html",
    "recursos": [
      "Dinâmica molecular paralela de grandes sistemas biomoleculares",
      "Paralelismo Charm++ com balanceamento de carga",
      "Compilações aceleradas por GPU (CUDA e AMD HIP/ROCm)",
      "Eletrostática Particle Mesh Ewald",
      "Termostato Langevin e controle de pressão",
      "Replica exchange, umbrella sampling e energia livre alquímica",
      "Solvente implícito Generalized Born e campo coarse-grain MARTINI"
    ],
    "recursos_en": [
      "Parallel molecular dynamics of large biomolecular systems",
      "Charm++ parallelism with load balancing",
      "GPU-accelerated builds (CUDA and AMD HIP/ROCm)",
      "Particle Mesh Ewald electrostatics",
      "Langevin thermostat and pressure control",
      "Replica exchange, umbrella sampling and alchemical free energy",
      "Generalized Born implicit solvent and the MARTINI coarse-grain force field"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://www.ks.uiuc.edu/Research/namd",
      "download": "https://www.ks.uiuc.edu/Development/Download/download.cgi?PackageName=NAMD",
      "documentacao": "https://www.ks.uiuc.edu/Research/namd/current/ug/",
      "tutorial": "https://www.ks.uiuc.edu/Training/Tutorials/",
      "suporte": "https://www.ks.uiuc.edu/Research/namd/mailing_list/",
      "codigo": "https://gitlab.com/tcbgUIUC/namd",
      "publicacao": "https://doi.org/10.1063/5.0014475"
    }
  },
  {
    "id": 14,
    "name": "LAMMPS",
    "area": "dinamica-molecular",
    "applicability": [
      "hpc",
      "cli"
    ],
    "price": "free",
    "description": "Large-scale Atomic/Molecular Massively Parallel Simulator para simulações de materiais e partículas.",
    "description_en": "Large-scale Atomic/Molecular Massively Parallel Simulator for simulations of materials and particles.",
    "tags": [
      "MD",
      "Materiais",
      "Parallel",
      "Open Source"
    ],
    "license": "GNU GPL",
    "website": "https://www.lammps.org",
    "arquivo": "softwares/software-14-lammps.html",
    "recursos": [
      "Dinâmica molecular clássica para modelagem de materiais",
      "Potenciais para sólidos (metais, semicondutores) e matéria mole",
      "Paralelismo com message-passing e decomposição espacial",
      "Desempenho acelerado em CPU e GPU",
      "Simulação em escala atômica, meso e continuum",
      "Arquitetura extensível por packages",
      "LAMMPS-GUI interativa multiplataforma"
    ],
    "recursos_en": [
      "Classical molecular dynamics for materials modeling",
      "Potentials for solids (metals, semiconductors) and soft matter",
      "Parallelism with message-passing and spatial decomposition",
      "Accelerated performance on CPU and GPU",
      "Simulation at the atomic, meso and continuum scale",
      "Architecture extensible through packages",
      "Cross-platform interactive LAMMPS-GUI"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://www.lammps.org",
      "download": "https://www.lammps.org/download/",
      "documentacao": "https://docs.lammps.org/Manual.html",
      "tutorial": "https://www.lammps.org/documentation/tutorials/",
      "suporte": "https://matsci.org/lammps",
      "codigo": "https://github.com/lammps/lammps",
      "publicacao": "https://www.lammps.org/about/citing/"
    }
  },
  {
    "id": 15,
    "name": "OpenMM",
    "area": "dinamica-molecular",
    "applicability": [
      "python",
      "desktop"
    ],
    "price": "free",
    "description": "Biblioteca Python para simulações de dinâmica molecular com aceleração por GPU.",
    "description_en": "Python library for molecular dynamics simulations with GPU acceleration.",
    "tags": [
      "Python",
      "GPU",
      "Biblioteca MD"
    ],
    "license": "GNU LGPL",
    "website": "https://openmm.org",
    "arquivo": "softwares/software-15-openmm.html",
    "recursos": [
      "Dinâmica molecular de alta performance, especialmente em GPU",
      "Plataformas CUDA, OpenCL, HIP, CPU e Reference",
      "Forças e integradores customizáveis",
      "Camada de aplicação e biblioteca de APIs",
      "APIs em Python, C++ e Fortran",
      "Potenciais de machine learning (OpenMM 8) e forças polarizáveis AMOEBA"
    ],
    "recursos_en": [
      "High-performance molecular dynamics, especially on GPU",
      "CUDA, OpenCL, HIP, CPU and Reference platforms",
      "Customizable forces and integrators",
      "Application layer and library of APIs",
      "APIs in Python, C++ and Fortran",
      "Machine learning potentials (OpenMM 8) and polarizable AMOEBA forces"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://openmm.org",
      "download": "https://docs.openmm.org/latest/userguide/application/01_getting_started.html",
      "documentacao": "https://docs.openmm.org/latest/userguide/",
      "tutorial": "https://openmm.github.io/openmm-cookbook/",
      "suporte": "https://github.com/openmm/openmm/discussions",
      "codigo": "https://github.com/openmm/openmm",
      "publicacao": "https://doi.org/10.1021/acs.jpcb.3c06662"
    }
  },
  {
    "id": 16,
    "name": "RDKit",
    "area": "quimioinformatica",
    "applicability": [
      "python",
      "desktop",
      "cli"
    ],
    "price": "free",
    "description": "Biblioteca open source de quimioinformática para processamento de moléculas, fingerprinting e similaridade.",
    "description_en": "Open source chemoinformatics library for molecular processing, fingerprinting and similarity.",
    "tags": [
      "Python",
      "SMILES",
      "Fingerprinting",
      "Quimioinformática"
    ],
    "license": "BSD",
    "website": "https://www.rdkit.org",
    "arquivo": "softwares/software-16-rdkit.html",
    "recursos": [
      "Núcleo de quimioinformática em C++",
      "Wrapper para Python 3.x",
      "Wrappers Java e C# gerados com SWIG",
      "Wrapper JavaScript (emscripten) e CFFI",
      "Cartucho para PostgreSQL",
      "Nós de quimioinformática para KNIME",
      "Instalação via pip e conda-forge"
    ],
    "recursos_en": [
      "Chemoinformatics core in C++",
      "Wrapper for Python 3.x",
      "Java and C# wrappers generated with SWIG",
      "JavaScript wrapper (emscripten) and CFFI",
      "Cartridge for PostgreSQL",
      "Chemoinformatics nodes for KNIME",
      "Installation via pip and conda-forge"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://www.rdkit.org",
      "download": "https://pypi.org/project/rdkit/",
      "documentacao": "https://www.rdkit.org/docs/index.html",
      "tutorial": "https://rdkit.org/docs/GettingStartedInPython.html",
      "suporte": "https://github.com/rdkit/rdkit/discussions",
      "codigo": "https://github.com/rdkit/rdkit",
      "publicacao": null
    }
  },
  {
    "id": 17,
    "name": "Open Babel",
    "area": "quimioinformatica",
    "applicability": [
      "desktop",
      "cli"
    ],
    "price": "free",
    "description": "Ferramenta de linha de comando e biblioteca para conversão de formatos químicos e manipulação de estruturas moleculares.",
    "description_en": "Command-line tool and library for converting chemical formats and manipulating molecular structures.",
    "tags": [
      "CLI",
      "Conversão de Formato",
      "Open Source"
    ],
    "license": "GNU GPL",
    "website": "https://openbabel.org",
    "arquivo": "softwares/software-17-open-babel.html",
    "recursos": [
      "Leitura, escrita e conversão de mais de 110 formatos químicos",
      "Filtragem e busca de arquivos moleculares com SMARTS",
      "Programas prontos e toolkit para programadores",
      "Suporte a modelagem molecular, quimioinformática e bioinformática",
      "Cobertura de química orgânica, inorgânica e materiais de estado sólido"
    ],
    "recursos_en": [
      "Reading, writing and conversion of more than 110 chemical formats",
      "Filtering and searching of molecular files with SMARTS",
      "Ready-to-use programs and a toolkit for programmers",
      "Support for molecular modeling, chemoinformatics and bioinformatics",
      "Coverage of organic, inorganic and solid-state materials chemistry"
    ],
    "plataformas": [
      "Windows",
      "Linux",
      "macOS"
    ],
    "links": {
      "site": "https://openbabel.org",
      "download": "https://github.com/openbabel/openbabel/releases",
      "documentacao": "https://openbabel.org/docs/",
      "tutorial": null,
      "suporte": "https://sourceforge.net/p/openbabel/mailman/openbabel-discuss/",
      "codigo": "https://github.com/openbabel/openbabel",
      "publicacao": "https://doi.org/10.1186/1758-2946-3-33"
    }
  },
  {
    "id": 18,
    "name": "ChemDraw",
    "area": "quimioinformatica",
    "applicability": [
      "desktop",
      "web"
    ],
    "price": "paid",
    "description": "Software comercial para desenho de estruturas químicas e reações, amplamente usado em publicações acadêmicas.",
    "description_en": "Commercial software for drawing chemical structures and reactions, widely used in academic publications.",
    "tags": [
      "Desenho Químico",
      "Reações",
      "Publicações"
    ],
    "license": "Comercial",
    "license_en": "Commercial",
    "website": "https://revvitysignals.com/products/research/chemdraw",
    "arquivo": "softwares/software-18-chemdraw.html",
    "recursos": [
      "Ferramentas de desenho e edição de estruturas e reações",
      "Name-to-Structure e Structure-to-Name",
      "Previsão de RMN de 1H e 13C e de pKa (edições Professional)",
      "Análise e checagem de estruturas com percepção estereoquímica",
      "Ferramentas de fragmentação por massas",
      "Coleções de moléculas e reações na nuvem",
      "Conexão do canvas a bases científicas como SciFinder e Reaxys"
    ],
    "recursos_en": [
      "Drawing and editing tools for structures and reactions",
      "Name-to-Structure and Structure-to-Name",
      "Prediction of 1H and 13C NMR and of pKa (Professional editions)",
      "Structure analysis and checking with stereochemical perception",
      "Fragmentation tools by masses",
      "Cloud collections of molecules and reactions",
      "Connection of the canvas to scientific databases such as SciFinder and Reaxys"
    ],
    "plataformas": [
      "Windows",
      "macOS"
    ],
    "links": {
      "site": "https://revvitysignals.com/products/research/chemdraw",
      "download": "https://connect.revvitysignals.com/sitesubscription/",
      "documentacao": "https://support.revvitysignals.com/hc/en-us/articles/9130327027220-ChemDraw-Where-can-I-find-the-User-Guide-for-ChemDraw",
      "tutorial": "https://support.revvitysignals.com/hc/en-us/articles/39632645717396-How-to-get-started-with-ChemDraw-as-a-University-Student",
      "suporte": "https://support.revvitysignals.com/hc/en-us/sections/360010804431-ChemDraw-ChemOffice-Products",
      "codigo": null,
      "publicacao": null
    }
  },
  {
    "id": 19,
    "name": "MarvinSketch",
    "area": "quimioinformatica",
    "applicability": [
      "desktop",
      "web"
    ],
    "price": "academic",
    "description": "Ferramenta de desenho de estruturas químicas com versão gratuita para uso acadêmico.",
    "description_en": "Chemical structure drawing tool with a free version for academic use.",
    "tags": [
      "Desenho",
      "Quimioinformática",
      "Web"
    ],
    "license": "Comercial (gratuito para acadêmicos)",
    "license_en": "Commercial (free for academics)",
    "website": "https://www.certara.com/marvin/",
    "arquivo": "softwares/software-19-marvinsketch.html",
    "recursos": [
      "Editor químico avançado e com consciência química",
      "Desenho de estruturas, queries e reações",
      "Visualização de múltiplas estruturas com MarvinView",
      "Conversão entre formatos químicos via Molconvert",
      "Suporte aos plugins de cálculo da ChemAxon",
      "Importação/exportação nos formatos químicos mais comuns e no CXN",
      "Execução em desktop e como componente web (Marvin JS)"
    ],
    "recursos_en": [
      "Advanced and chemistry-aware chemical editor",
      "Drawing of structures, queries and reactions",
      "Visualization of multiple structures with MarvinView",
      "Conversion between chemical formats via Molconvert",
      "Support for the ChemAxon calculation plugins",
      "Import/export in the most common chemical formats and in CXN",
      "Runs on desktop and as a web component (Marvin JS)"
    ],
    "plataformas": [
      "Windows",
      "macOS",
      "Linux"
    ],
    "links": {
      "site": "https://www.certara.com/marvin/",
      "download": "https://download.chemaxon.com/marvin-sketch",
      "documentacao": "https://docs.chemaxon.com/latest/marvin_marvin-desktop-suite.html",
      "tutorial": "https://www.certara.com/video/clean-to-scaffold-how-to-marvin/",
      "suporte": "https://certara.atlassian.net/servicedesk/customer/portals/",
      "codigo": null,
      "publicacao": null
    }
  },
  {
    "id": 20,
    "name": "AutoDock Vina",
    "area": "docking",
    "applicability": [
      "desktop",
      "cli"
    ],
    "price": "free",
    "description": "Programa de docking molecular para predição de ligação de ligantes a proteínas e descoberta de fármacos.",
    "description_en": "Molecular docking program for the prediction of ligand binding to proteins and for drug discovery.",
    "tags": [
      "Docking",
      "Descoberta de Fármacos",
      "Open Source"
    ],
    "license": "Apache 2.0",
    "website": "https://vina.scripps.edu",
    "arquivo": "softwares/software-20-autodock-vina.html",
    "recursos": [
      "Docking molecular proteína-ligante",
      "Cadeias laterais flexíveis no receptor",
      "Compatível com o formato PDBQT do AutoDock",
      "Não requer grid maps, arquivos GPF/DPF nem cargas atômicas",
      "Sem viés estatístico conformacional",
      "Ordens de magnitude mais rápido que o AutoDock 4",
      "Suporte a múltiplas CPUs/núcleos"
    ],
    "recursos_en": [
      "Protein-ligand molecular docking",
      "Flexible side chains in the receptor",
      "Compatible with the AutoDock PDBQT format",
      "Does not require grid maps, GPF/DPF files or atomic charges",
      "No conformational statistical bias",
      "Orders of magnitude faster than AutoDock 4",
      "Support for multiple CPUs/cores"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://vina.scripps.edu",
      "download": "https://vina.scripps.edu/downloads/",
      "documentacao": "https://vina.scripps.edu/manual/",
      "tutorial": "https://vina.scripps.edu/tutorial/",
      "suporte": "https://vina.scripps.edu/questions/",
      "codigo": "https://github.com/ccsb-scripps/AutoDock-Vina",
      "publicacao": "https://doi.org/10.1002/jcc.21334"
    }
  },
  {
    "id": 21,
    "name": "Schrödinger Suite",
    "area": "docking",
    "applicability": [
      "desktop",
      "web"
    ],
    "price": "paid",
    "description": "Suíte comercial completa para descoberta de fármacos, modelagem molecular e simulações avançadas.",
    "description_en": "Complete commercial suite for drug discovery, molecular modeling and advanced simulations.",
    "tags": [
      "Fármacos",
      "Modelagem",
      "Comercial"
    ],
    "license": "Comercial",
    "license_en": "Commercial",
    "website": "https://www.schrodinger.com",
    "arquivo": "softwares/software-21-schrodinger-suite.html",
    "recursos": [
      "Modelagem e docking de moléculas pequenas (Glide)",
      "Cálculos de energia livre de ligação (FEP+)",
      "Dinâmica molecular (Desmond)",
      "Química quântica (Jaguar)",
      "Ambiente unificado Maestro",
      "API em Python para automação de fluxos de trabalho",
      "Predição de propriedades e toxicidade"
    ],
    "recursos_en": [
      "Small molecule modeling and docking (Glide)",
      "Binding free energy calculations (FEP+)",
      "Molecular dynamics (Desmond)",
      "Quantum chemistry (Jaguar)",
      "Unified Maestro environment",
      "Python API for workflow automation",
      "Property and toxicity prediction"
    ],
    "plataformas": [
      "Linux",
      "Windows",
      "macOS"
    ],
    "links": {
      "site": "https://www.schrodinger.com/platform/",
      "download": "https://www.schrodinger.com/release-download/",
      "documentacao": "https://learn.schrodinger.com/private/edu/release/current/Documentation/html/Home.htm",
      "tutorial": "https://www.schrodinger.com/life-science/resources/?type=tutorial",
      "suporte": "https://my.schrodinger.com/support",
      "codigo": null,
      "publicacao": "https://www.schrodinger.com/citations/"
    }
  },
  {
    "id": 22,
    "name": "Discovery Studio",
    "area": "docking",
    "applicability": [
      "desktop"
    ],
    "price": "paid",
    "description": "Plataforma comercial para simulações moleculares e descoberta de fármacos com interface gráfica avançada.",
    "description_en": "Commercial platform for molecular simulations and drug discovery with an advanced graphical interface.",
    "tags": [
      "Simulação Molecular",
      "Fármacos",
      "Interface Gráfica"
    ],
    "license": "Comercial",
    "license_en": "Commercial",
    "website": "https://www.3ds.com/products/biovia/discovery-studio",
    "arquivo": "softwares/software-22-discovery-studio.html",
    "recursos": [
      "Modelagem molecular e dinâmica molecular (CHARMm, NAMD, OpenMM)",
      "Design baseado em estrutura com docking CDOCKER",
      "Design baseado em ligante e farmacóforos (Catalyst)",
      "Modelagem de bioterapêuticos e anticorpos, incluindo humanização",
      "Modelos QSAR, ADMET e toxicologia preditiva",
      "Visualização 3D com imagens de qualidade de publicação",
      "Fluxos de trabalho automatizados na plataforma 3DEXPERIENCE"
    ],
    "recursos_en": [
      "Molecular modeling and molecular dynamics (CHARMm, NAMD, OpenMM)",
      "Structure-based design with CDOCKER docking",
      "Ligand-based design and pharmacophores (Catalyst)",
      "Modeling of biotherapeutics and antibodies, including humanization",
      "QSAR models, ADMET and predictive toxicology",
      "3D visualization with publication-quality images",
      "Automated workflows on the 3DEXPERIENCE platform"
    ],
    "plataformas": [
      "Windows",
      "Linux"
    ],
    "links": {
      "site": "https://www.3ds.com/products/biovia/discovery-studio",
      "download": "https://discover.3ds.com/discovery-studio-visualizer-download",
      "documentacao": "https://www.3ds.com/support/documentation/resource-library",
      "tutorial": "https://www.3ds.com/products/biovia/training",
      "suporte": "https://www.3ds.com/products/biovia/user-communities",
      "codigo": null,
      "publicacao": null
    }
  },
  {
    "id": 23,
    "name": "PyMOL",
    "area": "visualizacao",
    "applicability": [
      "desktop"
    ],
    "price": "academic",
    "description": "Sistema de visualização de estruturas moleculares 3D, amplamente usado para proteínas e moléculas pequenas.",
    "description_en": "System for visualizing 3D molecular structures, widely used for proteins and small molecules.",
    "tags": [
      "Visualização 3D",
      "Proteínas",
      "Rendering"
    ],
    "license": "Open Source (Educação) / Pago",
    "license_en": "Open Source (Education) / Paid",
    "website": "https://pymol.org",
    "arquivo": "softwares/software-23-pymol.html",
    "recursos": [
      "Renderização com ray tracing de qualidade de publicação",
      "Criação de filmes com timeline e interpolação de cenas",
      "Filmes multi-estado, incluindo estruturas de RMN e trajetórias de MD",
      "Seleções, estilos e análise de bolso de ligação",
      "Importação de cenas do Maestro",
      "Scripts e plugins em Python",
      "Arquivos de sessão para salvar e compartilhar cenários"
    ],
    "recursos_en": [
      "Rendering with publication-quality ray tracing",
      "Movie creation with a timeline and scene interpolation",
      "Multi-state movies, including NMR structures and MD trajectories",
      "Selections, styles, and binding pocket analysis",
      "Import of scenes from Maestro",
      "Python scripts and plugins",
      "Session files to save and share scenes"
    ],
    "plataformas": [
      "Windows",
      "macOS",
      "Linux"
    ],
    "links": {
      "site": "https://pymol.org/",
      "download": "https://pymol.org/2/",
      "documentacao": "https://pymol.org/dokuwiki/",
      "tutorial": "https://pymol.org/dokuwiki/doku.php?id=tutorials",
      "suporte": "https://pymol.org/support.html",
      "codigo": "https://github.com/schrodinger/pymol-open-source",
      "publicacao": "https://pymol.org/support.html"
    }
  },
  {
    "id": 24,
    "name": "VMD",
    "area": "visualizacao",
    "applicability": [
      "desktop"
    ],
    "price": "free",
    "description": "Visual Molecular Dynamics para visualização e animação de simulações de dinâmica molecular e biomoléculas.",
    "description_en": "Visual Molecular Dynamics for visualizing and animating molecular dynamics simulations and biomolecules.",
    "tags": [
      "Visualização",
      "MD",
      "Animação",
      "Biomoléculas"
    ],
    "license": "Grátis",
    "license_en": "Free",
    "website": "https://www.ks.uiuc.edu/Research/vmd",
    "arquivo": "softwares/software-24-vmd.html",
    "recursos": [
      "Representações moleculares e biblioteca de plugins",
      "Leitura de ampla variedade de formatos moleculares",
      "Computação acelerada em GPU",
      "Dinâmica molecular interativa (IMD)",
      "Análise e visualização paralelas para simulações em escala celular",
      "Plugins de preparo e análise (QwikMD, ParseFEP, MDFF, ffTK, NMWiz)",
      "Ray tracing interativo e renderização de filmes 360º"
    ],
    "recursos_en": [
      "Molecular representations and a plugin library",
      "Reading of a wide variety of molecular formats",
      "GPU-accelerated computation",
      "Interactive molecular dynamics (IMD)",
      "Parallel analysis and visualization for cell-scale simulations",
      "Preparation and analysis plugins (QwikMD, ParseFEP, MDFF, ffTK, NMWiz)",
      "Interactive ray tracing and 360° movie rendering"
    ],
    "plataformas": [
      "macOS",
      "Unix",
      "Windows"
    ],
    "links": {
      "site": "https://www.ks.uiuc.edu/Research/vmd/",
      "download": "https://www.ks.uiuc.edu/Development/Download/download.cgi?PackageName=VMD",
      "documentacao": "https://www.ks.uiuc.edu/Research/vmd/current/ug/",
      "tutorial": "https://www.ks.uiuc.edu/Research/vmd/current/docs.html",
      "suporte": "https://www.ks.uiuc.edu/Research/vmd/mailing_list/",
      "codigo": null,
      "publicacao": "https://www.ks.uiuc.edu/Research/vmd/allversions/cite.html"
    }
  },
  {
    "id": 25,
    "name": "ChimeraX",
    "area": "visualizacao",
    "applicability": [
      "desktop"
    ],
    "price": "academic",
    "description": "Programa de visualização de estruturas moleculares para pesquisa, com suporte a grandes estruturas.",
    "description_en": "Molecular structure visualization program for research, with support for large structures.",
    "tags": [
      "Visualização",
      "Proteínas",
      "Estruturas Grandes"
    ],
    "license": "Grátis Acadêmico",
    "license_en": "Free for Academics",
    "website": "https://www.rbvi.ucsf.edu/chimeraX",
    "arquivo": "softwares/software-25-chimerax.html",
    "recursos": [
      "Sobreposição de estruturas (matchmaker) e morphing para animação",
      "Análise de interfaces entre cadeias por área superficial soterrada",
      "Identificação de cavidades e canais (KVFinder, MOLE)",
      "Visualização de mapas de densidade e cryo-EM",
      "Carregamento de predições do AlphaFold com coloração por confiança",
      "Renderização de imagens e filmes com exportação GLTF",
      "Suporte a realidade virtual (SteamVR) e sessões colaborativas"
    ],
    "recursos_en": [
      "Structure superposition (matchmaker) and morphing for animation",
      "Analysis of interfaces between chains by buried surface area",
      "Identification of cavities and channels (KVFinder, MOLE)",
      "Visualization of density maps and cryo-EM",
      "Loading of AlphaFold predictions with coloring by confidence",
      "Rendering of images and movies with GLTF export",
      "Support for virtual reality (SteamVR) and collaborative sessions"
    ],
    "plataformas": [
      "Windows",
      "macOS",
      "Linux"
    ],
    "links": {
      "site": "https://www.rbvi.ucsf.edu/chimerax/",
      "download": "https://www.rbvi.ucsf.edu/chimerax/download.html",
      "documentacao": "https://www.rbvi.ucsf.edu/chimerax/docs/index.html",
      "tutorial": "https://www.rbvi.ucsf.edu/chimerax/tutorials.html",
      "suporte": "https://mail.cgl.ucsf.edu/mailman/mailman3/lists/chimerax-users.cgl.ucsf.edu/",
      "codigo": "https://github.com/RBVI/ChimeraX/",
      "publicacao": "https://doi.org/10.1002/pro.3943"
    }
  },
  {
    "id": 26,
    "name": "Rosetta",
    "area": "bioquimica",
    "applicability": [
      "desktop",
      "hpc"
    ],
    "price": "academic",
    "description": "Suíte de software para predição de estrutura e design de proteínas e macromoléculas.",
    "description_en": "Software suite for predicting structure and designing proteins and macromolecules.",
    "tags": [
      "Proteínas",
      "Design de Proteínas",
      "Dobramento"
    ],
    "license": "Grátis Acadêmico",
    "license_en": "Free for Academics",
    "website": "https://www.rosettacommons.org",
    "arquivo": "softwares/software-26-rosetta.html",
    "recursos": [
      "Predição de estrutura de proteínas",
      "Design de novo de proteínas",
      "Design de enzimas",
      "Docking de ligantes",
      "Modelagem de complexos macromoleculares",
      "PyRosetta (scripting em Python)",
      "RosettaScripts (scripting em XML)"
    ],
    "recursos_en": [
      "Protein structure prediction",
      "De novo protein design",
      "Enzyme design",
      "Ligand docking",
      "Modeling of macromolecular complexes",
      "PyRosetta (Python scripting)",
      "RosettaScripts (XML scripting)"
    ],
    "plataformas": [
      "Linux",
      "macOS"
    ],
    "links": {
      "site": "https://www.rosettacommons.org",
      "download": "https://downloads.rosettacommons.org/software/academic/",
      "documentacao": "https://docs.rosettacommons.org",
      "tutorial": "https://www.rosettacommons.org/demos/latest/Home#tutorials",
      "suporte": "https://forum.rosettacommons.org/forum/",
      "codigo": "https://github.com/RosettaCommons/rosetta",
      "publicacao": "https://doi.org/10.1038/s41592-020-0848-2"
    }
  },
  {
    "id": 27,
    "name": "Molpro",
    "area": "quimica-quantica",
    "applicability": [
      "hpc"
    ],
    "price": "paid",
    "description": "Pacote de química quântica ab initio focado em métodos de alta precisão para moléculas pequenas e médias.",
    "description_en": "Ab initio quantum chemistry package focused on high-precision methods for small and medium molecules.",
    "tags": [
      "Ab Initio",
      "CCSD(T)",
      "Alta Precisão"
    ],
    "license": "Comercial",
    "license_en": "Commercial",
    "website": "https://www.molpro.net",
    "arquivo": "softwares/software-27-molpro.html",
    "recursos": [
      "CASPT2-F12, MRCI-F12 e CCSD(T)-F12",
      "PNO-LCCSD(T)-F12 para moléculas com 100-200 átomos",
      "DFT e TD-DFT com grande número de funcionais",
      "Gradientes analíticos e propriedades para estados fundamentais e excitados",
      "Efeitos relativísticos: Douglas-Kroll-Hess, Breit-Pauli e ECP",
      "Embedding WF-in-DFT e métodos QM/MM",
      "Interfaces gráficas iMolpro e gmolpro"
    ],
    "recursos_en": [
      "CASPT2-F12, MRCI-F12, and CCSD(T)-F12",
      "PNO-LCCSD(T)-F12 for molecules with 100-200 atoms",
      "DFT and TD-DFT with a large number of functionals",
      "Analytic gradients and properties for ground and excited states",
      "Relativistic effects: Douglas-Kroll-Hess, Breit-Pauli, and ECP",
      "WF-in-DFT embedding and QM/MM methods",
      "iMolpro and gmolpro graphical interfaces"
    ],
    "plataformas": [
      "Linux",
      "macOS"
    ],
    "links": {
      "site": "https://www.molpro.net",
      "download": "https://www.molpro.net/licensee/login.php",
      "documentacao": "https://www.molpro.net/manual/doku.php",
      "tutorial": "https://www.molpro.net/manual/doku.php?id=quickstart",
      "suporte": "https://groups.google.com/d/forum/molpro-user",
      "codigo": null,
      "publicacao": "https://www.molpro.net/manual/doku.php?id=references"
    }
  },
  {
    "id": 28,
    "name": "Materials Studio",
    "area": "dft-solidos",
    "applicability": [
      "desktop"
    ],
    "price": "paid",
    "description": "Suíte comercial para simulação de materiais, catálise e nanotecnologia com interface gráfica integrada.",
    "description_en": "Commercial suite for simulating materials, catalysis, and nanotechnology with an integrated graphical interface.",
    "tags": [
      "Materiais",
      "Catálise",
      "Nanotecnologia"
    ],
    "license": "Comercial",
    "license_en": "Commercial",
    "website": "https://www.3ds.com/products/biovia/materials-studio",
    "arquivo": "softwares/software-28-materials-studio.html",
    "recursos": [
      "Solvers quânticos CASTEP, DMol3, DFTB+, ONETEP e VAMP",
      "Simulação clássica e Monte Carlo com Forcite, GULP, Mesocite e MesoDyn",
      "Dinâmica molecular reativa por Monte Carlo cinético (ReactionFinder)",
      "DFT-D4, bibliotecas ReaxFF e busca de estado de transição (FlexTS)",
      "Modelos de campo de fases e dinâmica granular",
      "Execução acelerada em GPUs NVIDIA e suporte a clusters Linux"
    ],
    "recursos_en": [
      "CASTEP, DMol3, DFTB+, ONETEP, and VAMP quantum solvers",
      "Classical and Monte Carlo simulation with Forcite, GULP, Mesocite, and MesoDyn",
      "Reactive molecular dynamics via kinetic Monte Carlo (ReactionFinder)",
      "DFT-D4, ReaxFF libraries, and transition state search (FlexTS)",
      "Phase field models and granular dynamics",
      "Acceleration on NVIDIA GPUs and support for Linux clusters"
    ],
    "plataformas": [
      "Windows",
      "Linux"
    ],
    "links": {
      "site": "https://www.3ds.com/products/biovia/materials-studio",
      "download": "https://software.3ds.com",
      "documentacao": "https://www.3ds.com/support/documentation/resource-library/t61-2025-materials-studio-2026",
      "tutorial": "https://www.3ds.com/products/biovia/training",
      "suporte": "https://www.3ds.com/support/",
      "codigo": null,
      "publicacao": null
    }
  },
  {
    "id": 29,
    "name": "NWChem",
    "area": "quimica-quantica",
    "applicability": [
      "hpc",
      "cli"
    ],
    "price": "free",
    "description": "Código de química computacional open source para simulações de escala molecular e de materiais.",
    "description_en": "Open source computational chemistry code for molecular and materials-scale simulations.",
    "tags": [
      "Open Source",
      "HPC",
      "Química Quântica"
    ],
    "license": "Educational Community License (ECL) 2.0",
    "website": "https://nwchemgit.github.io",
    "arquivo": "softwares/software-29-nwchem.html",
    "recursos": [
      "Hartree-Fock e DFT para moléculas",
      "TD-DFT, CIS/TDHF e real-time TDDFT",
      "MP2, CCSD, MCSCF e GW",
      "DFT com ondas planas e DFTB/XTB",
      "Cálculos QM/MM e híbridos com ONIOM",
      "Modelos de solvatação (PCM, 1D-RISM) e efeitos relativísticos",
      "Dinâmica molecular, NEB e estados de transição"
    ],
    "recursos_en": [
      "Hartree-Fock and DFT for molecules",
      "TD-DFT, CIS/TDHF, and real-time TDDFT",
      "MP2, CCSD, MCSCF, and GW",
      "DFT with plane waves and DFTB/XTB",
      "QM/MM calculations and ONIOM hybrids",
      "Solvation models (PCM, 1D-RISM) and relativistic effects",
      "Molecular dynamics, NEB, and transition states"
    ],
    "plataformas": [
      "Linux",
      "macOS"
    ],
    "links": {
      "site": "https://nwchemgit.github.io",
      "download": "https://github.com/nwchemgit/nwchem/releases",
      "documentacao": "https://nwchemgit.github.io/nwchemusermanual.pdf",
      "tutorial": "https://nwchemgit.github.io/Tutorials.html",
      "suporte": "https://groups.google.com/g/nwchem-forum",
      "codigo": "https://github.com/nwchemgit/nwchem",
      "publicacao": "https://nwchemgit.github.io/Citation.html"
    }
  },
  {
    "id": 30,
    "name": "Dalton",
    "area": "quimica-quantica",
    "applicability": [
      "hpc",
      "cli"
    ],
    "price": "free",
    "description": "Programa de química quântica ab initio para propriedades moleculares e espectroscopia.",
    "description_en": "Ab initio quantum chemistry program for molecular properties and spectroscopy.",
    "tags": [
      "Ab Initio",
      "Propriedades Moleculares",
      "Espectroscopia"
    ],
    "license": "GNU LGPL v2.1",
    "website": "https://gitlab.com/dalton/dalton",
    "arquivo": "softwares/software-30-dalton.html",
    "recursos": [
      "Teoria de resposta dependente de frequência linear, quadrática e cúbica",
      "Propriedades de RMN (blindagens e parâmetros magnéticos)",
      "RHF/ROHF e DFT com correções de dispersão DFT-D2/D3/D3BJ",
      "MCSCF/CASSCF, FCI e NEVPT2 para sistemas multirreferenciais",
      "MP2, SCS-MP2, SOS-MP2 e modelos R12",
      "Gradientes, hessianos, estados de transição e análise vibracional",
      "Modelos multiescala: SCRF/PCM, polarizable embedding (PE), QM/MM"
    ],
    "recursos_en": [
      "Linear, quadratic, and cubic frequency-dependent response theory",
      "NMR properties (shieldings and magnetic parameters)",
      "RHF/ROHF and DFT with DFT-D2/D3/D3BJ dispersion corrections",
      "MCSCF/CASSCF, FCI, and NEVPT2 for multireference systems",
      "MP2, SCS-MP2, SOS-MP2, and R12 models",
      "Gradients, Hessians, transition states, and vibrational analysis",
      "Multiscale models: SCRF/PCM, polarizable embedding (PE), QM/MM"
    ],
    "plataformas": [],
    "links": {
      "site": "https://gitlab.com/dalton/dalton",
      "download": "https://gitlab.com/dalton/dalton/-/releases",
      "documentacao": "https://daltonproject.readthedocs.io/en/latest/",
      "tutorial": "https://daltonproject.readthedocs.io/en/latest/tutorials/spectrum/spectrum_tutorial.html",
      "suporte": "https://gitlab.com/dalton/user-support",
      "codigo": "https://gitlab.com/dalton/dalton",
      "publicacao": "https://doi.org/10.1002/wcms.1172"
    }
  },
  {
    "id": 31,
    "name": "PySCF",
    "area": "quimica-quantica",
    "applicability": [
      "python",
      "cli",
      "hpc"
    ],
    "price": "free",
    "description": "Pacote aberto de química quântica escrito em Python, para moléculas e sólidos periódicos.",
    "description_en": "Open quantum chemistry package written in Python, for molecules and periodic solids.",
    "tags": [
      "Python",
      "DFT",
      "CCSD(T)",
      "CASSCF",
      "Open Source"
    ],
    "license": "Apache-2.0",
    "website": "https://pyscf.org/",
    "arquivo": "softwares/software-31-pyscf.html",
    "recursos": [
      "RHF/UHF/DHF e DKS relativístico",
      "RKS/UKS, TDDFT",
      "MP2, CCSD e CCSD(T)",
      "CASSCF/CASCI com DMRG e FCIQMC",
      "SC-NEVPT2",
      "Sólidos periódicos em k-ponto",
      "Propriedades NMR e EPR"
    ],
    "recursos_en": [
      "RHF/UHF/DHF and relativistic DKS",
      "RKS/UKS, TDDFT",
      "MP2, CCSD, and CCSD(T)",
      "CASSCF/CASCI with DMRG and FCIQMC",
      "SC-NEVPT2",
      "k-point periodic solids",
      "NMR and EPR properties"
    ],
    "plataformas": [],
    "links": {
      "site": "https://pyscf.org/",
      "download": null,
      "documentacao": "https://pyscf.org/features.html",
      "tutorial": null,
      "suporte": null,
      "codigo": "https://github.com/pyscf/pyscf",
      "publicacao": "https://doi.org/10.1063/5.0337441"
    }
  },
  {
    "id": 32,
    "name": "xtb",
    "area": "quimica-quantica",
    "applicability": [
      "cli",
      "hpc",
      "desktop"
    ],
    "price": "free",
    "description": "Programa semiempirico de extended tight-binding (GFN-xTB) e campo de força GFN-FF do grupo Grimme.",
    "description_en": "Semiempirical program of extended tight-binding (GFN-xTB) and the GFN-FF force field from the Grimme group.",
    "tags": [
      "GFN-xTB",
      "Semiempírico",
      "GFN-FF",
      "Solvatação implícita",
      "DFT-D4"
    ],
    "license": "LGPL-3.0-or-later",
    "website": "https://github.com/grimme-lab/xtb",
    "arquivo": "softwares/software-32-xtb.html",
    "recursos": [
      "GFN0-xTB, GFN1-xTB e GFN2-xTB",
      "Força de campo GFN-FF",
      "Correções de dispersão DFT-D4",
      "GBSA/ALPB e ddCOSMO/CPCM-X",
      "sTDA-xTB",
      "Metadinâmica e ONIOM"
    ],
    "recursos_en": [
      "GFN0-xTB, GFN1-xTB, and GFN2-xTB",
      "GFN-FF force field",
      "DFT-D4 dispersion corrections",
      "GBSA/ALPB and ddCOSMO/CPCM-X",
      "sTDA-xTB",
      "Metadynamics and ONIOM"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://github.com/grimme-lab/xtb",
      "download": "https://github.com/grimme-lab/xtb/releases/latest",
      "documentacao": "https://xtb-docs.readthedocs.io/en/latest/",
      "tutorial": null,
      "suporte": null,
      "codigo": "https://github.com/grimme-lab/xtb",
      "publicacao": "https://doi.org/10.1002/wcms.1493"
    }
  },
  {
    "id": 33,
    "name": "TURBOMOLE",
    "area": "quimica-quantica",
    "applicability": [
      "desktop",
      "cli",
      "hpc"
    ],
    "price": "paid",
    "description": "Pacote ab initio comercial para moléculas, clusters e sistemas periódicos, desenvolvido pela TURBOMOLE GmbH.",
    "description_en": "Commercial ab initio package for molecules, clusters, and periodic systems, developed by TURBOMOLE GmbH.",
    "tags": [
      "DFT",
      "Coupled Cluster",
      "TDDFT",
      "COSMO",
      "RI"
    ],
    "license": "Comercial; licenças perpétuas para academias, organizações sem fins lucrativos e indústria, e licença educacional gratuita para estudantes",
    "license_en": "Commercial; perpetual licenses for academia, non-profit organizations and industry, plus a free educational license for students",
    "website": "https://www.turbomole.org/",
    "arquivo": "softwares/software-33-turbomole.html",
    "recursos": [
      "RI-DFT (GGA, híbridos, double hybrids, D3/D4)",
      "MP2, CC2, CCSD(T), F12 e PNO",
      "TDDFT e ADC(2)",
      "GW/BSE",
      "Relativística X2C e spin-órbita",
      "COSMO",
      "Dinâmica ab initio"
    ],
    "recursos_en": [
      "RI-DFT (GGA, hybrids, double hybrids, D3/D4)",
      "MP2, CC2, CCSD(T), F12, and PNO",
      "TDDFT and ADC(2)",
      "GW/BSE",
      "X2C and spin-orbit relativistic treatment",
      "COSMO",
      "Ab initio dynamics"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://www.turbomole.org/",
      "download": "https://downloadcenter.turbomole.org/",
      "documentacao": "https://manual.turbomole.org/",
      "tutorial": null,
      "suporte": "https://forum.turbomole.org/",
      "codigo": null,
      "publicacao": "https://doi.org/10.1021/acs.jctc.3c00347"
    }
  },
  {
    "id": 34,
    "name": "ADF (Amsterdam Modeling Suite)",
    "area": "quimica-quantica",
    "applicability": [
      "desktop",
      "cli",
      "hpc"
    ],
    "price": "paid",
    "description": "Suíte comercial da SCM cujo núcleo é o ADF, código DFT molecular com base de orbitais atômicos.",
    "description_en": "Commercial suite from SCM whose core is ADF, a molecular DFT code with an atomic orbital basis.",
    "tags": [
      "DFT",
      "Orbitais Locais",
      "DFTB",
      "ReaxFF",
      "BAND"
    ],
    "license": "Comercial; licenças acadêmicas anuais pagas e avaliação gratuita",
    "license_en": "Commercial; paid annual academic licenses and a free evaluation copy",
    "website": "https://www.scm.com/",
    "arquivo": "softwares/software-34-adf-amsterdam-modeling-suite.html",
    "recursos": [
      "ADF: DFT molecular com orbital base",
      "BAND: DFT periódico",
      "DFTB e módulo MOPAC",
      "Potenciais ReaxFF",
      "Interface AMSinput",
      "Análise de energia de ligação e fragmentos"
    ],
    "recursos_en": [
      "ADF: molecular DFT with an orbital basis",
      "BAND: periodic DFT",
      "DFTB and the MOPAC module",
      "ReaxFF potentials",
      "AMSinput interface",
      "Bond energy and fragment analysis"
    ],
    "plataformas": [
      "Windows",
      "macOS",
      "Linux"
    ],
    "links": {
      "site": "https://www.scm.com/",
      "download": "https://www.scm.com/downloads/",
      "documentacao": "https://www.scm.com/doc/",
      "tutorial": null,
      "suporte": "https://www.scm.com/contact-us/",
      "codigo": null,
      "publicacao": null
    }
  },
  {
    "id": 35,
    "name": "MRCC",
    "area": "quimica-quantica",
    "applicability": [
      "cli",
      "hpc"
    ],
    "price": "academic",
    "description": "Suíte ab initio e DFT de alta acurácia do grupo de M. Kállay, conhecida pelos métodos CC e CI de alto nível.",
    "description_en": "High-accuracy ab initio and DFT suite from the group of M. Kállay, known for its high-level CC and CI methods.",
    "tags": [
      "Coupled Cluster",
      "Multirreferência",
      "CCSD(T)",
      "Relativístico",
      "Correlação Local"
    ],
    "license": "Gratuito para uso acadêmico mediante registro com e-mail institucional e aceite do acordo de licença; uso comercial sob termos próprios",
    "license_en": "Free for academic use after registering with an institutional e-mail and accepting the license agreement; commercial use under separate terms",
    "website": "https://www.mrcc.hu/",
    "arquivo": "softwares/software-35-mrcc.html",
    "recursos": [
      "CCSDT e CCQPR em referência simples",
      "CC multirreferência",
      "Derivadas de energia e funções de resposta",
      "Métodos perturbativos",
      "Hamiltonianas relativísticas",
      "Correlação local (pNO e afins)"
    ],
    "recursos_en": [
      "CCSDT and CCQPR with a single reference",
      "Multireference CC",
      "Energy derivatives and response functions",
      "Perturbative methods",
      "Relativistic Hamiltonians",
      "Local correlation (pNO and related)"
    ],
    "plataformas": [],
    "links": {
      "site": "https://www.mrcc.hu/",
      "download": "https://www.mrcc.hu/index.php/getting-started/download",
      "documentacao": "https://www.mrcc.hu/index.php/documentation/manual",
      "tutorial": null,
      "suporte": "https://www.mrcc.hu/index.php/support",
      "codigo": null,
      "publicacao": null
    }
  },
  {
    "id": 36,
    "name": "TeraChem",
    "area": "quimica-quantica",
    "applicability": [
      "cli",
      "hpc",
      "desktop"
    ],
    "price": "paid",
    "description": "Pacote de estrutura eletrônica e dinâmica ab initio projetado para GPUs NVIDIA, desenvolvido pelo grupo Martínez.",
    "description_en": "Electronic structure and ab initio dynamics package designed for NVIDIA GPUs, developed by the Martínez group.",
    "tags": [
      "GPU",
      "CUDA",
      "Dinâmica ab initio",
      "TDDFT",
      "DFT"
    ],
    "license": "Proprietário, licença anual por máquina (valores acadêmicos e industriais publicados na página de preços)",
    "license_en": "Proprietary, annual per-machine license (academic and industry rates published on the pricing page)",
    "website": "http://www.petachem.com/",
    "arquivo": "softwares/software-36-terachem.html",
    "recursos": [
      "Cálculos em GPU NVIDIA/CUDA",
      "Dinâmica ab initio",
      "Estrutura eletrônica de moléculas e biomoléculas",
      "Distribuição on-the-fly de dados de treinamento",
      "Versão de avaliação"
    ],
    "recursos_en": [
      "Calculations on NVIDIA/CUDA GPU",
      "Ab initio dynamics",
      "Electronic structure of molecules and biomolecules",
      "On-the-fly distribution of training data",
      "Evaluation version"
    ],
    "plataformas": [
      "Linux"
    ],
    "links": {
      "site": "http://www.petachem.com/",
      "download": null,
      "documentacao": null,
      "tutorial": null,
      "suporte": null,
      "codigo": null,
      "publicacao": "https://doi.org/10.1002/wcms.1494"
    }
  },
  {
    "id": 37,
    "name": "MOPAC",
    "area": "quimica-quantica",
    "applicability": [
      "cli",
      "python",
      "desktop"
    ],
    "price": "free",
    "description": "Pacote semiempírico histórico (AM1, PM6, PM7), hoje distribuído como projeto open source.",
    "description_en": "Historical semiempirical package (AM1, PM6, PM7), now distributed as an open source project.",
    "tags": [
      "Semiempírico",
      "PM7",
      "AM1",
      "COSMO",
      "MOZYME"
    ],
    "license": "Apache-2.0 (versão open source atual, mantida com o MolSSI)",
    "license_en": "Apache-2.0 (current open source version, maintained with MolSSI)",
    "website": "https://openmopac.net/",
    "arquivo": "softwares/software-37-mopac.html",
    "recursos": [
      "Modelos AM1, PM6 e PM7",
      "Solvatação implícita COSMO",
      "Solver MOZYME",
      "Tratamento periódico 1D-3D no ponto gama",
      "API e uso via linha de comando"
    ],
    "recursos_en": [
      "AM1, PM6, and PM7 models",
      "COSMO implicit solvation",
      "MOZYME solver",
      "1D-3D periodic treatment at the gamma point",
      "API and command-line use"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://openmopac.net/",
      "download": "https://openmopac.net/download/",
      "documentacao": "https://openmopac.net/Manual",
      "tutorial": "https://openmopac.net/guides/",
      "suporte": null,
      "codigo": "https://github.com/openmopac/mopac",
      "publicacao": null
    }
  },
  {
    "id": 38,
    "name": "ABINIT",
    "area": "dft-solidos",
    "applicability": [
      "cli",
      "hpc",
      "python"
    ],
    "price": "free",
    "description": "Suíte de DFT com pseudopotenciais/PAW e ondas planas para moléculas, nanoestruturas e sólidos.",
    "description_en": "DFT suite with pseudopotentials/PAW and plane waves for molecules, nanostructures, and solids.",
    "tags": [
      "DFT",
      "Ondas Planas",
      "PAW",
      "DFPT",
      "GW",
      "DFT+U"
    ],
    "license": "GNU GPL v3",
    "website": "https://www.abinit.org/",
    "arquivo": "softwares/software-38-abinit.html",
    "recursos": [
      "DFT com pseudopotenciais e PAW em ondas planas",
      "DFPT: fônons, cargas de Born, dielétricos",
      "GW e equação de Bethe-Salpeter",
      "DFT+U e DMFT",
      "TDDFT linear e em tempo real",
      "Dinâmica molecular ab initio",
      "Biblioteca Python AbiPy e interface Wannier90"
    ],
    "recursos_en": [
      "DFT with pseudopotentials and PAW in plane waves",
      "DFPT: phonons, Born charges, dielectrics",
      "GW and the Bethe-Salpeter equation",
      "DFT+U and DMFT",
      "Linear and real-time TDDFT",
      "Ab initio molecular dynamics",
      "AbiPy Python library and Wannier90 interface"
    ],
    "plataformas": [
      "Linux",
      "macOS"
    ],
    "links": {
      "site": "https://www.abinit.org/",
      "download": "https://github.com/abinit/abinit/releases/latest",
      "documentacao": "https://docs.abinit.org/",
      "tutorial": "https://docs.abinit.org/tutorial/",
      "suporte": "https://discourse.abinit.org/",
      "codigo": "https://github.com/abinit/abinit",
      "publicacao": "https://docs.abinit.org/theory/acknowledgments/"
    }
  },
  {
    "id": 39,
    "name": "WIEN2k",
    "area": "dft-solidos",
    "applicability": [
      "cli",
      "hpc"
    ],
    "price": "paid",
    "description": "Pacote all-electron de estrutura eletrônica de sólidos pelo método FP-(L)APW mais orbitais locais.",
    "description_en": "All-electron electronic structure package for solids by the FP-(L)APW plus local orbitals method.",
    "tags": [
      "FP-LAPW",
      "All-electron",
      "DFT",
      "Sólidos",
      "Estrutura de Bandas"
    ],
    "license": "Software não gratuito, disponível por taxa única de licença de grupo (valores distintos para academia, laboratório governamental e indústria), com código-fonte e atualizações",
    "license_en": "Not free: available through a one-time group license fee (different rates for academia, government laboratory and industry), with source code and updates",
    "website": "http://susi.theochem.tuwien.ac.at/",
    "arquivo": "softwares/software-39-wien2k.html",
    "recursos": [
      "Método FP-(L)APW com local orbitals",
      "Tratamento all-electron e relativístico",
      "Estruturas de bandas e densidade de estados",
      "Paralelização por k-ponto, MPI e OpenMP",
      "Licença de grupo com código-fonte"
    ],
    "recursos_en": [
      "FP-(L)APW method with local orbitals",
      "All-electron and relativistic treatment",
      "Band structures and density of states",
      "Parallelization by k-point, MPI, and OpenMP",
      "Group license with source code"
    ],
    "plataformas": [
      "Linux"
    ],
    "links": {
      "site": "http://susi.theochem.tuwien.ac.at/",
      "download": "https://susi.theochem.tuwien.ac.at/order/index.html",
      "documentacao": null,
      "tutorial": null,
      "suporte": null,
      "codigo": null,
      "publicacao": "https://susi.theochem.tuwien.ac.at/papers/index.html"
    }
  },
  {
    "id": 40,
    "name": "Elk",
    "area": "dft-solidos",
    "applicability": [
      "cli",
      "hpc"
    ],
    "price": "free",
    "description": "Código FP-LAPW all-electron de estrutura eletrônica de sólidos, distribuído livremente sob a GPL.",
    "description_en": "FP-LAPW all-electron electronic structure code for solids, distributed freely under the GPL.",
    "tags": [
      "FP-LAPW",
      "All-electron",
      "TDDFT",
      "LDA+U",
      "Magnetismo",
      "DFPT"
    ],
    "license": "GNU GPL v3 ou posterior",
    "license_en": "GNU GPL v3 or later",
    "website": "https://elk.sourceforge.io/",
    "arquivo": "softwares/software-40-elk.html",
    "recursos": [
      "FP-LAPW com core pela equação radial de Dirac",
      "LDA+U e meta-GGA variacional (Libxc)",
      "Magnetismo não colinear e spin-órbita",
      "TDDFT em resposta linear e tempo real",
      "GW e BSE",
      "DFPT e fônons em supercélula",
      "Interface Wannier90"
    ],
    "recursos_en": [
      "FP-LAPW with core via the radial Dirac equation",
      "LDA+U and variational meta-GGA (Libxc)",
      "Non-collinear magnetism and spin-orbit",
      "TDDFT in linear response and real time",
      "GW and BSE",
      "DFPT and supercell phonons",
      "Wannier90 interface"
    ],
    "plataformas": [],
    "links": {
      "site": "https://elk.sourceforge.io/",
      "download": "https://sourceforge.net/projects/elk/files/",
      "documentacao": null,
      "tutorial": null,
      "suporte": "https://sourceforge.net/p/elk/discussion/",
      "codigo": null,
      "publicacao": null
    }
  },
  {
    "id": 41,
    "name": "Octopus",
    "area": "dft-solidos",
    "applicability": [
      "cli",
      "hpc"
    ],
    "price": "free",
    "description": "Pacote de DFT e TDDFT em malha no espaço real para sistemas finitos e periódicos sob campos dependentes do tempo.",
    "description_en": "DFT and TDDFT package on a real-space grid for finite and periodic systems under time-dependent fields.",
    "tags": [
      "TDDFT",
      "Espaço Real",
      "Tempo Real",
      "GW",
      "Floquet",
      "Ondas Planas"
    ],
    "license": "GNU GPL v3 com exceções para bibliotecas externas",
    "license_en": "GNU GPL v3 with exceptions for external libraries",
    "website": "https://www.octopus-code.org/",
    "arquivo": "softwares/software-41-octopus.html",
    "recursos": [
      "Malhas no espaço real e propagação em tempo real",
      "TDDFT linear por Casida e Sternheimer",
      "Controle ótimo e dinâmica de Floquet",
      "DFT+U, spin-órbita e exchange exato",
      "Fônons e modos vibracionais",
      "Acoplamento Maxwell-matéria",
      "Utilitários oct-wannier90 e oct-photoelectron_spectrum"
    ],
    "recursos_en": [
      "Real-space grids and real-time propagation",
      "Linear TDDFT by Casida and Sternheimer",
      "Optimal control and Floquet dynamics",
      "DFT+U, spin-orbit, and exact exchange",
      "Phonons and vibrational modes",
      "Maxwell-matter coupling",
      "oct-wannier90 and oct-photoelectron_spectrum utilities"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://www.octopus-code.org/",
      "download": "https://www.octopus-code.org/documentation/16/releases",
      "documentacao": "https://www.octopus-code.org/documentation/16/manual/",
      "tutorial": "https://www.octopus-code.org/documentation/16/tutorial/",
      "suporte": null,
      "codigo": "https://gitlab.com/octopus-code/octopus",
      "publicacao": null
    }
  },
  {
    "id": 42,
    "name": "OpenMX",
    "area": "dft-solidos",
    "applicability": [
      "cli",
      "hpc"
    ],
    "price": "free",
    "description": "Pacote open source de cálculos de primeira princípio com pseudopotenciais de conservação de norma e bases pseudo-atômicas.",
    "description_en": "Open source first-principles calculation package with norm-conserving pseudopotentials and pseudo-atomic basis functions.",
    "tags": [
      "DFT",
      "Bases Locais",
      "NEGF",
      "DFT+U",
      "O(N)",
      "NEB"
    ],
    "license": "GNU GPL v3",
    "website": "https://www.openmx-square.org/",
    "arquivo": "softwares/software-42-openmx.html",
    "recursos": [
      "Pseudopotenciais de conservação de norma e bases pseudo-atômicas",
      "Método O(N) e low-order scaling",
      "DFT+U, LDA/LSDA e GGA",
      "DFT não colinear com momentos orbitais",
      "Transporte por NEGF",
      "Dinâmica molecular NVE/NVT/NPT e NEB",
      "Wannier functions e interface Wannier90"
    ],
    "recursos_en": [
      "Norm-conserving pseudopotentials and pseudo-atomic basis functions",
      "O(N) method and low-order scaling",
      "DFT+U, LDA/LSDA, and GGA",
      "Non-collinear DFT with orbital moments",
      "Transport via NEGF",
      "NVE/NVT/NPT molecular dynamics and NEB",
      "Wannier functions and Wannier90 interface"
    ],
    "plataformas": [
      "Linux",
      "macOS"
    ],
    "links": {
      "site": "https://www.openmx-square.org/",
      "download": "https://www.openmx-square.org/download.html",
      "documentacao": "https://www.openmx-square.org/openmx_man4.0/index.html",
      "tutorial": "https://www.openmx-square.org/video_lec/video_lec.html",
      "suporte": "https://www.openmx-square.org/forum/patio.cgi",
      "codigo": null,
      "publicacao": "https://www.openmx-square.org/publications.html"
    }
  },
  {
    "id": 43,
    "name": "GPAW",
    "area": "dft-solidos",
    "applicability": [
      "python",
      "cli",
      "hpc"
    ],
    "price": "free",
    "description": "Código Python de DFT baseado no método projector-augmented wave e no ambiente de simulação ASE.",
    "description_en": "Python DFT code based on the projector-augmented wave method and the ASE simulation environment.",
    "tags": [
      "PAW",
      "DFT",
      "Python",
      "ASE",
      "RPA",
      "TDDFT"
    ],
    "license": "GNU GPL v3 ou posterior",
    "license_en": "GNU GPL v3 or later",
    "website": "https://gpaw.readthedocs.io/",
    "arquivo": "softwares/software-43-gpaw.html",
    "recursos": [
      "Método PAW com modos pw, lcao e fd",
      "Scripting em Python via ASE",
      "RPA e energia de correlação RPA",
      "Resposta dielétrica linear e TDDFT",
      "MPI com ScaLAPACK e suporte a GPU",
      "Bibliotecas de setups PAW incluindo lantanídeos"
    ],
    "recursos_en": [
      "PAW method with the pw, lcao, and fd modes",
      "Python scripting via ASE",
      "RPA and the RPA correlation energy",
      "Linear dielectric response and TDDFT",
      "MPI with ScaLAPACK and GPU support",
      "PAW setup libraries including lanthanides"
    ],
    "plataformas": [
      "Linux",
      "macOS"
    ],
    "links": {
      "site": "https://gpaw.readthedocs.io/",
      "download": "https://pypi.org/project/gpaw/",
      "documentacao": "https://gpaw.readthedocs.io/documentation/documentation.html",
      "tutorial": "https://gpaw.readthedocs.io/tutorialsexercises/tutorialsexercises.html",
      "suporte": null,
      "codigo": "https://gitlab.com/gpaw/gpaw",
      "publicacao": "https://doi.org/10.1063/5.0182685"
    }
  },
  {
    "id": 44,
    "name": "Wannier90",
    "area": "dft-solidos",
    "applicability": [
      "cli",
      "hpc"
    ],
    "price": "free",
    "description": "Programa aberto para gerar funções de Wannier maximamente localizadas e interpolar propriedades eletrônicas.",
    "description_en": "Open program to generate maximally-localised Wannier functions and interpolate electronic properties.",
    "tags": [
      "MLWF",
      "Funções de Wannier",
      "Berry Phase",
      "Transporte",
      "Pós-processamento"
    ],
    "license": "GNU LGPL v2.1 ou posterior (versões até 3.1.0 sob GNU GPL v2)",
    "license_en": "GNU LGPL v2.1 or later (versions up to 3.1.0 under GNU GPL v2)",
    "website": "https://wannier.org/",
    "arquivo": "softwares/software-44-wannier90.html",
    "recursos": [
      "MLWF pelo esquema de Marzari-Vanderbilt",
      "Desentrelaçamento de Souza-Marzari-Vanderbilt",
      "Projeções iniciais por SCDM",
      "Wannier adaptadas a simetria e spinor",
      "Interpolação de bandas, DOS e superfícies de Fermi",
      "Curvatura de Berry, Hall anômalo e magnetização orbital",
      "Transporte de Boltzmann (BoltzWann)"
    ],
    "recursos_en": [
      "MLWFs by the Marzari-Vanderbilt scheme",
      "Souza-Marzari-Vanderbilt disentanglement",
      "Initial projections by SCDM",
      "Symmetry-adapted and spinor Wannier functions",
      "Interpolation of bands, DOS and Fermi surfaces",
      "Berry curvature, anomalous Hall and orbital magnetization",
      "Boltzmann transport (BoltzWann)"
    ],
    "plataformas": [],
    "links": {
      "site": "https://wannier.org/",
      "download": "https://wannier.org/download/",
      "documentacao": "https://wannier.org/documentation/",
      "tutorial": null,
      "suporte": "https://wannier.org/support/",
      "codigo": "https://github.com/wannier-developers/wannier90",
      "publicacao": "https://wannier.org/papers/"
    }
  },
  {
    "id": 45,
    "name": "Yambo",
    "area": "dft-solidos",
    "applicability": [
      "cli",
      "hpc"
    ],
    "price": "free",
    "description": "Código de ondas planas para estados excitados de sólidos em many-body perturbation theory (GW, BSE) e TDDFT.",
    "description_en": "Plane-wave code for excited states of solids in many-body perturbation theory (GW, BSE) and TDDFT.",
    "tags": [
      "GW",
      "BSE",
      "Éxcitons",
      "MBPT",
      "TDDFT",
      "Elétron-Fônon"
    ],
    "license": "Código aberto sob GNU GPL",
    "license_en": "Open source under GNU GPL",
    "website": "https://www.yambo-code.eu/",
    "arquivo": "softwares/software-45-yambo.html",
    "recursos": [
      "Aproximação GW para a autoenergia",
      "Equação de Bethe-Salpeter para éxcitons",
      "ALDA/TDDFT e dinâmica em tempo real",
      "Screening plasmon-pole, multipolo e full-frequency",
      "Correções elétron-fônicas",
      "Óptica não linear com Berry phase",
      "YAMBOPY e plugins AiiDA"
    ],
    "recursos_en": [
      "GW approximation for the self-energy",
      "Bethe-Salpeter equation for excitons",
      "ALDA/TDDFT and real-time dynamics",
      "Plasmon-pole, multipole and full-frequency screening",
      "Electron-phonon corrections",
      "Non-linear optics with Berry phase",
      "YAMBOPY and AiiDA plugins"
    ],
    "plataformas": [],
    "links": {
      "site": "https://www.yambo-code.eu/",
      "download": "https://www.yambo-code.eu/download/",
      "documentacao": "https://yambo-code.github.io/yambo-wiki/",
      "tutorial": "https://www.yambo-code.eu/learn/#learn-tutorials",
      "suporte": "https://www.yambo-code.eu/forum/",
      "codigo": "https://github.com/yambo-code",
      "publicacao": "https://doi.org/10.1002/wcms.1634"
    }
  },
  {
    "id": 46,
    "name": "ASE",
    "area": "dft-solidos",
    "applicability": [
      "python",
      "cli"
    ],
    "price": "free",
    "description": "Ambiente Python para configurar, executar, visualizar e analisar simulações atomísticas com múltiplos calculadores.",
    "description_en": "Python environment to set up, run, visualize and analyze atomistic simulations with multiple calculators.",
    "tags": [
      "Python",
      "DFT",
      "Potenciais Interatômicos",
      "NEB",
      "Fônons"
    ],
    "license": "GNU LGPL v2.1 ou posterior",
    "license_en": "GNU LGPL v2.1 or later",
    "website": "https://ase-lib.org/",
    "arquivo": "softwares/software-46-ase.html",
    "recursos": [
      "Objeto Atoms para construir e manipular sistemas",
      "Interface com dezenas de calculadoras externas",
      "Cadeias de NEB, bandas e fônons",
      "Otimizadores e dinâmica molecular",
      "Visualização e leitura/escrita de trajetórias",
      "Catálogo de estruturas e bibliotecas de potenciais"
    ],
    "recursos_en": [
      "Atoms object to build and manipulate systems",
      "Interface with dozens of external calculators",
      "NEB, band and phonon chains",
      "Optimizers and molecular dynamics",
      "Visualization and reading/writing of trajectories",
      "Structure catalog and potential libraries"
    ],
    "plataformas": [
      "Linux",
      "macOS"
    ],
    "links": {
      "site": "https://ase-lib.org/",
      "download": null,
      "documentacao": "https://docs.ase-lib.org/",
      "tutorial": "https://docs.ase-lib.org/",
      "suporte": null,
      "codigo": "https://gitlab.com/ase/ase",
      "publicacao": "https://doi.org/10.1088/1361-648X/aa680e"
    }
  },
  {
    "id": 47,
    "name": "pymatgen",
    "area": "dft-solidos",
    "applicability": [
      "python",
      "cli"
    ],
    "price": "free",
    "description": "Biblioteca Python para análise de materiais: estruturas cristalinas, diagramas de fase, defects e interface com o Materials Project.",
    "description_en": "Python library for materials analysis: crystal structures, phase diagrams, defects and interface with the Materials Project.",
    "tags": [
      "Python",
      "Cristais",
      "Phase Diagram",
      "VASP",
      "Materials Project"
    ],
    "license": "MIT",
    "website": "https://pymatgen.org/",
    "arquivo": "softwares/software-47-pymatgen.html",
    "recursos": [
      "Classes Element, Site, Molecule e Structure",
      "Importação/exportação de VASP, ABINIT, CIF, XYZ",
      "Diagramas de fase, Pourbaix e reações",
      "Análise de DOS e estrutura de bandas",
      "Integração com Materials Project e COD",
      "CLI pmg e complementos custodian/pymatgen-db"
    ],
    "recursos_en": [
      "Element, Site, Molecule and Structure classes",
      "Import/export of VASP, ABINIT, CIF, XYZ",
      "Phase diagrams, Pourbaix and reactions",
      "DOS and band structure analysis",
      "Integration with Materials Project and COD",
      "pmg CLI and custodian/pymatgen-db add-ons"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://pymatgen.org/",
      "download": null,
      "documentacao": "https://pymatgen.org/",
      "tutorial": null,
      "suporte": null,
      "codigo": "https://github.com/materialsproject/pymatgen",
      "publicacao": "https://doi.org/10.1016/j.commatsci.2012.10.028"
    }
  },
  {
    "id": 48,
    "name": "HOOMD-blue",
    "area": "dinamica-molecular",
    "applicability": [
      "desktop",
      "hpc",
      "python"
    ],
    "price": "free",
    "description": "Pacote Python de dinâmica molecular e Monte Carlo de partículas rígidas executado em CPU e GPU.",
    "description_en": "Python package for molecular dynamics and rigid-particle Monte Carlo running on CPU and GPU.",
    "tags": [
      "MD",
      "GPU",
      "Monte Carlo",
      "Matéria Mole",
      "Python"
    ],
    "license": "BSD-3-Clause",
    "website": "https://github.com/glotzerlab/hoomd-blue",
    "arquivo": "softwares/software-48-hoomd-blue.html",
    "recursos": [
      "Monte Carlo de partículas rígidas (HPMC)",
      "Potenciais de par, ligação e ângulo",
      "Execução em CPU e GPU com MPI",
      "Formato de trajetória GSD",
      "Integradores NVT e termostatos",
      "Distribuição via conda-forge, Docker e Singularity"
    ],
    "recursos_en": [
      "Rigid-particle Monte Carlo (HPMC)",
      "Pair, bond and angle potentials",
      "Execution on CPU and GPU with MPI",
      "GSD trajectory format",
      "NVT integrators and thermostats",
      "Distribution via conda-forge, Docker and Singularity"
    ],
    "plataformas": [],
    "links": {
      "site": "https://github.com/glotzerlab/hoomd-blue",
      "download": null,
      "documentacao": "https://hoomd-blue.readthedocs.io/en/stable/",
      "tutorial": null,
      "suporte": "https://github.com/glotzerlab/hoomd-blue/discussions",
      "codigo": "https://github.com/glotzerlab/hoomd-blue",
      "publicacao": "https://hoomd-blue.readthedocs.io/en/stable/citing.html"
    }
  },
  {
    "id": 49,
    "name": "DL_POLY",
    "area": "dinamica-molecular",
    "applicability": [
      "cli",
      "hpc"
    ],
    "price": "academic",
    "description": "Código Fortran/MPI de dinâmica molecular clássica paralela desenvolvido no Daresbury Laboratory.",
    "description_en": "Fortran/MPI code for parallel classical molecular dynamics developed at Daresbury Laboratory.",
    "tags": [
      "MD",
      "MPI",
      "Fortran",
      "Paralelismo",
      "Sólidos"
    ],
    "license": "Gratuito para uso acadêmico e em pesquisa, distribuído como código-fonte pelo STFC Daresbury Laboratory mediante cadastro",
    "license_en": "Free for academic and research use, distributed as source code by STFC Daresbury Laboratory upon registration",
    "website": "https://dl-sdg.github.io/",
    "arquivo": "softwares/software-49-dl-poly.html",
    "recursos": [
      "Dinâmica molecular clássica Fortran90 + MPI2",
      "Otimização por gradiente conjugado",
      "Propriedades termodinâmicas em execução",
      "Paralelismo por decomposição de domínios",
      "Exercícios e tutoriais oficiais"
    ],
    "recursos_en": [
      "Fortran90 + MPI2 classical molecular dynamics",
      "Conjugate-gradient optimization",
      "Thermodynamic properties during execution",
      "Parallelism by domain decomposition",
      "Official exercises and tutorials"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://dl-sdg.github.io/",
      "download": null,
      "documentacao": "https://dl-sdg.github.io/RESOURCES/dl_poly_intro.html",
      "tutorial": "https://dl-sdg.github.io/RESOURCES/EXERCISES/exercises_dlpoly.html",
      "suporte": null,
      "codigo": null,
      "publicacao": null
    }
  },
  {
    "id": 50,
    "name": "CHARMM",
    "area": "dinamica-molecular",
    "applicability": [
      "cli",
      "hpc",
      "desktop"
    ],
    "price": "academic",
    "description": "Programa de simulação molecular para sistemas de muitas partículas, com foco em biomoléculas e métodos multinível.",
    "description_en": "Molecular simulation program for many-particle systems, focused on biomolecules and multilevel methods.",
    "tags": [
      "MD",
      "QM/MM",
      "Amostragem Aprimorada",
      "Proteínas",
      "GPU"
    ],
    "license": "Versão acadêmica gratuita para instituições de ensino, governo e sem fins lucrativos; uso comercial pela versão CHARMm licenciada",
    "license_en": "Free academic version for teaching institutions, government and non-profits; commercial use through the licensed CHARMm version",
    "website": "https://academiccharmm.org/",
    "arquivo": "softwares/software-50-charmm.html",
    "recursos": [
      "Funções de energia abrangentes com campos de força CHARMM",
      "Amostragem aprimorada (REMD e afins)",
      "QM/MM, MM/CG e solvente implícito",
      "Ferramentas de construção de modelos e análise",
      "pyCHARMM em Python",
      "Paralelismo MPI/OpenMP e GPU"
    ],
    "recursos_en": [
      "Comprehensive energy functions with CHARMM force fields",
      "Enhanced sampling (REMD and similar)",
      "QM/MM, MM/CG and implicit solvent",
      "Model building and analysis tools",
      "pyCHARMM in Python",
      "MPI/OpenMP parallelism and GPU"
    ],
    "plataformas": [
      "Linux",
      "macOS"
    ],
    "links": {
      "site": "https://academiccharmm.org/",
      "download": "https://brooks.chem.lsa.umich.edu/register/",
      "documentacao": "https://academiccharmm.org/documentation",
      "tutorial": null,
      "suporte": "https://forums-academiccharmm.org/",
      "codigo": null,
      "publicacao": "https://doi.org/10.1021/acs.jpcb.4c04100"
    }
  },
  {
    "id": 51,
    "name": "Tinker",
    "area": "dinamica-molecular",
    "applicability": [
      "cli",
      "hpc",
      "desktop"
    ],
    "price": "academic",
    "description": "Pacote de mecânica molecular e dinâmica com múltiplos campos de força, incluindo os polarizáveis AMOEBA e HIPPO.",
    "description_en": "Molecular mechanics and dynamics package with multiple force fields, including the polarizable AMOEBA and HIPPO.",
    "tags": [
      "Campos de Força",
      "AMOEBA",
      "Polarizável",
      "Proteínas",
      "Fortran"
    ],
    "license": "Gratuito para grupos acadêmicos de pesquisa, laboratórios governamentais e organizações sem fins lucrativos; uso comercial exige licença",
    "license_en": "Free for academic research groups, government laboratories and non-profit organizations; commercial use requires a license",
    "website": "https://dasher.wustl.edu/tinker/",
    "arquivo": "softwares/software-51-tinker.html",
    "recursos": [
      "Campos polarizáveis AMOEBA, AMOEBA+ e HIPPO",
      "Eletrostática de multipolos e GB/SA",
      "Otimização TNCG e dinâmica RESPA com PME",
      "Paralelização OpenMP e versão Tinker-GPU",
      "Conjuntos de parâmetros e guia do usuário publicados"
    ],
    "recursos_en": [
      "AMOEBA, AMOEBA+ and HIPPO polarizable force fields",
      "Multipole electrostatics and GB/SA",
      "TNCG optimization and RESPA dynamics with PME",
      "OpenMP parallelization and Tinker-GPU version",
      "Published parameter sets and user guide"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://dasher.wustl.edu/tinker/",
      "download": null,
      "documentacao": null,
      "tutorial": null,
      "suporte": null,
      "codigo": "https://github.com/TinkerTools",
      "publicacao": null
    }
  },
  {
    "id": 52,
    "name": "MDAnalysis",
    "area": "dinamica-molecular",
    "applicability": [
      "python"
    ],
    "price": "free",
    "description": "Biblioteca Python para analisar trajetórias de simulações de dinâmica molecular em vários formatos.",
    "description_en": "Python library to analyze molecular dynamics simulation trajectories in several formats.",
    "tags": [
      "Análise de Trajetórias",
      "Python",
      "NumPy",
      "Seleção de Átomos"
    ],
    "license": "GNU LGPL v3 ou posterior (alguns componentes LGPL v2.1+)",
    "license_en": "GNU LGPL v3 or later (some components LGPL v2.1+)",
    "website": "https://www.mdanalysis.org/",
    "arquivo": "softwares/software-52-mdanalysis.html",
    "recursos": [
      "Leitura e escrita de múltiplos formatos de trajetória",
      "Coordenadas como arrays NumPy",
      "Linguagem de seleção de átomos",
      "Transformações e ajuste a referência",
      "Extensões via MDAKits"
    ],
    "recursos_en": [
      "Reading and writing of multiple trajectory formats",
      "Coordinates as NumPy arrays",
      "Atom selection language",
      "Transformations and fitting to a reference",
      "Extensions via MDAKits"
    ],
    "plataformas": [],
    "links": {
      "site": "https://www.mdanalysis.org/",
      "download": null,
      "documentacao": "https://www.mdanalysis.org/documentation/",
      "tutorial": "https://www.mdanalysis.org/learning_MDAnalysis/",
      "suporte": "https://github.com/MDAnalysis/mdanalysis",
      "codigo": "https://github.com/MDAnalysis/mdanalysis",
      "publicacao": "https://www.mdanalysis.org/citations/"
    }
  },
  {
    "id": 53,
    "name": "MDTraj",
    "area": "dinamica-molecular",
    "applicability": [
      "python",
      "cli"
    ],
    "price": "free",
    "description": "Ferramentas Python para ler, escrever e analisar trajetórias de dinâmica molecular.",
    "description_en": "Python tools to read, write and analyze molecular dynamics trajectories.",
    "tags": [
      "Análise de Trajetórias",
      "Python",
      "RMSD",
      "Estrutura Secundária"
    ],
    "license": "GNU LGPL v2.1 ou posterior",
    "license_en": "GNU LGPL v2.1 or later",
    "website": "https://github.com/mdtraj/mdtraj",
    "arquivo": "softwares/software-53-mdtraj.html",
    "recursos": [
      "Suporte amplo a formatos de trajetória",
      "RMSD acelerado",
      "Ligações, ângulos e diedros",
      "Detectores de ligação de hidrogênio e estrutura secundária",
      "Comando mdconvert"
    ],
    "recursos_en": [
      "Broad support for trajectory formats",
      "Accelerated RMSD",
      "Bonds, angles and dihedrals",
      "Hydrogen bond and secondary structure detectors",
      "mdconvert command"
    ],
    "plataformas": [],
    "links": {
      "site": "https://github.com/mdtraj/mdtraj",
      "download": "https://pypi.org/project/mdtraj/",
      "documentacao": "https://mdtraj.readthedocs.io/en/latest/",
      "tutorial": "https://mdtraj.readthedocs.io/en/latest/notebook-examples/index.html",
      "suporte": "https://github.com/mdtraj/mdtraj/discussions",
      "codigo": "https://github.com/mdtraj/mdtraj",
      "publicacao": "https://doi.org/10.1016/j.bpj.2015.08.015"
    }
  },
  {
    "id": 54,
    "name": "Packmol",
    "area": "dinamica-molecular",
    "applicability": [
      "cli",
      "python"
    ],
    "price": "free",
    "description": "Programa que gera configurações iniciais para dinâmica molecular empacotando moléculas em regiões do espaço.",
    "description_en": "Program that generates initial configurations for molecular dynamics by packing molecules into regions of space.",
    "tags": [
      "Configuração Inicial",
      "Empacotamento",
      "Bicada Lipídica",
      "Preparação"
    ],
    "license": "MIT",
    "website": "https://m3g.github.io/packmol/",
    "arquivo": "softwares/software-54-packmol.html",
    "recursos": [
      "Restrições espaciais por molécula ou átomo",
      "Eliminação de sobreposições repulsivas",
      "Montagem de lamelas, esferas e tubos",
      "Entradas PDB, TINKER e XYZ",
      "Instalação via pip, conda, fpm ou código-fonte"
    ],
    "recursos_en": [
      "Spatial constraints per molecule or atom",
      "Removal of repulsive overlaps",
      "Building of lamellae, spheres and tubes",
      "PDB, TINKER and XYZ inputs",
      "Installation via pip, conda, fpm or source code"
    ],
    "plataformas": [],
    "links": {
      "site": "https://m3g.github.io/packmol/",
      "download": "https://github.com/m3g/packmol/releases",
      "documentacao": "https://m3g.github.io/packmol/",
      "tutorial": "https://m3g.github.io/packmol/userguide.shtml",
      "suporte": null,
      "codigo": "https://github.com/m3g/packmol",
      "publicacao": "https://m3g.github.io/packmol/citation.shtml"
    }
  },
  {
    "id": 55,
    "name": "ACPYPE",
    "area": "dinamica-molecular",
    "applicability": [
      "python",
      "cli"
    ],
    "price": "free",
    "description": "Interface Python do Antechamber para gerar topologias de ligantes e convertê-las entre pacotes de MD.",
    "description_en": "Python interface to Antechamber to generate ligand topologies and convert them between MD packages.",
    "tags": [
      "Antechamber",
      "GAFF",
      "Topologia",
      "Conversão de Formato",
      "Parametrização"
    ],
    "license": "GNU GPL v3",
    "website": "https://github.com/alanwilter/acpype",
    "arquivo": "softwares/software-55-acpype.html",
    "recursos": [
      "Fluxo único com antechamber, parmchk2 e tleap",
      "Saídas GROMACS, CNS/XPLOR, CHARMM e AMBER",
      "amb2gmx sem AmberTools",
      "Métodos de carga bcc, abcg2, gas e user",
      "Instalação via conda-forge, pip e Docker"
    ],
    "recursos_en": [
      "Single flow with antechamber, parmchk2 and tleap",
      "GROMACS, CNS/XPLOR, CHARMM and AMBER outputs",
      "amb2gmx without AmberTools",
      "bcc, abcg2, gas and user charge methods",
      "Installation via conda-forge, pip and Docker"
    ],
    "plataformas": [
      "Linux",
      "macOS"
    ],
    "links": {
      "site": "https://github.com/alanwilter/acpype",
      "download": "https://github.com/alanwilter/acpype",
      "documentacao": "https://acpype.readthedocs.io/",
      "tutorial": null,
      "suporte": null,
      "codigo": "https://github.com/alanwilter/acpype",
      "publicacao": "https://doi.org/10.1186/1756-0500-5-367"
    }
  },
  {
    "id": 56,
    "name": "HADDOCK3",
    "area": "docking",
    "applicability": [
      "python",
      "cli",
      "hpc"
    ],
    "price": "free",
    "description": "Suíte modular de modelagem integrativa de complexos biomoleculares guiada por restrições ambíguas de interação.",
    "description_en": "Modular suite for integrative modeling of biomolecular complexes guided by ambiguous interaction restraints.",
    "tags": [
      "Docking",
      "Modelagem Integrativa",
      "Complexos Proteicos",
      "Restrições Experimentais"
    ],
    "license": "Apache-2.0",
    "website": "https://www.bonvinlab.org/software/haddock3/",
    "arquivo": "softwares/software-56-haddock3.html",
    "recursos": [
      "Restrições ambíguas de interação (AIRs)",
      "Workflows modulares em TOML",
      "Docking proteína-proteína, proteína-peptídeo e proteína-ácido nucleico",
      "Integração de dados experimentais e predições",
      "Manual do usuário com cenários de docking",
      "Servidor web HADDOCK 2.4 para produção"
    ],
    "recursos_en": [
      "Ambiguous interaction restraints (AIRs)",
      "Modular workflows in TOML",
      "Protein-protein, protein-peptide and protein-nucleic acid docking",
      "Integration of experimental data and predictions",
      "User manual with docking scenarios",
      "HADDOCK 2.4 web server for production"
    ],
    "plataformas": [],
    "links": {
      "site": "https://www.bonvinlab.org/software/haddock3/",
      "download": "https://pypi.org/project/haddock3/",
      "documentacao": "https://www.bonvinlab.org/haddock3",
      "tutorial": "https://www.bonvinlab.org/haddock3-user-manual/",
      "suporte": "https://ask.bioexcel.eu/",
      "codigo": "https://github.com/haddocking/haddock3",
      "publicacao": "https://doi.org/10.1021/acs.jcim.5c00969"
    }
  },
  {
    "id": 57,
    "name": "GOLD",
    "area": "docking",
    "applicability": [
      "desktop",
      "hpc"
    ],
    "price": "paid",
    "description": "Programa de docking proteína-ligante da CCDC baseado em algoritmo genético.",
    "description_en": "CCDC protein-ligand docking program based on a genetic algorithm.",
    "tags": [
      "Docking",
      "Algoritmo Genético",
      "Scoring",
      "Triagem Virtual",
      "CCDC"
    ],
    "license": "Comercial, incluído nas licenças CSD-Discovery e CSD-Enterprise; licenças acadêmicas pagas com desconto",
    "license_en": "Commercial, included in the CSD-Discovery and CSD-Enterprise licenses; paid academic licenses at a discount",
    "website": "https://www.ccdc.cam.ac.uk/solutions/software/gold/",
    "arquivo": "softwares/software-57-gold.html",
    "recursos": [
      "Funções ChemPLP, ChemScore, GoldScore e ASP",
      "Docking covalente",
      "Docking de ensemble",
      "Flexibilidade de cadeias laterais",
      "Triagem virtual em ambiente HPC",
      "API Python e componente KNIME"
    ],
    "recursos_en": [
      "ChemPLP, ChemScore, GoldScore and ASP functions",
      "Covalent docking",
      "Ensemble docking",
      "Side-chain flexibility",
      "Virtual screening in an HPC environment",
      "Python API and KNIME component"
    ],
    "plataformas": [],
    "links": {
      "site": "https://www.ccdc.cam.ac.uk/solutions/software/gold/",
      "download": "https://www.ccdc.cam.ac.uk/support-and-resources/csdsdownloads/",
      "documentacao": null,
      "tutorial": null,
      "suporte": "https://support.ccdc.cam.ac.uk/support/home",
      "codigo": null,
      "publicacao": "https://doi.org/10.1002/prot.10465"
    }
  },
  {
    "id": 58,
    "name": "rDock",
    "area": "docking",
    "applicability": [
      "cli",
      "hpc"
    ],
    "price": "free",
    "description": "Plataforma open source de docking rápida para triagem virtual de alto rendimento.",
    "description_en": "Open source fast docking platform for high-throughput virtual screening.",
    "tags": [
      "Docking",
      "HTVS",
      "Open Source",
      "Ácidos Nucleicos"
    ],
    "license": "GNU LGPL v3",
    "website": "https://rdock.github.io/",
    "arquivo": "softwares/software-58-rdock.html",
    "recursos": [
      "Docking de proteínas e ácidos nucleicos",
      "Otimização para HTVS",
      "Preparação e pós-processamento incluídos",
      "Execução em cluster com escalonamento linear",
      "Scripts em Perl e Python"
    ],
    "recursos_en": [
      "Protein and nucleic acid docking",
      "Optimized for HTVS",
      "Preparation and post-processing included",
      "Cluster execution with linear scaling",
      "Perl and Python scripts"
    ],
    "plataformas": [
      "Linux"
    ],
    "links": {
      "site": "https://rdock.github.io/",
      "download": "https://github.com/CBDD/rDock",
      "documentacao": "https://rdock.github.io/documentation/",
      "tutorial": "https://rdock.github.io/getting-started/",
      "suporte": null,
      "codigo": "https://github.com/CBDD/rDock",
      "publicacao": null
    }
  },
  {
    "id": 59,
    "name": "AutoDock-GPU",
    "area": "docking",
    "applicability": [
      "cli",
      "hpc"
    ],
    "price": "free",
    "description": "Versão do AutoDock4 otimizada para GPUs, voltada a triagem virtual de alto rendimento.",
    "description_en": "GPU-optimized version of AutoDock4, intended for high-throughput virtual screening.",
    "tags": [
      "GPU",
      "AutoDock4",
      "CUDA",
      "HIP",
      "Triagem virtual"
    ],
    "license": "GPL-2.0",
    "website": "https://autodock.scripps.edu/",
    "arquivo": "softwares/software-59-autodock-gpu.html",
    "recursos": [
      "Docking AutoDock4 acelerado em GPU",
      "Busca local por gradiente (L-GAPA e AD4-SO)",
      "Suporte a CUDA e a HIP/ROCm",
      "Modo de triagem em lote para grandes bibliotecas",
      "Compatível com grades de potencial .map.grd"
    ],
    "recursos_en": [
      "GPU-accelerated AutoDock4 docking",
      "Gradient local search (L-GAPA and AD4-SO)",
      "Support for CUDA and for HIP/ROCm",
      "Batch screening mode for large libraries",
      "Compatible with .map.grd potential grids"
    ],
    "plataformas": [
      "Linux",
      "macOS"
    ],
    "links": {
      "site": "https://autodock.scripps.edu/",
      "download": "https://github.com/forlilab/AutoDock-GPU/releases",
      "documentacao": "https://github.com/ccsb-scripps/AutoDock-GPU/wiki/Guideline-for-users",
      "tutorial": "https://github.com/ccsb-scripps/AutoDock-GPU/wiki/Guideline-for-users",
      "suporte": "https://github.com/ccsb-scripps/AutoDock-GPU/issues",
      "codigo": "https://github.com/forlilab/AutoDock-GPU",
      "publicacao": "https://doi.org/10.1021/acs.jctc.0c01006"
    }
  },
  {
    "id": 60,
    "name": "Smina",
    "area": "docking",
    "applicability": [
      "cli"
    ],
    "price": "free",
    "description": "Fork do AutoDock Vina com função de pontuação ampliada e opções extras de docking.",
    "description_en": "Fork of AutoDock Vina with an expanded scoring function and extra docking options.",
    "tags": [
      "Vina",
      "Docking",
      "CLI",
      "Força de campo CHARMM",
      "Open Source"
    ],
    "license": "GPLv2",
    "website": "https://sourceforge.net/projects/smina/",
    "arquivo": "softwares/software-60-smina.html",
    "recursos": [
      "Interface compatível com o AutoDock Vina",
      "Função de pontuação estendida",
      "Energias de força de campo Amber e CHARMM",
      "Modo somente de pontuação (--score)",
      "Receptor flexível"
    ],
    "recursos_en": [
      "Interface compatible with AutoDock Vina",
      "Extended scoring function",
      "Amber and CHARMM force field energies",
      "Scoring-only mode (--score)",
      "Flexible receptor"
    ],
    "plataformas": [],
    "links": {
      "site": "https://sourceforge.net/projects/smina/",
      "download": "https://sourceforge.net/projects/smina/files/",
      "documentacao": null,
      "tutorial": null,
      "suporte": "https://sourceforge.net/p/smina/tickets/",
      "codigo": "https://sourceforge.net/p/smina/code/",
      "publicacao": null
    }
  },
  {
    "id": 61,
    "name": "GNINA",
    "area": "docking",
    "applicability": [
      "cli",
      "hpc"
    ],
    "price": "free",
    "description": "Suíte de docking com pontuação por redes neurais convolucionais, compatível com o Vina.",
    "description_en": "Docking suite with scoring by convolutional neural networks, compatible with Vina.",
    "tags": [
      "Deep Learning",
      "CNN",
      "Docking",
      "CUDA",
      "Open Source"
    ],
    "license": "Apache-2.0 (código) e GPL-2.0 (componentes derivados do AutoDock)",
    "license_en": "Apache-2.0 (code) and GPL-2.0 (components derived from AutoDock)",
    "website": "https://github.com/gnina/gnina",
    "arquivo": "softwares/software-61-gnina.html",
    "recursos": [
      "Pontuação por CNN 3D treinada em dados experimentais",
      "Busca e minimização compatíveis com o AutoDock Vina",
      "Aceleração por GPU via CUDA",
      "Geração de poses com modelo de difusão",
      "Saída em SDF/PDB com análise de interações"
    ],
    "recursos_en": [
      "Scoring by a 3D CNN trained on experimental data",
      "Search and minimization compatible with AutoDock Vina",
      "GPU acceleration via CUDA",
      "Pose generation with a diffusion model",
      "Output in SDF/PDB with interaction analysis"
    ],
    "plataformas": [],
    "links": {
      "site": "https://github.com/gnina/gnina",
      "download": "https://github.com/gnina/gnina/releases",
      "documentacao": null,
      "tutorial": null,
      "suporte": null,
      "codigo": "https://github.com/gnina/gnina",
      "publicacao": "https://doi.org/10.1186/s13321-025-00973-x"
    }
  },
  {
    "id": 62,
    "name": "AlphaFold",
    "area": "bioquimica",
    "applicability": [
      "cli",
      "hpc"
    ],
    "price": "free",
    "description": "Sistema de predição de estrutura proteica por aprendizado profundo desenvolvido pela DeepMind.",
    "description_en": "Deep learning protein structure prediction system developed by DeepMind.",
    "tags": [
      "Predição de estrutura",
      "Deep Learning",
      "Proteínas",
      "AlphaFold DB",
      "GPU"
    ],
    "license": "Código sob Apache-2.0; parâmetros do AlphaFold 2 sob CC BY 4.0; AlphaFold 3 sob termos próprios da Google DeepMind; servidor web apenas para uso não comercial",
    "license_en": "Code under Apache-2.0; AlphaFold 2 parameters under CC BY 4.0; AlphaFold 3 under Google DeepMind own terms; web server for non-commercial use only",
    "website": "https://deepmind.google/science/alphafold/",
    "arquivo": "softwares/software-62-alphafold.html",
    "recursos": [
      "Predição de estrutura a partir da sequência",
      "AlphaFold 2 com MSA e templates",
      "AlphaFold 3 para complexos, ligantes e íons",
      "Milhões de estruturas pré-computadas no AlphaFold DB",
      "Reimplementação aberta OpenFold"
    ],
    "recursos_en": [
      "Structure prediction from the sequence",
      "AlphaFold 2 with MSA and templates",
      "AlphaFold 3 for complexes, ligands and ions",
      "Millions of pre-computed structures in AlphaFold DB",
      "OpenFold open reimplementation"
    ],
    "plataformas": [
      "Linux"
    ],
    "links": {
      "site": "https://deepmind.google/science/alphafold/",
      "download": null,
      "documentacao": null,
      "tutorial": null,
      "suporte": null,
      "codigo": "https://github.com/google-deepmind/alphafold",
      "publicacao": "https://doi.org/10.1038/s41586-021-03819-2"
    }
  },
  {
    "id": 63,
    "name": "MODELLER",
    "area": "bioquimica",
    "applicability": [
      "desktop",
      "cli"
    ],
    "price": "academic",
    "description": "Programa clássico de modelagem por homologia por satisfação de restrições espaciais.",
    "description_en": "Classic homology modeling program based on satisfaction of spatial restraints.",
    "tags": [
      "Modelagem por homologia",
      "Restrições espaciais",
      "Loops",
      "Complexos",
      "Python"
    ],
    "license": "Gratuito para uso acadêmico; uso comercial mediante licença",
    "license_en": "Free for academic use; commercial use under a license",
    "website": "https://salilab.org/modeller/",
    "arquivo": "softwares/software-63-modeller.html",
    "recursos": [
      "Modelagem por homologia a partir de alinhamento sequência-estrutura",
      "Otimização por restrições espaciais",
      "Potenciais estatísticos de avaliação (DOPE)",
      "Modelagem de loops e refinamento local",
      "Construção de complexos e modelos simétricos",
      "Interface em Python para automação"
    ],
    "recursos_en": [
      "Homology modeling from sequence-structure alignment",
      "Optimization by spatial restraints",
      "Statistical potentials for assessment (DOPE)",
      "Loop modeling and local refinement",
      "Construction of complexes and symmetric models",
      "Python interface for automation"
    ],
    "plataformas": [],
    "links": {
      "site": "https://salilab.org/modeller/",
      "download": "https://salilab.org/modeller/download_installation.html",
      "documentacao": "https://salilab.org/modeller/documentation.html",
      "tutorial": "https://salilab.org/modeller/tutorial/",
      "suporte": null,
      "codigo": null,
      "publicacao": null
    }
  },
  {
    "id": 64,
    "name": "SWISS-MODEL",
    "area": "bioquimica",
    "applicability": [
      "web"
    ],
    "price": "free",
    "description": "Servidor web de modelagem por homologia mantido pelo SIB/Expasy, com banco de moldes.",
    "description_en": "Web server for homology modeling maintained by SIB/Expasy, with a template database.",
    "tags": [
      "Modelagem por homologia",
      "Servidor web",
      "Moldes",
      "SWISS-MODEL Repository"
    ],
    "license": "Gratuito (servidor mantido pelo SIB Swiss Institute of Bioinformatics)",
    "license_en": "Free (server maintained by the SIB Swiss Institute of Bioinformatics)",
    "website": "https://swissmodel.expasy.org/",
    "arquivo": "softwares/software-64-swiss-model.html",
    "recursos": [
      "Modelagem por homologia pelo navegador",
      "Busca automática de moldes estruturais",
      "Alinhamento interativo editável",
      "Estimativas de qualidade do modelo",
      "SWISS-MODEL Repository com modelos publicados"
    ],
    "recursos_en": [
      "Homology modeling in the browser",
      "Automatic search of structural templates",
      "Editable interactive alignment",
      "Model quality estimates",
      "SWISS-MODEL Repository with published models"
    ],
    "plataformas": [
      "Web"
    ],
    "links": {
      "site": "https://swissmodel.expasy.org/",
      "download": null,
      "documentacao": "https://swissmodel.expasy.org/docs/help",
      "tutorial": null,
      "suporte": null,
      "codigo": null,
      "publicacao": "https://doi.org/10.1093/nar/gky427"
    }
  },
  {
    "id": 65,
    "name": "ESMFold",
    "area": "bioquimica",
    "applicability": [
      "python",
      "cli"
    ],
    "price": "free",
    "description": "Predição de estrutura proteica por modelo de linguagem de proteínas (ESM-2), sem alinhamento.",
    "description_en": "Protein structure prediction using a protein language model (ESM-2), without alignment.",
    "tags": [
      "Modelo de linguagem",
      "Predição de estrutura",
      "Deep Learning",
      "GPU"
    ],
    "license": "MIT (código e pesos abertos)",
    "license_en": "MIT (open code and weights)",
    "website": "https://github.com/facebookresearch/esm",
    "arquivo": "softwares/software-65-esmfold.html",
    "recursos": [
      "Predição de estrutura apenas com a sequência",
      "Modelos de linguagem ESM-2 e ESM-1b",
      "ESM Atlas com estruturas de sequências de metagenomas",
      "Inferência acelerada em GPU",
      "Biblioteca Python com pesos abertos"
    ],
    "recursos_en": [
      "Structure prediction from the sequence alone",
      "ESM-2 and ESM-1b language models",
      "ESM Atlas with structures of metagenome sequences",
      "GPU-accelerated inference",
      "Python library with open weights"
    ],
    "plataformas": [],
    "links": {
      "site": "https://github.com/facebookresearch/esm",
      "download": null,
      "documentacao": null,
      "tutorial": null,
      "suporte": null,
      "codigo": "https://github.com/facebookresearch/esm",
      "publicacao": "https://doi.org/10.1126/science.ade2574"
    }
  },
  {
    "id": 66,
    "name": "FreeSASA",
    "area": "bioquimica",
    "applicability": [
      "cli",
      "python"
    ],
    "price": "free",
    "description": "Biblioteca em C e utilitário de linha de comando para áreas acessíveis a solvente.",
    "description_en": "C library and command-line utility for solvent-accessible areas.",
    "tags": [
      "SASA",
      "Biofísica",
      "C",
      "Python",
      "Trajetórias"
    ],
    "license": "MIT",
    "website": "https://freesasa.github.io/",
    "arquivo": "softwares/software-66-freesasa.html",
    "recursos": [
      "Métodos Lee-Richards e Shrake-Rupley",
      "Cálculo por grade e por pontos de sonda",
      "Uso como linha de comando e como módulo Python",
      "Séries temporais a partir de trajetórias",
      "SASA por resíduo, grupo e cadeia"
    ],
    "recursos_en": [
      "Lee-Richards and Shrake-Rupley methods",
      "Calculation by grid and by probe points",
      "Use as a command line and as a Python module",
      "Time series from trajectories",
      "SASA per residue, group and chain"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://freesasa.github.io/",
      "download": null,
      "documentacao": null,
      "tutorial": null,
      "suporte": null,
      "codigo": null,
      "publicacao": "https://doi.org/10.12688/f1000research.7931.1"
    }
  },
  {
    "id": 67,
    "name": "PLIP",
    "area": "bioquimica",
    "applicability": [
      "web",
      "cli",
      "python"
    ],
    "price": "free",
    "description": "Detector automático de interações não covalentes em complexos proteína-ligante.",
    "description_en": "Automatic detector of non-covalent interactions in protein-ligand complexes.",
    "tags": [
      "Interações moleculares",
      "Ponte de hidrogênio",
      "Análise de docking",
      "Python"
    ],
    "license": "GPL-2.0",
    "website": "https://plip-tool.biotec.tu-dresden.de/plip-web/plip/index",
    "arquivo": "softwares/software-67-plip.html",
    "recursos": [
      "Detecção de pontes de hidrogênio e interações hidrofóbicas",
      "Empilhamento aromático e cátion-π/ânion-π",
      "Pontes salinas, água de ponte e contato com metais",
      "Servidor web, pacote Python e linha de comando",
      "Saída estruturada para análise em lote"
    ],
    "recursos_en": [
      "Detection of hydrogen bonds and hydrophobic interactions",
      "Aromatic stacking and cation-pi/anion-pi",
      "Salt bridges, bridging water and metal contacts",
      "Web server, Python package and command line",
      "Structured output for batch analysis"
    ],
    "plataformas": [],
    "links": {
      "site": "https://plip-tool.biotec.tu-dresden.de/plip-web/plip/index",
      "download": "https://pypi.org/project/plip/",
      "documentacao": null,
      "tutorial": null,
      "suporte": null,
      "codigo": "https://github.com/pharmai/plip",
      "publicacao": "https://doi.org/10.1093/nar/gkab294"
    }
  },
  {
    "id": 68,
    "name": "Biopython",
    "area": "bioquimica",
    "applicability": [
      "python"
    ],
    "price": "free",
    "description": "Conjunto de módulos Python para biologia computacional: sequências, estruturas e bancos de dados.",
    "description_en": "Set of Python modules for computational biology: sequences, structures and databases.",
    "tags": [
      "Python",
      "Genômica",
      "PDB",
      "Alinhamento",
      "Bioinformática"
    ],
    "license": "Biopython License Agreement (livre, compatível com BSD-3 para parte dos módulos)",
    "license_en": "Biopython License Agreement (free, BSD-3 compatible for part of the modules)",
    "website": "https://biopython.org/",
    "arquivo": "softwares/software-68-biopython.html",
    "recursos": [
      "Objetos de sequência e alinhamento",
      "Parser de PDB, mmCIF, FASTA e GenBank",
      "Filogenia e árvores",
      "Acesso a UniProt, NCBI e outros bancos",
      "Ferramentas de estrutura para preparação de sistemas"
    ],
    "recursos_en": [
      "Sequence and alignment objects",
      "Parser for PDB, mmCIF, FASTA and GenBank",
      "Phylogenetics and trees",
      "Access to UniProt, NCBI and other databases",
      "Structure tools for system preparation"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://biopython.org/",
      "download": null,
      "documentacao": "https://biopython.org/wiki/Documentation",
      "tutorial": null,
      "suporte": null,
      "codigo": "https://github.com/biopython/biopython",
      "publicacao": "https://doi.org/10.1093/bioinformatics/btp163"
    }
  },
  {
    "id": 69,
    "name": "Ketcher",
    "area": "quimioinformatica",
    "applicability": [
      "web"
    ],
    "price": "free",
    "description": "Editor de estruturas químicas em JavaScript para embutir em páginas e aplicações web.",
    "description_en": "JavaScript chemical structure editor to embed in web pages and applications.",
    "tags": [
      "Editor 2D",
      "SMILES",
      "JavaScript",
      "Web",
      "Open Source"
    ],
    "license": "Apache-2.0",
    "website": "https://lifescience.opensource.epam.com/ketcher/index.html",
    "arquivo": "softwares/software-69-ketcher.html",
    "recursos": [
      "Desenho de estruturas 2D no navegador",
      "Componentes React e Angular embutíveis",
      "Visualização 3D da estrutura desenhada",
      "R-grupos, mer e polímeros",
      "Conversão de formatos de intercâmbio"
    ],
    "recursos_en": [
      "2D structure drawing in the browser",
      "Embeddable React and Angular components",
      "3D visualization of the drawn structure",
      "R-groups, mer and polymers",
      "Conversion of exchange formats"
    ],
    "plataformas": [
      "Web"
    ],
    "links": {
      "site": "https://lifescience.opensource.epam.com/ketcher/index.html",
      "download": null,
      "documentacao": null,
      "tutorial": null,
      "suporte": null,
      "codigo": "https://github.com/epam/ketcher",
      "publicacao": null
    }
  },
  {
    "id": 70,
    "name": "DeepChem",
    "area": "quimioinformatica",
    "applicability": [
      "python"
    ],
    "price": "free",
    "description": "Biblioteca Python de aprendizado de máquina para moléculas, materiais e biologia.",
    "description_en": "Python machine learning library for molecules, materials and biology.",
    "tags": [
      "Machine Learning",
      "QSAR",
      "Grafos moleculares",
      "Python",
      "Featurizers"
    ],
    "license": "MIT",
    "website": "https://deepchem.io/",
    "arquivo": "softwares/software-70-deepchem.html",
    "recursos": [
      "Descritores e fingerprints moleculares",
      "Featurizers 2D, 3D e de grafo",
      "Modelos lineares, florestas e redes neurais",
      "Redes de grafo (GCN, MPNN) e transformers",
      "Datasets de referência e scripts de exemplo"
    ],
    "recursos_en": [
      "Molecular descriptors and fingerprints",
      "2D, 3D and graph featurizers",
      "Linear models, forests and neural networks",
      "Graph networks (GCN, MPNN) and transformers",
      "Reference datasets and example scripts"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://deepchem.io/",
      "download": null,
      "documentacao": "https://deepchem.readthedocs.io/en/latest/",
      "tutorial": "https://deepchem.github.io/tutorials/",
      "suporte": null,
      "codigo": "https://github.com/deepchem/deepchem",
      "publicacao": null
    }
  },
  {
    "id": 71,
    "name": "CDK (Chemistry Development Kit)",
    "area": "quimioinformatica",
    "applicability": [
      "cli"
    ],
    "price": "free",
    "description": "Biblioteca Java para leitura, manipulação, descrição e desenho de moléculas.",
    "description_en": "Java library to read, manipulate, describe and draw molecules.",
    "tags": [
      "Java",
      "SMILES",
      "Descritores",
      "Subestrutura",
      "RSS"
    ],
    "license": "LGPL-2.1-or-later",
    "website": "https://cdk.github.io/",
    "arquivo": "softwares/software-71-cdk-chemistry-development-kit.html",
    "recursos": [
      "Leitura e escrita de formatos moleculares",
      "Atribuição de tipos de átomo e aromatividade",
      "Descritores moleculares e fingerprints",
      "Busca por subestrutura com SMARTS",
      "Renderização e layout 2D",
      "Utilitários de linha de comando"
    ],
    "recursos_en": [
      "Reading and writing of molecular formats",
      "Assignment of atom types and aromaticity",
      "Molecular descriptors and fingerprints",
      "Substructure search with SMARTS",
      "2D rendering and layout",
      "Command-line utilities"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://cdk.github.io/",
      "download": "https://github.com/cdk/cdk/releases",
      "documentacao": "https://cdk.github.io/cdk/latest/docs/api/index.html",
      "tutorial": null,
      "suporte": null,
      "codigo": "https://github.com/cdk/cdk",
      "publicacao": "https://doi.org/10.1186/s13321-017-0220-4"
    }
  },
  {
    "id": 72,
    "name": "Jmol / JSmol",
    "area": "visualizacao",
    "applicability": [
      "desktop",
      "web"
    ],
    "price": "free",
    "description": "Visualizador molecular de código aberto, em Java (Jmol) e em JavaScript (JSmol).",
    "description_en": "Open source molecular viewer, in Java (Jmol) and in JavaScript (JSmol).",
    "tags": [
      "Visualização",
      "Java",
      "JavaScript",
      "Embedding",
      "PDB"
    ],
    "license": "LGPL",
    "website": "https://jmol.sourceforge.net/",
    "arquivo": "softwares/software-72-jmol-jsmol.html",
    "recursos": [
      "Modos de exibição 3D para moléculas e proteínas",
      "Superfícies de van der Waals, solvente e potencial eletrostático",
      "Linguagem de script para animação e automação",
      "JSmol em HTML5 para embutir na web",
      "Leitura de PDB, CIF, mol e muitos outros formatos"
    ],
    "recursos_en": [
      "3D display modes for molecules and proteins",
      "van der Waals, solvent and electrostatic potential surfaces",
      "Scripting language for animation and automation",
      "JSmol in HTML5 to embed on the web",
      "Reading of PDB, CIF, mol and many other formats"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://jmol.sourceforge.net/",
      "download": "https://sourceforge.net/projects/jmol/files/",
      "documentacao": "https://chemapps.stolaf.edu/jmol/docs/",
      "tutorial": null,
      "suporte": "https://wiki.jmol.org/",
      "codigo": null,
      "publicacao": null
    }
  },
  {
    "id": 73,
    "name": "3Dmol.js",
    "area": "visualizacao",
    "applicability": [
      "web"
    ],
    "price": "free",
    "description": "Biblioteca JavaScript de visualização molecular acelerada por WebGL, para páginas web.",
    "description_en": "JavaScript library for WebGL-accelerated molecular visualization, for web pages.",
    "tags": [
      "WebGL",
      "JavaScript",
      "Visualização",
      "Embedding",
      "Trajetórias"
    ],
    "license": "BSD-3-Clause",
    "website": "https://3dmol.csb.pitt.edu/",
    "arquivo": "softwares/software-73-3dmol-js.html",
    "recursos": [
      "Renderização WebGL sem plug-ins",
      "Estilos, cores por cadeia/resíduo e superfícies",
      "Suporte a trajetórias e animação",
      "API JavaScript com seleções e eventos",
      "Documentação com exemplos embutíveis"
    ],
    "recursos_en": [
      "WebGL rendering without plug-ins",
      "Styles, colors by chain/residue and surfaces",
      "Support for trajectories and animation",
      "JavaScript API with selections and events",
      "Documentation with embeddable examples"
    ],
    "plataformas": [
      "Web"
    ],
    "links": {
      "site": "https://3dmol.csb.pitt.edu/",
      "download": null,
      "documentacao": "https://3dmol.csb.pitt.edu/doc/",
      "tutorial": "https://3dmol.csb.pitt.edu/doc/tutorial-embeddable.html",
      "suporte": null,
      "codigo": "https://github.com/3dmol/3Dmol.js",
      "publicacao": null
    }
  },
  {
    "id": 74,
    "name": "NGLview",
    "area": "visualizacao",
    "applicability": [
      "web",
      "python"
    ],
    "price": "free",
    "description": "Widget interativo de visualização molecular para notebooks Jupyter, baseado na engine NGL.",
    "description_en": "Interactive molecular visualization widget for Jupyter notebooks, based on the NGL engine.",
    "tags": [
      "Jupyter",
      "Widget",
      "WebGL",
      "Python",
      "Visualização"
    ],
    "license": "MIT",
    "website": "https://github.com/nglviewer/nglview",
    "arquivo": "softwares/software-74-nglview.html",
    "recursos": [
      "Widget de visualização para Jupyter e JupyterLab",
      "Carregamento de trajetórias de dinâmica molecular",
      "Representações, estilos e seleções interativas",
      "Integração com Biopython e ferramentas de análise",
      "Instalação por pip e conda"
    ],
    "recursos_en": [
      "Visualization widget for Jupyter and JupyterLab",
      "Loading of molecular dynamics trajectories",
      "Interactive representations, styles and selections",
      "Integration with Biopython and analysis tools",
      "Installation via pip and conda"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://github.com/nglviewer/nglview",
      "download": "https://pypi.org/project/nglview/",
      "documentacao": null,
      "tutorial": null,
      "suporte": null,
      "codigo": "https://github.com/nglviewer/nglview",
      "publicacao": null
    }
  },
  {
    "id": 75,
    "name": "OVITO",
    "area": "visualizacao",
    "applicability": [
      "desktop",
      "python"
    ],
    "price": "freemium",
    "description": "Programa de visualização e análise de dados de simulações atomísticas.",
    "description_en": "Program to visualize and analyze data from atomistic simulations.",
    "tags": [
      "Dinâmica Molecular",
      "Análise",
      "OpenGL",
      "Python",
      "Renderização"
    ],
    "license": "OVITO Basic gratuito; OVITO Pro comercial (licença por assinatura)",
    "license_en": "OVITO Basic free; OVITO Pro commercial (subscription license)",
    "website": "https://www.ovito.org/",
    "arquivo": "softwares/software-75-ovito.html",
    "recursos": [
      "Modificadores de análise e pipeline de dados",
      "Identificação de estrutura local e defeitos",
      "Seleção e coloração por propriedade atômica",
      "Animação e render de alta qualidade",
      "API Python e versão sem interface gráfica"
    ],
    "recursos_en": [
      "Analysis modifiers and data pipeline",
      "Local structure and defect identification",
      "Selection and coloring by atomic property",
      "High-quality animation and rendering",
      "Python API and version without a graphical interface"
    ],
    "plataformas": [
      "Linux",
      "macOS",
      "Windows"
    ],
    "links": {
      "site": "https://www.ovito.org/",
      "download": "https://www.ovito.org/download/",
      "documentacao": "https://www.ovito.org/docs/current/",
      "tutorial": null,
      "suporte": "https://matsci.org/c/ovito/",
      "codigo": null,
      "publicacao": "https://doi.org/10.1088/0965-0393/18/1/015012"
    }
  },
  {
    "id": 76,
    "name": "PubChem",
    "area": "bases-dados",
    "applicability": [
      "web"
    ],
    "price": "free",
    "description": "Repositório público do NIH com compostos, substâncias, bioensaios e propriedades calculadas.",
    "description_en": "Public NIH repository with compounds, substances, bioassays and calculated properties.",
    "tags": [
      "Banco de dados",
      "Bioensayo",
      "SMILES",
      "API",
      "NCBI"
    ],
    "license": "Conteúdo do domínio público (governo dos EUA); uso sujeito às políticas do NCBI",
    "license_en": "Public domain content (US government); use subject to NCBI policies",
    "website": "https://pubchem.ncbi.nlm.nih.gov/",
    "arquivo": "softwares/software-76-pubchem.html",
    "recursos": [
      "Compostos (CID) e substâncias (SID) com propriedades",
      "Registros de bioensaios com dados dose-resposta",
      "APIs PUG REST e PUG View",
      "Download em massa de arquivos SDF/CSV",
      "Fusão de dados de literatura e patentes"
    ],
    "recursos_en": [
      "Compounds (CID) and substances (SID) with properties",
      "Bioassay records with dose-response data",
      "PUG REST and PUG View APIs",
      "Bulk download of SDF/CSV files",
      "Merging of literature and patent data"
    ],
    "plataformas": [
      "Web"
    ],
    "links": {
      "site": "https://pubchem.ncbi.nlm.nih.gov/",
      "download": null,
      "documentacao": null,
      "tutorial": null,
      "suporte": null,
      "codigo": null,
      "publicacao": "https://doi.org/10.1093/nar/gkae1059"
    }
  },
  {
    "id": 77,
    "name": "ChEMBL",
    "area": "bases-dados",
    "applicability": [
      "web"
    ],
    "price": "free",
    "description": "Banco curado de atividades bioquímicas de fármacos e moléculas bioativas, mantido pelo EMBL-EBI.",
    "description_en": "Curated database of biochemical activities of drugs and bioactive molecules, maintained by EMBL-EBI.",
    "tags": [
      "Banco de dados",
      "SAR",
      "Atividade",
      "Alvos",
      "QSAR"
    ],
    "license": "CC BY-SA 3.0",
    "website": "https://www.ebi.ac.uk/chembl/",
    "arquivo": "softwares/software-77-chembl.html",
    "recursos": [
      "Medidas de atividade curadas ligadas a alvos",
      "Busca por estrutura, similaridade e alvo",
      "API REST e ferramentas web",
      "Downloads completos em SDF/CSV por versão",
      "Dados de ADMET e ensaios funcionais"
    ],
    "recursos_en": [
      "Curated activity measurements linked to targets",
      "Search by structure, similarity and target",
      "REST API and web tools",
      "Full downloads in SDF/CSV by version",
      "ADMET and functional assay data"
    ],
    "plataformas": [
      "Web"
    ],
    "links": {
      "site": "https://www.ebi.ac.uk/chembl/",
      "download": null,
      "documentacao": "https://chembl.gitbook.io/chembl-interface-documentation/frequently-asked-questions/general-questions",
      "tutorial": null,
      "suporte": null,
      "codigo": null,
      "publicacao": "https://doi.org/10.1093/nar/gkad1004"
    }
  },
  {
    "id": 78,
    "name": "ZINC20",
    "area": "bases-dados",
    "applicability": [
      "web"
    ],
    "price": "free",
    "description": "Biblioteca ultragrande de compostos prontos para docking e triagem virtual.",
    "description_en": "Ultralarge library of compounds ready for docking and virtual screening.",
    "tags": [
      "Banco de dados",
      "Docking",
      "Triagem virtual",
      "Compra",
      "3D"
    ],
    "license": "Gratuito para acesso e uso",
    "license_en": "Free to access and use",
    "website": "https://zinc20.docking.org/",
    "arquivo": "softwares/software-78-zinc20.html",
    "recursos": [
      "Bibliotecas de compostos disponíveis para compra",
      "Conformeros 3D preparados para docking",
      "Busca por subestrutura e similaridade",
      "Filtros de propriedade e de reagrupamento",
      "Download em lote por transação de compra"
    ],
    "recursos_en": [
      "Libraries of compounds available for purchase",
      "3D conformers prepared for docking",
      "Search by substructure and similarity",
      "Property and regrouping filters",
      "Batch download per purchase transaction"
    ],
    "plataformas": [
      "Web"
    ],
    "links": {
      "site": "https://zinc20.docking.org/",
      "download": null,
      "documentacao": null,
      "tutorial": null,
      "suporte": null,
      "codigo": null,
      "publicacao": "https://doi.org/10.1021/acs.jcim.0c00675"
    }
  },
  {
    "id": 79,
    "name": "RCSB Protein Data Bank",
    "area": "bases-dados",
    "applicability": [
      "web"
    ],
    "price": "free",
    "description": "Repositório internacional de estruturas 3D de biomoléculas determinadas experimentalmente.",
    "description_en": "International repository of experimentally determined 3D structures of biomolecules.",
    "tags": [
      "Banco de dados",
      "PDB",
      "Cristalografia",
      "RMN",
      "Criomicroscopia"
    ],
    "license": "Dados em domínio público/CC0; software sob licenças abertas (MIT/Apache-2.0)",
    "license_en": "Data in the public domain/CC0; software under open licenses (MIT/Apache-2.0)",
    "website": "https://www.rcsb.org/",
    "arquivo": "softwares/software-79-rcsb-protein-data-bank.html",
    "recursos": [
      "Busca por sequência, estrutura, ligante e metadados",
      "Arquivos em mmCIF, PDB e formatos derivados",
      "Anotação de sítios, ligações e domínios",
      "Ferramentas de superposição e comparação",
      "PDB-101 com material de ensino"
    ],
    "recursos_en": [
      "Search by sequence, structure, ligand and metadata",
      "Files in mmCIF, PDB and derived formats",
      "Annotation of sites, bindings and domains",
      "Superposition and comparison tools",
      "PDB-101 with teaching material"
    ],
    "plataformas": [
      "Web"
    ],
    "links": {
      "site": "https://www.rcsb.org/",
      "download": null,
      "documentacao": "https://www.rcsb.org/pages/policies",
      "tutorial": "https://pdb101.rcsb.org/",
      "suporte": null,
      "codigo": null,
      "publicacao": "https://doi.org/10.1093/nar/28.1.235"
    }
  },
  {
    "id": 80,
    "name": "Materials Project",
    "area": "bases-dados",
    "applicability": [
      "web",
      "python"
    ],
    "price": "free",
    "description": "Banco aberto de propriedades de materiais calculadas por DFT, com API em Python.",
    "description_en": "Open database of material properties calculated by DFT, with a Python API.",
    "tags": [
      "Banco de dados",
      "DFT",
      "Materiais",
      "API",
      "pymatgen"
    ],
    "license": "CC BY 4.0 (dados)",
    "license_en": "CC BY 4.0 (data)",
    "website": "https://materialsproject.org/",
    "arquivo": "softwares/software-80-materials-project.html",
    "recursos": [
      "Propriedades estruturais e eletrônicas por DFT",
      "Estabilidade termodinâmica e convex hull",
      "Propriedades elásticas, dielétricas e de superfície",
      "API e pacote Python mp-api",
      "Integração com pymatgen para análise"
    ],
    "recursos_en": [
      "Structural and electronic properties by DFT",
      "Thermodynamic stability and convex hull",
      "Elastic, dielectric and surface properties",
      "API and mp-api Python package",
      "Integration with pymatgen for analysis"
    ],
    "plataformas": [
      "Web"
    ],
    "links": {
      "site": "https://materialsproject.org/",
      "download": null,
      "documentacao": "https://docs.materialsproject.org/frequently-asked-questions",
      "tutorial": null,
      "suporte": null,
      "codigo": null,
      "publicacao": "https://doi.org/10.1063/1.4812323"
    }
  },
  {
    "id": 81,
    "name": "NOMAD",
    "area": "bases-dados",
    "applicability": [
      "web"
    ],
    "price": "free",
    "description": "Repositório FAIR de dados de simulações em ciência dos materiais e química.",
    "description_en": "FAIR repository of simulation data in materials science and chemistry.",
    "tags": [
      "Banco de dados",
      "FAIR",
      "DFT",
      "Metadados",
      "Parse"
    ],
    "license": "Plataforma open source; dados sob a licença escolhida pelo autor",
    "license_en": "Open source platform; data under the license chosen by the author",
    "website": "https://nomad-lab.eu/",
    "arquivo": "softwares/software-81-nomad.html",
    "recursos": [
      "Parse automático de arquivos de saída de muitos códigos",
      "Metadados padronizados e buscáveis",
      "Publicação com DOI e licenças do autor",
      "API e ferramentas de análise online",
      "Filtros por método, funcional e material"
    ],
    "recursos_en": [
      "Automatic parsing of output files from many codes",
      "Standardized and searchable metadata",
      "Publication with a DOI and the author's licenses",
      "API and online analysis tools",
      "Filters by method, functional and material"
    ],
    "plataformas": [
      "Web"
    ],
    "links": {
      "site": "https://nomad-lab.eu/",
      "download": null,
      "documentacao": null,
      "tutorial": null,
      "suporte": null,
      "codigo": null,
      "publicacao": "https://doi.org/10.21105/joss.05388"
    }
  },
  {
    "id": 82,
    "name": "Crystallography Open Database",
    "area": "bases-dados",
    "applicability": [
      "web"
    ],
    "price": "free",
    "description": "Coletivo aberto de estruturas cristalográficas moleculares e inorgânicas em domínio público.",
    "description_en": "Open collection of molecular and inorganic crystallographic structures in the public domain.",
    "tags": [
      "Banco de dados",
      "Cristalografia",
      "CIF",
      "Domínio público",
      "Pó"
    ],
    "license": "CC0 (domínio público)",
    "license_en": "CC0 (public domain)",
    "website": "https://www.crystallography.net/cod/",
    "arquivo": "softwares/software-82-crystallography-open-database.html",
    "recursos": [
      "Arquivos CIF completos e reutilizáveis",
      "Busca por fórmula, célula e subestrutura",
      "Download do conjunto inteiro",
      "Dados derivados de difração de raios X e nêutrons",
      "Licença CC0, sem restrição de reuso"
    ],
    "recursos_en": [
      "Complete and reusable CIF files",
      "Search by formula, cell and substructure",
      "Download of the entire set",
      "Data derived from X-ray and neutron diffraction",
      "CC0 license, with no reuse restriction"
    ],
    "plataformas": [
      "Web"
    ],
    "links": {
      "site": "https://www.crystallography.net/cod/",
      "download": "https://wiki.crystallography.net/howtoobtaincod/",
      "documentacao": "https://wiki.crystallography.net/howtoquerycod/",
      "tutorial": null,
      "suporte": null,
      "codigo": null,
      "publicacao": "https://doi.org/10.1093/nar/gkr900"
    }
  },
  {
    "id": 83,
    "name": "Cambridge Structural Database",
    "area": "bases-dados",
    "applicability": [
      "web"
    ],
    "price": "academic",
    "description": "Base paga da CCDC com estruturas de moléculas orgânicas e organometálicas, e software de análise.",
    "description_en": "Paid CCDC database with structures of organic and organometallic molecules, and analysis software.",
    "tags": [
      "Banco de dados",
      "Cristalografia",
      "CCDC",
      "Conformação",
      "Análise de empirismo"
    ],
    "license": "Comercial; licenças institucionais e acadêmicas pela CCDC",
    "license_en": "Commercial; institutional and academic licenses through CCDC",
    "website": "https://www.ccdc.cam.ac.uk/",
    "arquivo": "softwares/software-83-cambridge-structural-database.html",
    "recursos": [
      "Estruturas curadas de moléculas orgânicas e organometálicas",
      "Busca por subestrutura e por padrão de ligação de hidrogênio",
      "Análise conformacional e de empacotamento",
      "Dados de referência para parametrização e validação",
      "Pacote de software associado à consulta"
    ],
    "recursos_en": [
      "Curated structures of organic and organometallic molecules",
      "Search by substructure and by hydrogen bond pattern",
      "Conformational and packing analysis",
      "Reference data for parameterization and validation",
      "Software package associated with the query"
    ],
    "plataformas": [
      "Web"
    ],
    "links": {
      "site": "https://www.ccdc.cam.ac.uk/",
      "download": null,
      "documentacao": null,
      "tutorial": null,
      "suporte": null,
      "codigo": null,
      "publicacao": null
    }
  },
  {
    "id": 84,
    "name": "BindingDB",
    "area": "bases-dados",
    "applicability": [
      "web"
    ],
    "price": "free",
    "description": "Base de dados de afinidades de ligação proteína-ligante medida experimentalmente.",
    "description_en": "Database of experimentally measured protein-ligand binding affinities.",
    "tags": [
      "Banco de dados",
      "Ki",
      "IC50",
      "SAR",
      "Docking"
    ],
    "license": "CC BY 3.0 (registros derivados de outras fontes seguem a licença original, como CC BY-SA do ChEMBL)",
    "license_en": "CC BY 3.0 (records derived from other sources keep the original license, such as ChEMBL CC BY-SA)",
    "website": "https://www.bindingdb.org/",
    "arquivo": "softwares/software-84-bindingdb.html",
    "recursos": [
      "Medidas de afinidade Ki, IC50 e Kd anotadas",
      "Busca por composto, alvo e faixa de atividade",
      "Download de subconjuntos em planilha",
      "Referência para calibração de pontuação de docking",
      "Curadoria a partir de literatura e depósitos"
    ],
    "recursos_en": [
      "Annotated Ki, IC50 and Kd affinity measurements",
      "Search by compound, target and activity range",
      "Download of subsets in a spreadsheet",
      "Reference for docking scoring calibration",
      "Curation from the literature and deposits"
    ],
    "plataformas": [
      "Web"
    ],
    "links": {
      "site": "https://www.bindingdb.org/",
      "download": null,
      "documentacao": "https://www.bindingdb.org/rwd/bind/info.jsp",
      "tutorial": null,
      "suporte": null,
      "codigo": null,
      "publicacao": "https://doi.org/10.1093/nar/gkae1075"
    }
  },
  {
    "id": 85,
    "name": "DrugBank",
    "area": "bases-dados",
    "applicability": [
      "web"
    ],
    "price": "academic",
    "description": "Recurso integrado de fármacos, seus alvos e dados químicos e farmacológicos.",
    "description_en": "Integrated resource on drugs, their targets and chemical and pharmacological data.",
    "tags": [
      "Banco de dados",
      "Fármacos",
      "Alvos",
      "Farmacologia",
      "Interações"
    ],
    "license": "Gratuito para uso acadêmico; licença comercial para redistribuição e uso empresarial",
    "license_en": "Free for academic use; commercial license for redistribution and business use",
    "website": "https://go.drugbank.com/",
    "arquivo": "softwares/software-85-drugbank.html",
    "recursos": [
      "Fichas de fármacos aprovados e experimentais",
      "Anotação de alvos, enzimas e transportadores",
      "Dados de interações e farmacocinética",
      "Estruturas químicas e identificadores normalizados",
      "Busca integrada e conteúdo para mineração"
    ],
    "recursos_en": [
      "Entries for approved and experimental drugs",
      "Annotation of targets, enzymes and transporters",
      "Interaction and pharmacokinetics data",
      "Chemical structures and normalized identifiers",
      "Integrated search and content for mining"
    ],
    "plataformas": [
      "Web"
    ],
    "links": {
      "site": "https://go.drugbank.com/",
      "download": null,
      "documentacao": null,
      "tutorial": null,
      "suporte": null,
      "codigo": null,
      "publicacao": null
    }
  }
];
