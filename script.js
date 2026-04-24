// 1. Initialisation
emailjs.init("bDR2w19QPBHjzU3M-");

// 2. Gestion de l'envoi
document.getElementById('formulaire').addEventListener('submit', function(event) {
    event.preventDefault();

    const btn = this.querySelector('.btn-form');
    btn.textContent = 'Envoi en cours...';

    // 3. Envoi via EmailJS
    emailjs.sendForm('service_p8b0fak', 'template_3jv1ubd', this)
        .then(() => {
            btn.textContent = 'Envoyer';
            alert('Félicitations ! Ton message a été envoyé avec succès.');
            this.reset(); // Vide le formulaire après l'envoi
        }, (err) => {
            btn.textContent = 'Envoyer';
            alert("Erreur lors de l'envoi !!!");
            console.log(err);
        });
});