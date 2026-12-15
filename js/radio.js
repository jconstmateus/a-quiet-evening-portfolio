// FILHO DO TAMPO DA SECRETARIA
// Radio: em cima da mesa e clicar nele liga/desliga a musica em main.js
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// =========================================================================
// 1) DEFINICAO CONSTANTES MODIFICAVEIS
const RADIO_FICHEIRO = 'assets/models/radio.glb';
const RADIO_ESCALA = 1.5;
const RADIO_POS = new THREE.Vector3(0.6, 0.04, -0.40);      // ao fundo, a direita do laptop
const RADIO_ROTACAO_GRAUS = 150;


// =========================================================================
// 2) CRIAR (chamada pelo main com o tampo)
let radio = null;                     // o modelo (guardado para o clique)

export function criarRadio(tampo) {
  new GLTFLoader().load(RADIO_FICHEIRO, (gltf) => {
    radio = gltf.scene;
    radio.scale.setScalar(RADIO_ESCALA);
    radio.position.copy(RADIO_POS);
    radio.rotation.y = THREE.MathUtils.degToRad(RADIO_ROTACAO_GRAUS);
    tampo.add(radio);        // filho do tampo
  });
}


// =========================================================================
// 3) INTERACAO RADIO (chamado pelo main, para o clique e para o cursor)
const raio = new THREE.Raycaster();

export function ratoNoRadio(rato, camera) {
  if (!radio) return false;       // se o radio ainda nao existe
  raio.setFromCamera(new THREE.Vector2(rato.x, -rato.y), camera); // rato.y e +1 p/ baixo, Raycaster e +1 p/ cima
  return raio.intersectObject(radio, true).length > 0;
}
