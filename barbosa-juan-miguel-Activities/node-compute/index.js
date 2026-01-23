import express from 'express';

const app = express();
const PORT = 3000;

/* const num = [
    {  fnum: 1, snum: 10   },
   
] */

app.use(express.json());

/* app.get('/users', (req, res) => {
  res.status(200).json({ message: 'Welcome to the Node.js Login System!', users });
}); */

app.post('/add', (req, res) => {
    
    const { fnum, snum } = req.body;
    const sum = fnum + snum ;
    
   
    res.status(201).json({ success: true,  sum: sum});
    console.log(sum)
});

app.post('/subtract', (req, res) => {
    
    const { fnum, snum } = req.body;
    const subtract = fnum - snum ;
    
   
    res.status(201).json({ success: true,  subtract: subtract});
    
});

app.post('/multiply', (req, res) => {
    
    const { fnum, snum } = req.body;
    const mul = fnum * snum ;
    
   
    res.status(201).json({ success: true,  mul: mul});
    
});

app.post('/division', (req, res) => {
    
    const { fnum, snum } = req.body;
    const div = fnum / snum ;
    
   
    res.status(201).json({ success: true,  div: div});
    
});

/* app.post('/login', (req, res) => {
    const { username, password } = req.body;

    if (!username || !password) {
        return res.status(400).json({ message: 'Username and password are required' });
    }
    
    const user = users.find(u => u.username === username && u.password === password);

    if (!user) {
        return res.status(401).json({ message: 'Invalid username or password' });
    }
    
    res.status(200).json({ message: 'Login successful', username });
});  */

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});