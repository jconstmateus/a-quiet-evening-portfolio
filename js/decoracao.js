// Decoracao do quarto: tapete, prateleira com plantas e vaso pendurado
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// =========================================================================
// 1) DEFINICAO CONSTANTES MODIFICAVEIS

// TAPETE ...........................................................................................
const TAPETE_FICHEIRO = 'assets/models/tapete.glb';
const TAPETE_ESCALA = 0.3;
const TAPETE_POS = new THREE.Vector3(0.6, 0.015, -2.4);   // debaixo da mesa
const TAPETE_ROTACAO_GRAUS = 90;

// PLANTAS ...........................................................................................
const PLANTAS_FICHEIRO = 'assets/models/plantas.glb';
const PLANTAS_ESCALA = 1.2;
const PLANTAS_POS = new THREE.Vector3(4.0, 1.4, -3.5);   // encostada a parede direita
const PLANTAS_ROTACAO_GRAUS = 180;

// VASO ...........................................................................................
const VASO_FICHEIRO = 'assets/models/vaso.glb';
const VASO_ESCALA = 0.8;
const VASO_POS = new THREE.Vector3(-1.5, 3, -3.5);   // em cima a esquerda, no canto
const VASO_ROTACAO_GRAUS = 90;

// CAMA ...........................................................................................
const CAMA_FICHEIRO = 'assets/models/dogbed.glb';
const CAMA_ESCALA = 0.55;
const CAMA_POS = new THREE.Vector3(-1.2, 0, -2.0);   // no chao, a esquerda
const CAMA_ROTACAO_GRAUS = -45;

// BISCOITO (filho da cama: posicao, escala e rotacao sao relativas a cama) ......................................
const BISCOITO_FICHEIRO = 'assets/models/biscuit.glb';
const BISCOITO_ESCALA = 2;
const BISCOITO_POS = new THREE.Vector3(-0.2, 0.3, 0.5);     // (0,0,0) = centro da cama
const BISCOITO_ROTACAO_GRAUS = -45;                         // soma-se a rotacao da cama

// CANDEEIRO DE PE ...........................................................................................
const CANDEEIRO_FICHEIRO = 'assets/models/floor_lamp.glb';
const CANDEEIRO_ESCALA = 0.22;                           
const CANDEEIRO_POS = new THREE.Vector3(2.55, 0, -3.3);    // no chao, entre a mesa e as plantas (afastado da parede para a luz nao fazer uma mancha forte)
const CANDEEIRO_ROTACAO_GRAUS = 0;

// Luz do candeeiro
const LUZ_CANDEEIRO_COR = 0xffd28a;                        
const LUZ_CANDEEIRO_INTENSIDADE = 2.0;
const LUZ_CANDEEIRO_ALCANCE = 6;                           // ate onde a luz chega
const LUZ_CANDEEIRO_ALTURA = 8.6;                          // altura da lampada no modelo 
const BRILHO_ABAJUR = 0.8;                                

// CADEIRA (a frente da secretaria) ...........................................................................................
const CADEIRA_FICHEIRO = 'assets/models/cadeira.glb';
const CADEIRA_ESCALA = 1.2;                               
const CADEIRA_POS = new THREE.Vector3(0.4, 0, -1.2);      
const CADEIRA_ROTACAO_GRAUS = -200;                         

const carregador = new GLTFLoader();


// =========================================================================
// 2) CRIAR TAPETE
function criarTapete(scene) {
  carregador.load(TAPETE_FICHEIRO, (gltf) => {
    const tapete = gltf.scene;
    tapete.scale.setScalar(TAPETE_ESCALA);
    tapete.position.copy(TAPETE_POS);
    tapete.rotation.y = THREE.MathUtils.degToRad(TAPETE_ROTACAO_GRAUS);
    scene.add(tapete);
  });
}


