// Cao: animacao parada (Idle) e festas ao clicar
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// =========================================================================
// 1) DEFINICAO CONSTANTES MODIFICAVEIS
const CAO_FICHEIRO = 'assets/models/dog.gltf';
const CAO_ESCALA = 0.32;                                   
const CAO_POS = new THREE.Vector3(2.6, 0, -2.0);              // no chao a direita
const CAO_ROTACAO_GRAUS = -70.0;                              

// Festas
const ANIM_PARADO = 'Idle';
const ANIM_FESTAS = 'Idle_2_HeadLow';                        
const MISTURA_S = 0.2;                                        // segundos a passar de uma animacao para a outra
const VELOCIDADE_FESTAS = 1.6;

// =========================================================================
// 2) CRIAR (chamada pela main para criar o cao e suas animacoes)
let cao = null;                       // o modelo 
let mixer = null;                     // leitor das animacoes
let animParado = null, animFestas = null;

export function criarCao(scene) { 
  new GLTFLoader().load(CAO_FICHEIRO, (gltf) => {
    cao = gltf.scene;
    cao.scale.setScalar(CAO_ESCALA);
    cao.position.copy(CAO_POS);
    cao.rotation.y = THREE.MathUtils.degToRad(CAO_ROTACAO_GRAUS);
    scene.add(cao);

    // animacoes: "Idle" repete sempre
    mixer = new THREE.AnimationMixer(cao);
    animParado = mixer.clipAction(THREE.AnimationClip.findByName(gltf.animations, ANIM_PARADO)); // obtem do objeto glf
    animFestas = mixer.clipAction(THREE.AnimationClip.findByName(gltf.animations, ANIM_FESTAS));
    animFestas.setLoop(THREE.LoopOnce);         // animacao das festas so uma vez por clique
    animFestas.timeScale = VELOCIDADE_FESTAS;
    animParado.play();                          // comeca ja a reproduzir

    // quando as festas acabam, voltar de forma suave a Idle
    mixer.addEventListener('finished', (e) => {
      if (e.action === animFestas) {        // se terminou e e de festas
        animParado.reset().play();          // recomeca animParado do inicio 
        animFestas.crossFadeTo(animParado, MISTURA_S, false); // transicao de festas para parado
      }
    });
  });
}


// =========================================================================
// 3) ANIMAR (chamada pela main em cada imagem pelo desenhar)
export function animarCao(dt) {
  if (!mixer) return;                            // se o ficheiro ainda nao chegou
  mixer.update(dt);                              // avanca a animacao que estiver a reproduzir
}


// =========================================================================
// 4) INTERACAO CAO (chamada pelo main, para o clique e para o cursor)
const raio = new THREE.Raycaster();

// devolve true se o rato esta em cima do cao
export function ratoNoCao(rato, camera) {
  if (!cao) return false;       // se cao ainda nao existe
  raio.setFromCamera(new THREE.Vector2(rato.x, -rato.y), camera); // rato.y e +1 p/ baixo, Raycaster e +1 p/ cima
  return raio.intersectObject(cao, true).length > 0;
}

// festas: chamada pelo main quando se clica no cao
export function fazerFestas() {
  if (animFestas.isRunning()) return;            // se ja esta a correr, nao repete
  animFestas.reset().play();                     // recomeca a animacao das festas de inicio 
  animParado.crossFadeTo(animFestas, MISTURA_S, false);   // transicao de parado para festas 
}