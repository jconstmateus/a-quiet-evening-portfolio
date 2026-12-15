// FILHOS DA PRATELEIRA E DO TAMPO DA SECRETARIA
// Objetos ligados a projetos do portefolio
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// =========================================================================
// 1) DEFINICAO CONSTANTES MODIFICAVEIS

// PORQUINHO (posicao medida a partir do centro da tabua) .................................
const PIGGY_FICHEIRO = 'assets/models/piggy.glb';
const PIGGY_ESCALA = 0.35;
const PIGGY_POS = new THREE.Vector3(0.4, 0.2, 0);        
const PIGGY_ROTACAO_GRAUS = -70.0;
// INFO DA ABA: texto entre crases ` ` pode ter varias linhas (a aba mostra as mudancas de linha)
const PIGGY_INFO = {
  titulo: 'EuroLens',
  texto: `<img src="assets/projects/eurolens.png" alt="EuroLens">
ECB exchange-rate data pipeline
Personal project · November 2026 – present (in progress)

EuroLens collects the full history of euro reference exchange rates published by the European Central Bank since 1999 and loads it into a PostgreSQL database for analysis. A C# importer downloads the official ECB file, cleans it and reshapes it into one row per date and currency: over 220,000 records across 41 currencies. Each run adds only the new dates, so running it again never creates duplicates.

<b>Next steps</b>
A scheduled daily run, SQL analysis (volatility, anomaly detection), a REST API and charts.

<b>My role</b>
Solo project: data modelling, importer development, database setup and documentation.

<b>Technologies</b>
C# / .NET · PostgreSQL 17 · Docker · Npgsql · Git / GitHub

<a href="https://github.com/jconstmateus/EuroLens" target="_blank">GitHub →</a>`,
};

// NA MESA: posicoes medidas a partir do centro do tampo 
// SUSHI (a esquerda, a frente) .................................
const SUSHI_FICHEIRO = 'assets/models/sushi.glb';
const SUSHI_ESCALA = 0.55;                                   
const SUSHI_POS = new THREE.Vector3(-1.0, 0.085, 0.35);     
const SUSHI_ROTACAO_GRAUS = 230.0;                             
const SUSHI_INFO = {
  titulo: 'SushiLab',
  texto: `<img src="assets/projects/sushilab.png" alt="SushiLab">
Sushi ordering web app
Object-Oriented Programming (UC 21093) · BSc in Computer Engineering, Universidade Aberta · Individual academic project, 2025/26

A web ordering app for a fictional sushi restaurant, where customers build custom sushi, pick set recipes and poke bowls, save favourites and download a receipt at checkout. Business rules and stock are validated in real time, and the menu is loaded from a JSON file.

<b>My role</b>
Solo project, built end to end by me: class architecture, business rules, stock management, logging system and Streamlit interface.

<b>Technologies</b>
Python · Streamlit · JSON
OOP concepts: abstract base classes, multiple inheritance and MRO, mixins, duck typing, composition and the clone pattern.

<a href="https://github.com/jconstmateus/SushiLab" target="_blank">GitHub →</a> <a href="https://sushilab.streamlit.app" target="_blank">Live version →</a>`,
};

// TOALHA (centrada no sushi) .................................
const TOALHA_COR = 0xb3262e;                                
const TOALHA_RAIO = 0.28;
const TOALHA_ESPESSURA = 0.005;
const TOPO_TAMPO = 0.04;                                    

// XADREZ (a esquerda) .................................
const XADREZ_FICHEIRO = 'assets/models/chess.glb';
const XADREZ_ESCALA = 0.4;                                 
const XADREZ_POS = new THREE.Vector3(1.2, 0.15, 0.30);    
const XADREZ_ROTACAO_GRAUS = -60.0;
const XADREZ_INFO = {
  titulo: 'Chess-Drone AI',
  texto: `Search and adversarial game agents
Course project · Introduction to Artificial Intelligence (21071), Universidade Aberta · 2026

A chess-inspired 8×8 puzzle about autonomous maritime drones: attacking pieces are drones, black pawns are targets, and a piece can only move to capture. In the first version, an IDA* agent finds the shortest sequence of actions to capture every pawn. It solved 7 of 10 puzzles, detected an impossible one, and beat the reference solution on one (24 vs 25 moves). In the second version, two agents compete for the pawns: a Minimax agent with alpha-beta pruning and hand-tuned heuristics plays either side in under a second per move. Refining those heuristics raised its score from about 16 to 55 points.

<b>Results</b>
7/10 puzzles solved (one in 22 ms vs 6.7 s for the reference) · wins about half its games against the lower-level opponents.

<b>My role</b>
Individual project: problem modelling, successor generation, both search algorithms, heuristics, testing and reports.

<b>Technologies</b>
C++ · IDA* · Minimax with alpha-beta pruning · heuristic search`,
};

