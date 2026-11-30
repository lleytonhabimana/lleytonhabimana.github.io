
// ANIMATION NAVBAR


const zone = document.querySelector(".navbar-zone");
const navbar = document.querySelector("#navbar");

zone.addEventListener("mouseenter", () => {
    navbar.classList.add("visible");
});

zone.addEventListener("mouseleave", () => {
    navbar.classList.remove("visible");
});


// FONCTION COMMUNE DES ANIMATIONS


function animerSection(idSection, selecteur, intervalle) {

    const section = document.querySelector(idSection);
    const elements = section.querySelectorAll(selecteur);

    let temporisateurs = [];

    const observateur = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            // Annuler les animations en attente
            temporisateurs.forEach(clearTimeout);
            temporisateurs = [];

            if (entry.isIntersecting) {

                // Apparition progressive
                elements.forEach((element, index) => {

                    const temporisateur = setTimeout(() => {
                        element.classList.add("apparition");
                    }, index * intervalle);

                    temporisateurs.push(temporisateur);

                });

            } else {

                // Disparition des éléments
                elements.forEach(element => {
                    element.classList.remove("apparition");
                });

            }

        });

    }, {
        threshold: 0
    });

    observateur.observe(section);
}

// SECTION HOME

animerSection(
    "#home",
    "h2, p, .photo-profil",
    1000
);

// SECTION À PROPOS

animerSection(
    "#about",
    "h1, .about-text h2, .about-text p, .about-text .row.g-3",
    500
);


// SECTION SERVICES


animerSection(
    "#services",
    ".card",
    300
);



// SECTION PORTFOLIO


animerSection(
    "#portfolio",
    ".card",
    300
);


// ==========================================
// SECTION CONTACT
// ==========================================

animerSection(
    "#contact",
    "h1, .col-lg-6",
    500
);

// ==========================================
// SECTION FOOTER
// ==========================================

animerSection(
    "#footer",
    ".social-icons a, .footer-divider, .copyright",
    200
);





emailjs.init({
    publicKey: "QbyV2DREd_5q0Uu9T"
});

const formulaire = document.querySelector("#contact-form");
const statut = document.querySelector("#contact-status");
const bouton = formulaire.querySelector("button");

formulaire.addEventListener("submit", async (event) => {

    event.preventDefault();

    bouton.disabled = true;
    bouton.textContent = "Envoi en cours...";

    statut.textContent = "";

    try {

        await emailjs.sendForm(
            "service_lm4yc1x",
            "template_hoetbsd",
             formulaire,
    {
        publicKey: "QbyV2DREd_5q0Uu9T"
    }
        );

        statut.textContent = "Message envoyé avec succès !";
        statut.style.color = "#00c9ef";

        formulaire.reset();

    } catch (erreur) {

        statut.textContent = "Échec de l'envoi. Veuillez réessayer.";
        statut.style.color = "red";

        console.error(erreur);

    } finally {

        bouton.disabled = false;
        bouton.textContent = "Envoyer le message";

    }
});