/* =========================================================
   NEXUS GAMES — SCRIPT PRINCIPAL
   Desenvolvido por Nexus Link
   Projeto demonstrativo: HTML + CSS + JavaScript
========================================================= */


/* =========================================================
   1. CATÁLOGO — 40 JOGOS E DESCRIÇÕES COMPLETAS
========================================================= */

const descricoesDetalhadas = {
    1: "Grand Theft Auto V Enhanced coloca você no mundo de Los Santos, uma cidade inspirada em Los Angeles. A história acompanha Michael, Franklin e Trevor, três personagens com personalidades e objetivos diferentes que acabam envolvidos em grandes crimes. O jogo combina missões cinematográficas, perseguições, tiroteios e exploração livre. No modo online, é possível participar de atividades com outros jogadores, adquirir propriedades e construir seu próprio império.",
    2: "Red Dead Redemption 2 é uma aventura ambientada no final do século XIX, durante o declínio do Velho Oeste. Você acompanha Arthur Morgan, integrante da gangue Van der Linde, enquanto o grupo tenta sobreviver em um mundo que está mudando rapidamente. O jogo oferece um enorme mundo aberto, com cidades, florestas, animais, missões, caçadas e encontros inesperados. Sua narrativa é conhecida pelos personagens marcantes e pelas escolhas que influenciam a experiência.",
    3: "Cyberpunk 2077 se passa em Night City, uma metrópole futurista dominada por grandes corporações, tecnologia avançada e conflitos entre grupos criminosos. Você controla V, um mercenário que busca construir sua reputação enquanto enfrenta uma situação que ameaça sua própria existência. O jogo mistura ação em primeira pessoa, exploração, personalização de personagem, implantes tecnológicos e missões com diferentes possibilidades de abordagem.",
    4: "Elden Ring apresenta um vasto universo de fantasia criado em colaboração entre Hidetaka Miyazaki e George R. R. Martin. Você assume o papel de um Maculado que explora as Terras Intermédias em busca do Anel Prístino. A experiência combina exploração livre, combates desafiadores, chefes poderosos, armas variadas, magia e evolução de personagem. O mundo esconde masmorras, segredos e histórias que podem ser descobertos no seu próprio ritmo.",
    5: "Hogwarts Legacy é uma aventura de RPG ambientada no universo mágico de Harry Potter, mas em uma época anterior à história dos livros. Você cria seu próprio estudante de Hogwarts, frequenta aulas, aprende feitiços e explora locais conhecidos e inéditos do mundo bruxo. O jogo permite escolher caminhos, preparar poções, combater inimigos, descobrir mistérios e desenvolver suas habilidades mágicas.",
    6: "Forza Horizon 5 é um jogo de corrida em mundo aberto ambientado no México. Ele apresenta paisagens variadas, incluindo desertos, florestas, cidades, praias e regiões vulcânicas. O jogador participa de festivais automobilísticos, disputa corridas e desafios e pode personalizar uma grande variedade de veículos. A experiência combina velocidade, exploração e liberdade para escolher como competir.",
    7: "Resident Evil 4 acompanha Leon S. Kennedy em uma missão para resgatar a filha do presidente dos Estados Unidos, desaparecida em uma região rural da Espanha. Durante a investigação, ele encontra habitantes hostis e criaturas perigosas. O jogo mistura terror e ação, com gerenciamento de recursos, exploração, resolução de enigmas e combates intensos. A versão moderna recria a aventura original com gráficos e mecânicas atualizadas.",
    8: "God of War acompanha Kratos e seu filho Atreus em uma jornada pelos reinos da mitologia nórdica. Após uma perda familiar, os dois precisam cumprir uma promessa enquanto enfrentam criaturas mitológicas, deuses e desafios que colocam sua relação à prova. A jogabilidade combina combates com machado, escudo, habilidades especiais, exploração e evolução de equipamentos.",
    9: "Marvel's Spider-Man Remastered coloca o jogador no papel de Peter Parker, um Homem-Aranha mais experiente que precisa equilibrar sua vida pessoal com a responsabilidade de proteger Nova York. O jogo oferece movimentação livre entre prédios, combates acrobáticos, missões principais e atividades espalhadas pela cidade. Também apresenta vilões conhecidos, trajes alternativos e habilidades que podem ser desbloqueadas durante a aventura.",
    10: "The Witcher 3: Wild Hunt acompanha Geralt de Rívia, um caçador de monstros profissional que procura pessoas importantes para seu passado enquanto enfrenta uma ameaça sobrenatural. O mundo aberto apresenta vilarejos, cidades, florestas e regiões perigosas, com histórias secundárias que possuem consequências próprias. A jogabilidade combina exploração, espadas, magia, alquimia, investigação e escolhas narrativas.",
    11: "EA SPORTS FC 26 é uma experiência de futebol que permite disputar partidas com clubes, seleções e atletas conhecidos. O jogo oferece diferentes modos, incluindo partidas rápidas, competições e gerenciamento de equipes. É possível montar elencos, desenvolver jogadores, disputar campeonatos e testar estratégias em campo. A experiência busca representar o futebol com estádios, uniformes e estilos de jogo variados.",
    12: "Baldur's Gate 3 é um RPG de fantasia baseado no universo de Dungeons & Dragons. Você cria um personagem, forma um grupo de aventureiros e enfrenta uma história repleta de decisões, conflitos e mistérios. O combate utiliza estratégia por turnos, posicionamento e habilidades específicas. Suas escolhas podem alterar relacionamentos, missões e o desenvolvimento da narrativa, permitindo diferentes caminhos e finais.",
    13: "Minecraft é um jogo de construção, exploração e sobrevivência em um mundo formado por blocos. O jogador pode coletar materiais, construir casas e estruturas, fabricar ferramentas, explorar cavernas e enfrentar criaturas. Existem diferentes maneiras de jogar, incluindo o modo sobrevivência, no qual é necessário administrar recursos, e o modo criativo, que oferece liberdade para construir praticamente qualquer coisa.",
    14: "Hollow Knight: Silksong acompanha Hornet em uma aventura por um reino desconhecido, repleto de criaturas, cidades antigas e desafios. A experiência combina exploração em ambientes interconectados, combates precisos, habilidades especiais e batalhas contra chefes. O jogador descobre novos caminhos, ferramentas e personagens enquanto desvenda os mistérios desse universo desenhado em estilo artístico 2D.",
    15: "Terraria é uma aventura em 2D que mistura exploração, construção, sobrevivência e combate. O mundo é gerado com diferentes biomas, cavernas, tesouros e inimigos. Você pode coletar recursos, fabricar equipamentos, construir abrigos e enfrentar chefes cada vez mais desafiadores. A liberdade para criar construções e descobrir novos itens torna cada mundo uma experiência diferente.",
    16: "Stardew Valley é um simulador de vida no campo. Você herda uma fazenda abandonada e passa a cuidar de plantações, animais, construções e atividades diárias. Além da agricultura, é possível pescar, explorar minas, participar de festivais e desenvolver amizades com os moradores da cidade. O jogo oferece uma experiência tranquila, com liberdade para organizar sua rotina e transformar a fazenda.",
    17: "Counter-Strike 2 é um jogo de tiro tático competitivo em primeira pessoa. Duas equipes se enfrentam em partidas nas quais estratégia, comunicação, precisão e trabalho em equipe são fundamentais. Os jogadores utilizam diferentes armas e equipamentos para cumprir objetivos, como plantar ou desarmar uma bomba. O jogo valoriza habilidade individual, conhecimento dos mapas e decisões rápidas.",
    18: "VALORANT é um jogo de tiro tático em primeira pessoa que combina armas tradicionais com habilidades especiais de personagens chamados agentes. Duas equipes disputam rodadas em que precisam atacar ou defender objetivos. Cada agente possui características próprias, permitindo diferentes estratégias e combinações de habilidades. O jogo exige precisão, comunicação e planejamento coletivo.",
    19: "PUBG: Battlegrounds é um jogo de sobrevivência competitivo no estilo battle royale. Os jogadores entram em um mapa amplo, procuram armas e equipamentos e precisam sobreviver enquanto a área segura diminui. É possível jogar individualmente ou em equipes, utilizando estratégia, movimentação e combate para tentar ser o último sobrevivente.",
    20: "Rocket League combina futebol com veículos movidos a foguete. Os jogadores controlam carros capazes de acelerar, saltar e realizar manobras aéreas para acertar uma bola gigante e marcar gols. As partidas podem ser disputadas em equipes e exigem coordenação, controle do veículo e domínio das movimentações. É uma experiência competitiva que mistura esporte e ação.",
    21: "The Last of Us Part I acompanha Joel e Ellie em uma jornada por um mundo devastado por uma infecção que transformou grande parte da população. Durante a viagem, os personagens enfrentam sobreviventes hostis, criaturas infectadas e situações de risco. A experiência combina narrativa cinematográfica, exploração, furtividade, combate e gerenciamento limitado de recursos.",
    22: "Horizon Zero Dawn Remastered apresenta um futuro em que a humanidade vive em comunidades espalhadas por um mundo dominado por máquinas semelhantes a animais. Você controla Aloy, uma jovem caçadora que busca descobrir os segredos do passado e a origem dessas criaturas. O jogo mistura exploração em mundo aberto, combate estratégico, armadilhas, equipamentos e uma história de ficção científica.",
    23: "Sekiro: Shadows Die Twice é uma aventura de ação ambientada em uma versão fantástica do Japão do período Sengoku. Você controla um shinobi conhecido como Lobo, que precisa proteger seu mestre e enfrentar adversários poderosos. O combate exige precisão, defesas no momento certo, desvios e ataques calculados. A exploração apresenta áreas interligadas, ferramentas especiais e confrontos desafiadores.",
    24: "Dark Souls III é um RPG de ação ambientado em um mundo sombrio de fantasia. O jogador explora reinos em decadência, enfrenta criaturas perigosas e descobre histórias por meio de personagens, cenários e itens. O combate exige atenção aos movimentos dos inimigos, gerenciamento de resistência e escolha adequada de armas e equipamentos. A aventura é marcada por chefes desafiadores e exploração cuidadosa.",
    25: "Monster Hunter: World coloca você no papel de um caçador que explora ecossistemas habitados por criaturas gigantescas. Cada missão envolve rastrear monstros, estudar seus comportamentos e preparar equipamentos adequados para a caçada. Os materiais coletados podem ser usados para fabricar armas e armaduras melhores. O jogo permite enfrentar desafios sozinho ou em grupo com outros jogadores.",
    26: "Resident Evil Village acompanha Ethan Winters em uma investigação que o leva a uma vila isolada e cheia de perigos. O local esconde criaturas, personagens misteriosos e acontecimentos sobrenaturais. A experiência mistura terror, exploração, resolução de enigmas e combate em primeira pessoa. O jogador precisa administrar munição e recursos enquanto descobre os segredos da região.",
    27: "Dead by Daylight é um jogo multiplayer de terror assimétrico. Em cada partida, um jogador assume o papel de um assassino e os demais tentam escapar como sobreviventes. Os sobreviventes precisam cooperar para completar objetivos e fugir, enquanto o assassino utiliza habilidades específicas para impedir a fuga. O jogo conta com personagens, mapas e estilos de partida variados.",
    28: "The Forest é um jogo de sobrevivência em primeira pessoa no qual o jogador fica preso em uma floresta após um acidente aéreo. É necessário coletar materiais, construir abrigos, procurar alimentos e explorar cavernas para descobrir o que aconteceu. A região é habitada por criaturas perigosas, tornando importante planejar a exploração e proteger seu acampamento.",
    29: "ARK: Survival Ascended é uma experiência de sobrevivência em um mundo pré-histórico habitado por dinossauros e outras criaturas. O jogador precisa coletar recursos, construir bases, fabricar equipamentos e enfrentar perigos naturais. Uma das principais mecânicas é domesticar criaturas, que podem ajudar no transporte, na exploração e nos combates. Também é possível jogar com outras pessoas.",
    30: "No Man's Sky oferece um universo gerado proceduralmente, com inúmeros planetas para explorar. O jogador pode viajar entre sistemas estelares, descobrir formas de vida, coletar recursos, construir bases e melhorar sua nave. A experiência mistura exploração espacial, sobrevivência, comércio e construção. Cada planeta pode apresentar paisagens, condições ambientais e criaturas diferentes.",
    31: "Sea of Thieves é uma aventura multiplayer de piratas em um vasto mundo marítimo. Os jogadores comandam navios, exploram ilhas, procuram tesouros e enfrentam ameaças no oceano. É possível formar uma tripulação com amigos, participar de batalhas navais e completar missões. A cooperação é importante para navegar, reparar o navio e administrar os equipamentos.",
    32: "Euro Truck Simulator 2 é um simulador de caminhões que permite transportar cargas por diferentes cidades e países europeus. O jogador começa com recursos limitados e pode desenvolver sua própria empresa de transporte, comprar caminhões e contratar motoristas. A experiência valoriza direção, planejamento de rotas, administração financeira e personalização dos veículos.",
    33: "The Sims 4 é um simulador de vida no qual você cria personagens, constrói casas e acompanha histórias cotidianas. É possível escolher características, desenvolver relacionamentos, seguir carreiras e organizar a rotina dos Sims. O modo construção oferece ferramentas para criar ambientes personalizados, enquanto o modo vida permite acompanhar as escolhas e consequências dos personagens.",
    34: "Cities: Skylines é um simulador de construção e administração de cidades. O jogador começa com uma área pequena e precisa planejar ruas, bairros, serviços públicos e infraestrutura. É necessário administrar orçamento, trânsito, energia, água, saúde, educação e satisfação dos moradores. O crescimento da cidade depende de decisões de planejamento e equilíbrio entre necessidades e recursos.",
    35: "Civilization VI é um jogo de estratégia por turnos no qual você lidera uma civilização desde seus primeiros passos até uma sociedade avançada. É possível explorar territórios, fundar cidades, desenvolver tecnologias, estabelecer relações diplomáticas e participar de guerras. Cada civilização possui características próprias, e o jogador precisa decidir como alcançar a vitória por meio de diferentes estratégias.",
    36: "Age of Empires IV é um jogo de estratégia em tempo real ambientado em diferentes períodos históricos. Você escolhe uma civilização, coleta recursos, desenvolve sua economia, constrói estruturas e treina exércitos. As partidas exigem planejamento e adaptação às ações dos adversários. O jogo também apresenta campanhas que exploram acontecimentos e personagens da história.",
    37: "Among Us é um jogo multiplayer de dedução social ambientado em uma equipe que precisa cumprir tarefas. Entre os participantes existem impostores que tentam sabotar o grupo sem serem descobertos. Os jogadores precisam observar comportamentos, discutir suspeitas e votar em quem acreditam ser responsável. A experiência depende de comunicação, estratégia e capacidade de convencer os demais.",
    38: "Fall Guys é um jogo multiplayer de competição com personagens coloridos que participam de desafios inspirados em programas de obstáculos. Os jogadores precisam correr, saltar, desviar de armadilhas e superar provas para avançar pelas rodadas. As partidas misturam habilidade, diversão e situações imprevisíveis, com diferentes mapas e desafios.",
    39: "Hades é um jogo de ação com elementos de RPG ambientado na mitologia grega. Você controla Zagreus, filho de Hades, em tentativas de escapar do submundo. Durante cada jornada, enfrenta inimigos, encontra personagens mitológicos e recebe melhorias concedidas pelos deuses do Olimpo. As tentativas apresentam combinações diferentes de habilidades, armas e recompensas.",
    40: "Cuphead é um jogo de ação e plataforma inspirado em desenhos animados da década de 1930. Você controla Cuphead ou Mugman em uma aventura marcada por batalhas contra chefes, desafios de plataforma e cenários desenhados à mão. A jogabilidade exige reflexos, precisão e memorização dos padrões dos inimigos. O jogo pode ser aproveitado individualmente ou em cooperação local."
};

