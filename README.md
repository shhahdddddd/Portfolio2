# Portfolio personnel — Shahd Ben Hmida

Site statique en HTML, CSS et JavaScript, sans étape de compilation ni dépendance applicative.

## Pages

- `index.html` : accueil, sélection de projets et aperçu des passions.
- `parcours.html` : formation et diplômes.
- `competences.html` : compétences techniques.
- `stages.html` : stages et expériences.
- `projets.html` : la sélection interactive de projets de l'accueil, avec les mêmes fiches détaillées.
- `passions.html` : intérêts et créativité.
- `quiz.html` : quiz interactif de dix questions.
- `contact.html` : coordonnées et formulaire.
- `temoignage.html` : témoignage sur l'IIT.

## Structure

```text
.
├── *.html
├── README.md
└── assets/
    ├── css/style.css
    ├── js/script.js
    ├── documents/portfolio.pdf
    └── images/
        ├── identity/
        ├── profiles/
        ├── diplomas/
        ├── social-accounts/
        ├── brand-logos/
        └── work-samples/
```

Les pages restent à la racine pour conserver des adresses simples. Les fichiers partagés et les médias sont classés sous `assets/` par rôle. Ouvrir `index.html` directement ou servir le dossier avec un serveur statique. Les polices Google nécessitent Internet; des polices système servent de repli.

## Comportements et limites

- Le quiz génère dix groupes de réponses en JavaScript, exige une réponse à chaque question, puis affiche la note et les corrections.
- Le formulaire de contact utilise EmailJS côté navigateur pour envoyer les messages; il valide les champs et affiche l'état d'envoi.
- Les diplômes obtenus ont des miniatures ouvrant un aperçu complet; la formation d'ingénieur en cours n'affiche pas de document.

### Activer l'envoi EmailJS

1. Dans EmailJS, crée un service email et un template dont le destinataire est `shahdbenhmida85@gmail.com`.
2. Le template utilise les variables `{{from_name}}`, `{{reply_to}}`, `{{subject}}` et `{{message}}`.
3. Copie les identifiants du service, du template et la clé publique dans `assets/js/emailjs-config.js`.

La clé publique est prévue pour le navigateur. Ne place pas de clé privée dans ce projet.

## Maintenance

La feuille partagée conserve encore des règles héritées et des surcharges accumulées. Une refonte CSS devrait se faire par étapes avec une vérification visuelle, car plusieurs pages réutilisent les mêmes composants.
