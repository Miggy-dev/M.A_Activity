import express from 'express';

const app = express();
const PORT = 3000;

const users = [
    {  username: 'juan', password: 'password123' , confirmPassword: 'password123'  },
   
    {  username: 'admin', password: 'admin123', confirmPassword: 'admin123'  }
    
]

app.use(express.json());

app.get('/users', (req, res) => {
  res.status(200).json({ message: 'Welcome to the Node.js Login System!', users });
});

app.post('/register', (req, res) => {
    console.log('Register request body:', req.body);
    const { username, password } = req.body;
    
    if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required' });
    }
    
    const userExists = users.find(user => user.username === username);
    if (userExists) {
        return res.status(409).json({ message: 'Username already exists' });
    }

    const confirmPassword = req.body.confirmPassword;
    if (password !== confirmPassword) {
        return res.status(400).json({ message: 'Passwords do not match' });
    }
    
    users.push({ username, password , confirmPassword });
    res.status(201).json({ message: 'User registered successfully', username, users });
});

app.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required' });
    }
    
    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        return res.status(401).json({ message: 'Invalid username or password' });
    }
    
    res.status(200).json({ message: 'Login successful', username });
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});