// MONITOR ANTIGO (a esquerda ao fundo) .................................
const MONITOR_FICHEIRO = 'assets/models/monitor.glb';
const MONITOR_ESCALA = 0.002;
const MONITOR_POS = new THREE.Vector3(-0.7, 0.27, 0.23);
const MONITOR_ROTACAO_GRAUS = 0;
// ECRA DO MONITOR (medidas nas unidades do modelo, antes da escala)
const MONITOR_VIDEO = 'assets/projects/c_projects.mp4';
const MONITOR_ECRA_LARGURA = 180;
const MONITOR_ECRA_ALTURA = 140;
const MONITOR_ECRA_POS = new THREE.Vector3(1.5, 12, -161);   // centro da abertura do ecra, logo atras da moldura

// dois projetos na mesma aba
const MONITOR_INFO = {
  titulo: 'Where it started',
  texto: `My first programs, written in C for the Programming Lab course (21178) at Universidade Aberta, 2025. Both run in the console, and they're where I learned the basics.

<strong>Streamflix</strong>
A small streaming platform in the terminal: log in, browse and search films, keep favourites and get recommendations. The real work was underneath: reading and parsing CSV files, keeping the data in memory while the program runs and saving it back, and splitting everything into separate modules that share data through headers.

<strong>Rectangle World</strong>
A console world where you create, move and delete rectangles with typed commands. Rectangles fall with gravity, can't overlap, and the program warns when two touch side by side. It was all about organising things on a 2D grid: coordinates, positions and the arithmetic rules that decide where each rectangle can go.

<b>My role</b>
Individual projects: design, implementation, testing and reports.

<b>Technologies</b>
C · file parsing (CSV) · modular design · 2D grid logic`,
};

// LAPTOP (no meio da mesa) .................................
const LAPTOP_FICHEIRO = 'assets/models/laptop.glb';
const LAPTOP_ESCALA = 0.60;                                 
const LAPTOP_POS = new THREE.Vector3(0.1, 0.04, 0);           
const LAPTOP_ROTACAO_GRAUS = -84;                          
// ECRA DO LAPTOP (medidas nas unidades do modelo, antes da escala; o ecra esta virado para +x)
const LAPTOP_VIDEO = 'assets/projects/studybuddy.mp4';
const LAPTOP_ECRA_LARGURA = 1.28;
const LAPTOP_ECRA_ALTURA = 0.80;
const LAPTOP_ECRA_POS = new THREE.Vector3(-0.635, 0.49, -0.026);   // centro do ecra, um pouco a frente dele
const LAPTOP_ECRA_INCLINACAO_GRAUS = 5.4;                         // a tampa esta inclinada para tras
const LAPTOP_INFO = {
  titulo: 'Study Buddy',
  texto: `<img src="assets/projects/studybuddy.png" alt="Study Buddy">
AI-powered study planner
Personal project · June 2026

A web app that puts a student's courses, exams and deadlines in one calendar, with AI tools to help them study. It writes summaries, answers questions as a tutor and creates quizzes that grade themselves.

<b>My role</b>
I designed and built it on my own, end to end: the database, the secure API (login with JWT, users only access their own data), the AI service that connects to Claude, and the React interface.

<b>Technologies</b>
Java · Spring Boot · Spring Security · PostgreSQL · Docker · Python · FastAPI · Claude API · React · TypeScript

<a href="https://github.com/jconstmateus/study-buddy" target="_blank">GitHub →</a>`,
};

const carregador = new GLTFLoader();
const clicaveis = [];                 // objetos de projeto que se podem clicar (cada um guarda a sua info)


