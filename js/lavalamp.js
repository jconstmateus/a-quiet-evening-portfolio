// FILHA DO TAMPO DA SECRETARIA
// Lava lamp em cima da secretaria: lampada do Poly Pizza + bolhas de lava feitas em codigo 
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// =========================================================================
// 1) DEFINICAO CONSTANTES MODIFICAVEIS
const LAVA_FICHEIRO = 'assets/models/lavalamp.glb';
const LAVA_ESCALA = 0.65;                    

// Posicao medida a partir do centro do tampo (e filha)
const TOPO_TAMPO = 0.04;                    
const LAVA_POS_X = -1.5;                    // em cima da mesa a esquerda, perto da janela
const LAVA_POS_Z = -0.3;

// Bolhas (dimensoes escaladas com a lampada)
const BOLHA_COR = 0xff5a3c;
const BOLHA_BRILHO = 0xff3a1a;              // cor que a bolha emite 
const BOLHA_Y_MIN = -0.12;                  // limites dentro do vidro 
const BOLHA_Y_MAX = 0.24;
const BOLHAS = [                            // raio, desvio em x, velocidade, fase 
  [0.060,  0.010, 0.25, 0.0],
  [0.050, -0.015, 0.18, 2.1],
  [0.045,  0.005, 0.32, 4.0],
];

// Luz da lampada
const LUZ_LAVA_COR = 0xff6a3a;
const LUZ_LAVA_INTENSIDADE = 1.0;


// =========================================================================
// 2) CRIAR LAVA LAMP
const bolhas = [];                          // guardadas para o animarLava() as mexer

export function criarLavaLamp(tampo) {
  const grupo = new THREE.Group();          // lampada + bolhas + luz

  grupo.scale.setScalar(LAVA_ESCALA);

  grupo.position.set(
    LAVA_POS_X, 
    TOPO_TAMPO + 0.538 * LAVA_ESCALA, 
    LAVA_POS_Z); 

  tampo.add(grupo);                         

  // LAMPADA (modelo poly) ...........................................................................................
  const carregador = new GLTFLoader();

  carregador.load(LAVA_FICHEIRO, (gltf) => {

    gltf.scene.traverse((peca) => {
      if (peca.isMesh && peca.material.name === 'mat8') {           // mat8 corresponde as bolhas, nao visiveis para insercao das nossas
        peca.visible = false;
      }
    });
    grupo.add(gltf.scene);
  });


  // BOLHAS  ...........................................................................................
  for (const [raio, desvioX, velocidade, fase] of BOLHAS) {               // para cada medida de bolha

    const bolha = new THREE.Mesh(
      new THREE.SphereGeometry(raio, 10, 8),                              // cria uma bolha com raio recebido
      new THREE.MeshStandardMaterial({ 
        color: BOLHA_COR, 
        emissive: BOLHA_BRILHO, 
        emissiveIntensity: 1.0
      })
    );

    bolha.position.x = desvioX;                     // comecem numa posicao diferente
    bolha.userData = { velocidade, fase };          // guardar valores no objeto para animacao~

    grupo.add(bolha);
    bolhas.push(bolha);
  }

  // poca de lava no fundo (fixa)
  const poca = new THREE.Mesh(
    new THREE.SphereGeometry(0.09, 10, 6),
    new THREE.MeshStandardMaterial({ 
      color: BOLHA_COR, 
      emissive: BOLHA_BRILHO, 
      emissiveIntensity: 0.6
    })
  );

  poca.scale.y = 0.35;          // achatada
  poca.position.y = -0.17;      // fixa no fundo 
  grupo.add(poca);


  // LUZ DA LAMPADA ...........................................................................................
  const luz = new THREE.PointLight(LUZ_LAVA_COR, LUZ_LAVA_INTENSIDADE, 3);   // pouco alcance, so ilumina na mesa
  grupo.add(luz);
}


// =========================================================================
// 3) ANIMAR (chamado em cada imagem pelo desenhar() do main)
export function animarLava(t) {
  const meio = (BOLHA_Y_MIN + BOLHA_Y_MAX) / 2;      // de onde partem
  const amplitude = (BOLHA_Y_MAX - BOLHA_Y_MIN) / 2; // quanto se afasta do meio

  for (const bolha of bolhas) {
    const { velocidade, fase } = bolha.userData;

    bolha.position.y = meio + amplitude * Math.sin(t * velocidade + fase);   // posicao varia de bolha p/ bolha segundo a fase em que esta, e sua velocidade
    bolha.scale.y = 1 + 0.15 * Math.sin(t * velocidade * 3 + fase);          // "estica" no eixo y mediante a fase e velocidade 
  }
}