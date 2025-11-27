const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const app = express();
app.use(cors());
app.use(express.json());

const petRoutes = require('./routes/petRoutes');
const adoptionRoutes = require('./routes/adoptionRoutes');

app.use('/api/pets', petRoutes);
app.use('/api/adoptions', adoptionRoutes);


const PORT = 5000;

app.get('/', (req, res) => {
  res.status(200).json({ message: 'Animal Adoption API running' });
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
