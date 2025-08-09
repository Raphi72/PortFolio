// ===== FONCTIONS DE DÉFILEMENT =====
function scrollToSection(sectionId) {
    const section = document.getElementById(sectionId);
    const headerHeight = document.querySelector('header').offsetHeight;
    const offset = 30; // Plus d'espace pour voir le texte des sections
    
    const targetPosition = section.offsetTop - headerHeight - offset;
    
    window.scrollTo({
        top: targetPosition,
        behavior: 'smooth'
    });
}

function scrollToPortfolio() {
    scrollToSection('portfolio');
}

// ===== FONCTIONNALITÉ DE BASCULEMENT DE THÈME =====

// Vérifier si un thème est sauvegardé dans le localStorage
const savedTheme = localStorage.getItem('theme');
if (savedTheme) {
    document.body.className = savedTheme;
    updateThemeIcon(savedTheme === 'dark-mode');
}

// Fonction pour basculer entre les thèmes
function toggleTheme() {
    const body = document.body;
    const isDark = body.classList.contains('dark-mode');
    
    if (isDark) {
        body.classList.remove('dark-mode');
        localStorage.setItem('theme', '');
        updateThemeIcon(false);
    } else {
        body.classList.add('dark-mode');
        localStorage.setItem('theme', 'dark-mode');
        updateThemeIcon(true);
    }
}

// Fonction pour mettre à jour l'icône du bouton
function updateThemeIcon(isDark) {
    const themeIcon = document.querySelector('.theme-icon');
    if (themeIcon) {
        themeIcon.textContent = isDark ? '☀️' : '🌙';
    }
}

// Event listener pour le bouton de thème
document.addEventListener('DOMContentLoaded', function() {
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleTheme);
    }
    
    // Initialiser l'icône au chargement
    const isDark = document.body.classList.contains('dark-mode');
    updateThemeIcon(isDark);
});

// Données des projets
const projectsData = {
    projet1: {
        title: "Générateur de Mots de Passe",
        description: "Application Python complète avec interface graphique Tkinter pour créer et gérer des mots de passe sécurisés. L'application inclut des fonctionnalités de génération automatique, de stockage des mots de passe en local ainsi qu'une fonction de recherche pour être sûr de ne pas oublier un mot de passe. Interface intuitive avec thème simple et exportation des données.",
        images: ["Projet 1 .png","Projet 1.2.png"],
        techStack: ["Python", "Tkinter","String","Os"],
        links: [
            { name: "Voir le code", url: "https://github.com/Raphi72/Generateur-de-mot-de-passe-aleatoire/blob/main/code%20source.py", icon: "🔗" },
            { name: "Télécharger", url: "Projet générateur de mdp.zip", icon: "⬇️" }
        ]
    },
    projet2: {
        title: "FileSharePoint",
        description: "Solution web moderne de partage de fichiers temporaire et sécurisée développée avec Flask. Permet l'upload de fichiers sur un réseau local, expiration automatique à la fermeture du serveur, et interface responsive. Intégration de sécurité avancée avec validation des types de fichiers et limitation de taille.",
        images: ["Projet 2.png"], // Tu peux ajouter plus d'images ici
        techStack: ["Python", "Flask", "HTML/CSS", "JavaScript", "WebSockets"],
        links: [
            { name: "Voir le code", url: "https://github.com/Raphi72/FileSharePoint/blob/main/main.py", icon: "🔗" },
            { name: "Télécharger", url: "FileSharePoint.zip", icon: "⬇️" }
        ]
    }
};

// Variables globales pour la galerie
let currentImageIndex = 0;
let currentProjectImages = [];

// Fonction pour afficher le modal d'un projet
function showProjectModal(projectId) {
    const project = projectsData[projectId];
    if (!project) return;

    // Remplir le contenu du modal
    document.getElementById('modalTitle').textContent = project.title;
    document.getElementById('modalDescription').textContent = project.description;
    
    // Gérer les images
    currentProjectImages = project.images;
    currentImageIndex = 0;
    displayImages();
    
    // Gérer les technologies
    const techStackContainer = document.getElementById('modalTechStack');
    techStackContainer.innerHTML = '';
    project.techStack.forEach(tech => {
        const techTag = document.createElement('span');
        techTag.className = 'tech-tag';
        techTag.textContent = tech;
        techStackContainer.appendChild(techTag);
    });
    
    // Gérer les liens
    const linksContainer = document.getElementById('modalLinks');
    linksContainer.innerHTML = '';
    project.links.forEach(link => {
        const linkBtn = document.createElement('a');
        linkBtn.className = 'link-btn';
        linkBtn.href = link.url;
        linkBtn.target = '_blank';
        linkBtn.innerHTML = `${link.icon} ${link.name}`;
        linksContainer.appendChild(linkBtn);
    });
    
    // Afficher le modal
    const modal = document.getElementById('projectModal');
    modal.classList.add('show');
    document.body.style.overflow = 'hidden'; // Empêcher le scroll
}

// Fonction pour fermer le modal
function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.classList.remove('show');
    document.body.style.overflow = 'auto'; // Réactiver le scroll
}

// Fonction pour afficher les images
function displayImages() {
    const imageContainer = document.getElementById('projectImages');
    imageContainer.innerHTML = '';
    
    if (currentProjectImages.length === 0) {
        // Afficher une image par défaut si aucune image n'est disponible
        const defaultImg = document.createElement('img');
        defaultImg.src = 'https://via.placeholder.com/800x400/0d6efd/ffffff?text=Image+du+projet';
        defaultImg.alt = 'Image du projet';
        defaultImg.className = 'project-image active';
        imageContainer.appendChild(defaultImg);
        return;
    }
    
    currentProjectImages.forEach((imageSrc, index) => {
        const img = document.createElement('img');
        img.src = imageSrc;
        img.alt = `Image ${index + 1} du projet`;
        img.className = `project-image ${index === currentImageIndex ? 'active' : ''}`;
        imageContainer.appendChild(img);
    });
}

// Fonction pour changer d'image
function changeImage(direction) {
    if (currentProjectImages.length <= 1) return;
    
    currentImageIndex += direction;
    
    if (currentImageIndex >= currentProjectImages.length) {
        currentImageIndex = 0;
    } else if (currentImageIndex < 0) {
        currentImageIndex = currentProjectImages.length - 1;
    }
    
    displayImages();
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Fermer le modal en cliquant sur le bouton de fermeture
    const closeBtn = document.querySelector('.close');
    if (closeBtn) {
        closeBtn.addEventListener('click', closeProjectModal);
    }
    
    // Fermer le modal en cliquant en dehors
    const modal = document.getElementById('projectModal');
    if (modal) {
        modal.addEventListener('click', function(e) {
            if (e.target === modal) {
                closeProjectModal();
            }
        });
    }
    
    // Fermer le modal avec la touche Escape
    document.addEventListener('keydown', function(e) {
        if (e.key === 'Escape') {
            closeProjectModal();
        }
    });
    
    // Navigation avec les flèches du clavier
    document.addEventListener('keydown', function(e) {
        if (document.getElementById('projectModal').classList.contains('show')) {
            if (e.key === 'ArrowLeft') {
                changeImage(-1);
            } else if (e.key === 'ArrowRight') {
                changeImage(1);
            }
        }
    });
});

// Message lors de l'envoi du formulaire
document.querySelector("form").addEventListener("submit", function(e) {
    e.preventDefault();
    alert("Merci pour votre message ! Nous vous répondrons bientôt.");
    this.reset();
});


