// Prateleira na parede do fundo
// A tabua e a origem dos objetos que ficam em cima dela:
// esses objetos devem ser filhos da tabua

import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// =========================================================================
// 1) DEFINICAO CONSTANTES MODIFICAVEIS

const COR_PRATELEIRA = 0x7a5238;        // igual a secretaria
// TABUA
const PRATELEIRA_COMPRIMENTO = 1.4;      
const PRATELEIRA_PROFUNDIDADE = 0.25;   
const PRATELEIRA_ESPESSURA = 0.05;
const POS_PRATELEIRA_X = 1.5;            
const POS_PRATELEIRA_Y = 2.1;           
const PAREDE_FUNDO_Z = -4;              

// LIVROS (filho da tabua: posicao medida a partir do centro da tabua) .................................
const LIVROS_FICHEIRO = 'assets/models/books.glb';
const LIVROS_ESCALA = 1.0;              
const LIVROS_POS = new THREE.Vector3(-0.3, 0.24, 0);     // y = altura para ficar pousado na tabua (afinar a olho)
const LIVROS_ROTACAO_GRAUS = -140.0;

// =================================================================================
// 2) CRIAR PRATELEIRA

export function criarPrateleira(scene) {

  // TABUA
  const prateleira = new THREE.Mesh(
    new THREE.BoxGeometry(PRATELEIRA_COMPRIMENTO, PRATELEIRA_ESPESSURA, PRATELEIRA_PROFUNDIDADE),
    new THREE.MeshStandardMaterial({ color: COR_PRATELEIRA, roughness: 0.85 })
  );
  prateleira.position.set(
    POS_PRATELEIRA_X,
    POS_PRATELEIRA_Y,
    PAREDE_FUNDO_Z + PRATELEIRA_PROFUNDIDADE / 2    
  );
  prateleira.receiveShadow = true;
  scene.add(prateleira);

  // LIVROS em cima da tabua
  new GLTFLoader().load(LIVROS_FICHEIRO, (gltf) => {
    const livros = gltf.scene;
    livros.scale.setScalar(LIVROS_ESCALA);
    livros.position.copy(LIVROS_POS);
    livros.rotation.y = THREE.MathUtils.degToRad(LIVROS_ROTACAO_GRAUS);
    prateleira.add(livros);   // filhos da tabua
  });

  return prateleira;       
}
