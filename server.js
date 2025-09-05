const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

//did not paste const mongoURI due to security reasons

mongoose.connect(mongoURI)
    .then(() => console.log('MongoDB connection established successfully'))
    .catch(err => console.error('MongoDB connection error:', err));

const taskSchema = new mongoose.Schema({
    title: { type: String, required: true, trim: true },
    description: { type: String, required: false, trim: true },
    status: { type: String, required: true, enum: ['To Do', 'In Progress', 'Done'], default: 'To Do' },
    dueDate: { type: Date, required: false }
}, { timestamps: true });

const Task = mongoose.model('Task', taskSchema);

app.get('/', (req, res) => {
    res.send('Task Manager API is running...');
});

app.post('/tasks', async (req, res) => {
    try {
        const newTask = new Task({
            title: req.body.title,
            description: req.body.description,
            status: req.body.status,
            dueDate: req.body.dueDate
        });
        const savedTask = await newTask.save();
        res.status(201).json(savedTask);
    } catch (err) {
        res.status(400).json({ message: err.message });
    }
});

app.listen(port, () => {
    console.log(`Server is listening on port: ${port}`);
});