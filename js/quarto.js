// Quarto: chao, paredes e teto
// Referencial: origem (0,0,0) no chao, ao centro do quarto.
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// =========================================================================
// 1) DEFINICAO CONSTANTES MODIFICAVEIS

// CHAO ...........................................................................................
const CHAO_COMPRIMENTO = 12;
const CHAO_LARGURA = 10;
const COR_CHAO = 0x4a3428;

// PAREDES ...........................................................................................
const PAREDE_ALTURA = 4;
const PAREDE_FUNDO_Z = -4;
const PAREDE_DIR_X = CHAO_COMPRIMENTO / 2;      // limite direito do chao
const COR_TETO = 0x9c88ac;
export const COR_PAREDE = 0x5a4468;             // exportada: o main usa-a como cor de fundo da scene

// PAREDE ESQUERDA (com janela)
const PAREDE_ESQ_X = -1.9;                      // posicao em x da face de dentro da parede
const PAREDE_ESPESSURA = 0.1;

// JANELA (furo na parede esquerda) ...........................................................................................
const JANELA_CENTRO_Z = -2.5;            // centro do furo, ao longo da parede
const JANELA_CENTRO_Y = 2.0;             // altura do centro do furo
const JANELA_LARGURA = 2.0;              // medida ao longo do z
const JANELA_ALTURA = 1.5;               // medida ao longo do y

// PAREDE DE TRAS (a parede e a porta estao no entrada.js) ...........................................................................................
const PAREDE_TRAS_Z = 2;                 // igual ao ENTRADA_Z do entrada.js: as paredes laterais e o teto acabam aqui
                                         // (o chao continua ate CHAO_LARGURA / 2 = 5: fica chao do lado de fora da porta)


