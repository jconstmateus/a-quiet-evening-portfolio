// POLAROIDS na parede do fundo com fotos (Sobre mim com aba que abre como os projetos)
// Modelo já feito, fotos são quadrados colados por cima 
import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

// =========================================================================
// 1) DEFINICAO CONSTANTES MODIFICAVEIS

// POLAROIDS  .................................................................
const POLAROIDS_FICHEIRO = 'assets/models/polaroids.glb';
const POLAROIDS_ESCALA = 1.1;
const POLAROIDS_POS = new THREE.Vector3(-0.4, 2.4, -3.97);   
const POLAROIDS_ROTACAO_GRAUS = -90;

// FOTOS (medidas nas unidades do modelo, antes da escala) .................................
const FOTO_LARGURA = 0.225;               // tamanho do quadrado preto de cada polaroid
const FOTO_ALTURA = 0.195;
const FOTOS = [                           // ficheiro e centro do quadrado preto de cada polaroid
  { ficheiro: 'assets/photos/photo1.jpg', pos: new THREE.Vector3(-0.0165,  0.2095, -0.3265) },
  { ficheiro: 'assets/photos/photo2.jpg', pos: new THREE.Vector3(-0.0065,  0.1295,  0.3935) },
  { ficheiro: 'assets/photos/photo3.jpg', pos: new THREE.Vector3(-0.0165,  0.0595, -0.0265) },   
  { ficheiro: 'assets/photos/photo4.jpg', pos: new THREE.Vector3(-0.0065, -0.1305,  0.1135) },
  { ficheiro: 'assets/photos/photo5.jpg', pos: new THREE.Vector3(-0.0065, -0.2905, -0.1565) },
];

// POST-ITS: materiais do modelo que ficam escondidos (amarelos e azul)
const POST_ITS = ['mat12', 'mat3'];

// INFO DA ABA igual aos projetos 
const POLAROIDS_INFO = {
  titulo: 'About me',
  texto: `Final-year student · BSc in Computer Science, Universidade Aberta

Hi! I'm Jessica Constantino. 

I enjoy working across the full stack, from designing relational data models to building responsive interfaces. I'm particularly interested in algorithms and artificial intelligence, and in how they can be applied to solve real-world problems.

This portfolio is set on a quiet evening, when the last sun comes through the window. So take your time and feel free to look around to discover some of my projects.

<b>What I work with</b>
C · C++ · C# / .NET · Java · Spring Boot · Python · PostgreSQL · React · three.js

<b>Let's get in touch!</b>
<a href="https://github.com/jconstmateus" target="_blank">GitHub →</a> <a href="https://www.linkedin.com/in/jmconstantino/" target="_blank">LinkedIn →</a>`
};

let polaroids = null;


// =================================================================================
// 2) CRIAR POLAROIDS (chamada no main.js)
export function criarPolaroids(scene) {
  new GLTFLoader().load(POLAROIDS_FICHEIRO, (gltf) => {
    polaroids = gltf.scene;
    polaroids.scale.setScalar(POLAROIDS_ESCALA);
    polaroids.position.copy(POLAROIDS_POS);
    polaroids.rotation.y = THREE.MathUtils.degToRad(POLAROIDS_ROTACAO_GRAUS);
    scene.add(polaroids);

    // esconder os post-its
    polaroids.traverse((parte) => {
      if (parte.isMesh && POST_ITS.includes(parte.material.name)) parte.visible = false;
    });

    // uma foto por polaroid, filha do modelo (segue a escala e a posicao dele)
    const carregadorFotos = new THREE.TextureLoader();
    for (const foto of FOTOS) {
      const textura = carregadorFotos.load(foto.ficheiro);
      textura.colorSpace = THREE.SRGBColorSpace;
      // as fotos sao quadradas e o espaco e mais largo: mostra so a faixa do meio da foto, sem a esticar
      textura.repeat.set(1, FOTO_ALTURA / FOTO_LARGURA);
      textura.offset.set(0, (1 - textura.repeat.y) / 2);

      const quadrado = new THREE.Mesh(
        new THREE.PlaneGeometry(FOTO_LARGURA, FOTO_ALTURA),
        new THREE.MeshStandardMaterial({ map: textura, roughness: 0.6 })
      );
      quadrado.position.copy(foto.pos);
      quadrado.rotation.y = Math.PI / 2;      // roda 90 graus: fica virado para +x
      polaroids.add(quadrado);
    }

    polaroids.userData.info = POLAROIDS_INFO;   // a main usa esta info para preencher a aba
  });
}


// =================================================================================
// 3) INTERACAO (chamada pelo main): devolve as polaroids se o rato estiver em cima, senao null
const raio = new THREE.Raycaster();

export function ratoNasPolaroids(rato, camera) {
  if (!polaroids) return null;
  raio.setFromCamera(new THREE.Vector2(rato.x, -rato.y), camera); // rato.y e +1 p/ baixo, Raycaster e +1 p/ cima
  return raio.intersectObject(polaroids, true).length > 0 ? polaroids : null;
}
