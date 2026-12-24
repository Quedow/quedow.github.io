const projectsUrl = "https://github.com/Quedow/quedow.github.io/blob/main/portfolio/projects";

const projects = {
    dev: [
        {
            title: "Agent Company",
            type: "Agentic Orchestrator",
            language: "Rust/TypeScript",
            date: "08/26 - Now",
            link: `${projectsUrl}/agent-company/README.md`,
            image: "images/icon/icon_agent_company.jpg",
            cover: "images/cover/cover_agent_company.jpg"
        },
        {
            title: "TARS",
            type: "Personal AI Assistant",
            language: "Python",
            date: "03/26 - Now",
            link: `${projectsUrl}/tars/README.md`,
            image: "images/icon/icon_tars.jpg"
        },
        {
            title: "Skuld",
            type: "Gamified Tasks App",
            language: "Flutter",
            date: "10/24 - Now",
            link: `${projectsUrl}/skuld/README.md`,
            image: "images/icon/icon_skuld.jpg",
            cover: "images/cover/cover_skuld.jpg"
        },
        {
            title: "Auchan Business Apps",
            type: "Internship",
            company: "Sopra Steria",
            language: "Vue 3/NestJS",
            date: "02/24 - 08/24",
            image: "images/icon/icon_auchan_business.jpg"
        },
        {
            title: "Packshot Creator",
            type: "Internship",
            company: "Decathlon SportsLab",
            language: "Python",
            date: "05/23 - 09/23",
            link: `${projectsUrl}/packshot-creator/README.md`,
            image: "images/icon/icon_decathlon.jpg",
            cover: "images/icon/icon_packshot_creator.jpg"
        },
        {
            title: "PLC Performance Calculator",
            type: "Internship",
            company: "Decathlon Logistics",
            language: "Python",
            date: "06/22 - 08/22",
            link: `${projectsUrl}/plc-performance-calculator/README.md`,
            image: "images/icon/icon_decathlon.jpg",
            cover: "images/cover/cover_plc_performance_calculator.jpg"
        },
        {
            title: "Pill Dispenser",
            type: "Health",
            language: "Arduino & Unity C#",
            date: "01/22 - 05/22",
            link: `${projectsUrl}/pill-dispenser/README.md`,
            image: "images/icon/icon_pill_dispenser.jpg",
            cover: "images/cover/cover_pill_dispenser.jpg"
        },
        {
            title: "Internet Vision",
            type: "Parody Website",
            language: "HTML/CSS/JS",
            date: "08/22 - 12/22",
            link: "https://quedow.github.io/final-project-webvideo/index",
            image: "images/icon/icon_internet_vision.jpg"
        },
        {
            title: "More Projects",
            type: "Mobile Apps, Algorithms",
            link: `${projectsUrl}/README.md`,
            image: "images/icon/icon_more_projects.jpg"
        }
    ],
    games: [
        {
            title: "Arena of 6",
            type: "Cyberpunk Card Game",
            language: "React/TypeScript",
            date: "07/25 - Now",
            link: `${projectsUrl}/arena-of-6/README.md`,
            image: "images/icon/icon_arena_of_6.jpg"
        },
        {
            title: "Tarot Game",
            type: "Tarot Card Game",
            language: "React",
            date: "11/23 - Now",
            link: "https://github.com/Quedow/tarot-game/blob/main/README.md",
            image: "images/icon/icon_tarot_game.jpg",
            cover: "images/cover/cover_tarot_game.jpg"
        },
        {
            title: "Rootual",
            type: "Global Game Jam",
            language: "Unity C#",
            date: "02/23 - 04/23",
            link: "https://altaezio.itch.io/rootual",
            image: "images/icon/icon_rootual.jpg",
            cover: "images/cover/cover_rootual.jpg"
        },
        {
            title: "Slide Arena",
            type: "Arcade",
            language: "Unity C#",
            date: "04/20 - 09/20",
            link: "https://quedow.itch.io/slide-arena",
            image: "images/icon/icon_slide_arena.jpg",
            cover: "images/cover/cover_slide_arena.jpg"
        },
        {
            title: "Cinema 5D",
            type: "VR Game",
            language: "Unity C#",
            date: "08/22 - 12/22",
            link: "https://quedow.itch.io/flee",
            image: "images/icon/icon_cinema_5d.jpg"
        },
        {
            title: "FLEE",
            type: "Survival Horror",
            language: "Unity C#",
            date: "06/21 - 08/21",
            link: "https://quedow.itch.io/flee",
            image: "images/icon/icon_flee.jpg",
            cover: "images/cover/cover_flee.jpg"
        },
        {
            title: "Color Back",
            type: "Platformer",
            language: "Unity C#",
            date: "01/22 - Break",
            link: `${projectsUrl}/color-back/README.md`,
            image: "images/icon/icon_color_back.jpg"
        },
        {
            title: "PACMAN 2 PLAYERS",
            type: "Arcade",
            language: "JavaFX",
            date: "02/21 - 05/21",
            link: "https://github.com/Quedow/PACMAN-2-PLAYERS",
            image: "images/icon/icon_pac-man.jpg"
        },
        {
            title: "AHOME",
            type: "Survival",
            language: "Java",
            date: "10/20 - 12/20",
            link: "https://github.com/Quedow/AHOME",
            image: "images/icon/icon_ahome.jpg"
        }
    ]
};

const skills = {
    dev: [
        { name: "TypeScript", image: "images/logo/logo_ts.png" },
        { name: "Vue 3", image: "images/logo/logo_vuejs.png" },
        { name: "React", image: "images/logo/logo_react.png" },
        { name: "Svelte", image: "images/logo/logo_svelte.png" },
        { name: "HTML", image: "images/logo/logo_html.png" },
        { name: "Node.js", image: "images/logo/logo_nodejs.png" },
        { name: "Python", image: "images/logo/logo_python.png" },
        { name: "MongoDB", image: "images/logo/logo_mongodb.png" },
        { name: "Flutter", image: "images/logo/logo_flutter.png" },
        { name: "Git", image: "images/logo/logo_git.png" },
        { name: "Matlab", image: "images/logo/logo_matlab.png" }
    ],
    design: [
        { name: "Figma", image: "images/logo/logo_figma.png" },
        { name: "Krita", image: "images/logo/logo_krita.png" },
        { name: "Animate", image: "images/logo/logo_animation.png" },
        { name: "Premiere Pro", image: "images/logo/logo_premier_pro.png" }
    ],
    games: [
        { name: "Unity C#", image: "images/logo/logo_csharp.png" },
        { name: "Java/JavaFX", image: "images/logo/logo_java.png" },
        { name: "Socket.io", image: "images/logo/logo_socketio.png" }
    ],
    modeling: [
        { name: "Blender", image: "images/logo/logo_blender3d.png" },
        { name: "Clo 3D", image: "images/logo/logo_clo3d.png" },
        { name: "3DX", image: "images/logo/logo_3dx.png" }
    ]
};