const jogos = [

    {
        id: 1,
        nome: "GTA V Enhanced",
        preco: 149.90,
        categorias: ["Ação", "Mundo Aberto"],
        descricao: "Explore Los Santos e viva aventuras em um mundo aberto.",
        descricaoDetalhada: descricoesDetalhadas[1],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/271590/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: true,
        steam: true
    },

    {
        id: 2,
        nome: "Red Dead Redemption 2",
        preco: 299.90,
        categorias: ["Ação", "Aventura", "Mundo Aberto"],
        descricao: "Uma aventura épica no Velho Oeste americano.",
        descricaoDetalhada: descricoesDetalhadas[2],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1174180/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: true,
        steam: true
    },

    {
        id: 3,
        nome: "Cyberpunk 2077",
        preco: 199.90,
        categorias: ["RPG", "Ação", "Mundo Aberto"],
        descricao: "Explore Night City em uma aventura futurista.",
        descricaoDetalhada: descricoesDetalhadas[3],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1091500/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: true,
        steam: true
    },

    {
        id: 4,
        nome: "Elden Ring",
        preco: 229.90,
        categorias: ["RPG", "Ação", "Aventura"],
        descricao: "Explore um vasto mundo de fantasia e desafios.",
        descricaoDetalhada: descricoesDetalhadas[4],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1245620/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: true,
        steam: true
    },

    {
        id: 5,
        nome: "Hogwarts Legacy",
        preco: 249.99,
        categorias: ["RPG", "Aventura"],
        descricao: "Descubra o mundo mágico de Hogwarts.",
        descricaoDetalhada: descricoesDetalhadas[5],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/990080/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: true,
        steam: true
    },

    {
        id: 6,
        nome: "Forza Horizon 5",
        preco: 249.00,
        categorias: ["Corrida", "Mundo Aberto"],
        descricao: "Corra pelas paisagens incríveis do México.",
        descricaoDetalhada: descricoesDetalhadas[6],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1551360/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: true,
        steam: true
    },

    {
        id: 7,
        nome: "Resident Evil 4",
        preco: 169.00,
        categorias: ["Terror", "Ação", "Aventura"],
        descricao: "Enfrente criaturas assustadoras nesta experiência de sobrevivência.",
        descricaoDetalhada: descricoesDetalhadas[7],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2050650/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },

    {
        id: 8,
        nome: "God of War",
        preco: 199.90,
        categorias: ["Ação", "Aventura"],
        descricao: "Acompanhe Kratos e Atreus em uma jornada épica.",
        descricaoDetalhada: descricoesDetalhadas[8],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1593500/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: true,
        steam: true
    },

    {
        id: 9,
        nome: "Marvel's Spider-Man Remastered",
        preco: 249.90,
        categorias: ["Ação", "Aventura", "Mundo Aberto"],
        descricao: "Proteja Nova York como o Homem-Aranha.",
        descricaoDetalhada: descricoesDetalhadas[9],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1817070/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: true,
        steam: true
    },

    {
        id: 10,
        nome: "The Witcher 3",
        preco: 129.99,
        categorias: ["RPG", "Aventura", "Mundo Aberto"],
        descricao: "Viva uma grande aventura na pele de Geralt de Rívia.",
        descricaoDetalhada: descricoesDetalhadas[10],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/292030/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },

    {
        id: 11,
        nome: "EA SPORTS FC 26",
        preco: 299.90,
        categorias: ["Esportes", "Simulação"],
        descricao: "Entre em campo e dispute grandes partidas de futebol.",
        descricaoDetalhada: descricoesDetalhadas[11],
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxmlBQGSF7ZAmmm-ianQevcXNFoRh4pafqLq61LR3nkg&s=10",
        plataformas: ["PC", "Console"],
        destaque: true,
        steam: true
    },

    {
        id: 12,
        nome: "Baldur's Gate 3",
        preco: 199.99,
        categorias: ["RPG", "Estratégia", "Aventura"],
        descricao: "Uma aventura de fantasia com escolhas e consequências.",
        descricaoDetalhada: descricoesDetalhadas[12],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1086940/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: true,
        steam: true
    },

    {
        id: 13,
        nome: "Minecraft",
        preco: null,
        categorias: ["Aventura", "Simulação"],
        descricao: "Construa, explore e sobreviva em mundos de blocos.",
        descricaoDetalhada: descricoesDetalhadas[13],
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSbQDRdHxT7QJqIDlNU9RmcuyyW7TIE5AymCgTE6szgRA&s=10",
        plataformas: ["PC", "Console", "Mobile"],
        destaque: false,
        steam: false
    },

    {
        id: 14,
        nome: "Hollow Knight: Silksong",
        preco: 59.99,
        categorias: ["Ação", "Aventura"],
        descricao: "Explore um reino desconhecido em uma aventura desafiadora.",
        descricaoDetalhada: descricoesDetalhadas[14],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1030300/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: true,
        steam: true
    },

    {
        id: 15,
        nome: "Terraria",
        preco: 19.99,
        categorias: ["Aventura", "Mundo Aberto"],
        descricao: "Explore, construa e enfrente perigos em um mundo 2D.",
        descricaoDetalhada: descricoesDetalhadas[15],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/105600/header.jpg",
        plataformas: ["PC", "Console", "Mobile"],
        destaque: false,
        steam: true
    },

    {
        id: 16,
        nome: "Stardew Valley",
        preco: 24.99,
        categorias: ["Simulação", "RPG"],
        descricao: "Construa sua fazenda e viva uma nova vida no campo.",
        descricaoDetalhada: descricoesDetalhadas[16],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/413150/header.jpg",
        plataformas: ["PC", "Console", "Mobile"],
        destaque: false,
        steam: true
    },

    {
        id: 17,
        nome: "Counter-Strike 2",
        preco: 0,
        categorias: ["Ação", "Tiro"],
        descricao: "Enfrente adversários em partidas competitivas.",
        descricaoDetalhada: descricoesDetalhadas[17],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/730/header.jpg",
        plataformas: ["PC"],
        destaque: true,
        steam: true
    },

    {
        id: 18,
        nome: "VALORANT",
        preco: null,
        categorias: ["Ação", "Tiro"],
        descricao: "Dispute partidas táticas com agentes e habilidades.",
        descricaoDetalhada: descricoesDetalhadas[18],
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS822HMB4Nc5GWC3FfxF1klxeHCa6tvZOFkF9gukt0y9Q&s=10",
        plataformas: ["PC"],
        destaque: false,
        steam: false
    },

    {
        id: 19,
        nome: "PUBG: Battlegrounds",
        preco: 0,
        categorias: ["Ação", "Tiro"],
        descricao: "Sobreviva e seja o último jogador em pé.",
        descricaoDetalhada: descricoesDetalhadas[19],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/578080/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: true,
        steam: true
    },

    {
        id: 20,
        nome: "Rocket League",
        preco: null,
        categorias: ["Esportes", "Corrida"],
        descricao: "Misture futebol e carros em partidas eletrizantes.",
        descricaoDetalhada: descricoesDetalhadas[20],
        imagem: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRjeljaeef2lOqOef0nUs2VjJh7O-KmFtjiay4m6udC8g&s=10",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: false
    },

    {
        id: 21,
        nome: "The Last of Us Part I",
        preco: 249.90,
        categorias: ["Ação", "Aventura", "Terror"],
        descricao: "Uma jornada emocionante em um mundo devastado.",
        descricaoDetalhada: descricoesDetalhadas[21],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1888930/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: true,
        steam: true
    },

    {
        id: 22,
        nome: "Horizon Zero Dawn Remastered",
        preco: 249.90,
        categorias: ["Ação", "RPG", "Mundo Aberto"],
        descricao: "Explore um mundo dominado por máquinas colossais.",
        descricaoDetalhada: descricoesDetalhadas[22],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2561580/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },

    {
        id: 23,
        nome: "Sekiro: Shadows Die Twice",
        preco: 199.90,
        categorias: ["Ação", "Aventura"],
        descricao: "Enfrente inimigos em uma aventura ambientada no Japão.",
        descricaoDetalhada: descricoesDetalhadas[23],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/814380/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },

    {
        id: 24,
        nome: "Dark Souls III",
        preco: 159.90,
        categorias: ["RPG", "Ação"],
        descricao: "Desafie criaturas e explore um mundo sombrio.",
        descricaoDetalhada: descricoesDetalhadas[24],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/374320/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },

    {
        id: 25,
        nome: "Monster Hunter: World",
        preco: 129.90,
        categorias: ["RPG", "Ação", "Aventura"],
        descricao: "Cace monstros gigantes e crie equipamentos poderosos.",
        descricaoDetalhada: descricoesDetalhadas[25],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/582010/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: true,
        steam: true
    },

    {
        id: 26,
        nome: "Resident Evil Village",
        preco: 139.90,
        categorias: ["Terror", "Ação"],
        descricao: "Enfrente horrores em uma misteriosa vila europeia.",
        descricaoDetalhada: descricoesDetalhadas[26],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1196590/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },

    {
        id: 27,
        nome: "Dead by Daylight",
        preco: 59.99,
        categorias: ["Terror", "Ação"],
        descricao: "Sobreviva ou persiga em partidas multiplayer de terror.",
        descricaoDetalhada: descricoesDetalhadas[27],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/381210/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },

    {
        id: 28,
        nome: "The Forest",
        preco: 37.99,
        categorias: ["Terror", "Aventura", "Sobrevivência"],
        descricao: "Tente sobreviver em uma floresta cheia de perigos.",
        descricaoDetalhada: descricoesDetalhadas[28],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/242760/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },

    {
        id: 29,
        nome: "ARK: Survival Ascended",
        preco: 149.90,
        categorias: ["Aventura", "Sobrevivência"],
        descricao: "Domine dinossauros e sobreviva em um mundo pré-histórico.",
        descricaoDetalhada: descricoesDetalhadas[29],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/2399830/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },

    {
        id: 30,
        nome: "No Man's Sky",
        preco: 162.00,
        categorias: ["Aventura", "Simulação", "Mundo Aberto"],
        descricao: "Explore planetas e sistemas em um universo infinito.",
        descricaoDetalhada: descricoesDetalhadas[30],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/275850/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: true,
        steam: true
    },

    {
        id: 31,
        nome: "Sea of Thieves",
        preco: 149.00,
        categorias: ["Aventura", "Ação"],
        descricao: "Viva aventuras piratas em um vasto oceano.",
        descricaoDetalhada: descricoesDetalhadas[31],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1172620/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },

    {
        id: 32,
        nome: "Euro Truck Simulator 2",
        preco: 49.99,
        categorias: ["Simulação"],
        descricao: "Viaje pela Europa dirigindo caminhões.",
        descricaoDetalhada: descricoesDetalhadas[32],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/227300/header.jpg",
        plataformas: ["PC"],
        destaque: false,
        steam: true
    },

    {
        id: 33,
        nome: "The Sims 4",
        preco: 0,
        categorias: ["Simulação"],
        descricao: "Crie personagens, construa casas e controle histórias.",
        descricaoDetalhada: descricoesDetalhadas[33],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1222670/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },

    {
        id: 34,
        nome: "Cities: Skylines",
        preco: 99.99,
        categorias: ["Simulação", "Estratégia"],
        descricao: "Construa e administre sua própria cidade.",
        descricaoDetalhada: descricoesDetalhadas[34],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/255710/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },

    {
        id: 35,
        nome: "Civilization VI",
        preco: 129.99,
        categorias: ["Estratégia", "Simulação"],
        descricao: "Construa uma civilização e conduza sua história.",
        descricaoDetalhada: descricoesDetalhadas[35],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/289070/header.jpg",
        plataformas: ["PC", "Console", "Mobile"],
        destaque: false,
        steam: true
    },

    {
        id: 36,
        nome: "Age of Empires IV",
        preco: 199.00,
        categorias: ["Estratégia"],
        descricao: "Comande civilizações em batalhas históricas.",
        descricaoDetalhada: descricoesDetalhadas[36],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1466860/header.jpg",
        plataformas: ["PC"],
        destaque: false,
        steam: true
    },

    {
        id: 37,
        nome: "Among Us",
        preco: 14.99,
        categorias: ["Ação", "Estratégia"],
        descricao: "Descubra quem está sabotando a tripulação.",
        descricaoDetalhada: descricoesDetalhadas[37],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/945360/header.jpg",
        plataformas: ["PC", "Console", "Mobile"],
        destaque: false,
        steam: true
    },

    {
        id: 38,
        nome: "Fall Guys",
        preco: 0,
        categorias: ["Ação", "Esportes"],
        descricao: "Participe de desafios divertidos em partidas competitivas.",
        descricaoDetalhada: descricoesDetalhadas[38],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1097150/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },

    {
        id: 39,
        nome: "Hades",
        preco: 73.99,
        categorias: ["Ação", "RPG"],
        descricao: "Lute para escapar do submundo da mitologia grega.",
        descricaoDetalhada: descricoesDetalhadas[39],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/1145360/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: true,
        steam: true
    },

    {
        id: 40,
        nome: "Cuphead",
        preco: 59.99,
        categorias: ["Ação", "Aventura"],
        descricao: "Enfrente chefes desafiadores em um mundo de animação clássica.",
        descricaoDetalhada: descricoesDetalhadas[40],
        imagem: "https://shared.akamai.steamstatic.com/store_item_assets/steam/apps/268910/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },
    {
        id: 41,
        nome: "Resident Evil 2",
        preco: 99.90,
        categorias: ["Terror", "Ação", "Sobrevivência"],
        descricao: "Sobreviva ao surto zumbi que tomou conta de Raccoon City.",
        descricaoDetalhada: "Resident Evil 2 apresenta uma experiência de terror e sobrevivência ambientada em Raccoon City, onde um misterioso vírus transformou grande parte da população em zumbis. Acompanhe Leon S. Kennedy e Claire Redfield em campanhas diferentes, explorando cenários sombrios, resolvendo enigmas e enfrentando criaturas assustadoras. Gerencie cuidadosamente sua munição e recursos enquanto tenta descobrir a origem do desastre.",
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/883710/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },
    {
        id: 42,
        nome: "Resident Evil 3",
        preco: 99.90,
        categorias: ["Terror", "Ação", "Sobrevivência"],
        descricao: "Escape de Raccoon City enquanto é perseguido por Nemesis.",
        descricaoDetalhada: "Resident Evil 3 acompanha Jill Valentine durante os últimos momentos de Raccoon City. Em meio a um surto zumbi, ela precisa encontrar uma maneira de escapar enquanto é perseguida por Nemesis, uma arma biológica extremamente perigosa. O jogo combina combate intenso, exploração e momentos de tensão, colocando o jogador em uma corrida constante pela sobrevivência.",
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/952060/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },
    {
        id: 43,
        nome: "Resident Evil 7: Biohazard",
        preco: 99.90,
        categorias: ["Terror", "Sobrevivência", "Ação"],
        descricao: "Investigue uma propriedade assustadora e sobreviva à família Baker.",
        descricaoDetalhada: "Resident Evil 7: Biohazard marca uma mudança na franquia ao apresentar uma perspectiva em primeira pessoa. O jogador assume o papel de Ethan Winters, que viaja até uma propriedade abandonada na Louisiana em busca de sua esposa desaparecida. Lá, encontra a perturbadora família Baker e precisa explorar ambientes perigosos, solucionar enigmas e enfrentar ameaças enquanto tenta escapar com vida.",
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/418370/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },
    {
        id: 44,
        nome: "Devil May Cry 5",
        preco: 129.90,
        categorias: ["Ação", "Hack and Slash", "Fantasia"],
        descricao: "Enfrente demônios em combates rápidos e cheios de estilo.",
        descricaoDetalhada: "Devil May Cry 5 coloca o jogador no controle de três personagens: Nero, Dante e V. Cada um possui habilidades, armas e estilos de combate próprios. Uma invasão demoníaca ameaça a humanidade, e os protagonistas precisam enfrentar criaturas poderosas em batalhas intensas. O jogo recompensa combinações de golpes, criatividade e habilidade, oferecendo um sistema de combate dinâmico e visualmente impressionante.",
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/601150/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },
    {
        id: 45,
        nome: "Lies of P",
        preco: 199.90,
        categorias: ["RPG", "Ação", "Soulslike"],
        descricao: "Enfrente máquinas e criaturas em uma versão sombria da história de Pinóquio.",
        descricaoDetalhada: "Lies of P apresenta uma releitura sombria da história de Pinóquio, ambientada na cidade de Krat, dominada por máquinas enlouquecidas. O jogador controla um boneco mecânico que precisa descobrir a verdade por trás do caos. O combate exige precisão, estratégia e domínio das armas, enquanto a exploração revela segredos, personagens e escolhas que influenciam o desenvolvimento da aventura.",
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/1627720/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },
    {
        id: 46,
        nome: "Black Myth: Wukong",
        preco: 299.90,
        categorias: ["Ação", "RPG", "Fantasia"],
        descricao: "Viva uma aventura inspirada na mitologia chinesa como o Predestinado.",
        descricaoDetalhada: "Black Myth: Wukong é um RPG de ação inspirado no clássico literário chinês Jornada ao Oeste. O jogador assume o papel do Predestinado, um guerreiro que utiliza um bastão mágico e habilidades especiais para enfrentar criaturas mitológicas e chefes poderosos. A aventura apresenta cenários detalhados, combates desafiadores e uma narrativa inspirada na cultura e mitologia chinesas.",
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/2358720/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },
    {
        id: 47,
        nome: "DOOM Eternal",
        preco: 99.90,
        categorias: ["Ação", "FPS", "Tiro"],
        descricao: "Destrua hordas demoníacas em combates frenéticos.",
        descricaoDetalhada: "DOOM Eternal coloca o jogador novamente no papel do DOOM Slayer, responsável por impedir uma invasão demoníaca que ameaça a humanidade. O jogo oferece combates extremamente rápidos, um grande arsenal de armas e inimigos variados. Para sobreviver, é necessário alternar entre tiros, ataques corpo a corpo e habilidades especiais, mantendo a movimentação constante durante as batalhas.",
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/782330/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },
    {
        id: 48,
        nome: "Subnautica",
        preco: 59.90,
        categorias: ["Sobrevivência", "Aventura", "Exploração"],
        descricao: "Explore um planeta oceânico cheio de mistérios e perigos.",
        descricaoDetalhada: "Subnautica é um jogo de sobrevivência e exploração ambientado em um planeta quase totalmente coberto por água. Após um acidente espacial, o jogador precisa explorar o oceano, coletar recursos, construir equipamentos e encontrar maneiras de sobreviver. O ambiente abriga criaturas fascinantes e perigosas, além de ruínas e mistérios que ajudam a revelar a história do planeta.",
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/264710/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },
    {
        id: 49,
        nome: "Ori and the Will of the Wisps",
        preco: 89.90,
        categorias: ["Aventura", "Plataforma", "Fantasia"],
        descricao: "Acompanhe Ori em uma jornada emocionante por um mundo mágico.",
        descricaoDetalhada: "Ori and the Will of the Wisps é uma aventura de plataforma que acompanha Ori em uma jornada para descobrir seu verdadeiro destino e reencontrar sua família. O jogo apresenta ambientes desenhados artisticamente, trilha sonora marcante e desafios que exigem precisão nos movimentos. Durante a exploração, o jogador desbloqueia habilidades, enfrenta criaturas e descobre uma história emocionante sobre amizade e pertencimento.",
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/1057090/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },
    {
        id: 50,
        nome: "Celeste",
        preco: 36.99,
        categorias: ["Plataforma", "Aventura", "Indie"],
        descricao: "Ajude Madeline a escalar uma montanha cheia de desafios.",
        descricaoDetalhada: "Celeste é um jogo de plataforma que acompanha Madeline durante sua tentativa de escalar a misteriosa Montanha Celeste. Ao longo da jornada, o jogador enfrenta fases desafiadoras que exigem reflexos, precisão e persistência. Além da jogabilidade, o jogo apresenta uma narrativa sobre superação, insegurança e autoconhecimento, utilizando a escalada como representação dos desafios pessoais da protagonista.",
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/504230/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },
    {
        id: 51,
        nome: "Dead Cells",
        preco: 47.99,
        categorias: ["Ação", "Roguelike", "Plataforma"],
        descricao: "Enfrente inimigos em fases geradas com elementos roguelike.",
        descricaoDetalhada: "Dead Cells mistura ação, exploração e elementos roguelike em uma aventura com combates rápidos e movimentação precisa. O jogador controla uma criatura que explora um castelo cheio de inimigos e caminhos secretos. Cada tentativa apresenta desafios diferentes, e as armas e habilidades encontradas permitem experimentar diversas estratégias. A morte faz parte da progressão, incentivando novas tentativas e descobertas.",
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/588650/header.jpg",
        plataformas: ["PC", "Console", "Mobile"],
        destaque: false,
        steam: true
    },
    {
        id: 52,
        nome: "Hades II",
        preco: 89.99,
        categorias: ["Roguelike", "Ação", "Mitologia"],
        descricao: "Enfrente forças sobrenaturais em uma aventura inspirada na mitologia grega.",
        descricaoDetalhada: "Hades II acompanha Melinoë, princesa do submundo e irmã de Zagreus, em uma missão para enfrentar Cronos, o Titã do Tempo. O jogo combina combates intensos, poderes mágicos e elementos roguelike, fazendo com que cada tentativa ofereça novas possibilidades. Durante a aventura, o jogador encontra personagens mitológicos, desbloqueia melhorias e descobre mais sobre o universo da franquia.",
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/1145350/header.jpg",
        plataformas: ["PC"],
        destaque: false,
        steam: true
    },
    {
        id: 53,
        nome: "Control Ultimate Edition",
        preco: 149.90,
        categorias: ["Ação", "Aventura", "Sobrenatural"],
        descricao: "Investigue uma agência secreta dominada por forças sobrenaturais.",
        descricaoDetalhada: "Control Ultimate Edition apresenta Jesse Faden, que chega à misteriosa sede do Departamento Federal de Controle em busca de respostas sobre seu passado. O prédio abriga fenômenos paranormais e está sendo dominado por uma força desconhecida. O jogador utiliza armas especiais e poderes telecinéticos para enfrentar inimigos, explorar ambientes que desafiam a realidade e descobrir os segredos da organização.",
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/870780/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },
    {
        id: 54,
        nome: "Detroit: Become Human",
        preco: 129.90,
        categorias: ["Aventura", "Narrativa", "Ficção Científica"],
        descricao: "Suas escolhas determinam o destino de humanos e androides.",
        descricaoDetalhada: "Detroit: Become Human é uma aventura narrativa ambientada em um futuro no qual androides convivem com os seres humanos. A história acompanha três personagens principais: Connor, Kara e Markus. Cada decisão pode alterar relacionamentos, acontecimentos e o destino dos protagonistas. O jogo apresenta diferentes caminhos e finais, incentivando o jogador a refletir sobre inteligência artificial, liberdade e humanidade.",
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/1222140/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },
    {
        id: 55,
        nome: "Days Gone",
        preco: 199.90,
        categorias: ["Ação", "Mundo Aberto", "Sobrevivência"],
        descricao: "Sobreviva em um mundo devastado por uma epidemia.",
        descricaoDetalhada: "Days Gone acompanha Deacon St. John, um motociclista que tenta sobreviver em um mundo devastado por uma epidemia que transformou pessoas em criaturas chamadas Frenéticos. Explorando regiões perigosas, o jogador precisa administrar combustível, munição e recursos, além de enfrentar grupos de inimigos e hordas numerosas. A motocicleta é essencial para viajar pelo mundo e descobrir mais sobre o passado do protagonista.",
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/1259420/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },
    {
        id: 56,
        nome: "It Takes Two",
        preco: 199.90,
        categorias: ["Aventura", "Cooperativo", "Plataforma"],
        descricao: "Trabalhe em equipe para superar desafios em uma aventura cooperativa.",
        descricaoDetalhada: "It Takes Two é uma aventura desenvolvida especialmente para dois jogadores. A história acompanha Cody e May, um casal transformado em pequenos bonecos por um feitiço. Para voltar ao normal, eles precisam cooperar e superar desafios em mundos criativos. Cada fase apresenta mecânicas diferentes, exigindo comunicação, trabalho em equipe e colaboração entre os jogadores.",
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/1426210/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },
    {
        id: 57,
        nome: "A Way Out",
        preco: 59.90,
        categorias: ["Aventura", "Cooperativo", "Ação"],
        descricao: "Ajude dois prisioneiros a escapar e enfrentar as consequências.",
        descricaoDetalhada: "A Way Out é uma aventura cooperativa que acompanha Leo e Vincent, dois prisioneiros que precisam trabalhar juntos para escapar da prisão. A história se desenvolve por meio de situações que exigem colaboração, planejamento e decisões conjuntas. Cada personagem possui características próprias, e os jogadores precisam coordenar suas ações para superar obstáculos e lidar com os acontecimentos após a fuga.",
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/1222700/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },
    {
        id: 58,
        nome: "Phasmophobia",
        preco: 47.99,
        categorias: ["Terror", "Cooperativo", "Investigação"],
        descricao: "Investigue locais assombrados e descubra qual espírito está presente.",
        descricaoDetalhada: "Phasmophobia é um jogo de terror cooperativo no qual os jogadores assumem o papel de investigadores paranormais. Em equipes, eles visitam locais assombrados e utilizam equipamentos especializados para identificar diferentes tipos de fantasmas. Cada investigação exige observação, comunicação e coragem, já que as entidades podem reagir à presença dos jogadores e tornar a experiência cada vez mais perigosa.",
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/739630/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    },
    {
        id: 59,
        nome: "Valheim",
        preco: 49.99,
        categorias: ["Sobrevivência", "Mundo Aberto", "Cooperativo"],
        descricao: "Explore um mundo inspirado na mitologia nórdica e prove seu valor.",
        descricaoDetalhada: "Valheim é um jogo de sobrevivência ambientado em um mundo inspirado na mitologia nórdica. O jogador assume o papel de um guerreiro enviado para um território misterioso, onde precisa coletar recursos, construir abrigos, fabricar equipamentos e enfrentar criaturas poderosas. A exploração pode ser feita sozinho ou com amigos, permitindo construir bases, navegar pelos oceanos e enfrentar grandes desafios.",
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/892970/header.jpg",
        plataformas: ["PC"],
        destaque: false,
        steam: true
    },
    {
        id: 60,
        nome: "Palworld",
        preco: 88.99,
        categorias: ["Sobrevivência", "Mundo Aberto", "Aventura"],
        descricao: "Capture criaturas, construa bases e explore um mundo cheio de possibilidades.",
        descricaoDetalhada: "Palworld mistura sobrevivência, exploração e captura de criaturas em um grande mundo aberto. Os jogadores podem encontrar e capturar os chamados Pals, utilizar suas habilidades em batalhas e atribuir tarefas a eles para ajudar na construção e produção de recursos. Também é possível fabricar equipamentos, explorar regiões diferentes, enfrentar chefes e jogar com outras pessoas em experiências cooperativas.",
        imagem: "https://cdn.akamai.steamstatic.com/steam/apps/1623730/header.jpg",
        plataformas: ["PC", "Console"],
        destaque: false,
        steam: true
    }
];


/* =========================================================
   2. CONFIGURAÇÕES E ARMAZENAMENTO
========================================================= */

const CHAVES = {
    carrinho: "nexusGamesCarrinho",
    tema: "nexusGamesTema",
    usuarios: "nexusUsuarios",
    usuario: "nexusUsuarioLogado",
    alugueis: "nexusAlugueis",
    favoritos: "nexusFavoritos",
    preferencias: "nexusPreferencias"
};

// Regra demonstrativa: 3% do preço por dia,
// com valor mínimo de R$ 2,50 por dia.
const TAXA_ALUGUEL_DIA = 0.03;
const ALUGUEL_MINIMO_DIA = 2.50;

function lerStorage(chave, padrao) {
    try {
        const valor = localStorage.getItem(chave);
        return valor !== null ? JSON.parse(valor) : padrao;
    } catch (erro) {
        console.warn(`Não foi possível ler ${chave}:`, erro);
        return padrao;
    }
}

function salvarStorage(chave, valor) {
    try {
        localStorage.setItem(chave, JSON.stringify(valor));
    } catch (erro) {
        console.error(`Não foi possível salvar ${chave}:`, erro);
        notificar("Não foi possível salvar os dados neste navegador.");
    }
}

let carrinho = lerStorage(CHAVES.carrinho, []);
let usuarios = lerStorage(CHAVES.usuarios, []);
let usuarioLogado = lerStorage(CHAVES.usuario, null);
let alugueis = lerStorage(CHAVES.alugueis, []);
let preferencias = lerStorage(CHAVES.preferencias, {});
let jogosFiltrados = [...jogos];

if (!Array.isArray(carrinho)) carrinho = [];
if (!Array.isArray(usuarios)) usuarios = [];
if (!Array.isArray(alugueis)) alugueis = [];
if (!preferencias || typeof preferencias !== "object") preferencias = {};

carrinho = [...new Set(carrinho.map(Number))]
    .filter(id => encontrarJogo(id));


/* =========================================================
   3. ELEMENTOS DO HTML
========================================================= */

const el = {
    paginas: document.querySelectorAll(".page-section"),
    links: document.querySelectorAll(".nav-link"),
    btnTema: document.getElementById("btnTema"),
    iconeTema: document.getElementById("iconeTema"),
    listaJogos: document.getElementById("listaJogos"),
    listaOfertas: document.getElementById("listaOfertas"),
    pesquisa: document.getElementById("pesquisaJogos"),
    categoria: document.getElementById("filtroCategoria"),
    ordenacao: document.getElementById("ordenacaoJogos"),
    quantidade: document.getElementById("quantidadeJogos"),
    nenhumJogo: document.getElementById("nenhumJogo"),
    btnAbrirCarrinho: document.getElementById("btnAbrirCarrinho"),
    btnFecharCarrinho: document.getElementById("btnFecharCarrinho"),
    carrinho: document.getElementById("cartDrawer"),
    overlay: document.getElementById("cartOverlay"),
    itensCarrinho: document.getElementById("itensCarrinho"),
    contadorCarrinho: document.getElementById("contadorCarrinho"),
    totalCarrinho: document.getElementById("valorTotalCarrinho"),
    btnFinalizar: document.getElementById("btnFinalizarCompra"),
    modalCompra: document.getElementById("modalCompra"),
    btnFecharModal: document.getElementById("btnFecharModal"),
    btnConfirmarCompra: document.getElementById("btnConfirmarCompra"),
    totalModal: document.getElementById("totalCompraModal")
};


/* =========================================================
   4. FUNÇÕES AUXILIARES
========================================================= */

function formatarPreco(valor) {
    if (valor === null || valor === undefined || !Number.isFinite(Number(valor))) {
        return "Indisponível";
    }

    if (Number(valor) === 0) return "Grátis";

    return Number(valor).toLocaleString("pt-BR", {
        style: "currency",
        currency: "BRL"
    });
}

function escaparHTML(valor) {
    return String(valor ?? "").replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[caractere]);
}

