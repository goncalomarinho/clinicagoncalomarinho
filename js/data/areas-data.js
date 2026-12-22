/* ============================
   Áreas de atuação — single source of truth for the homepage grid
   (index.html) and every area's own detail page (e.g. ansiedade.html).

   `icon`/`name`/`flip` drive the homepage card.
   `detailImage`/`title`/`titleLight`/`description`/`manifest` drive the
   detail page's hero and "Quando procurar ajuda" section.
   Every `manifest` list has exactly 8 items (two rows of 4).
   Optional `cta: { lead, headline }` overrides the yellow banner text
   (default in js/components/area-cta.js).
   To add/remove an area, edit this list only.
   ============================ */
window.AREAS = [
  {
    slug: "phda",
    href: "phda.html",
    pageTitle: "PHDA - Perturbação de Hiperatividade e Défice de Atenção | Clínica Gonçalo Marinho",
    color: "white",
    icon: "assets/illustrations/perturbacao-hiperatividade-defice-atencao-img.svg",
    name: "PHDA",
    detailImage: "assets/illustrations/perturbacao-hiperatividade-defice-atencao-img.svg",
    title: "Perturbação de Hiperatividade e Défice de Atenção",
    titleLight: "PHDA",
    description: [
      "<p>É uma perturbação do neurodesenvolvimento que se caracteriza por um padrão persistente de desatenção e/ou hiperatividade-impulsividade.</p>",
      "<ul class=\"area-intro-list\"><li><strong>Desatenção</strong> — dificuldades em manter a atenção, organizar tarefas, gerir o tempo, seguir instruções e concluir atividades, bem como tendência para esquecimentos e erros por distração.</li><li><strong>Hiperatividade e impulsividade</strong> — atividade motora excessiva, dificuldade em permanecer parado, sensação de inquietação interna, tendência para interromper os outros, responder ou tomar decisões precipitadamente e dificuldade em aguardar a sua vez.</li></ul>",
      "<p>As manifestações da PHDA têm início na infância e podem persistir na adolescência e na idade adulta. A sua expressão varia de pessoa para pessoa e ao longo da vida, podendo interferir com o funcionamento académico, profissional, familiar e social.</p>",
      "<p>Em algumas pessoas, a PHDA só é reconhecida e diagnosticada na idade adulta.</p>"
    ],
    manifest: [
      {
        color: "red",
        icon: "assets/icons/linha/focus.svg",
        text: "Dificuldade em manter a atenção e facilidade em distrair-se"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/list-checks.svg",
        text: "Dificuldade em organizar e planear tarefas"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/hourglass.svg",
        text: "Tendência persistente para adiar tarefas"
      },
      {
        color: "white",
        icon: "assets/icons/linha/alarm-clock.svg",
        text: "Dificuldade em gerir o tempo e cumprir prazos"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/calendar-x.svg",
        text: "Esquecimentos frequentes de compromissos e responsabilidades"
      },
      {
        color: "red",
        icon: "assets/icons/linha/flag.svg",
        text: "Dificuldade em iniciar e concluir tarefas"
      },
      {
        color: "white",
        icon: "assets/icons/linha/activity.svg",
        text: "Inquietação interna ou necessidade constante de estar em movimento"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/zap.svg",
        text: "Impulsividade nas decisões, nas respostas ou nas interações sociais"
      }
    ]
  },
  {
    slug: "pea",
    href: "pea.html",
    pageTitle: "PEA - Perturbação do Espetro do Autismo | Clínica Gonçalo Marinho",
    color: "blue",
    icon: "assets/illustrations/perturbacao-espectro-autismo-img.svg",
    name: "Autismo",
    detailImage: "assets/illustrations/perturbacao-espectro-autismo-img.svg",
    title: "Perturbação do Espetro do Autismo",
    titleLight: "PEA",
    description: [
      "<p>É uma perturbação do neurodesenvolvimento cujas características se manifestam em duas áreas principais:</p>",
      "<ul class=\"area-intro-list\"><li><strong>Comunicação e interação social</strong> — dificuldades na partilha de interesses e emoções, na compreensão e utilização da comunicação verbal e não verbal e no desenvolvimento e manutenção de relações interpessoais.</li><li><strong>Padrões restritos e repetitivos de comportamento e interesses</strong> — comportamentos repetitivos, necessidade de rotinas e previsibilidade, interesses intensos e específicos e diferenças no processamento sensorial.</li></ul>",
      "<p>O termo «espetro» traduz a diversidade de formas como o autismo se pode manifestar. As características podem ser mais ou menos visíveis e as necessidades de apoio variam de pessoa para pessoa, entre diferentes áreas da vida e ao longo do tempo.</p>"
    ],
    manifest: [
      {
        color: "red",
        icon: "assets/icons/linha/users.svg",
        text: "Dificuldade em iniciar ou manter interações sociais"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/calendar-clock.svg",
        text: "Necessidade de rotina e previsibilidade e dificuldade em lidar com mudanças"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/volume-2.svg",
        text: "Sensibilidade aumentada ou reduzida a sons, luzes, texturas ou outros estímulos"
      },
      {
        color: "white",
        icon: "assets/icons/linha/puzzle.svg",
        text: "Sensação persistente de não «encaixar» ou de ser diferente"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/message-circle-question.svg",
        text: "Dificuldade em compreender subtilezas da comunicação, como a ironia ou as regras sociais implícitas"
      },
      {
        color: "red",
        icon: "assets/icons/linha/repeat.svg",
        text: "Comportamentos repetitivos ou interesses específicos e intensos"
      },
      {
        color: "white",
        icon: "assets/icons/linha/drama.svg",
        text: "Esforço consciente para adaptar o comportamento às expectativas sociais"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/battery-low.svg",
        text: "Cansaço significativo após interações sociais"
      }
    ]
  },
  {
    slug: "ansiedade",
    href: "ansiedade.html",
    pageTitle: "Ansiedade | Clínica Gonçalo Marinho",
    color: "yellow",
    icon: "assets/illustrations/ansiedade.svg",
    name: "Ansiedade",
    detailImage: "assets/illustrations/ansiedade-img.svg",
    title: "Ansiedade",
    description: [
      "<p>É uma resposta natural do organismo perante situações de stress, incerteza ou ameaça. Quando proporcional ao contexto, pode ajudar-nos a antecipar dificuldades e a preparar uma resposta adequada.</p>",
      "<p>Pode tornar-se problemática quando é excessiva, persistente ou desproporcional à situação, interferindo com o bem-estar, o trabalho, as relações pessoais ou outras atividades do dia a dia.</p>",
      "<p>A ansiedade pode manifestar-se através de alterações nos pensamentos, nas sensações físicas e no comportamento.</p>"
    ],
    manifest: [
      {
        color: "red",
        icon: "assets/icons/linha/brain.svg",
        text: "Preocupação excessiva e difícil de controlar"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/siren.svg",
        text: "Sensação persistente de nervosismo ou alerta"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/door-closed.svg",
        text: "Tendência para evitar situações que provocam ansiedade"
      },
      {
        color: "white",
        icon: "assets/icons/linha/heart-pulse.svg",
        text: "Palpitações, aperto no peito ou sensação de falta de ar"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/biceps-flexed.svg",
        text: "Tensão muscular ou dificuldade em relaxar"
      },
      {
        color: "red",
        icon: "assets/icons/linha/angry.svg",
        text: "Irritabilidade ou impaciência"
      },
      {
        color: "white",
        icon: "assets/icons/linha/focus.svg",
        text: "Dificuldade de concentração"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/moon.svg",
        text: "Dificuldade em adormecer ou manter o sono"
      }
    ]
  },
  {
    slug: "depressao",
    href: "depressao.html",
    pageTitle: "Depressão | Clínica Gonçalo Marinho",
    color: "red",
    icon: "assets/illustrations/depressao-img.svg",
    name: "Depressão",
    flip: true,
    detailImage: "assets/illustrations/depressao-img.svg",
    title: "Depressão",
    description: [
      "<p>É uma perturbação do humor caracterizada por tristeza persistente e/ou perda de interesse ou prazer em atividades anteriormente gratificantes, podendo ser acompanhada por alterações emocionais, cognitivas e físicas.</p>",
      "<p>Distingue-se das oscilações naturais do humor pela intensidade, duração e impacto dos sintomas no dia a dia.</p>",
      "<p>Pode afetar a forma como a pessoa se sente, pensa e age, interferindo com a vida pessoal, familiar, académica e profissional.</p>"
    ],
    manifest: [
      {
        color: "red",
        icon: "assets/icons/linha/frown.svg",
        text: "Tristeza persistente ou sensação de vazio"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/battery-low.svg",
        text: "Falta de energia ou cansaço constante"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/heart-off.svg",
        text: "Perda de interesse ou prazer nas atividades habituais"
      },
      {
        color: "white",
        icon: "assets/icons/linha/moon.svg",
        text: "Alterações no sono ou no apetite"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/brain.svg",
        text: "Dificuldade de concentração, memória ou tomada de decisões"
      },
      {
        color: "red",
        icon: "assets/icons/linha/cloud-rain.svg",
        text: "Sentimentos de culpa, inutilidade ou desesperança"
      },
      {
        color: "white",
        icon: "assets/icons/linha/user-x.svg",
        text: "Irritabilidade ou tendência para o isolamento social"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/clipboard-list.svg",
        text: "Dificuldade em realizar tarefas do dia a dia"
      }
    ]
  },
  {
    slug: "poc",
    href: "poc.html",
    pageTitle: "POC - Perturbação Obsessivo-Compulsiva | Clínica Gonçalo Marinho",
    color: "yellow",
    icon: "assets/illustrations/perturbacao-obsessivo-compulsiva-img.svg",
    name: "POC",
    flip: true,
    detailImage: "assets/illustrations/perturbacao-obsessivo-compulsiva-img.svg",
    title: "Perturbação Obsessivo-Compulsiva",
    titleLight: "POC",
    description: [
      "<p>Caracteriza-se pela presença de obsessões, compulsões ou ambas.</p>",
      "<ul class=\"area-intro-list\"><li><strong>Obsessões</strong> — pensamentos, imagens ou impulsos intrusivos, repetitivos e indesejados que provocam ansiedade ou desconforto.</li><li><strong>Compulsões</strong> — comportamentos ou atos mentais repetitivos que a pessoa sente necessidade de realizar para reduzir a ansiedade, aliviar o desconforto ou prevenir um acontecimento temido.</li></ul>",
      "<p>O alívio proporcionado pelas compulsões é frequentemente temporário, contribuindo para a manutenção do ciclo de obsessões e compulsões.</p>",
      "<p>Estes sintomas podem ocupar uma parte significativa do dia e interferir com a vida pessoal, familiar, académica e profissional.</p>"
    ],
    manifest: [
      {
        color: "red",
        icon: "assets/icons/linha/brain.svg",
        text: "Pensamentos intrusivos e indesejados que provocam ansiedade ou desconforto"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/lock-keyhole.svg",
        text: "Necessidade de verificar repetidamente se algo foi feito"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/bug.svg",
        text: "Medo excessivo de contaminação ou sujidade"
      },
      {
        color: "white",
        icon: "assets/icons/linha/droplets.svg",
        text: "Necessidade de lavar ou limpar repetidamente"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/hash.svg",
        text: "Repetição mental de palavras, números ou frases"
      },
      {
        color: "red",
        icon: "assets/icons/linha/circle-help.svg",
        text: "Dúvidas persistentes e necessidade de obter confirmação ou certeza"
      },
      {
        color: "white",
        icon: "assets/icons/linha/door-closed.svg",
        text: "Evitamento de situações que desencadeiam pensamentos obsessivos"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/ruler.svg",
        text: "Necessidade intensa de ordem, simetria ou alinhamento"
      }
    ]
  },
  {
    slug: "pca",
    href: "pca.html",
    pageTitle: "PCA - Perturbações do Comportamento Alimentar | Clínica Gonçalo Marinho",
    color: "white",
    icon: "assets/illustrations/perturbacao-comportamento-alimentar-img.svg",
    name: "PCA",
    detailImage: "assets/illustrations/perturbacao-comportamento-alimentar-img.svg",
    title: "Perturbações do Comportamento Alimentar",
    titleLight: "PCA",
    description: [
      "<p>As PCA caracterizam-se por alterações persistentes no comportamento alimentar, que podem estar associadas a preocupações excessivas com o peso, a alimentação ou a imagem corporal, com impacto significativo na saúde física, emocional e social.</p>",
      "<p>Entre as principais perturbações do comportamento alimentar incluem-se:</p>",
      "<ul class=\"area-intro-list\"><li>Anorexia Nervosa</li><li>Bulimia Nervosa</li><li>Perturbação de Ingestão Alimentar Compulsiva</li><li>Perturbação Alimentar de Evitamento/Restrição (ARFID)</li></ul>",
      "<p>As PCA podem afetar pessoas de qualquer idade, género ou peso corporal. A identificação e a intervenção precoces são fundamentais para promover a recuperação.</p>"
    ],
    manifest: [
      {
        color: "red",
        icon: "assets/icons/linha/scale.svg",
        text: "Preocupação excessiva com o peso, a alimentação ou a imagem corporal"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/utensils-crossed.svg",
        text: "Restrição alimentar ou adoção de regras alimentares muito rígidas"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/triangle-alert.svg",
        text: "Medo intenso de aumentar de peso"
      },
      {
        color: "white",
        icon: "assets/icons/linha/cookie.svg",
        text: "Episódios de ingestão alimentar com sensação de perda de controlo"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/dumbbell.svg",
        text: "Comportamentos compensatórios, como vómito autoinduzido, jejum ou exercício físico excessivo"
      },
      {
        color: "red",
        icon: "assets/icons/linha/carrot.svg",
        text: "Seletividade alimentar acentuada que compromete a alimentação ou o dia a dia"
      },
      {
        color: "white",
        icon: "assets/icons/linha/frown.svg",
        text: "Sentimentos de culpa, vergonha ou ansiedade associados à alimentação"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/users.svg",
        text: "Evitamento de refeições em grupo ou de situações sociais que envolvam comida"
      }
    ]
  },
  {
    slug: "burnout",
    href: "burnout.html",
    pageTitle: "Burnout | Clínica Gonçalo Marinho",
    color: "red",
    icon: "assets/illustrations/burnout.svg",
    name: "Burnout",
    flip: true,
    detailImage: "assets/illustrations/burnout-img.svg",
    title: "Burnout",
    description: [
      "<p>O burnout, também designado por síndrome de esgotamento profissional, resulta da exposição prolongada a situações de stress no contexto laboral.</p>",
      "<p>Desenvolve-se geralmente de forma gradual, podendo estar associado a um desequilíbrio persistente entre as exigências profissionais e os recursos disponíveis, como o tempo, a autonomia, o apoio e o reconhecimento.</p>",
      "<p>Caracteriza-se por três dimensões principais:</p>",
      "<ul class=\"area-intro-list\"><li><strong>Exaustão física e emocional</strong> — sensação persistente de desgaste e falta de energia.</li><li><strong>Distanciamento em relação ao trabalho</strong> — perda de envolvimento, interesse ou identificação com a atividade profissional.</li><li><strong>Diminuição da eficácia profissional</strong> — dificuldades no desempenho das tarefas e sensação de menor capacidade para corresponder às exigências do trabalho.</li></ul>"
    ],
    manifest: [
      {
        color: "red",
        icon: "assets/icons/linha/battery-low.svg",
        text: "Cansaço persistente, mesmo após períodos de descanso"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/angry.svg",
        text: "Irritabilidade ou menor tolerância à frustração"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/brain.svg",
        text: "Dificuldade de concentração, memória e tomada de decisões"
      },
      {
        color: "white",
        icon: "assets/icons/linha/moon.svg",
        text: "Alterações do sono"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/trending-down.svg",
        text: "Perda de motivação e satisfação com o trabalho"
      },
      {
        color: "red",
        icon: "assets/icons/linha/user-x.svg",
        text: "Distanciamento emocional em relação às tarefas ou aos colegas"
      },
      {
        color: "white",
        icon: "assets/icons/linha/gauge.svg",
        text: "Sensação de diminuição do desempenho profissional"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/laptop.svg",
        text: "Dificuldade em desligar do trabalho, mesmo fora do horário laboral"
      }
    ]
  },
  {
    slug: "perturbacoes-do-sono",
    href: "perturbacoes-do-sono.html",
    pageTitle: "Perturbações do Sono | Clínica Gonçalo Marinho",
    color: "blue",
    icon: "assets/illustrations/sono.svg",
    name: "Perturbações\ndo Sono",
    detailImage: "assets/illustrations/perturbacoes-do-sono-img.svg",
    title: "Perturbações do Sono",
    description: [
      "<p>As perturbações do sono correspondem a um conjunto de condições que afetam a qualidade, a duração ou o ritmo do sono.</p>",
      "<p>O sono desempenha um papel fundamental na saúde física e mental. Alterações persistentes podem comprometer a atenção, a memória, a regulação emocional, o desempenho académico ou profissional e a qualidade de vida.</p>",
      "<p>Entre as perturbações do sono incluem-se:</p>",
      "<ul class=\"area-intro-list\"><li>Insónia</li><li>Apneia Obstrutiva do Sono</li><li>Síndrome das Pernas Inquietas</li><li>Perturbações do Ritmo Circadiano</li><li>Parassonias</li><li>Narcolepsia</li></ul>"
    ],
    manifest: [
      {
        color: "red",
        icon: "assets/icons/linha/bed.svg",
        text: "Dificuldade persistente em adormecer"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/moon-star.svg",
        text: "Despertares frequentes durante a noite ou demasiado precoces"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/battery-low.svg",
        text: "Sensação de sono não reparador"
      },
      {
        color: "white",
        icon: "assets/icons/linha/coffee.svg",
        text: "Sonolência excessiva durante o dia"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/frown.svg",
        text: "Cansaço, irritabilidade ou dificuldade de concentração"
      },
      {
        color: "red",
        icon: "assets/icons/linha/wind.svg",
        text: "Ressonar intensamente ou apresentar pausas respiratórias durante o sono"
      },
      {
        color: "white",
        icon: "assets/icons/linha/footprints.svg",
        text: "Necessidade de movimentar as pernas, sobretudo em repouso e ao anoitecer"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/clock.svg",
        text: "Dificuldade em adormecer e acordar nos horários pretendidos"
      }
    ]
  },
  {
    slug: "sexologia",
    href: "sexologia.html",
    pageTitle: "Sexologia | Clínica Gonçalo Marinho",
    color: "white",
    icon: "assets/illustrations/sexologia.svg",
    name: "Sexologia",
    detailImage: "assets/illustrations/sexologia-img.svg",
    title: "Sexologia",
    description: [
      "<p>A sexualidade é uma dimensão importante da saúde e do bem-estar, influenciada por fatores físicos, psicológicos, emocionais, relacionais e socioculturais.</p>",
      "<p>A Sexologia Clínica dedica-se à avaliação e ao acompanhamento de dificuldades relacionadas com o desejo, a excitação, o orgasmo, a intimidade e o funcionamento sexual.</p>",
      "<p>Estas dificuldades podem surgir em diferentes fases da vida e estar associadas a problemas de saúde física ou mental, a experiências pessoais, a dificuldades relacionais ou aos efeitos de determinados medicamentos.</p>",
      "<p>A abordagem clínica respeita a individualidade, as necessidades e a diversidade das experiências de cada pessoa.</p>"
    ],
    manifest: [
      {
        color: "red",
        icon: "assets/icons/linha/heart-crack.svg",
        text: "Diminuição do desejo sexual que causa desconforto"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/battery-low.svg",
        text: "Dificuldade em atingir ou manter uma ereção"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/flame.svg",
        text: "Dificuldades de excitação ou lubrificação"
      },
      {
        color: "white",
        icon: "assets/icons/linha/timer.svg",
        text: "Ejaculação precoce ou retardada"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/sparkles.svg",
        text: "Dificuldade em atingir o orgasmo"
      },
      {
        color: "red",
        icon: "assets/icons/linha/bandage.svg",
        text: "Dor ou desconforto durante as relações sexuais"
      },
      {
        color: "white",
        icon: "assets/icons/linha/circle-alert.svg",
        text: "Ansiedade relacionada com o desempenho sexual"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/messages-square.svg",
        text: "Dificuldades na intimidade ou na comunicação sobre a sexualidade"
      }
    ]
  },
  {
    slug: "saude-mental",
    href: "saude-mental.html",
    pageTitle: "Saúde Mental | Clínica Gonçalo Marinho",
    color: "blue",
    icon: "assets/illustrations/saude-mental-img.svg",
    name: "Saúde Mental\nda Mulher",
    flip: true,
    detailImage: "assets/illustrations/saude-mental-img.svg",
    title: "Saúde Mental da Mulher",
    description: [
      "<p>A saúde mental da mulher é influenciada por uma combinação de fatores biológicos, psicológicos e sociais, incluindo as variações hormonais, as experiências pessoais, as relações interpessoais e as exigências familiares e profissionais.</p>",
      "<p>Existem períodos de maior vulnerabilidade emocional, nomeadamente em determinadas fases do ciclo menstrual, durante a gravidez, no pós-parto e na transição para a menopausa.</p>",
      "<p>Nestas fases, podem surgir ou agravar-se sintomas de ansiedade, depressão, irritabilidade, alterações do sono e dificuldades de concentração, com impacto no bem-estar e na qualidade de vida.</p>"
    ],
    manifest: [
      {
        color: "red",
        icon: "assets/icons/linha/cloud-rain.svg",
        text: "Sintomas de ansiedade ou depressão persistentes"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/calendar-heart.svg",
        text: "Alterações acentuadas do humor associadas ao ciclo menstrual"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/pill.svg",
        text: "Necessidade de rever a medicação psiquiátrica antes ou durante a gravidez"
      },
      {
        color: "white",
        icon: "assets/icons/linha/heart-handshake.svg",
        text: "Ansiedade, tristeza ou dificuldades de adaptação durante a gravidez"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/baby.svg",
        text: "Alterações emocionais persistentes no pós-parto"
      },
      {
        color: "red",
        icon: "assets/icons/linha/heart-crack.svg",
        text: "Sofrimento emocional associado à infertilidade ou à perda gestacional e perinatal"
      },
      {
        color: "white",
        icon: "assets/icons/linha/thermometer-sun.svg",
        text: "Alterações do humor e do sono associadas à perimenopausa ou menopausa"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/briefcase.svg",
        text: "Sobrecarga emocional relacionada com as exigências pessoais, familiares ou profissionais"
      }
    ]
  },
  {
    slug: "adicoes",
    href: "adicoes.html",
    pageTitle: "Adições e comportamentos aditivos | Clínica Gonçalo Marinho",
    color: "yellow",
    icon: "assets/illustrations/adicoes-img.svg",
    name: "Adições",
    detailImage: "assets/illustrations/adicoes-img.svg",
    title: "Adições e comportamentos aditivos",
    description: [
      "<p>As adições podem estar associadas ao consumo de substâncias, como o álcool, a cannabis ou a cocaína, ou a comportamentos como o jogo a dinheiro, incluindo as apostas desportivas e os jogos de casino online, e os videojogos. Outros comportamentos, como as compras compulsivas ou o uso problemático das redes sociais, também podem causar dificuldades no dia a dia.</p>",
      "<p>Com o tempo, pode tornar-se mais difícil controlar o consumo ou o comportamento. Este pode ocupar um lugar cada vez mais central no dia a dia e afetar a saúde, as relações, o trabalho ou as finanças.</p>"
    ],
    manifest: [
      {
        color: "red",
        icon: "assets/icons/linha/flame.svg",
        text: "Desejo intenso de consumir ou de repetir o comportamento"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/clock.svg",
        text: "Consumir mais ou durante mais tempo do que se pretendia"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/octagon-x.svg",
        text: "Dificuldade em reduzir ou parar, apesar de várias tentativas"
      },
      {
        color: "white",
        icon: "assets/icons/linha/hourglass.svg",
        text: "Passar cada vez mais tempo a consumir ou a pensar no comportamento"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/archive-x.svg",
        text: "Deixar de lado interesses ou responsabilidades"
      },
      {
        color: "red",
        icon: "assets/icons/linha/triangle-alert.svg",
        text: "Continuar apesar das consequências na saúde, nas relações ou no trabalho"
      },
      {
        color: "white",
        icon: "assets/icons/linha/trending-up.svg",
        text: "Precisar de uma quantidade maior da substância para sentir o mesmo efeito"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/frown.svg",
        text: "Sentir mal-estar ao reduzir ou interromper o consumo de uma substância"
      }
    ]
  },
  {
    slug: "pedopsiquiatria",
    href: "pedopsiquiatria.html",
    pageTitle: "Pedopsiquiatria | Clínica Gonçalo Marinho",
    color: "white",
    icon: "assets/illustrations/pedopsiquiatria-img.svg",
    name: "Pedopsiquiatria",
    detailImage: "assets/illustrations/pedopsiquiatria-img.svg",
    title: "Pedopsiquiatria",
    description: [
      "<p>A Pedopsiquiatria, também designada por Psiquiatria da Infância e da Adolescência, é a especialidade médica dedicada à prevenção, avaliação, diagnóstico e tratamento das perturbações da saúde mental em crianças e adolescentes.</p>",
      "<p>Entre os motivos mais frequentes de consulta encontram-se as perturbações de ansiedade, do humor e do neurodesenvolvimento, as dificuldades emocionais e comportamentais e os problemas de adaptação a mudanças ou acontecimentos de vida.</p>",
      "<p>A avaliação tem em conta a fase de desenvolvimento e os contextos familiar, escolar e social da criança ou do adolescente, valorizando o envolvimento da família e, sempre que necessário, a articulação com a escola e outros profissionais de saúde.</p>"
    ],
    manifest: [
      {
        color: "red",
        icon: "assets/icons/linha/ghost.svg",
        text: "Ansiedade intensa ou medos excessivos"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/graduation-cap.svg",
        text: "Dificuldades de atenção, aprendizagem ou rendimento escolar"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/users.svg",
        text: "Dificuldades nas relações familiares ou com os pares"
      },
      {
        color: "white",
        icon: "assets/icons/linha/message-circle.svg",
        text: "Atrasos no desenvolvimento ou dificuldades na comunicação"
      },
      {
        color: "yellow",
        icon: "assets/icons/linha/zap.svg",
        text: "Alterações significativas do comportamento"
      },
      {
        color: "red",
        icon: "assets/icons/linha/cloud-rain.svg",
        text: "Irritabilidade, tristeza ou alterações persistentes do humor"
      },
      {
        color: "white",
        icon: "assets/icons/linha/moon.svg",
        text: "Alterações do sono ou da alimentação"
      },
      {
        color: "blue",
        icon: "assets/icons/linha/shuffle.svg",
        text: "Dificuldade em lidar com mudanças ou acontecimentos de vida"
      }
    ],
    cta: {
      lead: "Se identifica alguns destes sinais no seu filho,",
      headline: "uma avaliação pode ajudar a compreender melhor as suas necessidades."
    }
  }
];
