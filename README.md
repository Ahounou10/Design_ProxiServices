# Design ProxiServices

Prototype de conception de l'interface de ProxiServices.

## Objectif
Créer une expérience de découverte de prestataires locaux, élégante, chaleureuse, accessible et responsive.

## Direction artistique
- Concept : « Le carnet des bonnes adresses »
- Palette : vert profond, ivoire, cuivre et anthracite.
- Interface éditoriale avec une composition asymétrique et une typographie expressive.
- Icônes SVG sobres, utilisées uniquement lorsqu'elles facilitent la compréhension.
- Aucun faux avis, chiffre d'audience ou témoignage présenté comme réel.

## Prototype
Le prototype HTML/CSS/JavaScript utilise des données de démonstration clairement fictives. Il ne nécessite ni PHP ni base de données.

## Lancer le projet
Ouvrir `index.html` dans un navigateur. Pour un environnement local, l'extension Live Server de VS Code convient également.


## Limites actuelles du prototype
- La recherche ne consulte aucun annuaire et ne retourne aucun résultat réel.
- Les formulaires de connexion et d'inscription servent uniquement à présenter les parcours.
- Aucune donnée personnelle n'est transmise ni enregistrée.
- La récupération du mot de passe n'est pas disponible.
- Les conditions d'utilisation et la politique de confidentialité restent à rédiger et publier avant l'ouverture du service.
- Le formulaire d'inscription prévoit un numéro ivoirien de 10 chiffres, sans espaces. La vérification de l'unicité du numéro devra être faite côté serveur lors du développement du backend.
