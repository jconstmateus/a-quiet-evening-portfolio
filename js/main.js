// Programa principal que chama os elementos necessarios
// Define a posicao e alvo da camara
// Define luz ambiente (hemisphere) e do sol
// Define interacao com o rato e musica

import * as THREE from 'three';
import { criarQuarto, COR_PAREDE } from './quarto.js';
import { criarEntrada, animarPorta, abrirPorta, ratoNaPorta } from './entrada.js';
import { criarSecretaria } from './secretaria.js';
import { criarPrateleira } from './prateleira.js';
import { criarProjetos, ratoNoProjeto } from './projetos.js';
import { criarRadio, ratoNoRadio } from './radio.js';
import { criarVista } from './vista.js';
import { criarLavaLamp, animarLava } from './lavalamp.js';
import { criarDecoracao } from './decoracao.js';
import { criarPolaroids, ratoNasPolaroids } from './polaroids.js';
import { criarCao, animarCao, ratoNoCao, fazerFestas } from './cao.js';

// =========================================================================
// 1) DEFINICAO CONSTANTES MODIFICAVEIS
// Referencial: origem (0,0,0) no chao, ao centro do quarto.

// CAMARA ...........................................................................................
// Em vetores de 3 elementos
const CAMARA_POS = new THREE.Vector3(0.55, 1.72, -0.8);    // posicao sentada, semelhante a altura dos olhos
const CAMARA_ALVO = new THREE.Vector3(-0.05, 1.45, -3.6);  // vista para secretaria
const CAMARA_FOV = 50;

// ENTRADA: a camara comeca fora do quarto, em frente a porta) ...................................................
const ENTRADA_POS = new THREE.Vector3(1.0, 1.7, 6.0);       // 4 m a frente da porta, do lado de fora
const ENTRADA_ALVO = new THREE.Vector3(0.6, 1.4, -3.6);     // olha para dentro, pela porta, para a secretaria
const ENTRADA_DURACAO = 4;                                  // segundos que demora a entrar ate a posicao sentada

// RATO (a camara segue o rato quando esta sentada) ...........................................................
const DESVIO_MAX_X = 2.0;     // maximo que se pode desviar para os lados
const DESVIO_MAX_Y = 1.2;     // maximo que pode subir ou descer
const SUAVIDADE = 1.0;       // fracao do distancia que anda em cada imagem

// APROXIMAR AOS PROJETOS ...........................................................................................
const ZOOM_DISTANCIA = 0.9;   // a que distancia a camara fica do objeto clicado
const SUAVIDADE_ZOOM = 0.08;  // fracao do caminho que a camara anda em cada imagem

// LUZ ...........................................................................................
const LUZ_CIMA_COR = 0xb58ad0;      // luz que vem de cima
const LUZ_BAIXO_COR = 0x6a5070;     // luz que vem de baixo
const LUZ_INTENSIDADE = 1.15;

// SOL ...........................................................................................
const SOL_COR = 0xffb07a;
const SOL_INTENSIDADE = 4.0;
const SOL_POS = new THREE.Vector3(-17.2, 6.75, 3);  // de onde vem a luz: rasante, para passar ao lado da parede da entrada (vai ate x = -10)
const SOL_ALVO = new THREE.Vector3(1, 1.5, -4);     // para onde aponta

// MuSICA AMBIENTE ...........................................................................................
const MUSICA_FICHEIRO = 'assets/audio/musica.mp3';
const VOLUME_ALVO = 0.4;

// =================================================================================
// 2) DEFINICAO SCENE ----------------------------------------------------------------------------------------
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));  // define valor max de densidade de pixeis para 2
renderer.setSize(innerWidth, innerHeight);              // janela inteira do browser
renderer.shadowMap.enabled = true;                      // ativa as sombras na scene
document.body.appendChild(renderer.domElement);

const scene = new THREE.Scene();
scene.background = new THREE.Color(COR_PAREDE);
const camera = new THREE.PerspectiveCamera(CAMARA_FOV, innerWidth / innerHeight, 0.05, 200);


// =================================================================================
// 3) DEFINICAO OBJETOS ---------------------------------------------------------------------------------------------

// LUZ ...........................................................................................
scene.add(new THREE.HemisphereLight(LUZ_CIMA_COR, LUZ_BAIXO_COR, LUZ_INTENSIDADE));   // luz de fim de tarde, arroxeada

// SOL ...........................................................................................
// Raios paralelos com todas as sombras com a mesma direcao
const sol = new THREE.DirectionalLight(SOL_COR, SOL_INTENSIDADE);
sol.position.subVectors(SOL_POS, SOL_ALVO);
sol.castShadow = true;

// caixa da sombra do sol, o quarto deve encaixar toda nela
sol.shadow.camera.left = -10;
sol.shadow.camera.right = 10;
sol.shadow.camera.top = 10;
sol.shadow.camera.bottom = -10;
sol.shadow.camera.far = 35;
sol.shadow.mapSize.set(4096, 4096);         // resolucao do mapa de sombras

