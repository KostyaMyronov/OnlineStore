const uuid = require('uuid')
const path = require('path')
const { Device, DeviceInfo } = require('../models/models')
const ApiError = require('../error/ApiError')

class DeviceController {
    async create(req, res, next) {
        try {
            const { name, price, brandId, typeId, info } = req.body
            const { img } = req.files

            // Генерация имени с тем же расширением, что и у загруженного файла
            const extension = path.extname(img.name) // .jpeg или .jpg
            const fileName = uuid.v4() + extension

            // Сохранение изображения
            img.mv(path.resolve(__dirname, '..', 'static', fileName))

            // Создание устройства
            const device = await Device.create({
                name,
                price,
                brandId,
                typeId,
                img: fileName
            })

            // Обработка info, если передано
            if (info) {
                const parsedInfo = JSON.parse(info)
                parsedInfo.forEach(i =>
                    DeviceInfo.create({
                        title: i.title,
                        description: i.description,
                        deviceId: device.id
                    })
                )
            }

            return res.json(device)
        } catch (e) {
            next(ApiError.badRequest(e.message))
        }
    }

    async getAll(req, res) {
        // пока не реализовано
    }

    async getOne(req, res) {
        // пока не реализовано
    }
}

module.exports = new DeviceController()
