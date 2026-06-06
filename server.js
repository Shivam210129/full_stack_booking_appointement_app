const express = require('express');
const cors = require('cors');
const path = require('path');

const sequelize = require('./config/database');

const userRoutes = require('./routes/userRoutes');

const app = express();

app.use(cors());

app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.use('/user', userRoutes);

sequelize
  .sync()
  .then(() => {

    app.listen(3000, () => {
      console.log('Server Running');
    });

  })
  .catch(err => {
    console.log(err);
  });