// =================================================================================
// 2) CRIAR QUARTO
// Cria o chao, as paredes e o teto e junta-os a scene recebida
export function criarQuarto(scene) {

  // CHAO ...........................................................................................
  const chao = new THREE.Mesh(
    new THREE.PlaneGeometry(CHAO_COMPRIMENTO, CHAO_LARGURA),                // cria a forma
    new THREE.MeshStandardMaterial({ color: COR_CHAO, roughness: 0.85 })   // define material
  );
  chao.rotation.x = -Math.PI / 2;     // roda sobre o eixo do x 90 graus, fica horizontal
  chao.receiveShadow = true;          // recebe sombra
  scene.add(chao);


  // PAREDES ...........................................................................................
  // PAREDE DO FUNDO (no fundo do quarto) -------------------------------------------------
  // Vai da face de fora da parede esquerda (PAREDE_ESQ_X - PAREDE_ESPESSURA) ate a parede direita (PAREDE_DIR_X)
  const paredeFundo = new THREE.Mesh(
    new THREE.PlaneGeometry(
      PAREDE_DIR_X - (PAREDE_ESQ_X - PAREDE_ESPESSURA),       // comprimento: de uma parede a outra
      PAREDE_ALTURA
    ),
    new THREE.MeshStandardMaterial({ color: COR_PAREDE, roughness: 0.85 })
  );

  paredeFundo.position.set(
    (PAREDE_ESQ_X - PAREDE_ESPESSURA + PAREDE_DIR_X) / 2,     // centrada entre as duas paredes
    PAREDE_ALTURA / 2,                                        // sobe metade da altura para assentar no chao
    PAREDE_FUNDO_Z                                            // no fundo do quarto
  );
  paredeFundo.receiveShadow = true;
  scene.add(paredeFundo);

  // PAREDE DIREITA (vai da parede do fundo ate ao fim do chao) -------------------------------------------------
  const PAREDE_DIR_COMPRIMENTO = PAREDE_TRAS_Z - PAREDE_FUNDO_Z;              // da parede do fundo ate a parede de tras
  const paredeDir = new THREE.Mesh(
    new THREE.PlaneGeometry(PAREDE_DIR_COMPRIMENTO, PAREDE_ALTURA),
    new THREE.MeshStandardMaterial({ color: COR_PAREDE, roughness: 0.85 })
  );

  paredeDir.rotation.y = -Math.PI / 2;              // roda -90 graus sobre o eixo do y
  paredeDir.position.set(
    PAREDE_DIR_X,                                   // encostada ao limite direito do chao
    PAREDE_ALTURA / 2,                              // assenta no chao
    PAREDE_FUNDO_Z + PAREDE_DIR_COMPRIMENTO / 2     // comeca na parede do fundo
  );
  paredeDir.receiveShadow = true;
  scene.add(paredeDir);

  // PAREDE ESQUERDA (com furo da janela) -------------------------------------------------

  // 1) contorno da parede
  const formaParedeEsq = new THREE.Shape();
  formaParedeEsq.moveTo(PAREDE_FUNDO_Z, 0);                   // canto de baixo, na parede do fundo
  formaParedeEsq.lineTo(PAREDE_TRAS_Z, 0);                    // canto de baixo, na parede de tras
  formaParedeEsq.lineTo(PAREDE_TRAS_Z, PAREDE_ALTURA);        // canto de cima, na parede de tras
  formaParedeEsq.lineTo(PAREDE_FUNDO_Z, PAREDE_ALTURA);       // canto de cima, na parede do fundo
  formaParedeEsq.closePath();

  // 2) furo da janela (metade do tamanho para cada lado do centro)
  const janelaZIni = JANELA_CENTRO_Z - JANELA_LARGURA / 2;
  const janelaZFim = JANELA_CENTRO_Z + JANELA_LARGURA / 2;
  const janelaYIni = JANELA_CENTRO_Y - JANELA_ALTURA / 2;
  const janelaYFim = JANELA_CENTRO_Y + JANELA_ALTURA / 2;

  const furoJanela = new THREE.Path();
  furoJanela.moveTo(janelaZIni, janelaYIni);          // canto de baixo, lado do fundo
  furoJanela.lineTo(janelaZFim, janelaYIni);          // canto de baixo, nosso lado
  furoJanela.lineTo(janelaZFim, janelaYFim);          // canto de cima, nosso lado
  furoJanela.lineTo(janelaZIni, janelaYFim);          // canto de cima, lado do fundo
  furoJanela.closePath();
  formaParedeEsq.holes.push(furoJanela);              // adiciona o furo

  // 3) espessura, rodar e posicionar
  const paredeEsq = new THREE.Mesh(
    new THREE.ExtrudeGeometry(formaParedeEsq, {
      depth: PAREDE_ESPESSURA,      // espessura da parede
      bevelEnabled: false           
    }),
    new THREE.MeshStandardMaterial({ color: COR_PAREDE, roughness: 0.85 })
  );

  paredeEsq.rotation.y = -Math.PI / 2;     // roda tudo -90 graus, fica no eixo z
  paredeEsq.position.x = PAREDE_ESQ_X;     
  paredeEsq.castShadow = true;
  paredeEsq.receiveShadow = true;
  scene.add(paredeEsq);

  // CAIXILHO DA JANELA  .....................................................................................

  new GLTFLoader().load('assets/models/caixilho.glb', (gltf) => {
    const caixilho = gltf.scene;

    // medir proporcoes do modelo low poly, e ajustar a escala da janela
    const tamanho = new THREE.Box3().setFromObject(caixilho).getSize(new THREE.Vector3());

    caixilho.scale.set(
      PAREDE_ESPESSURA / tamanho.x,     // espessura da parede
      JANELA_ALTURA / tamanho.y,        // altura do furo
      JANELA_LARGURA / tamanho.z        // largura do furo
    );

    caixilho.position.set(
      PAREDE_ESQ_X - PAREDE_ESPESSURA / 2, 
      JANELA_CENTRO_Y, 
      JANELA_CENTRO_Z);                 // meio da espessura da parede, centro do furo

    caixilho.traverse((peca) => {                       
     if (peca.isMesh && !peca.material.transparent) {   // se peca visivel E que nao seja transparente
        peca.castShadow = true;                         // deve fazer sombra
        peca.material.shadowSide = THREE.DoubleSide;    // o modelo low poly nao e fechado: sem isto as travessas nao fazem sombra
      }
    });

    scene.add(caixilho);
  });


  // TETO ...........................................................................................
  const teto = new THREE.Mesh(
    new THREE.PlaneGeometry(
      PAREDE_DIR_X - (PAREDE_ESQ_X - PAREDE_ESPESSURA),       // de uma parede a outra
      PAREDE_TRAS_Z - PAREDE_FUNDO_Z                          // da parede do fundo a parede de tras
    ),
    new THREE.MeshStandardMaterial({ color: COR_TETO, roughness: 0.85 })
  );

  teto.rotation.x = Math.PI / 2;          // roda 90 graus sobre o eixo do x, fica horizontal

  teto.position.set(
    (PAREDE_ESQ_X - PAREDE_ESPESSURA + PAREDE_DIR_X) / 2,     // centrado entre as duas paredes
    PAREDE_ALTURA,                                           
    (PAREDE_FUNDO_Z + PAREDE_TRAS_Z) / 2                      // centrado entre a parede do fundo e a parede de tras
  );
  teto.castShadow = true;                                     // tapa o sol raio de sol e evita entrada de raio de sol pelo teto
  scene.add(teto);

}
