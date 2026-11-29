<<<<<<< HEAD

// Profession change function 


const professions = ["Graphic Designer", "Frontent Developer", "Video Editor", "UI/UX Designer"]
let profession = document.getElementById("profession")
let p = 1
function changeProfession() {
    // profession.innerHTML = professions[0]
    t = setTimeout(() => {
        profession.classList.remove("change")
        void profession.offsetWidth;
        profession.innerHTML = professions[p]
        p++
        if (p == professions.length) {
            p = 0
        }
        profession.classList.add("change")
        document.title = p
        changeProfession()
    }, 2000);
}


function scrollednav() {
    let nav_box = document.querySelectorAll(".nav-box")[0]
    let nav = document.getElementById("nav")
    console.log(nav)

    window.addEventListener("scroll", () => {
        // document.title = scrollY


        if (scrollY >= 100) {
            // alert()
            nav.classList.add("scrolled")
            nav_box.classList.add("nav-box-scrolled")
        }
        if (scrollY < 100) {
            nav.classList.remove("scrolled")
            nav_box.classList.remove("nav-box-scrolled")
        }
    })
}





// cursor animation fucntion 

const cursor = document.querySelector("#cursor");
let anchor = document.querySelectorAll("a")

let mouseX = 0, mouseY = 0;
let currentX = 0, currentY = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animate() {
    // Delay amount (smaller = more delay)
    currentX += (mouseX - currentX) * 0.15;
    currentY += (mouseY - currentY) * 0.15;

    cursor.style.left = `${currentX - cursor.clientWidth / 2}px`
    cursor.style.top = `${currentY - cursor.clientHeight / 2}px`

    requestAnimationFrame(animate);
}

animate();


anchor.forEach((a) => {
    a.addEventListener("mouseover", () => {
        cursor.classList.add("active-cursor")
    })
    a.addEventListener("mouseleave", () => {

        cursor.classList.remove("active-cursor")
    })
})


function floatingicons() {

    const profile = document.querySelector(".profile-pic");
    const icons = document.querySelectorAll(".floating-icon");

    function positionIcons() {
        const radius = profile.offsetWidth / 2; // Responsive radius

        icons.forEach((icon, index) => {
            const angle = (360 / icons.length) * index - 90;

            const x = Math.cos(angle * Math.PI / 180) * radius;
            const y = Math.sin(angle * Math.PI / 180) * radius;

            icon.style.left = `calc(50% + ${x}px)`;
            icon.style.top = `calc(50% + ${y}px)`;

        });
    }
    window.addEventListener("load", positionIcons)
    window.addEventListener("resize", positionIcons);
    icons.forEach((icon) => {
        icon.style.animationDuration = `${3 + Math.random() * 3}s`
    })
}





function countto() {

    const counters = document.querySelectorAll(".live-counter");
    counterdone = false


    window.addEventListener("scroll", () => {
        if (counters[0].getBoundingClientRect().bottom <= window.innerHeight - 50) {

            if (counterdone) {
                return;
            }
            counters.forEach(counter => {
                const target = Number(counter.dataset.target)
                let current = 0;
                $(counter).countTo({ from: current, to: target, speed: 2000 });
                counterdone = true
            })
        }

    });
}


function setActiveNav() {

    const page = window.location.pathname
        .split("/")
        .pop() || "index.html";

    let navlinks = document.querySelectorAll(".navigation-box ol li a")
    navlinks.forEach(link => {

        if (link.getAttribute("href") === page) {
            navlinks.forEach((item) => {
                item.classList.remove("active-page")
            })
            link.classList.add("active-page");
        }

    });

}

function backtotopf() {

    let backtotop = document.querySelector(".backtotop")

    window.addEventListener("scroll", () => {

        const percentage = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100
        // console.log(backtotop);
        backtotop.style.setProperty(
            "--progress",
            `${percentage}%`
        )
        if (scrollY >= 300) {
            backtotop.classList.add("active-backtotop")
        }
        else {
            backtotop.classList.remove("active-backtotop")
        }


    })
    backtotop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    })
}



