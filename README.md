# SETG Stors

Site statique pour proposer au téléchargement des APK Android.

## Dossiers
- `index.html`
- `assets/css/styles.css`
- `assets/js/app.js`
- `apps/apps.json`
- `apps/` (placez vos `.apk`)

## Lancer en local
Ouvrez `index.html` ou servez le dossier courant :
```bash
python -m http.server 8080
```

## Ajouter une app
Ajoutez l'APK dans `apps/` et une entrée dans `apps/apps.json` :
```json
{
  "id": "mon-app",
  "name": "Mon App",
  "version": "1.0.0",
  "sizeMB": 8.7,
  "description": "Description courte",
  "apk": "apps/mon-app.apk",
  "icon": "assets/img/mon-app.svg",
  "homepage": "https://exemple.com"
}
```
