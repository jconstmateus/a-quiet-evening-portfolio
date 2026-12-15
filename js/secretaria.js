// Secretaria: tampo e pernas
// O tampo e a origem dos objetos que ficam em cima da mesa 
// esses objetos devem ser filhos do tampo, incluindo as pernas

import * as THREE from 'three';

// =========================================================================
// 1) DEFINICAO CONSTANTES MODIFICAVEIS

const COR_SECRETARIA = 0x7a5238;
// TAMPO
const POS_TAMPO_X = 0.3;                // perante o centro do tampo, visto de cima
const POS_TAMPO_Z = -3.0;
const POS_TAMPO_Y = 0.95;
const TAMPO_COMPRIMENTO = 3.5;
const TAMPO_LARGURA = 1.4;
const TAMPO_ESPESSURA = 0.08;
// PERNAS
const PERNA_RAIO = 0.04;
const PERNA_RECUO = 0.1;                // distancia das pernas a borda do tampo


// =================================================================================
// 2) CRIAR SECRETARIA
// Cria o tampo e as pernas, junta-os a scene e devolve o tampo
export function criarSecretaria(scene) {

  // TAMPO
  const tampo = new THREE.Mesh(
    new THREE.BoxGeometry(TAMPO_COMPRIMENTO, TAMPO_ESPESSURA, TAMPO_LARGURA),
    new THREE.MeshStandardMaterial({ color: COR_SECRETARIA, roughness: 0.85 })
  );
  tampo.position.set(POS_TAMPO_X, POS_TAMPO_Y, POS_TAMPO_Z);
  tampo.castShadow = true;
  tampo.receiveShadow = true; // emite e recebe sombra
  scene.add(tampo);

  // PERNAS (filhas do tampo: posicao e medida a partir do centro do tampo)

  const DIST_Z = TAMPO_LARGURA / 2 - PERNA_RECUO;        // para a frente/tras
  const DIST_X = TAMPO_COMPRIMENTO / 2 - PERNA_RECUO;    // para os lados
  const CANTOS = [[-1, -1], [1, -1], [-1, 1], [1, 1]];   // fundo-esq, fundo-dir, frente-esq, frente-dir

  for (const [SINAL_X, SINAL_Z] of CANTOS) {            // muda os sinais de cada canto, por ciclo
    const perna = new THREE.Mesh(
      new THREE.CylinderGeometry(PERNA_RAIO, PERNA_RAIO, POS_TAMPO_Y, 16),
      new THREE.MeshStandardMaterial({ color: COR_SECRETARIA, roughness: 0.85 })
    );

    perna.position.set(
      SINAL_X * DIST_X,
      -POS_TAMPO_Y / 2,     // abaixo do tampo (igual para todas), centrado a metade da altura da mesa
      SINAL_Z * DIST_Z,
    );

    tampo.add(perna);       // adiciona como filha do tampo
  }

  return tampo;             // devolvido para os objetos de cima da mesa o usarem como origem
}
