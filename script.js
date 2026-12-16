// 1. Animação de revelação ao rolar a página
const elementos = document.querySelectorAll(
  "section:not(#inicio), article"
);

elementos.forEach((elemento, indice) => {
  elemento.classList.add("revelar");
  if (elemento.tagName === "ARTICLE") {
    elemento.style.setProperty("--atraso", `${indice * 120}ms`);
  }
});

const observador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("visivel");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.12 });

elementos.forEach((elemento) => observador.observe(elemento));

// 2. Barra de progresso de leitura no topo
const progresso = document.createElement("div");
progresso.id = "progresso";
document.body.appendChild(progresso);

function atualizarProgresso() {
  const altura = document.documentElement.scrollHeight - window.innerHeight;
  const porcentagem = altura > 0 ? (window.scrollY / altura) * 100 : 0;
  progresso.style.width = `${porcentagem}%`;
}

window.addEventListener("scroll", atualizarProgresso);
atualizarProgresso();

// 3. Destaque do link ativo no menu de navegação
const secoes = document.querySelectorAll("main section[id]");
const links = document.querySelectorAll("nav a");

const menuObservador = new IntersectionObserver((entradas) => {
  entradas.forEach((entrada) => {
    if (entrada.isIntersecting) {
      links.forEach((link) => {
        link.classList.toggle(
          "ativo",
          link.getAttribute("href") === `#${entrada.target.id}`
        );
      });
    }
  });
}, { threshold: 0.3 });

secoes.forEach((secao) => menuObservador.observe(secao));

// 4. Botão de voltar ao topo
const voltarTopo = document.createElement("button");
voltarTopo.id = "voltar-topo";
voltarTopo.innerHTML = "↑";
voltarTopo.setAttribute("aria-label", "Voltar ao início");
voltarTopo.title = "Voltar ao início";
document.body.appendChild(voltarTopo);

window.addEventListener("scroll", () => {
  voltarTopo.classList.toggle("mostrar", window.scrollY > 400);
});

voltarTopo.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// 5. Funcionamento do Carrossel
const slides = document.querySelectorAll(".slide");
const pontos = document.querySelectorAll(".ponto");
const btnAnterior = document.querySelector(".anterior");
const btnProximo = document.querySelector(".proximo");
let indiceAtual = 0;

function mostrarSlide(index) {
  slides.forEach((slide, i) => {
    slide.classList.toggle("ativo", i === index);
  });
  pontos.forEach((ponto, i) => {
    ponto.classList.toggle("ativo", i === index);
  });
}

function proximoSlide() {
  indiceAtual = (indiceAtual + 1) % slides.length;
  mostrarSlide(indiceAtual);
}

function slideAnterior() {
  indiceAtual = (indiceAtual - 1 + slides.length) % slides.length;
  mostrarSlide(indiceAtual);
}

if (btnProximo && btnAnterior) {
  btnProximo.addEventListener("click", proximoSlide);
  btnAnterior.addEventListener("click", slideAnterior);
}

pontos.forEach((ponto, i) => {
  ponto.addEventListener("click", () => {
    indiceAtual = i;
    mostrarSlide(indiceAtual);
  });
});