function normalizarTexto(texto) {
    return String(texto ?? "")
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .toLowerCase();
}

function encontrarJogo(id) {
    return jogos.find(jogo => jogo.id === Number(id));
}

function obterUsuarioAtual() {
    if (!usuarioLogado?.id) return null;

    return usuarios.find(usuario =>
        usuario.id === usuarioLogado.id
    ) || null;
}

function salvarUsuarios() {
    salvarStorage(CHAVES.usuarios, usuarios);
}

function salvarCarrinho() {
    salvarStorage(CHAVES.carrinho, carrinho);
}

function salvarAlugueis() {
    salvarStorage(CHAVES.alugueis, alugueis);
}

function obterAlugueisDoUsuario() {
    if (!usuarioLogado) return [];

    return alugueis.filter(item =>
        item.usuarioId === usuarioLogado.id
    );
}

function notificar(mensagem) {
    let aviso = document.getElementById("nexusAviso");

    if (!aviso) {
        aviso = document.createElement("div");
        aviso.id = "nexusAviso";
        document.body.appendChild(aviso);
    }

    aviso.textContent = mensagem;
    aviso.classList.add("ativo");

    clearTimeout(aviso._timer);

    aviso._timer = setTimeout(() => {
        aviso.classList.remove("ativo");
    }, 2800);
}

