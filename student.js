const http = require('http');

const students = [
    { id: 1, nom: 'Alami', prenom: 'Sara', filiere: 'DEV' },
    { id: 2, nom: 'Amrani', prenom: 'Youssef', filiere: 'ID' },
    { id: 3, nom: 'Bennani', prenom: 'Salma', filiere: 'DEV' },
    { id: 4, nom: 'Fassi', prenom: 'Omar', filiere: 'ID' },
    { id: 5, nom: 'Tazi', prenom: 'Aya', filiere: 'DEV' }
];

const server = http.createServer((req, res) => {

    if (req.method === 'GET' && req.url === '/') {
        res.end('Bienvenue dans Student API');
    }

    else if (req.method === 'GET' && req.url === '/students') {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify(students));
    }

    else if (req.method === 'GET' && req.url === '/about') {
        res.end('Application Student API - Node.js');
    }

    else if (req.method === 'GET' && req.url === '/health') {
        res.setHeader('Content-Type', 'application/json');
        res.end(JSON.stringify({ status: 'OK' }));
    }

    else {
        res.statusCode = 404;
        res.end('Page introuvable');
    }

});

server.listen(3000, () => {
    console.log('Student API demarre sur le port 3000');
});