require('dotenv').config()
const express = require('express')
const sequelize = require('./db')
require('./models/models') // Подключаем модели для инициализации
const cors = require('cors')
const fileUpload = require('express-fileupload')
const router = require('./routes/index')
const errorHandler = require('./middleware/ErrorHandlingMiddleware')

const PORT = process.env.PORT || 5000

const app = express()

// Middleware
app.use(cors())
app.use(express.json())
app.use(fileUpload({}))
app.use('/api', router)

app.use(errorHandler)

// Функция очистки таблиц с учетом внешних ключей
// async function clearTables() {
//     try {
//         await sequelize.query('TRUNCATE TABLE public.devices, public.types RESTART IDENTITY CASCADE;')
//         console.log('Таблицы devices и types успешно очищены')
//     } catch (error) {
//         console.error('Ошибка при очистке таблиц:', error)
//     }
// }

// Запуск сервера
const start = async () => {
    try {
        await sequelize.authenticate()
        console.log('Database connected')

        await sequelize.sync() // создает таблицы, если их нет

        // Если хочешь очистить таблицы при старте — раскомментируй:
        // await clearTables()

        app.listen(PORT, () => console.log(`Server started on port ${PORT}`))
    } catch (error) {
        console.error('Server error:', error)
    }
}

// clearTables()
start()
