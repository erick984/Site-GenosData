
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // MENU RESPONSIVO
  // =====================================

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");

  menuToggle.addEventListener("click", () => {
    const open = navLinks.classList.toggle("open");
    menuToggle.textContent = open ? "✕" : "☰";
    menuToggle.setAttribute("aria-expanded", String(open));
    menuToggle.setAttribute(
      "aria-label",
      open ? "Fechar menu" : "Abrir menu"
    );
  });

  document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
      navLinks.classList.remove("open");
      menuToggle.textContent = "☰";
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });

  // =====================================
  // INFORMAÇÕES SOBRE LIMS E ELN
  // =====================================

  const systems = {
    lims: {
      badge: "LABORATORY INFORMATION MANAGEMENT SYSTEM",
      title: "O que é LIMS?",
      description:
        "O LIMS é um Sistema de Gerenciamento de " +
        "Informações Laboratoriais. Ele organiza " +
        "amostras, testes, resultados e processos, " +
        "ajudando a manter a rastreabilidade das " +
        "atividades realizadas em um laboratório.",
      benefits: [
        "Cadastro e identificação de amostras",
        "Acompanhamento das análises",
        "Registro e consulta de resultados",
        "Controle de fluxos de trabalho",
        "Geração de relatórios"
      ],
      symbol: "LIMS"
    },

    eln: {
      badge: "ELECTRONIC LABORATORY NOTEBOOK",
      title: "O que é ELN?",
      description:
        "O ELN é um Caderno Eletrônico de Laboratório. " +
        "Ele permite documentar experimentos, protocolos, " +
        "observações e resultados científicos digitalmente, " +
        "facilitando a organização da pesquisa e a " +
        "colaboração entre pesquisadores.",
      benefits: [
        "Criação de registros de experimentos",
        "Documentação de protocolos científicos",
        "Anexação de arquivos e observações",
        "Organização dos dados de pesquisa",
        "Compartilhamento de informações"
      ],
      symbol: "ELN"
    }
  };

  const systemPanel = document.getElementById("systemPanel");
  const systemTabs = [...document.querySelectorAll(
    "[data-system]"
  )];

  function renderSystem(name) {
    const system = systems[name];
    if (!system) return;

    systemPanel.innerHTML = `
      <div class="system-text">
        <span class="system-badge">${system.badge}</span>
        <h3>${system.title}</h3>
        <p>${system.description}</p>
        <ul class="system-benefits">
          ${system.benefits.map(
            benefit => `<li>${benefit}</li>`
          ).join("")}
        </ul>
      </div>

      <div class="system-art">
        <span>${system.symbol}</span>
      </div>
    `;

    systemTabs.forEach(tab => {
      const active = tab.dataset.system === name;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });

    systemPanel.setAttribute(
      "aria-labelledby",
      `system-tab-${name}`
    );
  }

  systemTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      renderSystem(tab.dataset.system);
    });

    tab.addEventListener("keydown", event => {
      const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
      if (!keys.includes(event.key)) return;

      event.preventDefault();
      let next = index;

      if (event.key === "ArrowRight") {
        next = (index + 1) % systemTabs.length;
      }

      if (event.key === "ArrowLeft") {
        next = (index - 1 + systemTabs.length)
          % systemTabs.length;
      }

      if (event.key === "Home") next = 0;
      if (event.key === "End") next = systemTabs.length - 1;

      systemTabs[next].focus();
      renderSystem(systemTabs[next].dataset.system);
    });
  });

  renderSystem("lims");

  // =====================================
  // TUTORIAL PASSO A PASSO
  // =====================================

  const tutorials = {
    lims: [
      {
        title: "Primeiro acesso",
        icon: "⌘",
        description:
          "Acesse o software LIMS com seu usuário e senha. " +
          "No painel principal, procure as seções de " +
          "amostras, análises, resultados e relatórios. " +
          "Os nomes podem variar conforme o sistema.",
        example:
          "Um analista entra na plataforma e consulta " +
          "as amostras que precisam ser analisadas."
      },
      {
        title: "Cadastrar amostras",
        icon: "◈",
        description:
          "Abra a área de amostras e selecione a opção " +
          "de novo cadastro. Preencha os campos solicitados, " +
          "como código, origem, data de coleta, tipo de " +
          "material e responsável. Salve o registro.",
        example:
          "Uma amostra de água é cadastrada com o código " +
          "AM-001 para que possa ser acompanhada."
      },
      {
        title: "Definir análises",
        icon: "⚗",
        description:
          "Selecione a amostra cadastrada e associe " +
          "os testes que devem ser realizados. Dependendo " +
          "do software, também é possível selecionar " +
          "métodos, equipamentos, responsáveis e prazos.",
        example:
          "A amostra AM-001 recebe solicitações de " +
          "análise de pH e condutividade."
      },
      {
        title: "Registrar resultados",
        icon: "▤",
        description:
          "Após a realização dos testes, abra a análise " +
          "correspondente e registre os resultados obtidos. " +
          "Confira as unidades e os dados. Alguns LIMS " +
          "também importam informações de equipamentos.",
        example:
          "O analista registra o valor de pH medido e " +
          "associa o resultado à amostra AM-001."
      },
      {
        title: "Revisar e validar",
        icon: "✓",
        description:
          "Confira os dados registrados e verifique " +
          "possíveis inconsistências. Quando o procedimento " +
          "exigir, encaminhe os resultados para revisão " +
          "e aprovação por um profissional autorizado.",
        example:
          "O responsável técnico verifica os registros " +
          "e aprova o resultado antes da liberação."
      },
      {
        title: "Gerar relatórios",
        icon: "▣",
        description:
          "Acesse a área de relatórios, selecione " +
          "as amostras e os resultados desejados e " +
          "gere o documento. Verifique o histórico " +
          "e as informações de rastreabilidade.",
        example:
          "O laboratório gera um relatório com os " +
          "resultados aprovados da amostra AM-001."
      }
    ],

    eln: [
      {
        title: "Acessar o caderno",
        icon: "⌘",
        description:
          "Entre no ELN com suas credenciais. " +
          "No painel principal, localize seus projetos, " +
          "cadernos e registros científicos. Abra " +
          "o projeto em que deseja trabalhar.",
        example:
          "Uma pesquisadora acessa seu projeto " +
          "de desenvolvimento de novos materiais."
      },
      {
        title: "Criar experimento",
        icon: "✳",
        description:
          "Dentro do projeto, escolha a opção de criar " +
          "experimento ou novo registro. Informe o título, " +
          "a data, o objetivo e outras informações solicitadas.",
        example:
          "É criado o experimento EXP-001 para avaliar " +
          "uma formulação experimental."
      },
      {
        title: "Registrar protocolo",
        icon: "▤",
        description:
          "Documente o procedimento que será utilizado. " +
          "Inclua materiais, reagentes, equipamentos, " +
          "quantidades e as etapas do experimento. " +
          "Descreva as informações de forma clara.",
        example:
          "A pesquisadora registra os materiais " +
          "e a sequência de preparação das amostras."
      },
      {
        title: "Adicionar observações",
        icon: "◎",
        description:
          "Durante a execução, registre observações, " +
          "alterações e resultados preliminares. " +
          "Dependendo do ELN, é possível adicionar " +
          "imagens, tabelas, gráficos e arquivos.",
        example:
          "A pesquisadora adiciona fotografias das " +
          "amostras e observações sobre suas características."
      },
      {
        title: "Analisar resultados",
        icon: "⌁",
        description:
          "Organize os dados coletados, compare resultados " +
          "e registre interpretações e conclusões. " +
          "Quando necessário, relacione o experimento " +
          "a registros anteriores.",
        example:
          "Os dados são comparados aos de experimentos " +
          "anteriores para identificar diferenças relevantes."
      },
      {
        title: "Salvar e compartilhar",
        icon: "✓",
        description:
          "Salve o registro do experimento. Se o software " +
          "permitir, compartilhe com colegas ou encaminhe " +
          "para revisão. Alguns ELNs possuem assinatura " +
          "eletrônica e histórico de alterações.",
        example:
          "A pesquisadora finaliza o registro e " +
          "disponibiliza os resultados para revisão da equipe."
      }
    ]
  };

  // =====================================
  // ELEMENTOS DO TUTORIAL
  // =====================================

  const tutorialTabs = [...document.querySelectorAll(
    "[data-tutorial]"
  )];

  const tutorialPanel =
    document.getElementById("tutorialPanel");

  const tutorialSteps =
    document.getElementById("tutorialSteps");

  const tutorialTitle =
    document.getElementById("tutorialTitle");

  const tutorialDescription =
    document.getElementById("tutorialDescription");

  const tutorialExample =
    document.getElementById("tutorialExample");

  const tutorialIcon =
    document.getElementById("tutorialIcon");

  const tutorialLabel =
    document.getElementById("tutorialLabel");

  const tutorialCounter =
    document.getElementById("tutorialCounter");

  const tutorialPercent =
    document.getElementById("tutorialPercent");

  const tutorialProgressBar =
    document.getElementById("tutorialProgressBar");

  const tutorialPrev =
    document.getElementById("tutorialPrev");

  const tutorialNext =
    document.getElementById("tutorialNext");

  const tutorialRestart =
    document.getElementById("tutorialRestart");

  let currentTutorial = "lims";
  let currentStep = 0;
  let tutorialCompleted = false;

  // =====================================
  // EXIBIR AS ETAPAS
  // =====================================

  function renderTutorial() {
    const steps = tutorials[currentTutorial];
    const step = steps[currentStep];
    const total = steps.length;

    const progress = Math.round(
      ((currentStep + 1) / total) * 100
    );

    tutorialIcon.textContent =
      tutorialCompleted ? "✓" : step.icon;

    tutorialTitle.textContent =
      tutorialCompleted
        ? "Tutorial concluído!"
        : step.title;

    tutorialDescription.textContent =
      tutorialCompleted
        ? "Você terminou todas as etapas e agora " +
          "conhece o funcionamento básico desse sistema."
        : step.description;

    tutorialExample.textContent =
      tutorialCompleted
        ? "Este é um treinamento educativo. Para utilizar " +
          "um software real, siga os procedimentos do laboratório."
        : step.example;

    tutorialLabel.textContent =
      tutorialCompleted
        ? "APRENDIZADO CONCLUÍDO"
        : `PASSO ${String(currentStep + 1).padStart(2, "0")}`;

    tutorialCounter.textContent =
      `Etapa ${currentStep + 1} de ${total}`;

    tutorialPercent.textContent = `${progress}%`;
    tutorialProgressBar.style.width = `${progress}%`;

    tutorialPrev.disabled = currentStep === 0;
    tutorialNext.hidden = tutorialCompleted;
    tutorialRestart.hidden = !tutorialCompleted;

    tutorialNext.textContent =
      currentStep === total - 1
        ? "Concluir tutorial ✓"
        : "Próxima etapa →";

    tutorialSteps.innerHTML = "";

    steps.forEach((item, index) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = "tutorial-step";

      if (index === currentStep) {
        button.classList.add("active");
        button.setAttribute("aria-current", "step");
      }

      if (index < currentStep || tutorialCompleted) {
        button.classList.add("completed");
      }

      const number = document.createElement("span");
      number.className = "step-number";

      number.textContent =
        index < currentStep || tutorialCompleted
          ? "✓"
          : String(index + 1).padStart(2, "0");

      const title = document.createElement("span");
      title.textContent = item.title;

      button.append(number, title);

      button.addEventListener("click", () => {
        currentStep = index;
        tutorialCompleted = false;
        renderTutorial();
      });

      tutorialSteps.appendChild(button);
    });

    tutorialTabs.forEach(tab => {
      const active =
        tab.dataset.tutorial === currentTutorial;

      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
    });

    tutorialPanel.setAttribute(
      "aria-labelledby",
      `tutorial-tab-${currentTutorial}`
    );
  }

  // =====================================
  // TROCAR ENTRE TUTORIAL LIMS E ELN
  // =====================================

  function selectTutorial(name) {
    if (!tutorials[name]) return;

    currentTutorial = name;
    currentStep = 0;
    tutorialCompleted = false;
    renderTutorial();
  }

  tutorialTabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
      selectTutorial(tab.dataset.tutorial);
    });

    tab.addEventListener("keydown", event => {
      const keys = ["ArrowRight", "ArrowLeft", "Home", "End"];
      if (!keys.includes(event.key)) return;

      event.preventDefault();
      let next = index;

      if (event.key === "ArrowRight") {
        next = (index + 1) % tutorialTabs.length;
      }

      if (event.key === "ArrowLeft") {
        next = (index - 1 + tutorialTabs.length)
          % tutorialTabs.length;
      }

      if (event.key === "Home") next = 0;
      if (event.key === "End") {
        next = tutorialTabs.length - 1;
      }

      tutorialTabs[next].focus();
      selectTutorial(tutorialTabs[next].dataset.tutorial);
    });
  });

  // =====================================
  // BOTÕES DO TUTORIAL
  // =====================================

  tutorialNext.addEventListener("click", () => {
    const total = tutorials[currentTutorial].length;

    if (currentStep < total - 1) {
      currentStep++;
    } else {
      tutorialCompleted = true;
    }

    renderTutorial();
  });

  tutorialPrev.addEventListener("click", () => {
    if (currentStep > 0) {
      currentStep--;
      tutorialCompleted = false;
      renderTutorial();
    }
  });

  tutorialRestart.addEventListener("click", () => {
    currentStep = 0;
    tutorialCompleted = false;
    renderTutorial();
  });

  renderTutorial();

  // =====================================
  // PERGUNTAS FREQUENTES
  // =====================================

  const faqItems = document.querySelectorAll(".faq-item");

  faqItems.forEach(item => {
    const button = item.querySelector(".faq-question");
    const answer = item.querySelector(".faq-answer");

    button.addEventListener("click", () => {
      const wasOpen = item.classList.contains("open");

      faqItems.forEach(other => {
        other.classList.remove("open");
        other.querySelector(".faq-question")
          .setAttribute("aria-expanded", "false");
        other.querySelector(".faq-answer").hidden = true;
      });

      if (!wasOpen) {
        item.classList.add("open");
        answer.hidden = false;
        button.setAttribute("aria-expanded", "true");
      }
    });
  });

  // =====================================
  // ANIMAÇÕES AO ROLAR
  // =====================================

  const revealElements =
    document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, {
      threshold: 0.1,
      rootMargin: "0px 0px -30px 0px"
    });

    revealElements.forEach(element => {
      observer.observe(element);
    });
  } else {
    revealElements.forEach(element => {
      element.classList.add("visible");
    });
  }

  // =====================================
  // MENU ATIVO E VOLTAR AO TOPO
  // =====================================

  const header = document.getElementById("header");
  const backToTop = document.getElementById("backToTop");
  const sections = document.querySelectorAll("main section[id]");

  const menuLinks = document.querySelectorAll(
    ".nav-links a:not(.nav-cta)"
  );

  function updateScroll() {
    header.classList.toggle(
      "scrolled",
      window.scrollY > 50
    );

    backToTop.classList.toggle(
      "visible",
      window.scrollY > 450
    );

    let activeId = "inicio";
    const position = window.scrollY + 150;

    sections.forEach(section => {
      if (position >= section.offsetTop) {
        activeId = section.id;
      }
    });

    menuLinks.forEach(link => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === `#${activeId}`
      );
    });
  }

  window.addEventListener("scroll", updateScroll, {
    passive: true
  });

  updateScroll();

  backToTop.addEventListener("click", () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });
  });

  // =====================================
  // ANO AUTOMÁTICO
  // =====================================

  document.getElementById("currentYear").textContent =
    new Date().getFullYear();

});
