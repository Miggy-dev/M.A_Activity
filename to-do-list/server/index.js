import express from 'express';

const app = express();
const PORT = 3000;  

/* app.get('/', (req, res) => {
  res.send('Aray Mo Pakak!!!!!');
}); */



/* app.get('/home', (req, res) => {
    res.send('love----joy-----hop----');
})

app.get('/get-list', (req, res) => {
    res.send('love----joy-----hop----');
})

app.get('/add-list', (req, res) => {
    res.send('love----joy-----hop----');
})

app.get('/edit-list', (req, res) => {
    res.send('love----joy-----hop----');
})

app.get('/delet-list', (req, res) => {
    res.send('love----joy-----hop----');
})

app.get('/get-item', (req, res) => {
    res.send('love----joy-----hop----');
})

app.get('/add-item', (req, res) => {
    res.send('love----joy-----hop----');
})

app.get('/edit-item', (req, res) => {
    res.send('love----joy-----hop----');
})

app.get('/delete-item', (req, res) => {
    res.send('love----joy-----hop----');
}) */


const list = [  
    { 
        id: 1, 
        title: 'assignments', 
        status: 'pending'
    },
    {
        id: 2,
        title: 'daily chores',
        status: 'pending'
    }
    

];

const items = [
    {
        id: 1,
        listId: 1,
        description: 'math assignment',
        status: 'pending'
    }
    ,{
        id: 2,
        listId: 1,
        description: 'Web Dev',
        status: 'pending'
    }
    ,{
        id: 3,  
        listId: 2,
        description: 'Wash Dish',
        status: 'pending'
    }
    ,{
        id: 4,
        listId: 2,
        description: 'Clean Room',
        status: 'pending'
    }
];

app.get('/get-lists', (req, res) => {
    res.status(200).json({ success: true, list });
});

app.get('/get-items/:id', (req, res) => {
   const listId =  req.params.id;
   const fillteredItems = items.filter(
    item => item.listId == listId);

    if(fillteredItems.length === 0) {
        return res.status(404).json({ success: false, message: 'No items found for the given list ID' });
    }

    res.status(200).json({ success: true, items: fillteredItems }); 
   
});

app.use(express.json());

app.post('/add-list', (req, res) => {
    const { listtitle } = req.body;

    list.push({
        id: list.length + 1,
        title: listtitle,
        status: 'pending'
    });
    res.status(200).json({ success: true,list, message: 'List added successfully' }); 
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});