# 🤖 TEST BOT JUNIKEIT

Un bot Discord en **Node.js** utilisant [discord.js](https://discord.js.org/).  
Il gère les **giveaways**, **bonus** et diverses commandes personnalisées.

---

## 🚀 Installation

### 1. Cloner le projet
```bash
git clone https://github.com/KafieYT/TEST-BOT-JUNIKEIT.git
cd TEST-BOT-JUNIKEIT
```

### 2. Installer les dépendances
Assurez-vous d’avoir **Node.js 18+** installé.  
Puis lancez :
```bash
npm install
```

### 3. Configurer les variables d’environnement
Copiez le fichier `.env.example` et renommez-le en `.env` :
```bash
cp .env.example .env
```

Ouvrez ensuite `.env` et remplissez vos informations.

Exemple :
```env
DISCORD_TOKEN=VOTRE_TOKEN_ICI
DISCORD_CLIENT_ID=VOTRE_CLIENT_ID_ICI
DISCORD_GUILD_IDS=ID_DU_SERVEUR_ICI
logChannelId=ID_DU_CHANNEL_LOGS_ICI
```

---

## ▶️ Lancer le bot

### En développement
```bash
node bot.js
```

### Avec nodemon (auto-restart)
```bash
npx nodemon bot.js
```

---

## 📂 Structure du projet
```
.
├── modules/             # Commandes (rank, bonus, mines, help...)
├── bot.js               # Point d'entrée principal
├── package.json         # Dépendances et scripts
├── .env.example         # Exemple de configuration
├── .gitignore           # Ignore .env et node_modules
└── README.md            # Documentation
```

---

## ⚠️ Sécurité
- **Ne poussez jamais votre fichier `.env` sur GitHub** → il contient votre **token Discord**.  
- Si vous avez déjà leak un token, régénérez-le dans le [Discord Developer Portal](https://discord.com/developers/applications).  
- Le fichier `.gitignore` protège déjà `.env` et `node_modules`.

---

✍️ Développé par **Kafie**