function atualizarBloqueioRolagem() {
    const modalAberto = document.querySelector(
        ".nexus-modal-overlay.active, .modal-overlay.active"
    );

    const carrinhoAberto = el.carrinho?.classList.contains("active");

    document.body.style.overflow =
        modalAberto || carrinhoAberto ? "hidden" : "";
}


/* =========================================================
   5. NAVEGAÇÃO
========================================================= */

function navegarPara(pagina) {
    const destino = document.getElementById(pagina);

    if (!destino || !destino.classList.contains("page-section")) return;

    document.querySelectorAll(".page-section").forEach(secao => {
        const ativa = secao.id === pagina;
        secao.classList.toggle("active", ativa);
        secao.hidden = !ativa;
    });

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.toggle("active", link.dataset.page === pagina);
    });

    history.replaceState(null, "", `#${pagina}`);
    window.scrollTo({ top: 0, behavior: "smooth" });

    fecharCarrinho();
}

function iniciarNavegacao() {
    const hash = location.hash.replace("#", "");

    const paginaInicial =
        document.getElementById(hash)?.classList.contains("page-section")
            ? hash
            : "inicio";

    navegarPara(paginaInicial);
}


/* =========================================================
   6. TEMA CLARO E ESCURO
========================================================= */

function aplicarTema(tema) {
    const temaValido = tema === "claro" ? "claro" : "escuro";

    document.body.classList.toggle(
        "light-theme",
        temaValido === "claro"
    );

    if (el.iconeTema) {
        el.iconeTema.textContent =
            temaValido === "claro" ? "☾" : "☀";
    }

    localStorage.setItem(CHAVES.tema, temaValido);
}

function iniciarTema() {
    const temaSalvo = localStorage.getItem(CHAVES.tema) || "escuro";

    aplicarTema(temaSalvo);

    el.btnTema?.addEventListener("click", () => {
        const novoTema = document.body.classList.contains("light-theme")
            ? "escuro"
            : "claro";

        aplicarTema(novoTema);
    });
}


/* =========================================================
   7. FILTRO DE PLATAFORMAS
========================================================= */

function prepararFiltroPlataforma() {
    if (!el.categoria || document.getElementById("filtroPlataforma")) return;

    const filtro = document.createElement("select");

    filtro.id = "filtroPlataforma";
    filtro.setAttribute("aria-label", "Filtrar por plataforma");

    filtro.innerHTML = `
        <option value="todas">Todas as plataformas</option>
        <option value="PC">PC</option>
        <option value="Console">Console</option>
        <option value="Mobile">Mobile</option>
    `;

    el.categoria.insertAdjacentElement("afterend", filtro);
    filtro.addEventListener("change", filtrarJogos);
}


/* =========================================================
   8. CARDS DE JOGOS
========================================================= */

function criarCardJogo(jogo) {
    const categorias = jogo.categorias.map(categoria => `
        <span class="game-category">${escaparHTML(categoria)}</span>
    `).join("");

    const etiqueta = jogo.preco === 0
        ? `<span class="game-badge free">GRÁTIS</span>`
        : jogo.destaque
            ? `<span class="game-badge featured">DESTAQUE</span>`
            : "";

    const disponivel = jogo.preco !== null;

    return `
        <article class="game-card"
            data-detalhes="${jogo.id}"
            tabindex="0"
            role="button"
            aria-label="Ver informações de ${escaparHTML(jogo.nome)}">

            <div class="game-image-container">
                <img
                    src="${escaparHTML(jogo.imagem)}"
                    alt="${escaparHTML(jogo.nome)}"
                    class="game-image"
                    loading="lazy"
                    onerror="this.onerror=null;this.src='https://placehold.co/460x215/1c2633/ffffff?text=Nexus+Games';">

                ${etiqueta}
            </div>

            <div class="game-info">
                <h3>${escaparHTML(jogo.nome)}</h3>

                <p class="game-description">
                    ${escaparHTML(jogo.descricao)}
                </p>

                <div class="game-categories">
                    ${categorias}
                </div>

                <div class="game-footer">
                    <span class="game-price ${jogo.preco === 0 ? "free" : ""}">
                        ${formatarPreco(jogo.preco)}
                    </span>

                    <button
                        class="add-cart-button"
                        type="button"
                        data-adicionar="${jogo.id}"
                        ${!disponivel ? "disabled" : ""}>
                        ${disponivel ? "+ Adicionar" : "Indisponível"}
                    </button>
                </div>
            </div>
        </article>
    `;
}

function renderizarJogos(lista = jogos) {
    if (!el.listaJogos) return;

    jogosFiltrados = [...lista];
    el.listaJogos.innerHTML = lista.map(criarCardJogo).join("");

    if (el.quantidade) {
        el.quantidade.textContent = `${lista.length} jogo(s) encontrado(s)`;
    }

    if (el.nenhumJogo) {
        el.nenhumJogo.hidden = lista.length > 0;
    }
}

function renderizarOfertas() {
    if (!el.listaOfertas) return;

    const destaques = jogos.filter(jogo => jogo.destaque);
    el.listaOfertas.innerHTML = destaques.map(criarCardJogo).join("");
}


/* =========================================================
   9. PESQUISA, CATEGORIA, PLATAFORMA E ORDENAÇÃO
========================================================= */

