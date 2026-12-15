// Entrada: parede de tras do quarto com a porta, por onde o utilizador entra (clicar na porta abre-a)
// A parede e mais larga e mais alta do que o quarto para cobrir toda a imagem inicial
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { COR_PAREDE } from './quarto.js';

// =========================================================================
// 1) DEFINICAO CONSTANTES MODIFICAVEIS

// PAREDE DA ENTRADA ...........................................................................................
const ENTRADA_Z = 2;
const ENTRADA_X_INI = -10;
const ENTRADA_X_FIM = 12;
const ENTRADA_ALTURA = 6;
const ENTRADA_ESPESSURA = 0.1;

// PORTA (recortada na parede) ...........................................................................................
const PORTA_CENTRO_X = 1.0;              // centro da porta ao longo da parede
const PORTA_LARGURA = 1.0;               // medida ao longo do x
const PORTA_ALTURA = 2.2;                // medida ao longo do y

// PORTA (modelo) ...........................................................................................
const PORTA_FICHEIRO = 'assets/models/porta.glb';
const PORTA_ESCALA = new THREE.Vector3(2.06, 2.18, 1);
const PORTA_ABERTA_GRAUS = -90;
const PORTA_SUAVIDADE = 0.05;                             // fracao do caminho que roda em cada imagem

// PLANTA (no chao a direita) ...........................................................................................
const PLANTA_FICHEIRO = 'assets/models/planta_entrada.glb';
const PLANTA_ESCALA = 0.7;
const PLANTA_POS = new THREE.Vector3(1.9, 0, 2.3);
const PLANTA_ROTACAO_GRAUS = 0;

// LETREIROS (texto pintado na parede) ...........................................................................................
const LETREIRO_FONTE = 'Fuzzy Bubbles';                  // carregada no index.html (Google Fonts)
const LETREIRO_COR = '#d9b86c';

// a esquerda da porta
const TITULO_TEXTO = 'A Quiet Evening';
const TITULO_X = -0.85;                                   // centro do letreiro
const TITULO_Y = 1.7;
const TITULO_LARGURA = 2.4;                               // tamanho do retangulo na parede
const TITULO_ALTURA = 0.5;

// em baixo a direita da porta
const NOME_TEXTO = "Jessica Constantino's portfolio";
const NOME_X = 2.45;
const NOME_Y = 1.05;                                      // por cima da planta
const NOME_LARGURA = 1.6;
const NOME_ALTURA = 0.22;


// =================================================================================
// 2) CRIAR ENTRADA (chamada no main.js)
export function criarEntrada(scene) {

  // o contorno da parede da a volta a porta e deixa a abertura
  const portaXIni = PORTA_CENTRO_X - PORTA_LARGURA / 2;
  const portaXFim = PORTA_CENTRO_X + PORTA_LARGURA / 2;

  // 1) contorno da parede, com a porta recortada em baixo
  const forma = new THREE.Shape();
  forma.moveTo(ENTRADA_X_INI, 0);                  // canto de baixo a esquerda
  forma.lineTo(portaXIni, 0);                      // pelo chao ate a porta
  forma.lineTo(portaXIni, PORTA_ALTURA);           // sobe o lado esquerdo da porta
  forma.lineTo(portaXFim, PORTA_ALTURA);           // topo da porta
  forma.lineTo(portaXFim, 0);                      // desce o lado direito da porta
  forma.lineTo(ENTRADA_X_FIM, 0);                  // pelo chao ate ao canto direito
  forma.lineTo(ENTRADA_X_FIM, ENTRADA_ALTURA);     // canto de cima a direita
  forma.lineTo(ENTRADA_X_INI, ENTRADA_ALTURA);     // canto de cima a esquerda
  forma.closePath();

  // 2) espessura e posicionar (nao precisa de ser rodada)
  const parede = new THREE.Mesh(
    new THREE.ExtrudeGeometry(forma, {
      depth: ENTRADA_ESPESSURA,
      bevelEnabled: false
    }),
    new THREE.MeshStandardMaterial({ color: COR_PAREDE, roughness: 0.85 })
  );

  parede.position.z = ENTRADA_Z;
  parede.castShadow = true;
  parede.receiveShadow = true;
  scene.add(parede);

  // LETREIROS ----------------------------------------------------------------------------------------------
  criarLetreiro(scene, TITULO_TEXTO, TITULO_X, TITULO_Y, TITULO_LARGURA, TITULO_ALTURA);
  criarLetreiro(scene, NOME_TEXTO, NOME_X, NOME_Y, NOME_LARGURA, NOME_ALTURA);

  // PLANTA ----------------------------------------------------------------------------------------------
  new GLTFLoader().load(PLANTA_FICHEIRO, (gltf) => {
    const planta = gltf.scene;
    planta.scale.setScalar(PLANTA_ESCALA);
    planta.position.copy(PLANTA_POS);
    planta.rotation.y = THREE.MathUtils.degToRad(PLANTA_ROTACAO_GRAUS);
    scene.add(planta);
  });

  // PORTA: a origem (dobradica) fica no lado direito do furo
  new GLTFLoader().load(PORTA_FICHEIRO, (gltf) => {
    porta = gltf.scene;
    porta.scale.copy(PORTA_ESCALA);
    porta.position.set(portaXFim, 0, ENTRADA_Z);
    scene.add(porta);
  });
}


