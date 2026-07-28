require('dotenv').config();
const express = require('express');
const cors = require('cors');
const generateRoutes = require('./routes/generateRoutes');
const errorHandler = require('./middleware/errorHandler');

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: '*', methods: ['GET', 'POST', 'OPTIONS'] }));
app.use(express.json());

app.get(['/api/health', '/health'], (_req, res) => res.json({ status: 'ok' }));
app.use('/api', generateRoutes);
app.use('/', generateRoutes);
app.use(errorHandler);

if (require.main === module) {
  app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
}

module.exports = app;