function timelineanimate() {
    const timeline = document.getElementById("timeline-bar");
    const fill = document.getElementById("timeline-bar-inside");
    const timelinecard = document.querySelectorAll(".timeline-card")
    const timelinecircle = document.querySelector(".timelinecircle")


    window.addEventListener("scroll", () => {

        const rect = timeline.getBoundingClientRect();
        const progress = window.innerHeight / 2 - rect.top;

        const height = Math.max(0, Math.min(progress, timeline.offsetHeight));

        fill.style.height = `${height}px`;

        timelinecard.forEach((card, index) => {
            const cardTop = card.getBoundingClientRect().top;
            const fillBottom = fill.getBoundingClientRect().bottom;
            const distance = Math.abs(fillBottom - cardTop);
            // if (distance <=5 && !card.classList.contains("timelinecard-active")) {
            //     card.classList.add("timelinecard-active")
            // }
            // else if (distance <=5 && card.classList.contains("timelinecard-active")) {
            //     card.classList.remove("timelinecard-active")

            // }
            if (fillBottom >= cardTop) {
                card.classList.add("timelinecard-active")
                if (card.parentElement.classList.contains("timeline-right")) {

                    card.classList.add("timelinecard-active-right")
                }

            }
            else {

                card.classList.remove("timelinecard-active")
                card.classList.remove("timelinecard-active-right")
            }
            document.title = `${fill.getBoundingClientRect().bottom}, ${Math.round(card.getBoundingClientRect().top)}`
        })
        // console.log(timelinecard[0].offsetTop)
    });


}


function floating_background() {
    const particlesContainer = document.getElementById('particles');
    // particlesContainer.style.height = `${document.documentElement.scrollHeight}px`;
    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');

        const size = Math.random() * 4 + 1;
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.left = `${Math.random() * 100}%`;

        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 10;
        p.style.animationDuration = `${duration}s`;
        p.style.animationDelay = `${delay}s`;

        particlesContainer.appendChild(p);
    }
}

floating_background()

// timelineanimate();















// window.addEventListener("load", () => {
//     window.scrollTo({
//         top: document.documentElement.scrollHeight,
//         behavior: "smooth"
//     });
// });


/* =========================================
   SKILL GALAXY DATA
========================================= */

const skillData = {

    html: {
        name: "HTML5",
        icon: "assets/html5.png",
        percentage: 95,

        projects: "20+",
        experience: "3+",
        description:
            "Building semantic, accessible and responsive websites using clean and maintainable HTML.",

    },

    css: {
        name: "CSS3",
        icon: "assets/css3.png",
        percentage: 90,

        projects: "20+",
        experience: "3+",
        description:
            "Creating responsive layouts, modern interfaces, animations and polished visual experiences.",

    },

    javascript: {
        name: "JavaScript",
        icon: "assets/javascript.png",
        percentage: 80,

        projects: "15+",
        experience: "2+",
        description:
            "Building interactive web experiences using DOM manipulation, events, animations and modern JavaScript.",

    },

    jquery: {
        name: "jQuery",
        icon: "assets/jquery.png",
        percentage: 50,

        projects: "10+",
        experience: "2+",
        description:
            "Using jQuery to simplify DOM manipulation, animations, events and interactive website functionality.",

    },

    figma: {
        name: "Figma",
        icon: "assets/figma.png",
        percentage: 80,

        projects: "15+",
        experience: "2+",
        description:
            "Designing interfaces, wireframes and prototypes with a focus on usability and visual consistency.",

    },

    photoshop: {
        name: "Photoshop",
        icon: "assets/photoshop.png",
        percentage: 95,

        projects: "30+",
        experience: "4+",
        description:
            "Creating digital artwork, promotional graphics, image compositions and visual content.",

    },

    illustrator: {
        name: "Illustrator",
        icon: "assets/illustrator.png",
        percentage: 85,

        projects: "20+",
        experience: "2+",
        description:
            "Creating vector graphics, logos, illustrations and scalable visual identities.",

    },

    coreldraw: {
        name: "CorelDRAW",
        icon: "assets/corel.png",
        percentage: 95,

        projects: "25+",
        experience: "4+",
        description:
            "Working with vector graphics, layouts, branding materials and print-focused designs.",

    },

    premiere: {
        name: "Premiere Pro",
        icon: "assets/premierpro.png",
        percentage: 75,

        projects: "10+",
        experience: "1+",
        description:
            "Editing videos with structured timelines, transitions, effects, audio and visual storytelling.",

    },

    aftereffects: {
        name: "After Effects",
        icon: "assets/aftereffects.png",
        percentage: 80,

        projects: "8+",
        experience: "1+",
        description:
            "Creating motion graphics, visual effects and animated visual elements for digital content.",

    },
    canva: {
        name: "Canva",
        icon: "assets/canva.png",
        percentage: 95,

        projects: "8+",
        experience: "1+",
        description:
            "Creating social media graphics, presentations, and visual content.",

    }

};


