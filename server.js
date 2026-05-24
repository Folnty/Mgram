const express = require('express');
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

let utilisateurs = []; 
let publications = [
    { id: 1, auteur: "Admin", message: "Bienvenue sur notre nouveau réseau social sécurisé ! 🚀" }
];

app.get('/', (req, res) => {
    let listeposts = publications.map(p => `
        <div style="background: white; padding: 15px; margin-bottom: 10px; border-radius: 8px; border: 1px solid #ddd;">
            <strong>@${p.auteur}</strong>
            <p style="margin: 5px 0 0 0;">${p.message}</p>
        </div>
    `).join('');

    res.send(`
        <!DOCTYPE html>
        <html lang="fr">
        <head>
            <meta charset="UTF-8">
            <title>Mon Vrai Réseau Social</title>
        </head>
        <body style="font-family: sans-serif; background: #f0f2f5; max-width: 600px; margin: 40px auto; padding: 20px;">
            <h1 style="color: #1877f2; text-align: center;">🌍 ConnectApp</h1>
            <p style="text-align: center;"><a href="/inscription">S'inscrire</a> | <a href="/connexion">Se connecter</a></p>
            <div style="background: white; padding: 20px; border-radius: 8px; margin-bottom: 20px; border: 1px solid #ddd;">
                <h3>Publier quelque chose</h3>
                <form action="/publier" method="POST">
                    <input type="text" name="pseudo" placeholder="Votre pseudo" required style="width: 95%; padding: 8px; margin-bottom: 10px;"><br>
                    <textarea name="message" placeholder="Quoi de neuf ?" required style="width: 95%; padding: 8px; height: 60px; margin-bottom: 10px Haus;"></textarea><br>
                    <button type="submit" style="background: #1877f2; color: white; border: none; padding: 10px 20px; border-radius: 5px; cursor: pointer;">Envoyer</button>
                </form>
            </div>
            <h2>Fil d'actualité</h2>
            ${listeposts}
        </body>
        </html>
    `);
});

app.get('/inscription', (req, res) => {
    res.send(`
        <body style="font-family: sans-serif; background: #f0f2f5; max-width: 400px; margin: 80px auto; padding: 20px; background: white; border-radius: 8px; border: 1px solid #ddd;">
            <h2 style="color: #1877f2;">Créer un compte</h2>
            <form action="/inscription" method="POST">
                <label>Pseudo :</label><br><input type="text" name="username" required style="width: 100%; padding: 8px; margin: 8px 0;"><br>
                <label>Mot de passe :</label><br><input type="password" name="password" required style="width: 100%; padding: 8px; margin: 8px 0;"><br>
                <button type="submit" style="background: #42b72a; color: white; border: none; padding: 10px; width: 100%; border-radius: 5px; cursor: pointer; font-weight: bold;">S'inscrire</button>
            </form>
            <p><a href="/">Retour à l'accueil</a></p>
        </body>
    `);
});

app.post('/inscription', (req, res) => {
    const { username, password } = req.body;
    if (utilisateurs.find(u => u.username === username)) {
        return res.send("Ce pseudo est déjà pris. <a href='/inscription'>Réessayer</a>");
    }
    utilisateurs.push({ username, password }); 
    res.send("Inscription réussie ! <a href='/connexion'>Se connecter</a>");
});

app.get('/connexion', (req, res) => {
    res.send(`
        <body style="font-family: sans-serif; background: #f0f2f5; max-width: 400px; margin: 80px auto; padding: 20px; background: white; border-radius: 8px; border: 1px solid #ddd;">
            <h2 style="color: #1877f2;">Connexion</h2>
            <form action="/connexion" method="POST">
                <label>Pseudo :</label><br><input type="text" name="username" required style="width: 100%; padding: 8px; margin: 8px 0;"><br>
                <label>Mot de passe :</label><br><input type="password" name="password" required style="width: 100%; padding: 8px; margin: 8px 0;"><br>
                <button type="submit" style="background: #1877f2; color: white; border: none; padding: 10px; width: 100%; border-radius: 5px; cursor: pointer; font-weight: bold;">Se connecter</button>
            </form>
            <p><a href="/">Retour à l'accueil</a></p>
        </body>
    `);
});

app.post('/connexion', (req, res) => {
    const { username, password } = req.body;
    const utilisateur = utilisateurs.find(u => u.username === username && u.password === password);
    if (utilisateur) {
        res.send(`Bienvenue ${username} ! <a href="/">Retour au fil d'actualité</a>`);
    } else {
        res.send("Identifiants incorrects. <a href='/connexion'>Réessayer</a>");
    }
});

app.post('/publier', (req, res) => {
    const { pseudo, message } = req.body;
    if (pseudo && message) {
        publications.unshift({ id: Date.now(), auteur: pseudo, message: message });
    }
    res.redirect('/');
});

app.listen(PORT, () => {
    console.log(`Serveur actif sur le port ${PORT}`);
});