// =========================================================================
// 3) CRIAR PLANTAS
function criarPlantas(scene) {
  carregador.load(PLANTAS_FICHEIRO, (gltf) => {
    const plantas = gltf.scene;
    plantas.scale.setScalar(PLANTAS_ESCALA);
    plantas.position.copy(PLANTAS_POS);
    plantas.rotation.y = THREE.MathUtils.degToRad(PLANTAS_ROTACAO_GRAUS);
    scene.add(plantas);
  });
}


// =========================================================================
// 4) CRIAR VASO
function criarVaso(scene) {
  carregador.load(VASO_FICHEIRO, (gltf) => {
    const vaso = gltf.scene;
    vaso.scale.setScalar(VASO_ESCALA);
    vaso.position.copy(VASO_POS);
    vaso.rotation.y = THREE.MathUtils.degToRad(VASO_ROTACAO_GRAUS);
    scene.add(vaso);
  });
}

// =========================================================================
// 4) CRIAR CAMA CAO
function criarCama(scene) {
  carregador.load(CAMA_FICHEIRO, (gltf) => {
    const cama = gltf.scene;
    cama.scale.setScalar(CAMA_ESCALA);
    cama.position.copy(CAMA_POS);
    cama.rotation.y = THREE.MathUtils.degToRad(CAMA_ROTACAO_GRAUS);
    scene.add(cama);

    // BISCOITO: filho do objeto cama
    carregador.load(BISCOITO_FICHEIRO, (gltf) => {
      const biscoito = gltf.scene;
      biscoito.scale.setScalar(BISCOITO_ESCALA);
      biscoito.position.copy(BISCOITO_POS);
      biscoito.rotation.y = THREE.MathUtils.degToRad(BISCOITO_ROTACAO_GRAUS);
      cama.add(biscoito);   // filho da cama: se a cama se mexer, o biscoito vai com ela
    });
  });
}


// =========================================================================
// 5) CRIAR CANDEEIRO DE PE
function criarCandeeiro(scene) {
  carregador.load(CANDEEIRO_FICHEIRO, (gltf) => {
    const candeeiro = gltf.scene;
    candeeiro.scale.setScalar(CANDEEIRO_ESCALA);
    candeeiro.position.copy(CANDEEIRO_POS);
    candeeiro.rotation.y = THREE.MathUtils.degToRad(CANDEEIRO_ROTACAO_GRAUS);
    scene.add(candeeiro);

    // ABAJUR E LAMPADA a brilhar (como as bolhas da lava lamp): DD9944 = abajur, FFEB3B = lampada
    candeeiro.traverse((peca) => {
      if (peca.isMesh && (peca.material.name === 'DD9944' || peca.material.name === 'FFEB3B')) {
        peca.material.emissive.copy(peca.material.color);      // brilha com a propria cor
        peca.material.emissiveIntensity = BRILHO_ABAJUR;
      }
    });

    // LUZ: filha do candeeiro, dentro do abajur 
    const luz = new THREE.PointLight(LUZ_CANDEEIRO_COR, LUZ_CANDEEIRO_INTENSIDADE, LUZ_CANDEEIRO_ALCANCE);
    luz.position.y = LUZ_CANDEEIRO_ALTURA;
    candeeiro.add(luz);
  });
}


// =========================================================================
// 6) CRIAR CADEIRA
function criarCadeira(scene) {
  carregador.load(CADEIRA_FICHEIRO, (gltf) => {
    const cadeira = gltf.scene;
    cadeira.scale.setScalar(CADEIRA_ESCALA);
    cadeira.position.copy(CADEIRA_POS);
    cadeira.rotation.y = THREE.MathUtils.degToRad(CADEIRA_ROTACAO_GRAUS);
    scene.add(cadeira);
  });
}


// =========================================================================
// 7) CRIAR DECORACAO (chamada no main.js)
export function criarDecoracao(scene) {
  criarTapete(scene);
  criarPlantas(scene);
  criarVaso(scene);
  criarCama(scene);
  criarCandeeiro(scene);
  criarCadeira(scene);
}
