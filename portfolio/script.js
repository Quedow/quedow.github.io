loadInternships();
loadProjects();
loadSkills();
openOnHover();

function getImage(image) {
    return `<img src="${image}" alt="" loading="lazy">`;
}

function loadInternships() {
    projects.dev.filter(project => project.company).forEach(project => {
        const { title, company, date, image } = project;
        const a = document.createElement('a');
        a.href = '#dev';
        a.innerHTML = `${getImage(image)}<div><strong>${company}</strong><p>${title}</p></div><p>${date}</p>`;
        a.addEventListener('click', () => showProject(project, 'dev'));
        document.querySelector('#internships').append(a);
    });
}

function loadProjects() {
    Object.entries(projects).forEach(([section, list]) => {
        list.forEach(project => {
            const button = document.createElement('button');
            button.innerHTML = `${getImage(project.image)}<span>${project.title}</span>`;
            button.addEventListener('click', () => showProject(project, section));
            document.querySelector(`#${section} .roster`).append(button);
        });

        showProject(list[0], section);
    });
}

function showProject(project, section) {
    const { title, type, company, language, date, link, image, cover } = project;
    const lines = [company ? `${type} at ${company}` : type, language, date]
        .filter(Boolean)
        .map(line => `<p>${line}</p>`)
        .join('');

    document.querySelector(`#${section} .screen`).innerHTML = `${getImage(cover || image)}
        <div>
            <h3>${title}</h3>
            ${lines}
            ${link ? `<a class="button" href="${link}" target="_blank">${getLinkLabel(link)}</a>` : ''}
        </div>`;
}

function getLinkLabel(link) {
    if (link.includes('github.com')) { return 'View on GitHub'; }
    return link.includes('itch.io') ? 'View on itch.io' : 'Visit the website';
}

function loadSkills() {
    Object.entries(skills).forEach(([section, list]) => {
        document.querySelector(`#${section} .logos`).innerHTML = list
            .map(({ name, image }) => `<div>${getImage(image)}${name}</div>`)
            .join('');
    });
}

function openOnHover() {
    let clicked = location.hash;
    let timer;

    const open = hash => {
        clearTimeout(timer);
        timer = setTimeout(() => location.replace(hash), 500);
    };

    document.querySelectorAll('section').forEach(section => {
        section.addEventListener('mouseenter', () => open(`#${section.id}`));
    });
    document.querySelector('main').addEventListener('mouseleave', () => open(clicked));
    document.addEventListener('click', () => {
        clearTimeout(timer);
        setTimeout(() => { clicked = location.hash; });
    });
}