/* =========================================
   SELECT ELEMENTS
========================================= */

const skillPlanets =
    document.querySelectorAll(".skill-planet");

const skillName =
    document.getElementById("skillName");

const selectedIcon =
    document.getElementById("selectedIcon");

const skillPercentage =
    document.getElementById("skillPercentage");

const skillLevel =
    document.getElementById("skillLevel");

const skillDescription =
    document.getElementById("skillDescription");

const proficiencyFill =
    document.getElementById("proficiencyFill");

const skillProjects =
    document.getElementById("skillProjects");

const skillExperience =
    document.getElementById("skillExperience");


const galaxy =
    document.querySelector(".galaxy-container");


/* =========================================
   UPDATE SKILL INFORMATION
========================================= */

function updateSkill(skillID) {

    const skill = skillData[skillID];

    if (!skill) return;


    /* Remove active */

    skillPlanets.forEach(planet => {
        planet.classList.remove("active");
    });


    /* Add active */

    const selectedPlanet =
        document.querySelector(
            `[data-skill="${skillID}"]`
        );

    if (selectedPlanet) {
        selectedPlanet.classList.add("active");
    }


    /* Reset progress */

    proficiencyFill.style.width = "0%";


    /* Update content */

    skillName.textContent =
        skill.name;

    selectedIcon.src =
        skill.icon;

    skillPercentage.innerText =
        `${skill.percentage}%`;



    skillDescription.innerText =
        skill.description;

    skillProjects.innerText =
        skill.projects;

    skillExperience.innerText =
        skill.experience;







    /* Animate progress */

    requestAnimationFrame(() => {

        setTimeout(() => {

            proficiencyFill.style.width =
                `${skill.percentage}%`;

        }, 100);

    });

}


skillPlanets.forEach(planet => {

    const skillID =
        planet.dataset.skill;


    planet.addEventListener("click", () => {

        updateSkill(skillID);

    });


    planet.addEventListener("mouseenter", () => {

        updateSkill(skillID);

    });

});


