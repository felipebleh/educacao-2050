// Base de conteúdo do Tutor 2041 — 100% local, instantâneo e sem chaves de API

window.TUTOR_DATA = {
  subjects: [
    {
      id: "filosofia",
      emoji: "🏛️",
      title: "Filosofia",
      subtitle: "Mito da Caverna & Pensamento Crítico",
      topicLabel: "o Mito da Caverna de Platão",
      challenge: {
        question: "No Mito da Caverna, o que representam as 'sombras' na parede?",
        options: [
          {
            text: "Apenas ilusões e versões superficiais da realidade que aceitamos sem questionar",
            correct: true
          },
          {
            text: "A verdade absoluta que não precisa ser investigada",
            correct: false
          },
          {
            text: "Um truque de mágica inventado por Aristóteles",
            correct: false
          }
        ],
        winNote: "Na mosca! Questionar as 'sombras' — inclusive algoritmos e fake news — é o superpoder da Filosofia.",
        retryNote: "Quase! Na verdade, as sombras são as ilusões que a gente toma como verdade quando não olha além da tela ou do costume."
      }
    },
    {
      id: "matematica",
      emoji: "➗",
      title: "Matemática",
      subtitle: "Frações & Proporção sem trauma",
      topicLabel: "frações",
      challenge: {
        question: "O que representa uma fração maior: 1/2 ou 1/4?",
        options: [
          {
            text: "1/2 — porque dividir em 2 partes gera pedaços maiores que dividir em 4",
            correct: true
          },
          {
            text: "1/4 — porque o número 4 é maior que o número 2",
            correct: false
          },
          {
            text: "As duas são exatamente iguais",
            correct: false
          }
        ],
        winNote: "Perfeito! Quanto menor o número de baixo, menos vezes você dividiu o inteiro — então cada pedaço é maior.",
        retryNote: "Boa tentativa! Essa pegadinha engana muita gente: dividir em 2 dá pedaços maiores do que dividir em 4, então 1/2 é maior que 1/4."
      }
    },
    {
      id: "portugues",
      emoji: "✍️",
      title: "Português",
      subtitle: "O Mistério da Crase em 15 segundos",
      topicLabel: "o uso da crase",
      challenge: {
        question: "Qual frase usa a crase corretamente? (Dica: troque a palavra feminina por uma masculina!)",
        options: [
          {
            text: "Eu fui à escola de manhã.",
            correct: true
          },
          {
            text: "Eu gosto à estudar música.",
            correct: false
          },
          {
            text: "Vou viajar à pé amanhã.",
            correct: false
          }
        ],
        winNote: "Mandou bem demais! 'Fui AO colégio' pediu 'ao', então 'fui À escola' ganha crase!",
        retryNote: "Quase lá! O truque infalível é trocar por uma palavra masculina: 'fui AO colégio' → 'fui À escola'. Antes de verbo ou palavra masculina nunca vai crase."
      }
    },
    {
      id: "fisica",
      emoji: "🚀",
      title: "Física",
      subtitle: "Velocidade, Tempo e Movimento",
      topicLabel: "velocidade média",
      challenge: {
        question: "Se você percorre 100 km em 2 horas, qual foi a sua velocidade média?",
        options: [
          {
            text: "50 km/h (100 dividido por 2)",
            correct: true
          },
          {
            text: "200 km/h (100 vezes 2)",
            correct: false
          },
          {
            text: "98 km/h (100 menos 2)",
            correct: false
          }
        ],
        winNote: "Exato! Velocidade média é simplesmente distância dividida pelo tempo: 100 ÷ 2 = 50 km/h.",
        retryNote: "Quase! Pensa assim: se foram 100 km no total em 2 horas, em cada 1 hora você andou metade — ou seja, 50 km/h."
      }
    }
  ],

  personalities: [
    {
      id: "gamer",
      emoji: "🎮",
      title: "Gamer & Zoeiro",
      desc: "Energia alta, gírias leves e explicações estilo tutorial de jogo.",
      tutorName: "Prof. Pixel",
      voiceRate: 1.08,
      voicePitch: 1.06,
      defaultColor: 0,
      defaultAccessory: 0, // headset
      defaultHair: 0,
      intros: [
        "Fala, {name}! Beleza? Bora destravar {topic} como se fosse fase bônus!",
        "E aí, {name}! Esquece o game over escolar: hoje a gente zera {topic} juntos!"
      ],
      winPrefix: "GG demais, {name}!",
      retryPrefix: "Sem tiltar, {name}! Faz parte do treino."
    },
    {
      id: "zen",
      emoji: "🌿",
      title: "Calmo & Acolhedor",
      desc: "Sem pressa, paciente e focado em tirar o medo de errar.",
      tutorName: "Profa. Serena",
      voiceRate: 0.94,
      voicePitch: 1.0,
      defaultColor: 1,
      defaultAccessory: 1, // round glasses
      defaultHair: 1,
      intros: [
        "Olá, {name}. Respira fundo: ninguém precisa saber tudo de primeira. Vamos olhar para {topic} com calma.",
        "Que bom te ver por aqui, {name}. Vamos descomplicar {topic} passo a passo, no seu ritmo."
      ],
      winPrefix: "Muito bem, {name}, que clareza!",
      retryPrefix: "Tudo bem errar, {name}, é assim que o cérebro aprende."
    },
    {
      id: "cientista",
      emoji: "🔬",
      title: "Cientista Curioso",
      desc: "Empolgado com descobertas, direto e cheio de 'olha que incrível!'.",
      tutorName: "Dr. Spark",
      voiceRate: 1.04,
      voicePitch: 1.03,
      defaultColor: 2,
      defaultAccessory: 2, // visor
      defaultHair: 2,
      intros: [
        "Aha! Bem-vindo ao laboratório, {name}! Prepare-se porque {topic} é muito mais lógico do que parece.",
        "Olha só quem chegou, {name}! Vamos fazer um experimento mental rápido pra entender {topic} de vez."
      ],
      winPrefix: "Eureka, {name}! Hipótese confirmada!",
      retryPrefix: "Ótimo dado experimental, {name}! Vamos ajustar a rota."
    },
    {
      id: "filosofo",
      emoji: "✨",
      title: "Sábio Pop",
      desc: "Provocador, reflexivo e conecta a matéria com a vida real.",
      tutorName: "Mentora Sofia",
      voiceRate: 0.98,
      voicePitch: 0.98,
      defaultColor: 3,
      defaultAccessory: 3, // laurel / crown
      defaultHair: 3,
      intros: [
        "Salve, {name}! Já parou pra pensar que {topic} explica muito mais sobre o nosso dia a dia do que parece?",
        "Prazer, {name}. Em vez de decorar regra, vamos entender a grande ideia por trás de {topic}."
      ],
      winPrefix: "Brilhante, {name}! Pensamento afiado!",
      retryPrefix: "Excelente tentativa, {name} — toda boa resposta nasce de uma dúvida."
    }
  ],

  interests: [
    { id: "games", emoji: "🕹️", title: "Videogames", desc: "Analogias com fases, HP e estratégias" },
    { id: "esportes", emoji: "⚽", title: "Esportes", desc: "Analogias com partidas, placar e treino" },
    { id: "musica", emoji: "🎧", title: "Música & Séries", desc: "Analogias com ritmo, episódios e playlists" },
    { id: "comida", emoji: "🍕", title: "Dia a Dia & Comida", desc: "Analogias com receitas, pizza e rotina" }
  ],

  // Explicações sob medida: [subject][interest]
  explanations: {
    filosofia: {
      games: "Imagina um jogador que passou a vida inteira olhando só pro minimapa no canto da tela, achando que aquilo era o mundo todo. No Mito da Caverna, Platão diz que a gente faz igual quando acredita só nas sombras na parede. Sair da caverna é virar a câmera em 360 graus e enxergar o mapa completo!",
      esportes: "Pensa em quem só vê os melhores momentos de 30 segundos de um jogo e acha que entende tudo da partida. No Mito da Caverna, as sombras são esses cortes incompletos. Sair da caverna é ir ao estádio, ver a tática inteira e pensar com a própria cabeça.",
      musica: "Imagina ouvir uma música só pelo eco abafado atrás de uma parede e achar que conhece a banda inteira. Para Platão, viver preso na caverna é aceitar só o eco das opiniões prontas. Filosofar é abrir a porta e ouvir o som original ao vivo.",
      comida: "Pensa em alguém que só viu foto de comida no cardápio e acha que já sabe o sabor de tudo. No Mito da Caverna, Platão mostra que muita gente confunde a aparência — as sombras — com a realidade. Sair da caverna é ter coragem de provar e questionar de verdade."
    },
    matematica: {
      games: "Fração é igual à barra de vida do seu personagem! O número de baixo mostra em quantos blocos a barra foi dividida, e o de cima mostra quantos blocos ainda estão cheios. Por isso, 1/2 é metade da vida inteira — bem mais do que 1/4!",
      esportes: "Fração é como dividir o tempo de um jogo. O número de baixo diz em quantas partes a partida foi separada, e o de cima quantas já passaram. Em um jogo de 2 tempos, 1/2 já é metade da partida!",
      musica: "Fração funciona igual ao compasso de uma música! O número de baixo mostra em quantas batidas você dividiu o tempo, e o de cima quantas batidas você tocou. Quando você entende a divisão, o ritmo nunca mais foge.",
      comida: "O clássico nunca falha: pensa numa pizza! O número de baixo diz em quantas fatias a pizza foi cortada, e o de cima quantas você pegou. Se você corta em 2 fatias, cada pedaço de 1/2 é gigante; se corta em 8, cada fatia fica bem menor."
    },
    portugues: {
      games: "Crase é um combo de dois 'A's que se fundem num só! O truque secreto é trocar a palavra feminina por uma masculina: se virar 'ao', tipo 'fui AO mapa', então no feminino ganha o poder da crase: 'fui À fase'!",
      esportes: "Pensa na crase como uma tabela perfeita entre dois jogadores: a preposição 'a' mais o artigo 'a'. Pra não errar o passe, troca por uma palavra masculina: se der 'vou AO estádio', então é 'vou À quadra', com crase!",
      musica: "A crase é um dueto de dois 'A's cantando juntos. Quer testar sem decorar regra chata? Troca a palavra feminina por uma masculina: se soar natural 'fui AO show', então 'fui À apresentação' leva crase!",
      comida: "Crase é só a mistura de dois ingredientes iguais: 'a' + 'a'. O teste rápido da cozinha é trocar por uma palavra masculina: se ficar 'fui AO restaurante', então 'fui À padaria' leva crase certinho!"
    },
    fisica: {
      games: "Velocidade média é o quão rápido você cruza o mapa dividido pelo tempo no cronômetro. Se você anda 100 metros em 2 segundos, sua média foi de 50 metros por segundo — simples assim!",
      esportes: "Velocidade média é a distância total da corrida dividida pelo tempo que o atleta levou. Correu 100 quilômetros de bike em 2 horas? Divide 100 por 2: média de 50 quilômetros por hora!",
      musica: "Pensa no BPM de uma música: quantas batidas cabem em um minuto. Na Física, velocidade média é a mesma lógica: quanta distância cabe em cada hora. Basta dividir a distância pelo tempo!",
      comida: "Imagina que o entregador rodou 10 quilômetros em 1 hora pra trazer seu pedido — a velocidade média foi 10 km/h. É sempre a mesma receita: pega a distância total e divide pelo tempo gasto."
    }
  }
};
