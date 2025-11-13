const express = require('express');
const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use(express.static('public'));

app.set('view engine', 'ejs');

let tasks = [
    { id: 1, title: 'Apprendre Express.js' },
    { id: 2, title: 'Créer une page About' }
];

const user = "Votre Nom"; //


app.get('/', (req, res) => {
    res.render('index', { user });
});

app.get('/tasks', (req, res) => {
    res.render('tasks', { tasks, taskCount: tasks.length });
});

app.post('/tasks', (req, res) => {
    const { title } = req.body;

    if (!title || title.trim() === '') {
        return res.status(400).json({ error: 'Le titre est obligatoire' });
    }

    const newTask = { id: tasks.length + 1, title: title.trim() };
    tasks.push(newTask);
    res.json(newTask);
});

app.get('/about', (req, res) => {
    res.render('about', { user });
});

app.get('/contact', (req, res) => {
    res.render('contact', { email: 'votre.email@example.com' });
});

const PORT = 3000;
app.listen(PORT, () => console.log(`Serveur en cours sur http://localhost:${PORT}`));