function filtrarJogos() {
    const pesquisa = normalizarTexto(el.pesquisa?.value || "");
    const categoria = el.categoria?.value || "todos";
    const ordenacao = el.ordenacao?.value || "padrao";
    const plataforma =
        document.getElementById("filtroPlataforma")?.value || "todas";

    let resultado = jogos.filter(jogo => {
        const textoJogo = normalizarTexto(
            `${jogo.nome} ${jogo.descricao} ${jogo.descricaoDetalhada} ${jogo.categorias.join(" ")}`
        );

        const correspondePesquisa = textoJogo.includes(pesquisa);

        const correspondeCategoria =
            categoria === "todos" ||
            jogo.categorias.some(item =>
                normalizarTexto(item).replace(/\s+/g, "-") === categoria
            );

        const correspondePlataforma =
            plataforma === "todas" ||
            jogo.plataformas.includes(plataforma);

        return correspondePesquisa && correspondeCategoria && correspondePlataforma;
    });

    if (ordenacao === "menor-preco") {
        resultado.sort((a, b) => (a.preco ?? Infinity) - (b.preco ?? Infinity));
    } else if (ordenacao === "maior-preco") {
        resultado.sort((a, b) => (b.preco ?? -Infinity) - (a.preco ?? -Infinity));
    } else if (ordenacao === "a-z") {
        resultado.sort((a, b) => a.nome.localeCompare(b.nome));
    } else if (ordenacao === "z-a") {
        resultado.sort((a, b) => b.nome.localeCompare(a.nome));
    }

    renderizarJogos(resultado);
}


/* =========================================================
   10. CARRINHO
========================================================= */

function adicionarCarrinho(id) {
    const jogo = encontrarJogo(id);

    if (!jogo || jogo.preco === null) {
        notificar("Este jogo não está disponível para compra.");
        return;
    }

    if (carrinho.includes(jogo.id)) {
        notificar("Este jogo já está no seu carrinho.");
        return;
    }

    carrinho.push(jogo.id);

    salvarCarrinho();
    renderizarCarrinho();

    notificar(`${jogo.nome} foi adicionado ao carrinho.`);
}

function removerCarrinho(id) {
    carrinho = carrinho.filter(item => item !== Number(id));

    salvarCarrinho();
    renderizarCarrinho();

    notificar("Jogo removido do carrinho.");
}

function obterItensSelecionados() {
    return [...document.querySelectorAll(".carrinho-selecao:checked")]
        .map(input => Number(input.value));
}

function obterItensSelecionadosAntesDeRenderizar() {
    const caixas = document.querySelectorAll(".carrinho-selecao");

    if (!caixas.length) return carrinho.map(Number);

    return [...caixas]
        .filter(input => input.checked)
        .map(input => Number(input.value));
}

function prepararBotoesCarrinho() {
    if (!el.btnFinalizar) return;

    el.btnFinalizar.textContent = "Comprar jogos selecionados";

    let botaoAlugar = document.getElementById("btnAlugarSelecionados");

    if (!botaoAlugar) {
        botaoAlugar = document.createElement("button");
        botaoAlugar.type = "button";
        botaoAlugar.id = "btnAlugarSelecionados";
        botaoAlugar.className = "nexus-rent-selected";
        botaoAlugar.textContent = "Alugar jogos selecionados";

        el.btnFinalizar.insertAdjacentElement("beforebegin", botaoAlugar);
    }

    botaoAlugar.onclick = abrirModalAluguelSelecionados;
}

function renderizarCarrinho() {
    if (!el.itensCarrinho) return;

    const selecionadosAntes = obterItensSelecionadosAntesDeRenderizar();

    const itens = carrinho.map(encontrarJogo).filter(Boolean);

    if (el.contadorCarrinho) {
        el.contadorCarrinho.textContent = itens.length;
    }

    if (!itens.length) {
        el.itensCarrinho.innerHTML = `
            <div class="cart-empty">
                <span>🛒</span>
                <h3>Seu carrinho está vazio</h3>
                <p>Explore nosso catálogo e adicione seus jogos favoritos.</p>

                <button type="button"
                    class="btn-primary"
                    data-navigate="catalogo">
                    Explorar catálogo
                </button>
            </div>
        `;

        if (el.totalCarrinho) el.totalCarrinho.textContent = formatarPreco(0);
        if (el.btnFinalizar) el.btnFinalizar.disabled = true;

        const botaoAlugar = document.getElementById("btnAlugarSelecionados");
        if (botaoAlugar) botaoAlugar.disabled = true;

        return;
    }

    el.itensCarrinho.innerHTML = itens.map(jogo => {
        const podeAlugar = jogo.preco !== null && jogo.preco > 0;
        const estavaSelecionado = selecionadosAntes.includes(jogo.id);

        return `
            <article class="cart-item">

                <input
                    class="carrinho-selecao"
                    type="checkbox"
                    value="${jogo.id}"
                    ${estavaSelecionado ? "checked" : ""}
                    aria-label="Selecionar ${escaparHTML(jogo.nome)}">

                <img
                    src="${escaparHTML(jogo.imagem)}"
                    alt="${escaparHTML(jogo.nome)}"
                    onerror="this.onerror=null;this.src='https://placehold.co/90x55/1c2633/ffffff?text=Game';">

                <div class="cart-item-info">
                    <h4>${escaparHTML(jogo.nome)}</h4>
                    <p>${formatarPreco(jogo.preco)}</p>

                    ${podeAlugar ? `
                        <button
                            type="button"
                            class="cart-rent-button"
                            data-alugar="${jogo.id}">
                            Alugar este jogo
                        </button>
                    ` : `
                        <span class="cart-rent-unavailable">
                            Aluguel indisponível
                        </span>
                    `}
                </div>

                <button
                    type="button"
                    class="remove-cart-item"
                    data-remover="${jogo.id}"
                    aria-label="Remover ${escaparHTML(jogo.nome)}">
                    ×
                </button>
            </article>
        `;
    }).join("");

    atualizarTotalCarrinho();
}

function atualizarTotalCarrinho() {
    const selecionados = obterItensSelecionados();

    const total = selecionados.reduce((soma, id) => {
        const jogo = encontrarJogo(id);
        return soma + (jogo && Number.isFinite(Number(jogo.preco)) ? Number(jogo.preco) : 0);
    }, 0);

    if (el.totalCarrinho) {
        el.totalCarrinho.textContent = formatarPreco(total);
    }

    if (el.btnFinalizar) {
        el.btnFinalizar.disabled = selecionados.length === 0;
    }

    const botaoAlugar = document.getElementById("btnAlugarSelecionados");

    if (botaoAlugar) {
        const jogosAlugaveis = selecionados
            .map(encontrarJogo)
            .filter(jogo => jogo && jogo.preco !== null && jogo.preco > 0);

        botaoAlugar.disabled = jogosAlugaveis.length === 0;
    }
}

function abrirCarrinho() {
    renderizarCarrinho();

    el.carrinho?.classList.add("active");
    el.overlay?.classList.add("active");

    el.carrinho?.setAttribute("aria-hidden", "false");
    el.overlay?.setAttribute("aria-hidden", "false");

    atualizarBloqueioRolagem();
}

function fecharCarrinho() {
    el.carrinho?.classList.remove("active");
    el.overlay?.classList.remove("active");

    el.carrinho?.setAttribute("aria-hidden", "true");
    el.overlay?.setAttribute("aria-hidden", "true");

    atualizarBloqueioRolagem();
}


/* =========================================================
   11. COMPRA SIMULADA
========================================================= */

function abrirModalCompra() {
    const selecionados = obterItensSelecionados();

    if (!selecionados.length) {
        notificar("Selecione pelo menos um jogo para comprar.");
        return;
    }

    const total = selecionados.reduce((soma, id) => {
        const jogo = encontrarJogo(id);
        return soma + (jogo && Number.isFinite(Number(jogo.preco)) ? Number(jogo.preco) : 0);
    }, 0);

    if (el.totalModal) {
        el.totalModal.textContent = formatarPreco(total);
    }

    el.modalCompra?.classList.add("active");
    el.modalCompra?.setAttribute("aria-hidden", "false");

    atualizarBloqueioRolagem();
}

function fecharModalCompra() {
    el.modalCompra?.classList.remove("active");
    el.modalCompra?.setAttribute("aria-hidden", "true");

    atualizarBloqueioRolagem();
}

function confirmarCompra() {
    const selecionados = obterItensSelecionados();

    if (!selecionados.length) {
        fecharModalCompra();
        return;
    }

    carrinho = carrinho.filter(id => !selecionados.includes(id));

    salvarCarrinho();
    renderizarCarrinho();

    fecharModalCompra();
    fecharCarrinho();

    notificar("Compra demonstrativa finalizada com sucesso!");
}


/* =========================================================
   12. MODAIS DINÂMICOS
========================================================= */

function prepararEstilosNovos() {
    if (document.getElementById("nexusNovosEstilos")) return;

    const estilo = document.createElement("style");
    estilo.id = "nexusNovosEstilos";

    estilo.textContent = `
        .nexus-modal-overlay {
            position:fixed;
            inset:0;
            z-index:5000;
            display:flex;
            align-items:center;
            justify-content:center;
            padding:18px;
            background:rgba(0,0,0,.78);
            opacity:0;
            visibility:hidden;
            transition:.25s ease;
        }

        .nexus-modal-overlay.active {
            opacity:1;
            visibility:visible;
        }

        .nexus-modal {
            position:relative;
            width:min(680px,100%);
            max-height:90vh;
            overflow:auto;
            padding:30px;
            border-radius:18px;
            background:var(--background-secondary);
            color:var(--text-primary);
            border:1px solid var(--border);
            box-shadow:0 20px 70px #0008;
        }

        .nexus-modal h2 {
            margin:0 40px 12px 0;
            font-size:25px;
        }

        .nexus-modal p {
            color:var(--text-secondary);
            line-height:1.65;
        }

        .nexus-modal-close {
            position:absolute;
            top:14px;
            right:14px;
            width:36px;
            height:36px;
            border:0;
            border-radius:8px;
            background:var(--background-hover);
            color:var(--text-primary);
            font-size:20px;
            cursor:pointer;
        }

        .nexus-form {
            display:grid;
            gap:13px;
            margin-top:20px;
        }

        .nexus-form label {
            display:grid;
            gap:7px;
            color:var(--text-secondary);
            font-size:13px;
        }

        .nexus-form input,
        .nexus-form select {
            width:100%;
            min-height:44px;
            padding:10px 12px;
            border-radius:8px;
            border:1px solid var(--border);
            background:var(--background-card);
            color:var(--text-primary);
        }

        .nexus-form button,
        .nexus-action {
            min-height:43px;
            padding:0 17px;
            border:0;
            border-radius:8px;
            background:var(--primary);
            color:#fff;
            font-weight:700;
            cursor:pointer;
        }

        .nexus-form button:hover,
        .nexus-action:hover {
            background:var(--primary-hover);
        }

        .nexus-form button:disabled,
        .nexus-action:disabled {
            opacity:.5;
            cursor:not-allowed;
        }

        .nexus-inline-actions {
            display:flex;
            flex-wrap:wrap;
            gap:10px;
            margin-top:18px;
        }

        .nexus-secondary {
            background:var(--background-hover);
            color:var(--text-primary);
        }

        .nexus-tag {
            display:inline-block;
            padding:6px 9px;
            margin:4px;
            border-radius:6px;
            background:var(--background-hover);
            color:var(--text-secondary);
            font-size:11px;
        }

        .nexus-list {
            display:grid;
            gap:12px;
            margin-top:18px;
        }

        .nexus-list-item {
            padding:14px;
            border:1px solid var(--border);
            border-radius:10px;
            background:var(--background-card);
        }

        .nexus-list-item strong {
            display:block;
            margin-bottom:6px;
        }

        .nexus-list-item small {
            display:block;
            color:var(--text-secondary);
            line-height:1.6;
        }

        .nexus-status {
            display:inline-block;
            margin-top:8px;
            color:var(--success);
            font-size:12px;
            font-weight:700;
        }

        .nexus-status.cancelado,
        .nexus-status.expirado {
            color:var(--danger);
        }

        .nexus-account-button,
        .nexus-feature-button {
            min-height:38px;
            padding:0 12px;
            border:1px solid var(--border);
            border-radius:8px;
            background:var(--background-card);
            color:var(--text-primary);
            cursor:pointer;
            font-size:12px;
        }

        .nexus-feature-button {
            border-color:var(--primary);
            color:var(--primary-light);
        }

        .nexus-rental-price {
            margin:14px 0;
            padding:14px;
            background:var(--background-card);
            border-radius:9px;
        }

        .nexus-rental-price strong {
            font-size:20px;
        }

        .nexus-rental-game {
            display:grid;
            grid-template-columns:1fr 110px;
            gap:12px;
            align-items:center;
            padding:13px 0;
            border-bottom:1px solid var(--border);
        }

        .nexus-rental-game:last-child {
            border-bottom:0;
        }

        .nexus-rental-game small {
            display:block;
            color:var(--text-secondary);
            margin-top:4px;
        }

        .nexus-rental-game input {
            width:100%;
            min-width:0;
            min-height:40px;
            padding:8px;
            border:1px solid var(--border);
            border-radius:7px;
            background:var(--background-secondary);
            color:var(--text-primary);
        }

        .nexus-rental-total {
            display:flex;
            justify-content:space-between;
            gap:12px;
            align-items:center;
            margin-top:14px;
            padding-top:12px;
            border-top:1px solid var(--border);
        }

        .nexus-delete-button {
            margin-top:10px;
            min-height:34px;
            padding:0 12px;
            border:1px solid var(--danger);
            border-radius:7px;
            background:transparent;
            color:var(--danger);
            cursor:pointer;
        }

        .nexus-history-actions {
            display:flex;
            justify-content:flex-end;
            margin-top:15px;
        }

        .nexus-danger-action {
            min-height:38px;
            padding:0 12px;
            border:1px solid var(--danger);
            border-radius:8px;
            background:transparent;
            color:var(--danger);
            cursor:pointer;
        }

        .nexus-preference-list {
            display:grid;
            grid-template-columns:repeat(2,minmax(0,1fr));
            gap:9px;
        }

        .nexus-preference-list label {
            display:flex;
            align-items:center;
            gap:8px;
        }

        .nexus-preference-list input {
            width:auto;
            min-height:auto;
        }

        #nexusAviso {
            position:fixed;
            left:50%;
            bottom:25px;
            z-index:8000;
            transform:translate(-50%,20px);
            opacity:0;
            pointer-events:none;
            background:var(--background-secondary);
            color:var(--text-primary);
            border:1px solid var(--primary);
            border-radius:9px;
            padding:13px 20px;
            box-shadow:0 8px 30px #0005;
            transition:.25s ease;
            max-width:calc(100% - 30px);
            text-align:center;
        }

        #nexusAviso.ativo {
            opacity:1;
            transform:translate(-50%,0);
        }

        @media(max-width:560px) {
            .nexus-modal {
                padding:23px 18px;
            }

            .nexus-preference-list {
                grid-template-columns:1fr;
            }

            .nexus-rental-game {
                grid-template-columns:1fr 95px;
            }
        }
    `;

    document.head.appendChild(estilo);
}