scene.add(sol);

// QUARTO (chao, paredes, teto) - quarto.js  .........................................................
criarQuarto(scene);

// ENTRADA (parede de tras com a porta) - entrada.js .........................................................
criarEntrada(scene);

// SECRETARIA (tampo e pernas) - secretaria.js .....................................................
// origem dos objetos que ficam em cima da mesa
const tampo = criarSecretaria(scene);

// PRATELEIRA (tabua e livros) - prateleira.js .....................................................
// origem dos objetos que ficam em cima da prateleira
const prateleira = criarPrateleira(scene);

// PROJETOS (porquinho na prateleira; sushi, monitor e laptop na mesa) - projetos.js .....................................................
criarProjetos(prateleira, tampo);

// RADIO na mesa (clique liga/desliga a musica) - radio.js .....................................................
criarRadio(tampo);

// VISTA JANELA (ceu, arvores) - vista.js .....................................................
criarVista(scene);

// LAVALAMP na mesa - lavalamp.js .....................................................
criarLavaLamp(tampo);

// DECORACAO (tapete, plantas, vaso) - decoracao.js .....................................................
criarDecoracao(scene);

// POLAROIDS na parede do fundo (clique abre a aba) - polaroids.js .....................................................
criarPolaroids(scene);

// CAO - cao.js
criarCao(scene)


// =================================================================================
// 4) INTERACAO --------------------------------------------------------------------------------------------------------------

// RATO: posicao normalizada e aspeto do cursor .........................................................
const rato = { x: 0, y: 0 };                    // inicializa a posicao a zero
let ratoMexeu = false;                          // true se o rato mexeu desde a ultima imagem

addEventListener('pointermove', (e) => {        // quando evento de pointermove for registado
  // normalizar a posicao entre -1 e 1
  rato.x = (e.clientX / innerWidth) * 2 - 1;    // -1= esquerda, +1 = direita
  rato.y = (e.clientY / innerHeight) * 2 - 1;   // -1 = cima, +1= baixo
  ratoMexeu = true;                             // o cursor e atualizado no desenhar, uma vez por imagem
});

// cursores em assets/cursor (24x24 px); os numeros sao o ponto do clique dentro da imagem
const CURSOR_NORMAL = "url('assets/cursor/default_cursor.png') 0 0, auto";

function atualizarCursor() {
  let cursor = CURSOR_NORMAL;                   // tudo o resto: cursor normal

  if (!dentro) {                                // a porta: so a porta e clicavel
    if (ratoNaPorta(rato, camera)) cursor = "url('assets/cursor/action_cursor.png') 0 0, pointer";

  } else if (ratoNoCao(rato, camera)) {         // cao: festas
    cursor = "url('assets/cursor/love_grande.png') 16 16, pointer";   // versao maior (32x32)

  } else if (ratoNoRadio(rato, camera)) {       // radio: mostra o que o clique vai fazer
    const icone = musica.paused ? 'sound_on' : 'mute';
    cursor = `url('assets/cursor/${icone}_grande.png') 15 15, pointer`;   // versao maior (30x30)

  } else if (ratoNoProjeto(rato, camera) || ratoNasPolaroids(rato, camera)) {   // projetos e polaroids: ver
    cursor = "url('assets/cursor/eye.png') 12 12, pointer";
  }

  document.body.style.cursor = cursor;
}


// MUSICA: comeca no primeiro clique; o radio liga/desliga .........................................................
const musica = new Audio(MUSICA_FICHEIRO);
musica.loop = true;
musica.volume = VOLUME_ALVO;

// comeca no primeiro clique, exceto se for no radio 
addEventListener('pointerdown', () => { 
  if (!ratoNoRadio(rato, camera)) musica.play();
 }, { once: true });

function ligarDesligarMusica() {
  if (musica.paused) musica.play();
  else musica.pause();
  atualizarCursor();                            // troca o icone do radio
}


// ENTRADA: comecar a porta, clica, abir e camara entra .........................................................
let dentro = false;                             // false enquanto esta a porta
let tEntrada = 0;                               // segundos desde o clique de entrar

function entrar() {
  abrirPorta();                                 // a porta roda
  dentro = true;                                
  atualizarCursor();
}


// PROJETOS: clicar num projeto aproxima a camara e abre uma aba .........................................................
let focado = false;                             // true so quando aba aberta
const focoPos = new THREE.Vector3();            // para onde a camara vai quando ha foco
const focoAlvo = new THREE.Vector3();           // para onde olha quando ha foco (o centro do objeto)
const aba = document.getElementById('aba');