// =================================================================================
// 2) CRIAR PROJETOS (chamada no main.js com a prateleira e o tampo)
export function criarProjetos(prateleira, tampo) {

  // PORQUINHO na prateleira
  carregador.load(PIGGY_FICHEIRO, (gltf) => {
    const piggy = gltf.scene;
    piggy.scale.setScalar(PIGGY_ESCALA);
    piggy.position.copy(PIGGY_POS);
    piggy.rotation.y = THREE.MathUtils.degToRad(PIGGY_ROTACAO_GRAUS);
    prateleira.add(piggy);   // filho da tabua

    piggy.userData.info = PIGGY_INFO;   
    clicaveis.push(piggy);
  });


  // SUSHI na mesa =================================================================================
  carregador.load(SUSHI_FICHEIRO, (gltf) => {
    const sushi = gltf.scene;
    sushi.scale.setScalar(SUSHI_ESCALA);
    sushi.position.copy(SUSHI_POS);
    sushi.rotation.y = THREE.MathUtils.degToRad(SUSHI_ROTACAO_GRAUS);
    tampo.add(sushi);        // filho do tampo

    sushi.userData.info = SUSHI_INFO;
    clicaveis.push(sushi);
  });

  // TOALHA debaixo do sushi
  const toalha = new THREE.Mesh(
    new THREE.CylinderGeometry(TOALHA_RAIO, TOALHA_RAIO, TOALHA_ESPESSURA, 48),  
    new THREE.MeshStandardMaterial({ color: TOALHA_COR, roughness: 0.9 })
  );
  toalha.position.set(SUSHI_POS.x, TOPO_TAMPO + TOALHA_ESPESSURA / 2, SUSHI_POS.z);   // pousada no tampo, debaixo do sushi
  toalha.receiveShadow = true;
  tampo.add(toalha);         // filha do tampo


  // XADREZ na mesa ====================================================================================================================================
  carregador.load(XADREZ_FICHEIRO, (gltf) => {
    const xadrez = gltf.scene;
    xadrez.scale.setScalar(XADREZ_ESCALA);
    xadrez.position.copy(XADREZ_POS);
    xadrez.rotation.y = THREE.MathUtils.degToRad(XADREZ_ROTACAO_GRAUS);
    tampo.add(xadrez);       // filho do tampo

    xadrez.userData.info = XADREZ_INFO;
    clicaveis.push(xadrez);
  });


  // MONITOR ANTIGO na mesa ==================================================================
  carregador.load(MONITOR_FICHEIRO, (gltf) => {
    const monitor = gltf.scene;
    monitor.scale.setScalar(MONITOR_ESCALA);
    monitor.position.copy(MONITOR_POS);
    monitor.rotation.y = THREE.MathUtils.degToRad(MONITOR_ROTACAO_GRAUS);
    tampo.add(monitor);      // filho do tampo
    monitor.traverse((peca) => { peca.castShadow = peca.receiveShadow = peca.isMesh; });   // faz e recebe a sombra da janela

    // video no ecra
    const ecra = criarEcraVideo(MONITOR_VIDEO, MONITOR_ECRA_LARGURA, MONITOR_ECRA_ALTURA);
    ecra.position.copy(MONITOR_ECRA_POS);
    monitor.add(ecra);           // filho do monitor: segue a escala e a posicao dele

    monitor.userData.info = MONITOR_INFO;
    clicaveis.push(monitor);
  });

  
  // LAPTOP na mesa =================================================================================
  carregador.load(LAPTOP_FICHEIRO, (gltf) => {
    const laptop = gltf.scene;
    laptop.scale.setScalar(LAPTOP_ESCALA);
    laptop.position.copy(LAPTOP_POS);
    laptop.rotation.y = THREE.MathUtils.degToRad(LAPTOP_ROTACAO_GRAUS);
    tampo.add(laptop);       // filho do tampo
    laptop.traverse((peca) => { peca.castShadow = peca.receiveShadow = peca.isMesh; });    // faz e recebe a sombra da janela

    // video no ecra: roda 90 graus para ficar virado para +x, e inclina como a tampa
    const ecra = criarEcraVideo(LAPTOP_VIDEO, LAPTOP_ECRA_LARGURA, LAPTOP_ECRA_ALTURA);
    ecra.position.copy(LAPTOP_ECRA_POS);
    ecra.rotation.set(0, Math.PI / 2, THREE.MathUtils.degToRad(LAPTOP_ECRA_INCLINACAO_GRAUS), 'ZYX');
    laptop.add(ecra);            // filho do laptop

    laptop.userData.info = LAPTOP_INFO;
    clicaveis.push(laptop);
  });
}


// ECRA COM VIDEO: um <video> escondido serve de textura de um retangulo
function criarEcraVideo(ficheiro, largura, altura) {
  const video = document.createElement('video');
  video.src = ficheiro;
  video.loop = true;
  video.muted = true;            // sem som (o browser so deixa comecar sozinho se estiver mudo)
  video.playsInline = true;
  video.play();

  const textura = new THREE.VideoTexture(video);
  textura.colorSpace = THREE.SRGBColorSpace;
  return new THREE.Mesh(
    new THREE.PlaneGeometry(largura, altura),
    new THREE.MeshBasicMaterial({ map: textura })   // Basic: o ecra brilha sozinho, nao depende das luzes
  );
}


// =================================================================================
// 3) INTERACAO (chamada pelo main): devolve o objeto de projeto debaixo do rato, ou null
const raio = new THREE.Raycaster();

export function ratoNoProjeto(rato, camera) {
  raio.setFromCamera(new THREE.Vector2(rato.x, -rato.y), camera); // rato.y e +1 p/ baixo, Raycaster e +1 p/ cima
  for (const objeto of clicaveis) {                               // se rato esta por cima do projeto
    if (raio.intersectObject(objeto, true).length > 0) return objeto;
  }
  return null;
}