function criarModal(id, titulo, conteudo) {
    let overlay = document.getElementById(id);

    if (!overlay) {
        overlay = document.createElement("div");
        overlay.id = id;
        overlay.className = "nexus-modal-overlay";

        overlay.innerHTML = `
            <section class="nexus-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="${id}-titulo">

                <button type="button"
                    class="nexus-modal-close"
                    data-fechar-modal="${id}"
                    aria-label="Fechar">
                    ×
                </button>

                <div class="nexus-modal-content"></div>
            </section>
        `;

        document.body.appendChild(overlay);

        overlay.addEventListener("click", evento => {
            if (evento.target === overlay) {
                fecharModalDinamico(id);
            }
        });
    }

    overlay.querySelector(".nexus-modal-content").innerHTML =
        `<h2 id="${id}-titulo">${escaparHTML(titulo)}</h2>${conteudo}`;

    overlay.classList.add("active");
    atualizarBloqueioRolagem();

    return overlay;
}

function fecharModalDinamico(id) {
    document.getElementById(id)?.classList.remove("active");
    atualizarBloqueioRolagem();
}


/* =========================================================
   13. DETALHES DO JOGO
========================================================= */

function abrirDetalhesJogo(id) {
    const jogo = encontrarJogo(id);

    if (!jogo) return;

    const categorias = jogo.categorias.map(categoria => `
        <span class="nexus-tag">${escaparHTML(categoria)}</span>
    `).join("");

    const plataformas = jogo.plataformas.map(plataforma => `
        <span class="nexus-tag">${escaparHTML(plataforma)}</span>
    `).join("");

    const podeAlugar = jogo.preco !== null && jogo.preco > 0;

    const conteudo = `
        <img
            src="${escaparHTML(jogo.imagem)}"
            alt="${escaparHTML(jogo.nome)}"
            style="width:100%;max-height:260px;object-fit:cover;border-radius:10px;margin:12px 0;"
            onerror="this.onerror=null;this.src='https://placehold.co/760x340/1c2633/ffffff?text=Nexus+Games';">

        <h3 style="margin-top:15px">Sobre o jogo</h3>
        <p>${escaparHTML(jogo.descricaoDetalhada)}</p>

        <div style="margin-top:14px">
            <strong>Gêneros</strong><br>
            ${categorias}
        </div>

        <div style="margin-top:12px">
            <strong>Plataformas</strong><br>
            ${plataformas}
        </div>

        <div class="nexus-rental-price">
            <span>Preço de compra</span><br>
            <strong>${formatarPreco(jogo.preco)}</strong>
        </div>

        <div class="nexus-inline-actions">
            <button class="nexus-action"
                data-adicionar="${jogo.id}"
                ${jogo.preco === null ? "disabled" : ""}>
                Adicionar ao carrinho
            </button>

            <button class="nexus-action nexus-secondary"
                data-alugar="${jogo.id}"
                ${!podeAlugar ? "disabled" : ""}>
                Alugar jogo
            </button>

            <button class="nexus-action nexus-secondary"
                data-favoritar="${jogo.id}">
                ♡ Favoritar
            </button>
        </div>
    `;

    criarModal("nexusDetalhesOverlay", jogo.nome, conteudo);
}


/* =========================================================
   14. LOGIN, CADASTRO E CONTA
========================================================= */

function abrirLogin() {
    criarModal("nexusAuthOverlay", "Entrar na Nexus Games", `
        <p>Acesse sua conta para receber recomendações e gerenciar seus aluguéis.</p>

        <form class="nexus-form" id="formLogin">
            <label>E-mail
                <input type="email" name="email" required autocomplete="email">
            </label>

            <label>Senha
                <input type="password" name="senha" required autocomplete="current-password">
            </label>

            <button type="submit">Entrar</button>
        </form>

        <div class="nexus-inline-actions">
            <button class="nexus-action nexus-secondary" data-abrir-cadastro>
                Criar uma conta
            </button>
        </div>

        <small style="display:block;color:var(--text-muted);margin-top:15px">
            Demonstração: os dados ficam somente neste navegador. Não use senhas reais.
        </small>
    `);
}

function abrirCadastro() {
    const generos = [
        "Ação", "Aventura", "RPG", "Mundo Aberto", "Corrida",
        "Terror", "Estratégia", "Simulação", "Esportes", "Tiro"
    ];

    criarModal("nexusAuthOverlay", "Criar sua conta", `
        <p>Cadastre-se e escolha os gêneros de jogos que mais gosta.</p>

        <form class="nexus-form" id="formCadastro">
            <label>Nome
                <input name="nome" type="text" required maxlength="60" autocomplete="name">
            </label>

            <label>E-mail
                <input name="email" type="email" required autocomplete="email">
            </label>

            <label>Senha
                <input name="senha" type="password" required minlength="4" autocomplete="new-password">
            </label>

            <strong>Quais gêneros você prefere?</strong>

            <div class="nexus-preference-list">
                ${generos.map(genero => `
                    <label>
                        <input type="checkbox" name="generos" value="${escaparHTML(genero)}">
                        ${escaparHTML(genero)}
                    </label>
                `).join("")}
            </div>

            <button type="submit">Cadastrar</button>
        </form>
    `);
}

function cadastrarUsuario(formulario) {
    const dados = new FormData(formulario);

    const nome = String(dados.get("nome") || "").trim();
    const email = String(dados.get("email") || "").trim().toLowerCase();
    const senha = String(dados.get("senha") || "");

    if (!nome || !email || senha.length < 4) {
        notificar("Preencha corretamente todos os campos.");
        return;
    }

    if (usuarios.some(usuario => usuario.email === email)) {
        notificar("Já existe uma conta com este e-mail.");
        return;
    }

    const novoUsuario = {
        id: Date.now() + Math.floor(Math.random() * 10000),
        nome,
        email,
        senha,
        generos: dados.getAll("generos")
    };

    usuarios.push(novoUsuario);
    salvarUsuarios();

    usuarioLogado = {
        id: novoUsuario.id,
        nome: novoUsuario.nome,
        email: novoUsuario.email
    };

    salvarStorage(CHAVES.usuario, usuarioLogado);

    preferencias[novoUsuario.id] = novoUsuario.generos;
    salvarStorage(CHAVES.preferencias, preferencias);

    fecharModalDinamico("nexusAuthOverlay");
    atualizarBotaoConta();
    renderizarRecomendacoes();

    notificar("Conta criada. Bem-vindo à Nexus Games!");
}

function entrarUsuario(formulario) {
    const dados = new FormData(formulario);

    const email = String(dados.get("email") || "").trim().toLowerCase();
    const senha = String(dados.get("senha") || "");

    const usuario = usuarios.find(item =>
        item.email === email && item.senha === senha
    );

    if (!usuario) {
        notificar("E-mail ou senha incorretos.");
        return;
    }

    usuarioLogado = {
        id: usuario.id,
        nome: usuario.nome,
        email: usuario.email
    };

    salvarStorage(CHAVES.usuario, usuarioLogado);

    fecharModalDinamico("nexusAuthOverlay");
    atualizarBotaoConta();
    renderizarRecomendacoes();

    notificar(`Olá, ${usuario.nome}!`);
}

function sairUsuario() {
    usuarioLogado = null;
    localStorage.removeItem(CHAVES.usuario);

    atualizarBotaoConta();
    renderizarRecomendacoes();

    notificar("Você saiu da sua conta.");
}

function atualizarBotaoConta() {
    let botao = document.getElementById("btnContaNexus");

    if (!botao) {
        botao = document.createElement("button");
        botao.id = "btnContaNexus";
        botao.className = "nexus-account-button";
        botao.type = "button";

        if (el.btnAbrirCarrinho) {
            el.btnAbrirCarrinho.insertAdjacentElement("beforebegin", botao);
        } else {
            document.querySelector("header")?.appendChild(botao);
        }
    }

    botao.textContent = usuarioLogado
        ? `Olá, ${usuarioLogado.nome.split(" ")[0]}`
        : "Entrar";

    botao.onclick = () => {
        usuarioLogado ? abrirMinhaConta() : abrirLogin();
    };
}

function abrirMinhaConta() {
    const usuario = obterUsuarioAtual();

    if (!usuario) {
        usuarioLogado = null;
        localStorage.removeItem(CHAVES.usuario);
        atualizarBotaoConta();
        abrirLogin();
        return;
    }

    criarModal("nexusContaOverlay", "Minha conta", `
        <p>Olá, <strong>${escaparHTML(usuario.nome)}</strong>.</p>
        <p>${escaparHTML(usuario.email)}</p>

        <div class="nexus-inline-actions">
            <button class="nexus-action" data-abrir-historico>Meus aluguéis</button>
            <button class="nexus-action nexus-secondary" data-editar-preferencias>Preferências</button>
            <button class="nexus-action nexus-secondary" data-sair-conta>Sair da conta</button>
        </div>
    `);
}


/* =========================================================
   15. PREFERÊNCIAS E RECOMENDAÇÕES
========================================================= */

function abrirPreferencias() {
    if (!usuarioLogado) {
        abrirLogin();
        return;
    }

    const generos = [
        "Ação", "Aventura", "RPG", "Mundo Aberto", "Corrida",
        "Terror", "Estratégia", "Simulação", "Esportes", "Tiro"
    ];

    const atuais = preferencias[usuarioLogado.id] || [];

    criarModal("nexusPreferenciasOverlay", "Escolha seus gêneros favoritos", `
        <p>Marque os estilos de jogos que você mais gosta.</p>

        <form class="nexus-form" id="formPreferencias">
            <div class="nexus-preference-list">
                ${generos.map(genero => `
                    <label>
                        <input type="checkbox"
                            name="generos"
                            value="${escaparHTML(genero)}"
                            ${atuais.includes(genero) ? "checked" : ""}>
                        ${escaparHTML(genero)}
                    </label>
                `).join("")}
            </div>

            <button type="submit">Salvar preferências</button>
        </form>
    `);
}

function salvarPreferencias(formulario) {
    if (!usuarioLogado) return;

    preferencias[usuarioLogado.id] =
        new FormData(formulario).getAll("generos");

    salvarStorage(CHAVES.preferencias, preferencias);

    fecharModalDinamico("nexusPreferenciasOverlay");
    renderizarRecomendacoes();

    notificar("Preferências atualizadas!");
}

function obterRecomendacoes() {
    if (!usuarioLogado) return [];

    const generos = preferencias[usuarioLogado.id] || [];

    if (!generos.length) return [];

    return jogos
        .map(jogo => ({
            jogo,
            pontos: jogo.categorias.filter(categoria =>
                generos.includes(categoria)
            ).length
        }))
        .filter(item => item.pontos > 0)
        .sort((a, b) =>
            b.pontos - a.pontos ||
            a.jogo.nome.localeCompare(b.jogo.nome)
        )
        .slice(0, 8)
        .map(item => item.jogo);
}

function renderizarRecomendacoes() {
    let secao = document.getElementById("nexusRecomendacoes");

    if (!secao) {
        secao = document.createElement("section");
        secao.id = "nexusRecomendacoes";
        secao.className = "content-container";

        secao.innerHTML = `
            <div class="page-heading">
                <span class="section-subtitle">SELEÇÃO PERSONALIZADA</span>
                <h2>Recomendados para você</h2>
                <p>Jogos selecionados com base nos seus gêneros favoritos.</p>

                <button class="nexus-feature-button" data-editar-preferencias>
                    Ajustar meus interesses
                </button>
            </div>

            <div class="games-grid" id="listaRecomendacoes"></div>

            <div id="recomendacoesVazias" class="empty-state">
                <h3>Personalize suas recomendações</h3>
                <p>Entre na sua conta e escolha os gêneros que você gosta.</p>

                <button class="btn-primary" data-abrir-login>
                    Entrar / Cadastrar
                </button>
            </div>
        `;

        document.getElementById("inicio")?.appendChild(secao);
    }

    const lista = obterRecomendacoes();
    const grade = document.getElementById("listaRecomendacoes");
    const vazio = document.getElementById("recomendacoesVazias");

    if (grade) {
        grade.innerHTML = lista.map(criarCardJogo).join("");
    }

    if (vazio) {
        vazio.hidden = lista.length > 0;
    }
}


/* =========================================================
   16. BOTÃO ESCOLHER POR MIM
========================================================= */

