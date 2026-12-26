# Portfolio personnel — Shahd Ben Hmida

Site statique en HTML, CSS et JavaScript, sans étape de compilation ni dépendance applicative.

## Pages

- `index.html` : accueil, sélection de projets et aperçu des passions.
- `pages/parcours.html` : formation et diplômes.
- `pages/competences.html` : compétences techniques.
- `pages/stages.html` : stages et expériences.
- `pages/projets.html` : la sélection interactive de projets de l'accueil, avec les mêmes fiches détaillées.
- `pages/passions.html` : intérêts et créativité.
- `pages/quiz.html` : quiz interactif de dix questions.
- `pages/contact.html` : coordonnées et formulaire.
- `pages/temoignage.html` : témoignage sur l'IIT.

## Structure

```text
projet-html/
├── .vscode/
├── assets/
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   ├── script.js
│   │   └── emailjs-config.js
│   ├── images/
│   │   ├── brand-logos/
│   │   ├── diplomas/
│   │   ├── identity/
│   │   ├── profiles/
│   │   ├── social-accounts/
│   │   └── work-samples/
│   └── documents/
├── pages/
│   ├── competences.html
│   ├── contact.html
│   ├── parcours.html
│   ├── passions.html
│   ├── projets.html
│   ├── quiz.html
│   ├── stages.html
│   └── temoignage.html
├── index.html
├── README.md
└── favicon.ico
```

Les pages secondaires sont rangées dans `pages/`; leurs liens vers les fichiers partagés remontent vers `../assets/`, et leur navigation revient vers `../index.html`. Ouvrir `index.html` directement ou servir le dossier avec un serveur statique. Les polices Google nécessitent Internet; des polices système servent de repli.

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