// LETREIRO: escreve o texto num canvas e usa-o como textura de um retangulo na parede
function criarLetreiro(scene, texto, x, y, largura, altura) {
  document.fonts.load(`80px "${LETREIRO_FONTE}"`).then(() => {   // espera que a fonte chegue
    const canvas = document.createElement('canvas');
    canvas.width = 1024;
    canvas.height = 1024 * altura / largura;                      // mesma proporcao do retangulo

    // letra com 75% da altura, encolhida se o texto nao couber na largura
    const ctx = canvas.getContext('2d');
    ctx.font = `100px "${LETREIRO_FONTE}"`;
    const tamanho = Math.min(canvas.height * 0.75, 100 * canvas.width * 0.95 / ctx.measureText(texto).width);
    ctx.font = `${tamanho}px "${LETREIRO_FONTE}"`;
    ctx.fillStyle = LETREIRO_COR;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(texto, canvas.width / 2, canvas.height / 2);

    const textura = new THREE.CanvasTexture(canvas);
    textura.colorSpace = THREE.SRGBColorSpace;

    const letreiro = new THREE.Mesh(
      new THREE.PlaneGeometry(largura, altura),
      new THREE.MeshStandardMaterial({ map: textura, transparent: true, roughness: 0.85 })
    );
    letreiro.position.set(x, y, ENTRADA_Z + ENTRADA_ESPESSURA + 0.001);   // logo a frente da parede
    scene.add(letreiro);
  });
}


// =================================================================================
// 3) ANIMAR PORTA (chamada pelo main em cada imagem): roda suavemente ate fechada ou aberta
let porta = null;
let portaAberta = false;

export function animarPorta() {
  if (!porta) return;                            // se o ficheiro ainda nao chegou
  const destino = portaAberta ? THREE.MathUtils.degToRad(PORTA_ABERTA_GRAUS) : 0;
  porta.rotation.y += (destino - porta.rotation.y) * PORTA_SUAVIDADE;
}

export function abrirPorta() {
  portaAberta = true;
}


// =================================================================================
// 4) INTERACAO PORTA (chamada pelo main, para o clique e para o cursor)
const raio = new THREE.Raycaster();

export function ratoNaPorta(rato, camera) {
  if (!porta) return false;
  raio.setFromCamera(new THREE.Vector2(rato.x, -rato.y), camera); // rato.y e +1 p/ baixo, Raycaster e +1 p/ cima
  return raio.intersectObject(porta, true).length > 0;
}
