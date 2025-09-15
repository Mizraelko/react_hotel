const express = require('express');
const mongoose = require('mongoose');
const config = require('config');
const path = require('path');
const cors = require('cors');
const chalk = require('chalk');
const dotenv = require('dotenv');
const initDatabase = require('./start/initDatabase');
const routes = require('./routes');

const app = express();
dotenv.config();

app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cors());
app.use('/api', routes);

const PORT = process.env.PORT || config.get('port') || 8080;

// Раздаём изображения
app.use('/images', express.static(path.join(__dirname, 'images')));

// Для production — раздаём React-сборку
if (process.env.NODE_ENV === 'production') {
  console.log('Running in production mode');

  // Сборка CRA попадает в client/build
  app.use(express.static(path.join(__dirname, '..', 'client', 'build')));

  app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, '..', 'client', 'build', 'index.html'));
  });
}

async function start() {
  try {
    mongoose.connection.once('open', () => {
      initDatabase();
    });

    // Подключение к MongoDB:
    // 1. Используем переменную окружения MONGO_URI (Heroku)
    // 2. Иначе fallback на config.get('mongoUri')
    // 3. В крайнем случае — твой дефолтный Atlas URI
    await mongoose.connect(
        process.env.MONGO_URI ||
        (config.has('mongoUri') ? config.get('mongoUri') :
                'mongodb+srv://solexofficial:solexofficial123@cluster0.ijqvj.mongodb.net/myFirstDatabase?retryWrites=true&w=majority'
        )
    );

    console.log(chalk.green('MongoDB connected.'));

    app.listen(PORT, () =>
        console.log(chalk.green(`Server has been started on port ${PORT}...`))
    );
  } catch (error) {
    console.log(chalk.red(error.message));
    process.exit(1);
  }
}

start();