function prepararBotaoEscolher() {
    if (!document.getElementById("btnEscolherPorMim")) {
        const botao = document.createElement("button");

        botao.id = "btnEscolherPorMim";
        botao.type = "button";
        botao.className = "nexus-feature-button";
        botao.textContent = "🎲 Escolher por mim";

        document.querySelector("#catalogo .page-heading")
            ?.appendChild(botao);

        botao.addEventListener("click", escolherJogoAleatorio);
    }

    if (!document.getElementById("btnEscolherInicio")) {
        const botaoInicio = document.createElement("button");

        botaoInicio.id = "btnEscolherInicio";
        botaoInicio.type = "button";
        botaoInicio.className = "nexus-feature-button";
        botaoInicio.textContent = "🎲 Escolher um jogo por mim";

        botaoInicio.addEventListener("click", escolherJogoAleatorio);

        document.querySelector("#inicio .home-discovery .section-heading")
            ?.appendChild(botaoInicio);
    }
}

function escolherJogoAleatorio() {
    const lista = jogosFiltrados.length ? jogosFiltrados : jogos;

    if (!lista.length) {
        notificar("Nenhum jogo encontrado para escolher.");
        return;
    }

    const jogo = lista[Math.floor(Math.random() * lista.length)];

    navegarPara("catalogo");
    abrirDetalhesJogo(jogo.id);
}


/* =========================================================
   17. SISTEMA DE ALUGUEL
========================================================= */

function calcularValorDiario(jogo) {
    return Math.max(
        jogo.preco * TAXA_ALUGUEL_DIA,
        ALUGUEL_MINIMO_DIA
    );
}

function validarDias(valor) {
    const dias = Number(valor);
    return Number.isInteger(dias) && dias >= 1 && dias <= 365;
}

function abrirModalAluguel(id) {
    if (!usuarioLogado) {
        notificar("Entre na sua conta para alugar um jogo.");
        abrirLogin();
        return;
    }

    const jogo = encontrarJogo(id);

    if (!jogo || jogo.preco === null || jogo.preco <= 0) {
        notificar("Este jogo não está disponível para aluguel.");
        return;
    }

    const diario = calcularValorDiario(jogo);

    criarModal("nexusAluguelOverlay", `Alugar ${jogo.nome}`, `
        <p>Escolha por quantos dias deseja alugar este jogo.</p>

        <form class="nexus-form" id="formAluguel">
            <label>Duração do aluguel (dias)
                <input type="number"
                    name="dias"
                    id="diasAluguel"
                    min="1"
                    max="365"
                    value="7"
                    required>
            </label>

            <div class="nexus-rental-price">
                <small>Valor diário</small><br>
                <strong>${formatarPreco(diario)}</strong>
                <p id="totalAluguel" style="margin-top:8px">
                    Total: ${formatarPreco(diario * 7)}
                </p>
            </div>

            <button type="submit">Confirmar aluguel</button>
        </form>

        <small style="display:block;color:var(--text-muted);margin-top:12px">
            Aluguel demonstrativo. Nenhum pagamento ou acesso real ao jogo será realizado.
        </small>
    `);

    const campoDias = document.getElementById("diasAluguel");
    const total = document.getElementById("totalAluguel");

    campoDias.addEventListener("input", () => {
        if (!validarDias(campoDias.value)) {
            total.textContent = "Informe de 1 a 365 dias.";
            return;
        }

        total.textContent = `Total: ${formatarPreco(diario * Number(campoDias.value))}`;
    });

    document.getElementById("formAluguel").addEventListener("submit", evento => {
        evento.preventDefault();

        if (!validarDias(campoDias.value)) {
            notificar("Escolha uma duração entre 1 e 365 dias.");
            return;
        }

        confirmarAluguel(jogo.id, Number(campoDias.value));
    });
}


/* =========================================================
   18. ALUGUEL MÚLTIPLO — DURAÇÃO INDIVIDUAL
========================================================= */

function abrirModalAluguelSelecionados() {
    if (!usuarioLogado) {
        notificar("Entre na sua conta para alugar jogos.");
        abrirLogin();
        return;
    }

    const selecionados = obterItensSelecionados();

    const jogosAlugaveis = selecionados
        .map(encontrarJogo)
        .filter(jogo => jogo && jogo.preco !== null && jogo.preco > 0);

    if (!jogosAlugaveis.length) {
        notificar("Selecione pelo menos um jogo disponível para aluguel.");
        return;
    }

    const linhas = jogosAlugaveis.map(jogo => {
        const diario = calcularValorDiario(jogo);

        return `
            <div class="nexus-rental-game">
                <div>
                    <strong>${escaparHTML(jogo.nome)}</strong>
                    <small>${formatarPreco(diario)} por dia</small>
                </div>

                <label>
                    <input
                        type="number"
                        class="dias-jogo-aluguel"
                        data-jogo-id="${jogo.id}"
                        min="1"
                        max="365"
                        value="7"
                        required
                        aria-label="Dias de aluguel de ${escaparHTML(jogo.nome)}">
                    <small>Dias</small>
                </label>
            </div>
        `;
    }).join("");

    criarModal("nexusAluguelSelecionadosOverlay", "Alugar jogos selecionados", `
        <p>Escolha individualmente por quantos dias deseja alugar cada jogo.</p>

        <div class="nexus-rental-price">
            ${linhas}

            <div class="nexus-rental-total">
                <strong>Total do aluguel</strong>
                <strong id="totalAluguelMultiplo">R$ 0,00</strong>
            </div>
        </div>

        <form class="nexus-form" id="formAluguelSelecionados">
            <button type="submit">Confirmar aluguel dos jogos</button>
        </form>

        <small style="display:block;color:var(--text-muted);margin-top:12px">
            Cada jogo terá sua própria duração. Os jogos serão removidos do carrinho somente após a confirmação.
        </small>
    `);

    atualizarTotalAluguelMultiplo();

    document.querySelectorAll(".dias-jogo-aluguel").forEach(campo => {
        campo.addEventListener("input", atualizarTotalAluguelMultiplo);
    });

    document.getElementById("formAluguelSelecionados")
        .addEventListener("submit", evento => {
            evento.preventDefault();

            const duracoes = {};

            document.querySelectorAll(".dias-jogo-aluguel").forEach(campo => {
                const id = Number(campo.dataset.jogoId);
                const dias = Number(campo.value);

                if (!validarDias(dias)) {
                    duracoes[id] = null;
                } else {
                    duracoes[id] = dias;
                }
            });

            if (Object.values(duracoes).some(dias => dias === null)) {
                notificar("Todos os jogos precisam ter uma duração entre 1 e 365 dias.");
                return;
            }

            confirmarAluguelMultiplo(duracoes);
        });
}

function atualizarTotalAluguelMultiplo() {
    let total = 0;
    let valido = true;

    document.querySelectorAll(".dias-jogo-aluguel").forEach(campo => {
        const jogo = encontrarJogo(campo.dataset.jogoId);
        const dias = Number(campo.value);

        if (!jogo || !validarDias(dias)) {
            valido = false;
            return;
        }

        total += calcularValorDiario(jogo) * dias;
    });

    const elementoTotal = document.getElementById("totalAluguelMultiplo");

    if (elementoTotal) {
        elementoTotal.textContent = valido
            ? formatarPreco(total)
            : "Confira as durações";
    }
}


/* =========================================================
   19. CONFIRMAÇÃO E REGISTRO DOS ALUGUÉIS
========================================================= */

function confirmarAluguel(id, dias) {
    const jogo = encontrarJogo(id);

    if (!usuarioLogado ||
        !jogo ||
        !validarDias(dias) ||
        jogo.preco === null ||
        jogo.preco <= 0) {
        notificar("Confira os dados do aluguel.");
        return;
    }

    registrarAluguel(jogo, dias);

    // Remove somente este jogo do carrinho, se estiver nele.
    carrinho = carrinho.filter(item => item !== jogo.id);

    salvarCarrinho();
    renderizarCarrinho();

    fecharModalDinamico("nexusAluguelOverlay");
    fecharCarrinho();

    notificar(`Aluguel de ${jogo.nome} registrado!`);

    abrirHistoricoAlugueis();
}

function confirmarAluguelMultiplo(duracoes) {
    if (!usuarioLogado) {
        notificar("Entre na sua conta para alugar jogos.");
        return;
    }

    const ids = Object.keys(duracoes).map(Number);

    const jogosAlugaveis = ids
        .map(id => encontrarJogo(id))
        .filter(jogo => jogo && jogo.preco !== null && jogo.preco > 0);

    if (!jogosAlugaveis.length) {
        notificar("Nenhum jogo disponível para aluguel.");
        return;
    }

    // Valida todos antes de registrar qualquer aluguel.
    for (const jogo of jogosAlugaveis) {
        if (!validarDias(duracoes[jogo.id])) {
            notificar(`Confira a duração do aluguel de ${jogo.nome}.`);
            return;
        }
    }

    jogosAlugaveis.forEach(jogo => {
        registrarAluguel(jogo, duracoes[jogo.id]);
    });

    const idsAlugados = jogosAlugaveis.map(jogo => jogo.id);

    // Remove apenas os jogos que foram alugados.
    carrinho = carrinho.filter(id => !idsAlugados.includes(id));

    salvarCarrinho();
    renderizarCarrinho();

    fecharModalDinamico("nexusAluguelSelecionadosOverlay");
    fecharCarrinho();

    notificar(`${jogosAlugaveis.length} aluguel(is) registrado(s)!`);

    abrirHistoricoAlugueis();
}

function registrarAluguel(jogo, dias) {
    const inicio = new Date();
    const fim = new Date(inicio);

    fim.setDate(fim.getDate() + dias);

    const valorTotal = calcularValorDiario(jogo) * dias;

    alugueis.push({
        id: Date.now() + Math.floor(Math.random() * 100000),
        usuarioId: usuarioLogado.id,
        jogoId: jogo.id,
        jogoNome: jogo.nome,
        imagem: jogo.imagem,
        dataInicio: inicio.toISOString(),
        dataFim: fim.toISOString(),
        dias,
        valorDiario: calcularValorDiario(jogo),
        valorTotal,
        status: "ativo"
    });

    salvarAlugueis();
}

function formatarData(data) {
    const dataValida = new Date(data);

    if (Number.isNaN(dataValida.getTime())) return "Data indisponível";

    return dataValida.toLocaleDateString("pt-BR");
}

function atualizarStatusAlugueis() {
    let alterou = false;
    const agora = new Date();

    alugueis.forEach(aluguel => {
        if (aluguel.status === "ativo" &&
            new Date(aluguel.dataFim) < agora) {
            aluguel.status = "expirado";
            alterou = true;
        }
    });

    if (alterou) salvarAlugueis();
}

function cancelarAluguel(id) {
    const aluguel = alugueis.find(item =>
        item.id === Number(id) &&
        item.usuarioId === usuarioLogado?.id
    );

    if (!aluguel || aluguel.status !== "ativo") {
        notificar("Este aluguel não pode mais ser cancelado.");
        return;
    }

    aluguel.status = "cancelado";
    aluguel.dataCancelamento = new Date().toISOString();

    salvarAlugueis();
    abrirHistoricoAlugueis();

    notificar("Aluguel cancelado.");
}


/* =========================================================
   20. HISTÓRICO — EXCLUIR REGISTROS
========================================================= */

function excluirAluguel(id) {
    if (!usuarioLogado) return;

    const aluguel = alugueis.find(item =>
        item.id === Number(id) &&
        item.usuarioId === usuarioLogado.id
    );

    if (!aluguel) {
        notificar("Aluguel não encontrado.");
        return;
    }

    alugueis = alugueis.filter(item =>
        !(item.id === Number(id) && item.usuarioId === usuarioLogado.id)
    );

    salvarAlugueis();
    abrirHistoricoAlugueis();

    notificar("Registro removido do histórico.");
}

function limparHistoricoAlugueis() {
    if (!usuarioLogado) return;

    const quantidade = obterAlugueisDoUsuario().length;

    if (!quantidade) {
        notificar("Seu histórico já está vazio.");
        return;
    }

    const confirmar = window.confirm(
        "Tem certeza de que deseja apagar todo o seu histórico de aluguéis? Essa ação não pode ser desfeita."
    );

    if (!confirmar) return;

    alugueis = alugueis.filter(item =>
        item.usuarioId !== usuarioLogado.id
    );

    salvarAlugueis();
    abrirHistoricoAlugueis();

    notificar("Histórico de aluguéis apagado.");
}

function abrirHistoricoAlugueis() {
    if (!usuarioLogado) {
        abrirLogin();
        return;
    }

    atualizarStatusAlugueis();

    const meusAlugueis = obterAlugueisDoUsuario()
        .sort((a, b) => b.id - a.id);

    const conteudo = meusAlugueis.length
        ? meusAlugueis.map(aluguel => `
            <article class="nexus-list-item">
                <strong>${escaparHTML(aluguel.jogoNome)}</strong>

                <small>Início: ${formatarData(aluguel.dataInicio)}</small>
                <small>Vencimento: ${formatarData(aluguel.dataFim)}</small>
                <small>Duração: ${Number(aluguel.dias)} dia(s)</small>
                <small>Valor: ${formatarPreco(aluguel.valorTotal)}</small>

                <span class="nexus-status ${escaparHTML(aluguel.status)}">
                    ${escaparHTML(aluguel.status.toUpperCase())}
                </span>

                <div class="nexus-inline-actions">
                    ${aluguel.status === "ativo" ? `
                        <button class="nexus-action nexus-secondary"
                            data-cancelar-aluguel="${aluguel.id}">
                            Cancelar aluguel
                        </button>
                    ` : ""}

                    <button class="nexus-delete-button"
                        data-excluir-aluguel="${aluguel.id}">
                        Excluir do histórico
                    </button>
                </div>
            </article>
        `).join("")
        : `
            <div class="empty-state">
                <span>🎮</span>
                <h3>Nenhum aluguel encontrado</h3>
                <p>Quando você alugar um jogo, ele aparecerá nesta área.</p>

                <button class="btn-primary" data-navigate="catalogo">
                    Explorar catálogo
                </button>
            </div>
        `;

    const botaoLimpar = meusAlugueis.length
        ? `
            <div class="nexus-history-actions">
                <button class="nexus-danger-action" data-limpar-historico>
                    Apagar todo o histórico
                </button>
            </div>
        `
        : "";

    criarModal("nexusHistoricoOverlay", "Histórico de aluguéis", `
        <p>Esta área mostra somente os jogos alugados. Compras não aparecem aqui.</p>

        <div class="nexus-list">${conteudo}</div>

        ${botaoLimpar}
    `);
}


