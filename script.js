/* =====================================================================
   PORTFÓLIO PEDRO ALVES — script.js
   Responsável por: menu mobile, alternância de tema, montagem dos cards
   de projetos e validação/simulação de envio do formulário de contato.
   ===================================================================== */

document.addEventListener('DOMContentLoaded', function () {

  /* -------------------------------------------------------------
     1. ANO ATUAL NO RODAPÉ
     ------------------------------------------------------------- */
  document.getElementById('anoAtual').textContent = new Date().getFullYear();


  /* -------------------------------------------------------------
     2. MENU HAMBÚRGUER (MOBILE)
     ------------------------------------------------------------- */
  const menuToggle = document.getElementById('menuToggle');
  const mainNav = document.getElementById('mainNav');

  menuToggle.addEventListener('click', function () {
    const aberto = mainNav.classList.toggle('is-open');
    menuToggle.classList.toggle('is-open', aberto);
    menuToggle.setAttribute('aria-expanded', aberto);
  });

  // Fecha o menu automaticamente ao clicar em um link (útil no celular)
  document.querySelectorAll('.nav-link').forEach(function (link) {
    link.addEventListener('click', function () {
      mainNav.classList.remove('is-open');
      menuToggle.classList.remove('is-open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });


  /* -------------------------------------------------------------
     3. ALTERNÂNCIA DE TEMA CLARO/ESCURO
     Troca o atributo data-theme na tag <html>, que por sua vez
     ativa as variáveis CSS de tema escuro definidas em style.css.
     ------------------------------------------------------------- */
  const themeToggle = document.getElementById('themeToggle');
  const htmlEl = document.documentElement;

  themeToggle.addEventListener('click', function () {
    const temaAtual = htmlEl.getAttribute('data-theme');
    const novoTema = temaAtual === 'dark' ? 'light' : 'dark';
    htmlEl.setAttribute('data-theme', novoTema);
    themeToggle.querySelector('.theme-icon').textContent = novoTema === 'dark' ? '◑' : '◐';
  });


  /* -------------------------------------------------------------
     4. DADOS DOS PROJETOS E MONTAGEM DOS CARDS
     Mantendo os dados em arrays separados do HTML facilita
     futuras atualizações do portfólio.
     ------------------------------------------------------------- */
  const projetosGithub = [
    {
      nome: 'portfolio',
      descricao: 'Repositório com o código-fonte deste portfólio pessoal.',
      url: 'https://github.com/ph-alv/portfolio',
      capa: 'images/portfolio.png'
    },
    {
      nome: 'nft-bored-ape',
      descricao: 'Landing page de coleção NFT, construída com HTML e CSS.',
      url: 'https://github.com/ph-alv/nft-bored-ape',
      capa: 'images/nft-bored-ape.png'
    },
    {
      nome: 'nft-frontend-mentor',
      descricao: 'Desafio de front-end do Frontend Mentor com foco em NFT.',
      url: 'https://github.com/ph-alv/nft-frontend-mentor',
      capa: 'images/nft-frontend-mentor.png'
    },
    {
      nome: 'previsao-tempo',
      descricao: 'Aplicação de previsão do tempo com consumo de API e JavaScript.',
      url: 'https://github.com/ph-alv/previsao-tempo',
      capa: 'images/previsao-tempo.png'
    }
  ];

  const projetosNetlify = [
    {
      nome: 'ValoMastery',
      descricao: 'Landing page de tráfego para o nicho de coaching em Valorant.',
      url: 'https://valomastery.netlify.app/',
      capa: 'images/valomastery.png'
    },
    {
      nome: 'Guia SISU/ProUni',
      descricao: 'Landing page para captação de leads sobre ingresso na faculdade.',
      url: 'https://guiasisuprouni.netlify.app/',
      capa: 'images/guia-sisu-prouni.png'
    },
    {
      nome: 'Receita Mestre',
      descricao: 'Landing page de vendas para o nicho de culinária.',
      url: 'https://receitamestre.netlify.app/',
      capa: 'images/receita-mestre.png'
    },
    {
      nome: 'Kit Aprenda Mais',
      descricao: 'Landing page de vendas de material de estudos.',
      url: 'https://kitaprendamais.netlify.app/',
      capa: 'images/kit-aprenda-mais.png'
    }
  ];

  // Pares de cores (início/fim do gradiente) usados como capa de reserva
  // (fallback) caso um projeto não tenha uma imagem definida.
  const capas = [
    ['#16233F', '#A9812F'],
    ['#2C4370', '#C9A227'],
    ['#1D2230', '#8C6A22'],
    ['#16233F', '#D8B45E']
  ];

  // Função genérica que recebe uma lista de projetos e o container onde
  // os cards devem ser inseridos, evitando repetição de código.
  function montarCards(lista, containerId) {
    const container = document.getElementById(containerId);
    lista.forEach(function (projeto, indice) {
      const card = document.createElement('article');
      card.className = 'project-card reveal';

      let capaHtml;
      if (projeto.capa) {
        // Projeto com print/imagem real: exibe a imagem como capa do card
        capaHtml = '<div class="card-cover card-cover-img">' +
          '<img src="' + projeto.capa + '" alt="Captura de tela do projeto ' + projeto.nome + '" loading="lazy">' +
          '</div>';
      } else {
        // Sem imagem cadastrada: usa a capa de gradiente com a inicial do nome
        const cor = capas[indice % capas.length];
        const inicial = projeto.nome.trim().charAt(0).toUpperCase();
        capaHtml = '<div class="card-cover" style="--cover-start:' + cor[0] + '; --cover-end:' + cor[1] + ';">' +
          '<span class="card-cover-icon">' + inicial + '</span>' +
          '</div>';
      }

      card.innerHTML =
        capaHtml +
        '<h4>' + projeto.nome + '</h4>' +
        '<p>' + projeto.descricao + '</p>' +
        '<a class="card-link" href="' + projeto.url + '" target="_blank" rel="noopener noreferrer">Visitar ↗</a>';

      container.appendChild(card);
    });
  }

  montarCards(projetosGithub, 'githubProjects');
  montarCards(projetosNetlify, 'netlifyProjects');


  /* -------------------------------------------------------------
     4.1 EFEITO "TILT" 3D NOS CARDS AO PASSAR O MOUSE
     Inclina levemente o card na direção do cursor, dando uma
     sensação de profundidade. Ignorado em telas sem mouse.
     ------------------------------------------------------------- */
  if (window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.project-card').forEach(function (card) {
      card.addEventListener('mousemove', function (evento) {
        const rect = card.getBoundingClientRect();
        const x = evento.clientX - rect.left;
        const y = evento.clientY - rect.top;
        const centroX = rect.width / 2;
        const centroY = rect.height / 2;
        const rotY = ((x - centroX) / centroX) * 6;  // graus de rotação no eixo Y
        const rotX = ((centroY - y) / centroY) * 6;  // graus de rotação no eixo X

        card.style.transform =
          'perspective(700px) rotateX(' + rotX + 'deg) rotateY(' + rotY + 'deg) translateY(-4px)';
      });

      card.addEventListener('mouseleave', function () {
        card.style.transform = '';
      });
    });
  }


  /* -------------------------------------------------------------
     5. VALIDAÇÃO E SIMULAÇÃO DE ENVIO DO FORMULÁRIO DE CONTATO
     ------------------------------------------------------------- */
  const form = document.getElementById('contactForm');
  const modalOverlay = document.getElementById('modalOverlay');
  const modalClose = document.getElementById('modalClose');

  // Expressão regular simples para validar o formato "usuario@dominio.com"
  const regexEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  function mostrarErro(campoId, mensagem) {
    const campo = document.getElementById(campoId);
    const erroId = 'erro' + campoId.charAt(0).toUpperCase() + campoId.slice(1);
    document.getElementById(erroId).textContent = mensagem;
    campo.closest('.form-field').classList.add('has-error');
  }

  function limparErro(campoId) {
    const campo = document.getElementById(campoId);
    const erroId = 'erro' + campoId.charAt(0).toUpperCase() + campoId.slice(1);
    document.getElementById(erroId).textContent = '';
    campo.closest('.form-field').classList.remove('has-error');
  }

  form.addEventListener('submit', function (evento) {
    evento.preventDefault(); // impede o recarregamento da página

    const nome = document.getElementById('nome').value.trim();
    const email = document.getElementById('email').value.trim();
    const mensagem = document.getElementById('mensagem').value.trim();

    // Limpa mensagens de erro de tentativas anteriores
    ['nome', 'email', 'mensagem'].forEach(limparErro);

    let formularioValido = true;

    if (nome === '') {
      mostrarErro('nome', 'Por favor, informe seu nome.');
      formularioValido = false;
    }

    if (email === '') {
      mostrarErro('email', 'Por favor, informe seu e-mail.');
      formularioValido = false;
    } else if (!regexEmail.test(email)) {
      mostrarErro('email', 'Informe um e-mail em um formato válido (ex: usuario@dominio.com).');
      formularioValido = false;
    }

    if (mensagem === '') {
      mostrarErro('mensagem', 'Por favor, escreva uma mensagem.');
      formularioValido = false;
    }

    if (!formularioValido) {
      return; // interrompe o envio caso algum campo esteja inválido
    }

    // Simulação de envio: como não há back-end, apenas limpamos o
    // formulário e exibimos a mensagem de confirmação em um modal.
    form.reset();
    modalOverlay.classList.add('is-visible');
  });

  // Fecha o modal ao clicar no botão ou fora da caixa de diálogo
  modalClose.addEventListener('click', function () {
    modalOverlay.classList.remove('is-visible');
  });
  modalOverlay.addEventListener('click', function (evento) {
    if (evento.target === modalOverlay) {
      modalOverlay.classList.remove('is-visible');
    }
  });


  /* -------------------------------------------------------------
     6. BARRA DE PROGRESSO DE ROLAGEM
     Preenche uma barra fina no topo da página proporcionalmente
     ao quanto o usuário já rolou o conteúdo.
     ------------------------------------------------------------- */
  const scrollProgress = document.getElementById('scrollProgress');

  function atualizarProgresso() {
    const alturaTotal = document.documentElement.scrollHeight - window.innerHeight;
    const rolado = window.scrollY;
    const porcentagem = alturaTotal > 0 ? (rolado / alturaTotal) * 100 : 0;
    scrollProgress.style.width = porcentagem + '%';
  }

  window.addEventListener('scroll', atualizarProgresso);
  atualizarProgresso();


  /* -------------------------------------------------------------
     7. ANIMAÇÃO DE ENTRADA AO ROLAR (SCROLL REVEAL)
     Observa todos os elementos com a classe .reveal e adiciona
     .is-visible assim que eles entram na área visível da tela,
     com um pequeno atraso escalonado entre itens vizinhos.
     ------------------------------------------------------------- */
  const elementosReveal = document.querySelectorAll('.reveal');

  const observer = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (entrada, indice) {
      if (entrada.isIntersecting) {
        setTimeout(function () {
          entrada.target.classList.add('is-visible');
        }, indice * 60); // pequeno efeito cascata entre elementos próximos
        observer.unobserve(entrada.target);
      }
    });
  }, { threshold: 0.15 });

  elementosReveal.forEach(function (el) { observer.observe(el); });

});
