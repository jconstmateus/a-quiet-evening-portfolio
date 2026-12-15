// Vista la fora: o que se ve pela janela (ceu; mais tarde, arvores)
// Referencial: origem (0,0,0) no chao, ao centro do quarto.
// x: esquerda (-) / direita (+), y: altura, z: fundo do quarto (-) / atras de quem esta sentado (+)

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// =========================================================================
// 1) DEFINICAO CONSTANTES MODIFICAVEIS

// CEU ...........................................................................................
// Plano grande e parado, longe da janela, com um degrade de fim de tarde
const CEU_POS_X = -70;
const CEU_POS_Y = 10;
const CEU_POS_Z = -70;
const CEU_LARGURA = 150;
const CEU_ALTURA = 70;
const CEU_COR_HORIZONTE = [1.0, 0.722, 0.467];     // #ffb877 laranja (em baixo); cores em 0-1 para o shader
const CEU_COR_TOPO = [0.416, 0.290, 0.541];        // #6a4a8a roxo (em cima)


// MONTANHAS (paisagem do Poly Pizza, ao fundo, atras da floresta) ...........................................
const MONTANHAS_FICHEIRO = 'assets/models/moutain.glb';
const MONTANHAS_ESCALA = 30;                                    // montanhas com ~14 de altura
const MONTANHAS_POS = new THREE.Vector3(-45, 0.8, -21);         // longe, na direcao da janela
const MONTANHAS_ROTACAO_GRAUS = 225;     

// =========================================================================
// 2) SHADERS DO CEU
// Degrade vertical. Adaptado da faixa de cor do e-folio A (semana 4, mistura em luz linear).
// O shader descodifica as cores sRGB para linear, mistura e volta a codificar em sRGB.
const vertexShaderCeu = `
  precision highp float;
  attribute vec3 position;
  attribute vec2 uv;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
  }
`;

const fragmentShaderCeu = `
  precision highp float;
  varying vec2 vUv;
  uniform vec3 uCorHorizonte;
  uniform vec3 uCorTopo;

  vec3 sRGBToLinear(vec3 value) {
    vec3 low = value / 12.92;
    vec3 high = pow((value + 0.055) / 1.055, vec3(2.4));
    return mix(low, high, step(vec3(0.04045), value));
  }
  vec3 linearToSRGB(vec3 value) {
    vec3 low = 12.92 * value;
    vec3 high = 1.055 * pow(value, vec3(1.0 / 2.4)) - 0.055;
    return mix(low, high, step(vec3(0.0031308), value));
  }
  void main() {
    vec3 luz = mix(sRGBToLinear(uCorHorizonte), sRGBToLinear(uCorTopo), vUv.y);   // vUv.y vai de 0 (em baixo) a 1 (em cima)
    gl_FragColor = vec4(linearToSRGB(luz), 1.0);
  }
`;


// =========================================================================
// 3) CRIAR VISTA
// Cria o ceu (e mais tarde as arvores) e junta-os a scene recebida
export function criarVista(scene) {

  // CEU ...........................................................................................
  const ceu = new THREE.Mesh(
    new THREE.PlaneGeometry(CEU_LARGURA, CEU_ALTURA),
    new THREE.RawShaderMaterial({                  // nao reage a luz: o ceu tem sempre as cores escolhidas
      vertexShader: vertexShaderCeu,
      fragmentShader: fragmentShaderCeu,
      uniforms: {
        uCorHorizonte: { value: new THREE.Vector3(...CEU_COR_HORIZONTE) },
        uCorTopo:      { value: new THREE.Vector3(...CEU_COR_TOPO) }
      }
    })
  );
  ceu.rotation.y = Math.PI / 2;                    // roda 90 graus sobre o eixo y: fica virado para dentro do quarto (+x)
  ceu.position.set(CEU_POS_X, CEU_POS_Y, CEU_POS_Z);
  scene.add(ceu);

  // MONTANHAS ...........................................................................................
  const carregador = new GLTFLoader();
  carregador.load(MONTANHAS_FICHEIRO, (gltf) => {
    const montanhas = gltf.scene;
    montanhas.scale.setScalar(MONTANHAS_ESCALA);
    montanhas.position.copy(MONTANHAS_POS);
    montanhas.rotation.y = THREE.MathUtils.degToRad(MONTANHAS_ROTACAO_GRAUS);
    scene.add(montanhas);
  });
}