# Florilège

App web statique : un extrait par jour tiré de ses propres livres (EPUB sans verrou, PDF, DOCX), recherche, fiches, passages gardés et surlignages.
Les livres sont lus et enregistrés sur l'appareil, jamais envoyés. **Ne jamais ajouter de livre ni d'extrait à ce dépôt.**

Interface en français, anglais, italien et allemand : tout texte affiché passe par `tr('…')` et doit avoir son entrée dans `EN`, `IT` et `DE` (`index.html`).

L'app suit les fonctions de Ma Besace, sauf l'envoi d'un livre entier : seuls un passage, une fiche ou un document court s'envoient. Stockage à part : base `florilege`, clés `florilege…`, cache `florilege-…`.

`lib/` : PDF.js 4.10.38 (Mozilla, licence Apache 2.0), chargé au premier PDF.