function abrirProjeto(objeto) {
  // determina o centro do objeto (alguns objetos como o monitor tem origem fora)
  new THREE.Box3().setFromObject(objeto).getCenter(focoAlvo);
  // a camara fica a ZOOM_DISTANCIA do objeto, na linha entre o objeto e a posicao sentada
  focoPos.subVectors(CAMARA_POS, focoAlvo).setLength(ZOOM_DISTANCIA).add(focoAlvo);
  focado = true;

  // preencher a aba (innerHTML: aceita <b> e <a> escritos no texto)
  document.getElementById('aba-titulo').textContent = objeto.userData.info.titulo;
  document.getElementById('aba-texto').innerHTML = objeto.userData.info.texto;
  aba.classList.add('aberta');                          // abrir a classe "aberta"
}

function fecharProjeto() {
  focado = false;                               // a camara volta a posicao original
  aba.classList.remove('aberta');               // voltar apenas a aba
}

document.getElementById('aba-fechar').addEventListener('click', fecharProjeto); // se evento de click no botao de aba-fechar, chamar fecharProjeto

addEventListener('keydown', (e) => {                                            // se evento de tecla escape for carregada, fecharProjeto()
  if (e.key === 'Escape') 
    fecharProjeto(); 
  });


// CLIQUE: decide o que cada clique faz .........................................................
addEventListener('click', (e) => {
  if (e.target !== renderer.domElement) return;          // cliques na aba nao contam como cliques na cena

  if (!dentro) {                                         // a porta so o clique na porta conta
    if (ratoNaPorta(rato, camera)) entrar();
    return;
  }

  const projeto = ratoNoProjeto(rato, camera) || ratoNasPolaroids(rato, camera);               // qual projeto esta debaixo do rato (ou null)
  if (projeto) abrirProjeto(projeto);                        // se no projeto aproxima e abre a aba

  if (ratoNoCao(rato, camera)) fazerFestas();                // se no cao festas

  if (ratoNoRadio(rato, camera)) ligarDesligarMusica();      // se na radio: liga/desliga a musica
});


// =================================================================================
// 5) CAMARA (chamada em cada imagem pelo desenhar) --------------------------------------------------------------------------
let desvioX = 0;
let desvioY = 0;                                // quanto a cabeca esta virada em relacao ao CAMARA_ALVO, comeca com 0 desvio
const alvo = new THREE.Vector3();               // para onde a camara deve apontar seguindo a posicao do rato
const olhar = ENTRADA_ALVO.clone();             // para onde a camara esta a olhar agora (anda suavemente)

camera.position.copy(ENTRADA_POS);              // comeca a porta

function atualizarCamera(dt) {
  // a cabeca anda uma fracao do caminho ate onde o rato aponta
  desvioX += (rato.x * DESVIO_MAX_X - desvioX) * SUAVIDADE;
  desvioY += (-rato.y * DESVIO_MAX_Y - desvioY) * SUAVIDADE;    // o eixo do y cresce para baixo

  // o alvo e o ponto base mais o desvio
  alvo.set(CAMARA_ALVO.x + desvioX, CAMARA_ALVO.y + desvioY, CAMARA_ALVO.z);

  if (!dentro) {
    // A PORTA fica parada a espera do clique
    camera.position.copy(ENTRADA_POS);
    olhar.copy(ENTRADA_ALVO);

  } else if (tEntrada < ENTRADA_DURACAO) {
    // A ENTRAR: demora ENTRADA_DURACAO segundos com smoothstep comeca e acaba devagar
    tEntrada += dt;                                               // conta o tempo desde o clique
    const p = THREE.MathUtils.smoothstep(tEntrada / ENTRADA_DURACAO, 0, 1);
    camera.position.lerpVectors(ENTRADA_POS, CAMARA_POS, p);      // ponto entre a porta e a cadeira
    olhar.lerpVectors(ENTRADA_ALVO, alvo, p);

  } else {
    // NO QUARTO com foco vai ate ao objeto senao volta fica na posicao sentada a seguir o rato apenas
    camera.position.lerp(focado ? focoPos : CAMARA_POS, SUAVIDADE_ZOOM);
    olhar.lerp(focado ? focoAlvo : alvo, SUAVIDADE_ZOOM);
  }
  camera.lookAt(olhar);
}


// =================================================================================
// 6) MONTAGEM --------------------------------------------------------------------------------------------------------------
const relogio = new THREE.Clock();
let tAnterior = 0;

function desenhar() {
  const t = relogio.getElapsedTime();
  const dt = t - tAnterior;          // tempo desde a imagem anterior
  tAnterior = t;

  animarLava(t);
  animarCao(dt);
  animarPorta();
  atualizarCamera(dt);

  if (ratoMexeu) {                   // so testa o cursor uma vez por imagem (o rato dispara muitos mais eventos)
    atualizarCursor();
    ratoMexeu = false;
  }

  renderer.render(scene, camera);
  requestAnimationFrame(desenhar); // repete ciclo ao pedir ao browser chamada da funcao
}

THREE.DefaultLoadingManager.onLoad = desenhar;   // primeira chamada so quando todos os modelos .glb acabarem de carregar

addEventListener('resize', () => {          // caso a janela mude de tamanho
  camera.aspect = innerWidth / innerHeight; // atualiza proporcao da janela
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});
