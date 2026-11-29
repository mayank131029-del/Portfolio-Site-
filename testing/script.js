<<<<<<< HEAD
document.addEventListener('DOMContentLoaded', () => {
    
    // Skill Data Configurations
    const skillsData = [
        { id: 'html', name: 'HTML5', color: '#E34F26', icon: '🌐', level: 'Advanced', exp: '5+ Years', projects: '40+', desc: 'Building semantic, accessible, responsive, and SEO-friendly websites using clean, maintainable code.', skills: ['Semantic HTML', 'Accessibility', 'Responsive Layouts', 'Forms & Validation', 'SEO Structure'] },
        { id: 'css', name: 'CSS3', color: '#1572B6', icon: '🎨', level: 'Advanced', exp: '5+ Years', projects: '40+', desc: 'Crafting complex, responsive layouts with modern CSS architectures, custom properties, and smooth animations.', skills: ['Flexbox & Grid', 'Animations', 'SASS/SCSS', 'BEM Methodology', 'Glassmorphism'] },
        { id: 'js', name: 'JavaScript', color: '#F7DF1E', icon: '⚡', level: 'Advanced', exp: '4+ Years', projects: '30+', desc: 'Developing interactive, performant, and dynamic user interfaces using modern ES6+ vanilla JavaScript.', skills: ['ES6+ Syntax', 'DOM Manipulation', 'Async/Await & APIs', 'State Management', 'Performance Optimization'] },
        { id: 'jquery', name: 'jQuery', color: '#0769AD', icon: '🔗', level: 'Intermediate', exp: '3+ Years', projects: '15+', desc: 'Maintaining legacy codebases and quickly implementing cross-browser DOM interactions and animations.', skills: ['DOM Traversal', 'AJAX', 'Event Handling', 'Plugin Integration'] },
        { id: 'figma', name: 'Figma', color: '#F24E1E', icon: '✒️', level: 'Advanced', exp: '3+ Years', projects: '25+', desc: 'Designing modern, user-centric wireframes, high-fidelity mockups, and interactive prototypes.', skills: ['UI/UX Design', 'Auto Layout', 'Design Systems', 'Prototyping', 'Component Variants'] },
        { id: 'photoshop', name: 'Photoshop', color: '#31A8FF', icon: '🖼️', level: 'Advanced', exp: '5+ Years', projects: '50+', desc: 'Executing advanced photo manipulation, color correction, and creating stunning raster-based digital art.', skills: ['Photo Manipulation', 'Compositing', 'Retouching', 'Typography', 'Masking'] },
        { id: 'illustrator', name: 'Illustrator', color: '#FF9A00', icon: '📐', level: 'Advanced', exp: '4+ Years', projects: '35+', desc: 'Creating scalable vector graphics, custom illustrations, icons, and precise logo designs.', skills: ['Vector Art', 'Logo Design', 'Iconography', 'Pen Tool Mastery', 'Typography'] },
        { id: 'coreldraw', name: 'CorelDRAW', color: '#38B838', icon: '✏️', level: 'Intermediate', exp: '2+ Years', projects: '10+', desc: 'Designing layouts and vector illustrations primarily for print media and packaging design.', skills: ['Print Design', 'Packaging', 'Vector Tracing', 'Layout Design'] },
        { id: 'premiere', name: 'Premiere Pro', color: '#9999FF', icon: '🎬', level: 'Advanced', exp: '3+ Years', projects: '20+', desc: 'Editing engaging video content with professional pacing, color grading, and sound design.', skills: ['Video Editing', 'Color Grading', 'Sound Mixing', 'Transitions', 'Narrative Pacing'] },
        { id: 'aftereffects', name: 'After Effects', color: '#9999FF', icon: '✨', level: 'Intermediate', exp: '2+ Years', projects: '15+', desc: 'Creating dynamic motion graphics, title sequences, and applying complex visual effects.', skills: ['Motion Graphics', 'Keyframing', 'Masking & Tracking', 'Visual Effects'] }
    ];

    const orbitsContainer = document.getElementById('orbits-container');
    const infoPanel = document.getElementById('info-panel');
    
    // UI Elements for Info Panel
    const pIcon = document.getElementById('panel-icon');
    const pTitle = document.getElementById('panel-title');
    const pLevel = document.getElementById('panel-level');
    const pExp = document.getElementById('panel-exp');
    const pProjects = document.getElementById('panel-projects');
    const pDesc = document.getElementById('panel-desc');
    const pSkills = document.getElementById('panel-core-skills');

    // Layout configuration
    // Distribute planets across 3 orbit rings
    const orbitsConfig = [
        { radius: 180, count: 3, speed: 30 },
        { radius: 260, count: 4, speed: 40 },
        { radius: 340, count: 3, speed: 50 }
    ];

    let skillIndex = 0;
    
    // Generate Orbits and Planets
    orbitsConfig.forEach((orbit, oIndex) => {
        // Create Orbit Ring
        const ring = document.createElement('div');
        ring.classList.add('orbit-ring');
        ring.style.width = `${orbit.radius * 2}px`;
        ring.style.height = `${orbit.radius * 2}px`;
        orbitsContainer.appendChild(ring);

        // Calculate angle step for planets in this orbit
        const angleStep = 360 / orbit.count;

        for (let i = 0; i < orbit.count; i++) {
            if (skillIndex >= skillsData.length) break;
            
            const skill = skillsData[skillIndex];
            const angle = i * angleStep;

            // Create Wrapper (handles orbit rotation)
            const wrapper = document.createElement('div');
            wrapper.classList.add('planet-wrapper');
            wrapper.style.animationDuration = `${orbit.speed}s`;
            // Offset initial rotation
            wrapper.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;

            // Create Connection Line
            const line = document.createElement('div');
            line.classList.add('connect-line');
            line.style.width = `${orbit.radius}px`;
            line.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
            orbitsContainer.appendChild(line);

            // Create Planet
            const planet = document.createElement('div');
            planet.classList.add('planet');
            planet.style.setProperty('--planet-color', skill.color);
            // Counter-rotate to keep planet upright
            planet.style.animation = `counter-spin ${orbit.speed}s linear infinite`;
            planet.style.transform = `translateY(-${orbit.radius}px)`; // Push out to radius

            planet.innerHTML = `
                <div style="font-size: 1.5rem;">${skill.icon}</div>
                <div class="planet-label">${skill.name}</div>
            `;

            // Hover / Click Interactions
            planet.addEventListener('mouseenter', () => activateSkill(skill, planet, wrapper, line));
            planet.addEventListener('mouseleave', () => deactivateSkill(wrapper, line));
            planet.addEventListener('click', () => activateSkill(skill, planet, wrapper, line));

            wrapper.appendChild(planet);
            orbitsContainer.appendChild(wrapper);
            
            skillIndex++;
        }
    });

    // Interaction Functions
    function activateSkill(skill, planetEl, wrapperEl, lineEl) {
        // Pause Animations
        document.querySelectorAll('.planet-wrapper, .planet').forEach(el => {
            el.style.animationPlayState = 'paused';
        });
        
        // Highlight logic
        document.querySelectorAll('.planet').forEach(p => p.classList.remove('active'));
        planetEl.classList.add('active');
        lineEl.style.opacity = '0.8';
        lineEl.style.background = `linear-gradient(90deg, ${skill.color}, transparent)`;
        
        infoPanel.style.borderColor = skill.color;
        infoPanel.style.boxShadow = `0 0 30px ${skill.color}33`;

        // Update Panel Data
        pIcon.innerHTML = skill.icon;
        pIcon.style.color = skill.color;
        pTitle.textContent = skill.name;
        pTitle.style.color = skill.color;
        
        pLevel.textContent = skill.level;
        pExp.textContent = skill.exp;
        pProjects.textContent = skill.projects;
        pDesc.textContent = skill.desc;

        pSkills.innerHTML = '';
        skill.skills.forEach(s => {
            const li = document.createElement('li');
            li.textContent = s;
            pSkills.appendChild(li);
        });
    }

    function deactivateSkill(wrapperEl, lineEl) {
        // Resume Animations
        document.querySelectorAll('.planet-wrapper, .planet').forEach(el => {
            el.style.animationPlayState = 'running';
        });
        lineEl.style.opacity = '0.3';
        lineEl.style.background = `linear-gradient(90deg, rgba(34, 197, 94, 0.1), transparent)`;
    }

    // Parallax Effect on Mouse Move
    const galaxySection = document.querySelector('.skills-galaxy-section');
    const galaxyLeft = document.getElementById('galaxy-container');
    
    galaxySection.addEventListener('mousemove', (e) => {
        if (window.innerWidth < 1024) return; // Disable parallax on smaller screens
        const x = (window.innerWidth / 2 - e.pageX) / 40;
        const y = (window.innerHeight / 2 - e.pageY) / 40;
        galaxyLeft.style.transform = `translate(${x}px, ${y}px)`;
    });
    
    galaxySection.addEventListener('mouseleave', () => {
        galaxyLeft.style.transform = `translate(0px, 0px)`;
    });

    // Generate Floating Background Particles
    const particlesContainer = document.getElementById('particles');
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
=======
document.addEventListener('DOMContentLoaded', () => {
    
    // Skill Data Configurations
    const skillsData = [
        { id: 'html', name: 'HTML5', color: '#E34F26', icon: '🌐', level: 'Advanced', exp: '5+ Years', projects: '40+', desc: 'Building semantic, accessible, responsive, and SEO-friendly websites using clean, maintainable code.', skills: ['Semantic HTML', 'Accessibility', 'Responsive Layouts', 'Forms & Validation', 'SEO Structure'] },
        { id: 'css', name: 'CSS3', color: '#1572B6', icon: '🎨', level: 'Advanced', exp: '5+ Years', projects: '40+', desc: 'Crafting complex, responsive layouts with modern CSS architectures, custom properties, and smooth animations.', skills: ['Flexbox & Grid', 'Animations', 'SASS/SCSS', 'BEM Methodology', 'Glassmorphism'] },
        { id: 'js', name: 'JavaScript', color: '#F7DF1E', icon: '⚡', level: 'Advanced', exp: '4+ Years', projects: '30+', desc: 'Developing interactive, performant, and dynamic user interfaces using modern ES6+ vanilla JavaScript.', skills: ['ES6+ Syntax', 'DOM Manipulation', 'Async/Await & APIs', 'State Management', 'Performance Optimization'] },
        { id: 'jquery', name: 'jQuery', color: '#0769AD', icon: '🔗', level: 'Intermediate', exp: '3+ Years', projects: '15+', desc: 'Maintaining legacy codebases and quickly implementing cross-browser DOM interactions and animations.', skills: ['DOM Traversal', 'AJAX', 'Event Handling', 'Plugin Integration'] },
        { id: 'figma', name: 'Figma', color: '#F24E1E', icon: '✒️', level: 'Advanced', exp: '3+ Years', projects: '25+', desc: 'Designing modern, user-centric wireframes, high-fidelity mockups, and interactive prototypes.', skills: ['UI/UX Design', 'Auto Layout', 'Design Systems', 'Prototyping', 'Component Variants'] },
        { id: 'photoshop', name: 'Photoshop', color: '#31A8FF', icon: '🖼️', level: 'Advanced', exp: '5+ Years', projects: '50+', desc: 'Executing advanced photo manipulation, color correction, and creating stunning raster-based digital art.', skills: ['Photo Manipulation', 'Compositing', 'Retouching', 'Typography', 'Masking'] },
        { id: 'illustrator', name: 'Illustrator', color: '#FF9A00', icon: '📐', level: 'Advanced', exp: '4+ Years', projects: '35+', desc: 'Creating scalable vector graphics, custom illustrations, icons, and precise logo designs.', skills: ['Vector Art', 'Logo Design', 'Iconography', 'Pen Tool Mastery', 'Typography'] },
        { id: 'coreldraw', name: 'CorelDRAW', color: '#38B838', icon: '✏️', level: 'Intermediate', exp: '2+ Years', projects: '10+', desc: 'Designing layouts and vector illustrations primarily for print media and packaging design.', skills: ['Print Design', 'Packaging', 'Vector Tracing', 'Layout Design'] },
        { id: 'premiere', name: 'Premiere Pro', color: '#9999FF', icon: '🎬', level: 'Advanced', exp: '3+ Years', projects: '20+', desc: 'Editing engaging video content with professional pacing, color grading, and sound design.', skills: ['Video Editing', 'Color Grading', 'Sound Mixing', 'Transitions', 'Narrative Pacing'] },
        { id: 'aftereffects', name: 'After Effects', color: '#9999FF', icon: '✨', level: 'Intermediate', exp: '2+ Years', projects: '15+', desc: 'Creating dynamic motion graphics, title sequences, and applying complex visual effects.', skills: ['Motion Graphics', 'Keyframing', 'Masking & Tracking', 'Visual Effects'] }
    ];

    const orbitsContainer = document.getElementById('orbits-container');
    const infoPanel = document.getElementById('info-panel');
    
    // UI Elements for Info Panel
    const pIcon = document.getElementById('panel-icon');
    const pTitle = document.getElementById('panel-title');
    const pLevel = document.getElementById('panel-level');
    const pExp = document.getElementById('panel-exp');
    const pProjects = document.getElementById('panel-projects');
    const pDesc = document.getElementById('panel-desc');
    const pSkills = document.getElementById('panel-core-skills');

    // Layout configuration
    // Distribute planets across 3 orbit rings
    const orbitsConfig = [
        { radius: 180, count: 3, speed: 30 },
        { radius: 260, count: 4, speed: 40 },
        { radius: 340, count: 3, speed: 50 }
    ];

    let skillIndex = 0;
    
    // Generate Orbits and Planets
    orbitsConfig.forEach((orbit, oIndex) => {
        // Create Orbit Ring
        const ring = document.createElement('div');
        ring.classList.add('orbit-ring');
        ring.style.width = `${orbit.radius * 2}px`;
        ring.style.height = `${orbit.radius * 2}px`;
        orbitsContainer.appendChild(ring);

        // Calculate angle step for planets in this orbit
        const angleStep = 360 / orbit.count;

        for (let i = 0; i < orbit.count; i++) {
            if (skillIndex >= skillsData.length) break;
            
            const skill = skillsData[skillIndex];
            const angle = i * angleStep;

            // Create Wrapper (handles orbit rotation)
            const wrapper = document.createElement('div');
            wrapper.classList.add('planet-wrapper');
            wrapper.style.animationDuration = `${orbit.speed}s`;
            // Offset initial rotation
            wrapper.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;

            // Create Connection Line
            const line = document.createElement('div');
            line.classList.add('connect-line');
            line.style.width = `${orbit.radius}px`;
            line.style.transform = `translate(-50%, -50%) rotate(${angle}deg)`;
            orbitsContainer.appendChild(line);

            // Create Planet
            const planet = document.createElement('div');
            planet.classList.add('planet');
            planet.style.setProperty('--planet-color', skill.color);
            // Counter-rotate to keep planet upright
            planet.style.animation = `counter-spin ${orbit.speed}s linear infinite`;
            planet.style.transform = `translateY(-${orbit.radius}px)`; // Push out to radius

            planet.innerHTML = `
                <div style="font-size: 1.5rem;">${skill.icon}</div>
                <div class="planet-label">${skill.name}</div>
            `;

            // Hover / Click Interactions
            planet.addEventListener('mouseenter', () => activateSkill(skill, planet, wrapper, line));
            planet.addEventListener('mouseleave', () => deactivateSkill(wrapper, line));
            planet.addEventListener('click', () => activateSkill(skill, planet, wrapper, line));

            wrapper.appendChild(planet);
            orbitsContainer.appendChild(wrapper);
            
            skillIndex++;
        }
    });

    // Interaction Functions
    function activateSkill(skill, planetEl, wrapperEl, lineEl) {
        // Pause Animations
        document.querySelectorAll('.planet-wrapper, .planet').forEach(el => {
            el.style.animationPlayState = 'paused';
        });
        
        // Highlight logic
        document.querySelectorAll('.planet').forEach(p => p.classList.remove('active'));
        planetEl.classList.add('active');
        lineEl.style.opacity = '0.8';
        lineEl.style.background = `linear-gradient(90deg, ${skill.color}, transparent)`;
        
        infoPanel.style.borderColor = skill.color;
        infoPanel.style.boxShadow = `0 0 30px ${skill.color}33`;

        // Update Panel Data
        pIcon.innerHTML = skill.icon;
        pIcon.style.color = skill.color;
        pTitle.textContent = skill.name;
        pTitle.style.color = skill.color;
        
        pLevel.textContent = skill.level;
        pExp.textContent = skill.exp;
        pProjects.textContent = skill.projects;
        pDesc.textContent = skill.desc;

        pSkills.innerHTML = '';
        skill.skills.forEach(s => {
            const li = document.createElement('li');
            li.textContent = s;
            pSkills.appendChild(li);
        });
    }

    function deactivateSkill(wrapperEl, lineEl) {
        // Resume Animations
        document.querySelectorAll('.planet-wrapper, .planet').forEach(el => {
            el.style.animationPlayState = 'running';
        });
        lineEl.style.opacity = '0.3';
        lineEl.style.background = `linear-gradient(90deg, rgba(34, 197, 94, 0.1), transparent)`;
    }

    // Parallax Effect on Mouse Move
    const galaxySection = document.querySelector('.skills-galaxy-section');
    const galaxyLeft = document.getElementById('galaxy-container');
    
    galaxySection.addEventListener('mousemove', (e) => {
        if (window.innerWidth < 1024) return; // Disable parallax on smaller screens
        const x = (window.innerWidth / 2 - e.pageX) / 40;
        const y = (window.innerHeight / 2 - e.pageY) / 40;
        galaxyLeft.style.transform = `translate(${x}px, ${y}px)`;
    });
    
    galaxySection.addEventListener('mouseleave', () => {
        galaxyLeft.style.transform = `translate(0px, 0px)`;
    });

    // Generate Floating Background Particles
    const particlesContainer = document.getElementById('particles');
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
>>>>>>> d0ba382600636c499fcc473c8c9d83df4ee17f22
});