/* =========================================================
   21. FAVORITOS
========================================================= */

function obterFavoritos() {
    if (!usuarioLogado) return [];

    const favoritos = lerStorage(
        `${CHAVES.favoritos}_${usuarioLogado.id}`,
        []
    );

    return Array.isArray(favoritos) ? favoritos : [];
}

function favoritarJogo(id) {
    if (!usuarioLogado) {
        abrirLogin();
        return;
    }

    const numeroId = Number(id);
    let favoritos = obterFavoritos();

    if (favoritos.includes(numeroId)) {
        favoritos = favoritos.filter(item => item !== numeroId);
        notificar("Jogo removido dos favoritos.");
    } else {
        favoritos.push(numeroId);
        notificar("Jogo adicionado aos favoritos.");
    }

    salvarStorage(
        `${CHAVES.favoritos}_${usuarioLogado.id}`,
        favoritos
    );
}


/* =========================================================
   22. EVENTOS GERAIS
========================================================= */

document.addEventListener("click", evento => {
    const alvo = evento.target;

    const navegacao = alvo.closest("[data-navigate]");

    if (navegacao) {
        evento.preventDefault();
        navegarPara(navegacao.dataset.navigate);
        return;
    }

    const linkMenu = alvo.closest(".nav-link[data-page]");

    if (linkMenu) {
        evento.preventDefault();
        navegarPara(linkMenu.dataset.page);
        return;
    }

    const linkRodape = alvo.closest('footer a[href^="#"]');

    if (linkRodape) {
        const pagina = linkRodape.getAttribute("href").slice(1);

        if (document.getElementById(pagina)?.classList.contains("page-section")) {
            evento.preventDefault();
            navegarPara(pagina);
            return;
        }
    }

    const adicionar = alvo.closest("[data-adicionar]");

    if (adicionar) {
        evento.stopPropagation();
        adicionarCarrinho(adicionar.dataset.adicionar);
        return;
    }

    const remover = alvo.closest("[data-remover]");

    if (remover) {
        removerCarrinho(remover.dataset.remover);
        return;
    }

    const abrirAluguel = alvo.closest("[data-alugar]");

    if (abrirAluguel) {
        abrirModalAluguel(abrirAluguel.dataset.alugar);
        return;
    }

    const favoritar = alvo.closest("[data-favoritar]");

    if (favoritar) {
        favoritarJogo(favoritar.dataset.favoritar);
        return;
    }

    const cancelar = alvo.closest("[data-cancelar-aluguel]");

    if (cancelar) {
        cancelarAluguel(cancelar.dataset.cancelarAluguel);
        return;
    }

    const excluir = alvo.closest("[data-excluir-aluguel]");

    if (excluir) {
        excluirAluguel(excluir.dataset.excluirAluguel);
        return;
    }

    if (alvo.closest("[data-limpar-historico]")) {
        limparHistoricoAlugueis();
        return;
    }

    if (alvo.closest("[data-abrir-login]")) {
        abrirLogin();
        return;
    }

    if (alvo.closest("[data-abrir-cadastro]")) {
        abrirCadastro();
        return;
    }

    if (alvo.closest("[data-abrir-historico]")) {
        fecharModalDinamico("nexusContaOverlay");
        abrirHistoricoAlugueis();
        return;
    }

    if (alvo.closest("[data-editar-preferencias]")) {
        fecharModalDinamico("nexusContaOverlay");
        abrirPreferencias();
        return;
    }

    if (alvo.closest("[data-sair-conta]")) {
        fecharModalDinamico("nexusContaOverlay");
        sairUsuario();
        return;
    }

    const fechar = alvo.closest("[data-fechar-modal]");

    if (fechar) {
        fecharModalDinamico(fechar.dataset.fecharModal);
        return;
    }

    const card = alvo.closest(".game-card[data-detalhes]");

    if (card && !alvo.closest("button, input, a, label")) {
        abrirDetalhesJogo(card.dataset.detalhes);
    }
});


/* =========================================================
   23. EVENTOS DE FORMULÁRIOS
========================================================= */

document.addEventListener("submit", evento => {
    if (evento.target.id === "formLogin") {
        evento.preventDefault();
        entrarUsuario(evento.target);
        return;
    }

    if (evento.target.id === "formCadastro") {
        evento.preventDefault();
        cadastrarUsuario(evento.target);
        return;
    }

    if (evento.target.id === "formPreferencias") {
        evento.preventDefault();
        salvarPreferencias(evento.target);
    }
});


/* =========================================================
   24. EVENTOS DE SELEÇÃO DO CARRINHO
========================================================= */

document.addEventListener("change", evento => {
    if (evento.target.classList.contains("carrinho-selecao")) {
        atualizarTotalCarrinho();
    }
});


/* =========================================================
   25. TECLA ESC E ACESSIBILIDADE
========================================================= */

document.addEventListener("keydown", evento => {
    if (evento.key === "Escape") {
        document.querySelectorAll(".nexus-modal-overlay.active")
            .forEach(modal => fecharModalDinamico(modal.id));

        fecharModalCompra();
        fecharCarrinho();

        return;
    }

    if (evento.key === "Enter" || evento.key === " ") {
        const card = evento.target.closest?.(".game-card[data-detalhes]");

        if (card && !evento.target.closest("button, input, a, label")) {
            evento.preventDefault();
            abrirDetalhesJogo(card.dataset.detalhes);
        }
    }
});


/* =========================================================
   26. INICIALIZAÇÃO
========================================================= */

function iniciarNexusGames() {
    prepararEstilosNovos();

    // Confere se o usuário salvo ainda existe.
    if (usuarioLogado?.id) {
        const usuarioExiste = usuarios.some(usuario =>
            usuario.id === usuarioLogado.id
        );

        if (!usuarioExiste) {
            usuarioLogado = null;
            localStorage.removeItem(CHAVES.usuario);
        }
    } else {
        usuarioLogado = null;
    }

    iniciarTema();
    iniciarNavegacao();

    prepararFiltroPlataforma();
    prepararBotaoEscolher();
    prepararBotoesCarrinho();

    renderizarJogos(jogos);
    renderizarOfertas();
    renderizarCarrinho();
    renderizarRecomendacoes();

    atualizarBotaoConta();
    atualizarStatusAlugueis();

    el.pesquisa?.addEventListener("input", filtrarJogos);
    el.categoria?.addEventListener("change", filtrarJogos);
    el.ordenacao?.addEventListener("change", filtrarJogos);

    el.btnAbrirCarrinho?.addEventListener("click", abrirCarrinho);
    el.btnFecharCarrinho?.addEventListener("click", fecharCarrinho);
    el.overlay?.addEventListener("click", fecharCarrinho);

    el.btnFinalizar?.addEventListener("click", abrirModalCompra);
    el.btnFecharModal?.addEventListener("click", fecharModalCompra);
    el.btnConfirmarCompra?.addEventListener("click", confirmarCompra);

    el.modalCompra?.addEventListener("click", evento => {
        if (evento.target === el.modalCompra) {
            fecharModalCompra();
        }
    });

    salvarCarrinho();

    console.log("Nexus Games iniciado com sucesso!");
    console.log(`${jogos.length} jogos cadastrados.`);
}

if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", iniciarNexusGames);
} else {
    iniciarNexusGames();
}

/* =====================================================
   MODAIS DE INFORMAÇÕES — NEXUS GAMES
===================================================== */

const conteudoModaisInfo = {
    duvidas: {
        titulo: "Dúvidas frequentes",
        conteudo: `
            <h3>👤 Cadastro e conta</h3>
            <p>Para utilizar os recursos personalizados da Nexus Games,
            você pode criar uma conta e acessar seu perfil.</p>
            <ul>
                <li>Cadastre-se informando seus dados.</li>
                <li>Entre utilizando seu e-mail e senha cadastrados.</li>
                <li>Consulte e atualize suas preferências no perfil.</li>
            </ul>

            <h3>🎮 Navegação pelo catálogo</h3>
            <p>Na área de catálogo você encontra os jogos disponíveis
            na loja.</p>
            <ul>
                <li>Utilize os filtros para encontrar jogos.</li>
                <li>Consulte as categorias e plataformas.</li>
                <li>Clique em um jogo para visualizar seus detalhes.</li>
                <li>Adicione jogos aos favoritos.</li>
            </ul>

            <h3>⭐ Recomendações</h3>
            <p>A área de recomendações apresenta sugestões de jogos
            de acordo com as preferências disponíveis no projeto.</p>

            <h3>🛒 Compras</h3>
            <p>Adicione jogos ao carrinho, selecione os produtos
            desejados e confira o valor antes de finalizar a compra.</p>

            <h3>⏱️ Aluguéis</h3>
            <p>Alguns jogos podem ser alugados por um período escolhido
            pelo usuário.</p>
            <ul>
                <li>Escolha o jogo que deseja alugar.</li>
                <li>Defina a duração do aluguel.</li>
                <li>Confira o valor calculado.</li>
                <li>Confirme a operação.</li>
                <li>Acompanhe seus aluguéis no histórico.</li>
            </ul>

            <div class="info-modal-highlight">
                <strong>Importante:</strong> A Nexus Games é um projeto
                demonstrativo. As operações apresentadas simulam
                o funcionamento de uma loja de jogos.
            </div>
        `
    },

    carrinho: {
        titulo: "Carrinho de compras",
        conteudo: `
            <h3>➕ Como adicionar jogos?</h3>
            <p>Entre no catálogo, escolha um jogo e clique no botão
            para adicioná-lo ao carrinho.</p>

            <h3>☑️ Como selecionar produtos?</h3>
            <p>Abra o carrinho e marque os jogos que deseja incluir
            na operação. Você pode selecionar apenas alguns produtos.</p>

            <h3>🗑️ Como remover um jogo?</h3>
            <p>Utilize a opção de remover disponível no item
            correspondente dentro do carrinho.</p>

            <h3>💳 Como realizar uma compra?</h3>
            <ul>
                <li>Abra o carrinho de compras.</li>
                <li>Selecione os jogos que deseja comprar.</li>
                <li>Confira os produtos selecionados e o subtotal.</li>
                <li>Clique em finalizar compra.</li>
                <li>Confira a confirmação da operação.</li>
            </ul>

            <h3>⏱️ Como realizar um aluguel?</h3>
            <ul>
                <li>Selecione os jogos que deseja alugar.</li>
                <li>Escolha a opção de aluguel.</li>
                <li>Defina a quantidade de dias para cada jogo.</li>
                <li>Confira o valor total calculado.</li>
                <li>Confirme o aluguel.</li>
            </ul>

            <h3>📋 Onde consultar meus aluguéis?</h3>
            <p>Os aluguéis realizados ficam disponíveis no histórico,
            onde é possível consultar os registros e utilizar as
            opções disponíveis para cada aluguel.</p>

            <div class="info-modal-highlight">
                <strong>Dica:</strong> Antes de finalizar uma compra
                ou aluguel, confira se os jogos selecionados
                e os valores estão corretos.
            </div>
        `
    }
};

function abrirModalInfo(tipo) {
    const dados = conteudoModaisInfo[tipo];

    if (!dados) return;

    fecharModalInfo();

    const overlay = document.createElement("div");
    overlay.className = "info-modal-overlay";
    overlay.id = "nexusInfoModal";

    overlay.innerHTML = `
        <div class="info-modal" role="dialog"
             aria-modal="true"
             aria-labelledby="nexusInfoTitle">

            <div class="info-modal-header">
                <h2 class="info-modal-title" id="nexusInfoTitle">
                    ${dados.titulo}
                </h2>

                <button class="info-modal-close"
                        type="button"
                        data-fechar-info
                        aria-label="Fechar janela">
                    &times;
                </button>
            </div>

            <div class="info-modal-content">
                ${dados.conteudo}
            </div>
        </div>
    `;

    document.body.appendChild(overlay);

    requestAnimationFrame(() => {
        overlay.classList.add("active");
    });

    document.body.style.overflow = "hidden";
}

function fecharModalInfo() {
    const modal = document.getElementById("nexusInfoModal");

    if (modal) {
        modal.remove();
    }

    document.body.style.overflow = "";
}

/* Abrir os modais pelos links */

document.addEventListener("click", function(event) {
    const botaoInfo = event.target.closest("[data-info-modal]");

    if (botaoInfo) {
        event.preventDefault();
        abrirModalInfo(botaoInfo.dataset.infoModal);
        return;
    }

    const fechar = event.target.closest("[data-fechar-info]");

    if (fechar) {
        fecharModalInfo();
        return;
    }

    const overlay = document.getElementById("nexusInfoModal");

    if (overlay && event.target === overlay) {
        fecharModalInfo();
    }
});

/* Fechar com ESC */

document.addEventListener("keydown", function(event) {
    if (
        event.key === "Escape" &&
        document.getElementById("nexusInfoModal")
    ) {
        fecharModalInfo();
    }
});