if (galaxy) {

    document.addEventListener("mousemove", (e) => {

        const rect =
            galaxy.getBoundingClientRect();

        const x =
            e.clientX - rect.left;

        const y =
            e.clientY - rect.top;


        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;


        const rotateY =
            ((x - centerX) / centerX) * 4;

        const rotateX =
            ((centerY - y) / centerY) * 4;


        galaxy.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)`;

    });


    galaxy.addEventListener("mouseleave", () => {

        galaxy.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg)";

    });

}



/* =========================================
   WORK PAGE JAVASCRIPT
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    /* =====================================
       PROJECT CATEGORY FILTERS
    ===================================== */

    const filterButtons = document.querySelectorAll(".work-filter");
    const projectCards = document.querySelectorAll(".work-card");
    const emptyMessage = document.getElementById("workEmpty");

    function filterProjects(category) {

        let visibleProjects = 0;

        projectCards.forEach((card) => {

            const categories = card.dataset.category
                .split(" ")
                .map((item) => item.trim());

            const shouldShow =
                category === "all" ||
                categories.includes(category);

            card.hidden = !shouldShow;

            if (shouldShow) {
                visibleProjects++;
            }

        });

        // Show a message if a category has no projects.
        if (emptyMessage) {
            emptyMessage.hidden = visibleProjects !== 0;
        }

    }

    filterButtons.forEach((button) => {

        button.addEventListener("click", () => {

            const selectedCategory = button.dataset.filter;

            // Update active button and accessibility state.
            filterButtons.forEach((filterButton) => {

                const isActive = filterButton === button;

                filterButton.classList.toggle("active", isActive);
                filterButton.setAttribute(
                    "aria-pressed",
                    String(isActive)
                );

            });

            // Filter the cards.
            filterProjects(selectedCategory);

        });

    });


    /* =====================================
       SMOOTH SCROLL TO PROJECTS
    ===================================== */

    const exploreButton = document.querySelector(
        '.work-hero a[href="#projects"]'
    );

    const projectsSection = document.getElementById("projects");

    if (exploreButton && projectsSection) {

        exploreButton.addEventListener("click", (event) => {

            // Let native anchor navigation work when Lenis isn't available.
            if (typeof Lenis === "undefined") {
                return;
            }

            event.preventDefault();

            if (window.workLenis) {

                window.workLenis.scrollTo(projectsSection, {
                    offset: 0
                });

            } else {

                projectsSection.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    }


    /* =====================================
       LENIS SMOOTH SCROLL
    ===================================== */

    if (typeof Lenis !== "undefined" && !window.workLenis) {

        window.workLenis = new Lenis({
            autoRaf: true,
            anchors: true,
            allowNestedScroll: true
        });

    }

});
=======

// Profession change function 


const professions = ["Graphic Designer", "Frontent Developer", "Video Editor", "UI/UX Designer"]
let profession = document.getElementById("profession")
let p = 1
function changeProfession() {
    // profession.innerHTML = professions[0]
    t = setTimeout(() => {
        profession.classList.remove("change")
        void profession.offsetWidth;
        profession.innerHTML = professions[p]
        p++
        if (p == professions.length) {
            p = 0
        }
        profession.classList.add("change")
        document.title = p
        changeProfession()
    }, 2000);
}


function scrollednav() {
    let nav_box = document.querySelectorAll(".nav-box")[0]
    let nav = document.getElementById("nav")
    console.log(nav)

    window.addEventListener("scroll", () => {
        // document.title = scrollY


        if (scrollY >= 100) {
            // alert()
            nav.classList.add("scrolled")
            nav_box.classList.add("nav-box-scrolled")
        }
        if (scrollY < 100) {
            nav.classList.remove("scrolled")
            nav_box.classList.remove("nav-box-scrolled")
        }
    })
}





// cursor animation fucntion 

const cursor = document.querySelector("#cursor");
let anchor = document.querySelectorAll("a")

let mouseX = 0, mouseY = 0;
let currentX = 0, currentY = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animate() {
    // Delay amount (smaller = more delay)
    currentX += (mouseX - currentX) * 0.15;
    currentY += (mouseY - currentY) * 0.15;

    cursor.style.left = `${currentX - cursor.clientWidth / 2}px`
    cursor.style.top = `${currentY - cursor.clientHeight / 2}px`

    requestAnimationFrame(animate);
}

animate();


anchor.forEach((a) => {
    a.addEventListener("mouseover", () => {
        cursor.classList.add("active-cursor")
    })
    a.addEventListener("mouseleave", () => {

        cursor.classList.remove("active-cursor")
    })
})


function floatingicons() {

    const profile = document.querySelector(".profile-pic");
    const icons = document.querySelectorAll(".floating-icon");

    function positionIcons() {
        const radius = profile.offsetWidth / 2; // Responsive radius

        icons.forEach((icon, index) => {
            const angle = (360 / icons.length) * index - 90;

            const x = Math.cos(angle * Math.PI / 180) * radius;
            const y = Math.sin(angle * Math.PI / 180) * radius;

            icon.style.left = `calc(50% + ${x}px)`;
            icon.style.top = `calc(50% + ${y}px)`;

        });
    }
    window.addEventListener("load", positionIcons)
    window.addEventListener("resize", positionIcons);
    icons.forEach((icon) => {
        icon.style.animationDuration = `${3 + Math.random() * 3}s`
    })
}





function countto() {

    const counters = document.querySelectorAll(".live-counter");
    counterdone = false


    window.addEventListener("scroll", () => {
        if (counters[0].getBoundingClientRect().bottom <= window.innerHeight - 50) {

            if (counterdone) {
                return;
            }
            counters.forEach(counter => {
                const target = Number(counter.dataset.target)
                let current = 0;
                $(counter).countTo({ from: current, to: target, speed: 2000 });
                counterdone = true
            })
        }

    });
}


function setActiveNav() {

    const page = window.location.pathname
        .split("/")
        .pop() || "index.html";

    let navlinks = document.querySelectorAll(".navigation-box ol li a")
    navlinks.forEach(link => {

        if (link.getAttribute("href") === page) {
            navlinks.forEach((item) => {
                item.classList.remove("active-page")
            })
            link.classList.add("active-page");
        }

    });

}

function backtotopf() {

    let backtotop = document.querySelector(".backtotop")

    window.addEventListener("scroll", () => {

        const percentage = window.scrollY / (document.body.scrollHeight - window.innerHeight) * 100
        // console.log(backtotop);
        backtotop.style.setProperty(
            "--progress",
            `${percentage}%`
        )
        if (scrollY >= 300) {
            backtotop.classList.add("active-backtotop")
        }
        else {
            backtotop.classList.remove("active-backtotop")
        }


    })
    backtotop.addEventListener("click", () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        })
    })
}



function timelineanimate() {
    const timeline = document.getElementById("timeline-bar");
    const fill = document.getElementById("timeline-bar-inside");
    const timelinecard = document.querySelectorAll(".timeline-card")
    const timelinecircle = document.querySelector(".timelinecircle")


    window.addEventListener("scroll", () => {

        const rect = timeline.getBoundingClientRect();
        const progress = window.innerHeight / 2 - rect.top;

        const height = Math.max(0, Math.min(progress, timeline.offsetHeight));

        fill.style.height = `${height}px`;

        timelinecard.forEach((card, index) => {
            const cardTop = card.getBoundingClientRect().top;
            const fillBottom = fill.getBoundingClientRect().bottom;
            const distance = Math.abs(fillBottom - cardTop);
            // if (distance <=5 && !card.classList.contains("timelinecard-active")) {
            //     card.classList.add("timelinecard-active")
            // }
            // else if (distance <=5 && card.classList.contains("timelinecard-active")) {
            //     card.classList.remove("timelinecard-active")

            // }
            if (fillBottom >= cardTop) {
                card.classList.add("timelinecard-active")
                if (card.parentElement.classList.contains("timeline-right")) {

                    card.classList.add("timelinecard-active-right")
                }

            }
            else {

                card.classList.remove("timelinecard-active")
                card.classList.remove("timelinecard-active-right")
            }
            document.title = `${fill.getBoundingClientRect().bottom}, ${Math.round(card.getBoundingClientRect().top)}`
        })
        // console.log(timelinecard[0].offsetTop)
    });


}


function floating_background() {
    const particlesContainer = document.getElementById('particles');
    // particlesContainer.style.height = `${document.documentElement.scrollHeight}px`;
    for (let i = 0; i < 30; i++) {
        const p = document.createElement('div');
        p.classList.add('particle');

        const size = Math.random() * 4 + 1;
        p.style.width = `${size}px`;
        p.style.height = `${size}px`;
        p.style.left = `${Math.random() * 100}%`;

        const duration = Math.random() * 10 + 10;
        const delay = Math.random() * 10;
        p.style.animationDuration = `${duration}s`;
        p.style.animationDelay = `${delay}s`;

        particlesContainer.appendChild(p);
    }
}

floating_background()

// timelineanimate();















// window.addEventListener("load", () => {
//     window.scrollTo({
//         top: document.documentElement.scrollHeight,
//         behavior: "smooth"
//     });
// });


/* =========================================
   SKILL GALAXY DATA
========================================= */

const skillData = {

    html: {
        name: "HTML5",
        icon: "assets/html5.png",
        percentage: 95,

        projects: "20+",
        experience: "3+",
        description:
            "Building semantic, accessible and responsive websites using clean and maintainable HTML.",

    },

    css: {
        name: "CSS3",
        icon: "assets/css3.png",
        percentage: 90,

        projects: "20+",
        experience: "3+",
        description:
            "Creating responsive layouts, modern interfaces, animations and polished visual experiences.",

    },

    javascript: {
        name: "JavaScript",
        icon: "assets/javascript.png",
        percentage: 80,

        projects: "15+",
        experience: "2+",
        description:
            "Building interactive web experiences using DOM manipulation, events, animations and modern JavaScript.",

    },

    jquery: {
        name: "jQuery",
        icon: "assets/jquery.png",
        percentage: 50,

        projects: "10+",
        experience: "2+",
        description:
            "Using jQuery to simplify DOM manipulation, animations, events and interactive website functionality.",

    },

    figma: {
        name: "Figma",
        icon: "assets/figma.png",
        percentage: 80,

        projects: "15+",
        experience: "2+",
        description:
            "Designing interfaces, wireframes and prototypes with a focus on usability and visual consistency.",

    },

    photoshop: {
        name: "Photoshop",
        icon: "assets/photoshop.png",
        percentage: 95,

        projects: "30+",
        experience: "4+",
        description:
            "Creating digital artwork, promotional graphics, image compositions and visual content.",

    },

    illustrator: {
        name: "Illustrator",
        icon: "assets/illustrator.png",
        percentage: 85,

        projects: "20+",
        experience: "2+",
        description:
            "Creating vector graphics, logos, illustrations and scalable visual identities.",

    },

    coreldraw: {
        name: "CorelDRAW",
        icon: "assets/corel.png",
        percentage: 95,

        projects: "25+",
        experience: "4+",
        description:
            "Working with vector graphics, layouts, branding materials and print-focused designs.",

    },

    premiere: {
        name: "Premiere Pro",
        icon: "assets/premierpro.png",
        percentage: 75,

        projects: "10+",
        experience: "1+",
        description:
            "Editing videos with structured timelines, transitions, effects, audio and visual storytelling.",

    },

    aftereffects: {
        name: "After Effects",
        icon: "assets/aftereffects.png",
        percentage: 80,

        projects: "8+",
        experience: "1+",
        description:
            "Creating motion graphics, visual effects and animated visual elements for digital content.",

    },
    canva: {
        name: "Canva",
        icon: "assets/canva.png",
        percentage: 95,

        projects: "8+",
        experience: "1+",
        description:
            "Creating social media graphics, presentations, and visual content.",

    }

};


/* =========================================
   SELECT ELEMENTS
========================================= */

const skillPlanets =
    document.querySelectorAll(".skill-planet");

const skillName =
    document.getElementById("skillName");

const selectedIcon =
    document.getElementById("selectedIcon");

const skillPercentage =
    document.getElementById("skillPercentage");

const skillLevel =
    document.getElementById("skillLevel");

const skillDescription =
    document.getElementById("skillDescription");

const proficiencyFill =
    document.getElementById("proficiencyFill");

const skillProjects =
    document.getElementById("skillProjects");

const skillExperience =
    document.getElementById("skillExperience");


const galaxy =
    document.querySelector(".galaxy-container");


/* =========================================
   UPDATE SKILL INFORMATION
========================================= */

function updateSkill(skillID) {

    const skill = skillData[skillID];

    if (!skill) return;


    /* Remove active */

    skillPlanets.forEach(planet => {
        planet.classList.remove("active");
    });


    /* Add active */

    const selectedPlanet =
        document.querySelector(
            `[data-skill="${skillID}"]`
        );

    if (selectedPlanet) {
        selectedPlanet.classList.add("active");
    }


    /* Reset progress */

    proficiencyFill.style.width = "0%";


    /* Update content */

    skillName.textContent =
        skill.name;

    selectedIcon.src =
        skill.icon;

    skillPercentage.innerText =
        `${skill.percentage}%`;



    skillDescription.innerText =
        skill.description;

    skillProjects.innerText =
        skill.projects;

    skillExperience.innerText =
        skill.experience;







    /* Animate progress */

    requestAnimationFrame(() => {

        setTimeout(() => {

            proficiencyFill.style.width =
                `${skill.percentage}%`;

        }, 100);

    });

}


skillPlanets.forEach(planet => {

    const skillID =
        planet.dataset.skill;


    planet.addEventListener("click", () => {

        updateSkill(skillID);

    });


    planet.addEventListener("mouseenter", () => {

        updateSkill(skillID);

    });

});


if (galaxy) {

    document.addEventListener("mousemove", (e) => {

        const rect =
            galaxy.getBoundingClientRect();

        const x =
            e.clientX - rect.left;

        const y =
            e.clientY - rect.top;


        const centerX =
            rect.width / 2;

        const centerY =
            rect.height / 2;


        const rotateY =
            ((x - centerX) / centerX) * 4;

        const rotateX =
            ((centerY - y) / centerY) * 4;


        galaxy.style.transform =
            `perspective(1000px)
             rotateX(${rotateX}deg)
             rotateY(${rotateY}deg)`;

    });


    galaxy.addEventListener("mouseleave", () => {

        galaxy.style.transform =
            "perspective(1000px) rotateX(0deg) rotateY(0deg)";

    });

}

>>>>>>> d0ba382600636c499fcc473c8c9d83df4ee17f22
