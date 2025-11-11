// Work page functionality
class WorkPage {
    constructor() {
        this.selectedFilter = 'All';
        this.projects = [];
        this.init();
    }
    
    init() {
        this.loadProjects();
        this.createFilterButtons();
        this.renderProjects();
        this.setupEventListeners();
    }
    
    loadProjects() {
        if (window.mockData && window.mockData.projects) {
            this.projects = window.mockData.projects;
        } else {
            console.warn('Mock data not available, using fallback projects');
            this.projects = this.getFallbackProjects();
        }
    }
    
    getFallbackProjects() {
        return [
            {
                id: 1,
                title: "MED-COUNT: An automates Web-based platform for medical supplies of PRMMH.",
	            description: "Thesis - Capstone Project",
	            technologies: ["HTML5","CSS3","JavaScript","PHP","MySQL"],
	            image: "img/medcount.png",
	            github: "https://github.com/Sep-Vanced/MED-COUNT.git",
	            demo: "https://sep-vanced.github.io/MED-COUNT/",
	            status: "Completed"
            },
            {
                id: 2,
                title: "Research and Development website",
                description: "On the Job Trainee - Project",
                technologies: ["HTML5","CSS3","JavaScript","PHP","PHPMailer","MySQL"],
                image: "img/RandD.png",
                github: "https://github.com/Sep-Vanced/Research_University_Office.git",
                demo: "https://sep-vanced.github.io/Research_University_Office/",
                status: "Completed"
            },
            {
                id: 3,
                title: "Sep-Vanced",
                description: "My Portfolio",
                technologies: ["HTML5","CSS3","JavaScriptES6+","PHP8+","PHPMailer","MySQL","JSON API"],
                image: "img/sep-vanced.png",
                github: "https://github.com/Sep-Vanced/Sep-Portfolio",
                demo: "https://Sep-Portfolio.sep-vanced.com",
                status: "In progress"
            }
        ];
    }
    
    getAllTechnologies() {
        const technologies = new Set();
        this.projects.forEach(project => {
            project.technologies.forEach(tech => technologies.add(tech));
        });
        return Array.from(technologies);
    }
    
    createFilterButtons() {
        const filterButtonsContainer = document.getElementById('filter-buttons');
        if (!filterButtonsContainer) return;
        
        const allTechnologies = this.getAllTechnologies();
        const filters = ['All', ...allTechnologies];
        
        filterButtonsContainer.innerHTML = '';
        
        filters.forEach(filter => {
            const button = document.createElement('button');
            button.className = `filter-btn ${filter === this.selectedFilter ? 'active' : ''}`;
            button.textContent = filter;
            button.addEventListener('click', () => this.setFilter(filter));
            filterButtonsContainer.appendChild(button);
        });
    }
    
    setFilter(filter) {
        this.selectedFilter = filter;
        this.updateFilterButtons();
        this.renderProjects();
    }
    
    updateFilterButtons() {
        const filterButtons = document.querySelectorAll('.filter-btn');
        filterButtons.forEach(button => {
            if (button.textContent === this.selectedFilter) {
                button.classList.add('active');
            } else {
                button.classList.remove('active');
            }
        });
    }
    
    getFilteredProjects() {
        if (this.selectedFilter === 'All') {
            return this.projects;
        }
        
        return this.projects.filter(project => 
            project.technologies.includes(this.selectedFilter)
        );
    }
    
    renderProjects() {
        const projectsGrid = document.getElementById('projects-grid');
        const emptyState = document.getElementById('empty-state');
        
        if (!projectsGrid) return;
        
        const filteredProjects = this.getFilteredProjects();
        
        if (filteredProjects.length === 0) {
            projectsGrid.style.display = 'none';
            if (emptyState) emptyState.style.display = 'block';
            return;
        }
        
        projectsGrid.style.display = 'grid';
        if (emptyState) emptyState.style.display = 'none';
        
        projectsGrid.innerHTML = '';
        
        filteredProjects.forEach(project => {
            const projectCard = this.createProjectCard(project);
            projectsGrid.appendChild(projectCard);
        });
        
        // Re-initialize Lucide icons
        if (typeof lucide !== 'undefined') {
            lucide.createIcons();
        }
    }
    
    createProjectCard(project) {
        const card = document.createElement('div');
        card.className = 'project-card';
        
        const statusClass = project.status === 'Completed' ? 'status-completed' : 'status-progress';
        
        card.innerHTML = `
            <div class="project-image">
                <img src="${project.image}" alt="${project.title}" loading="lazy">
                <div class="project-status ${statusClass}">
                    ${project.status}
                </div>
            </div>
            <div class="project-content">
                <h3 class="project-title">${project.title}</h3>
                <p class="project-description">${project.description}</p>
                <div class="project-tech">
                    ${project.technologies.map(tech => 
                        `<span class="tech-tag">${tech}</span>`
                    ).join('')}
                </div>
                <div class="project-links">
                    <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="btn btn-primary">
                        <i data-lucide="github"></i>
                        Code
                    </a>
                    <a href="${project.demo}" target="_blank" rel="noopener noreferrer" class="btn btn-outline">
                        <i data-lucide="external-link"></i>
                        Demo
                    </a>
                </div>
            </div>
        `;
        
        return card;
    }
    
    setupEventListeners() {
        // Add hover effects to project cards
        document.addEventListener('mouseenter', (e) => {
            if (e.target.closest('.project-card')) {
                const card = e.target.closest('.project-card');
                card.style.transform = 'translateY(-4px)';
            }
        }, true);
        
        document.addEventListener('mouseleave', (e) => {
            if (e.target.closest('.project-card')) {
                const card = e.target.closest('.project-card');
                card.style.transform = 'translateY(0)';
            }
        }, true);
        
        // Handle project link clicks
        document.addEventListener('click', (e) => {
            const link = e.target.closest('.project-links a');
            if (link) {
                // Add click animation
                link.style.transform = 'scale(0.95)';
                setTimeout(() => {
                    link.style.transform = 'scale(1)';
                }, 150);
            }
        });
    }
    
    // Animation helpers
    animateProjectsIn() {
        const projectCards = document.querySelectorAll('.project-card');
        projectCards.forEach((card, index) => {
            card.style.opacity = '0';
            card.style.transform = 'translateY(20px)';
            
            setTimeout(() => {
                card.style.transition = 'all 0.5s ease';
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, index * 100);
        });
    }
    
    // Search functionality (for future enhancement)
    searchProjects(query) {
        return this.projects.filter(project => 
            project.title.toLowerCase().includes(query.toLowerCase()) ||
            project.description.toLowerCase().includes(query.toLowerCase()) ||
            project.technologies.some(tech => 
                tech.toLowerCase().includes(query.toLowerCase())
            )
        );
    }
}

// Initialize work page when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Only initialize if we're on the work page
    if (window.location.pathname.includes('work.html') || 
        document.querySelector('.projects-grid')) {
        window.workPage = new WorkPage();
    }
});

// Export for use in other files
window.WorkPage = WorkPage;