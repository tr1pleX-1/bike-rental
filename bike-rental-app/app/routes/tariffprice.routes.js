// Цены тарифа (ключ tariffId + categoryId): /api/tariffprices
/**
 * @swagger
 * components:
 *   schemas:
 *     TariffPrice:
 *       type: object
 *       required: [tariffId, categoryId, price]
 *       properties:
 *         tariffId:
 *           type: integer
 *           example: 1
 *         categoryId:
 *           type: integer
 *           example: 1
 *         price:
 *           type: number
 *           minimum: 0.01
 *           example: 150
 *         createdAt:
 *           type: string
 *           format: date-time
 *           readOnly: true
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           readOnly: true
 */
/**
 * @swagger
 * /api/tariffprices:
 *   get:
 *     tags: [Цены тарифов]
 *     summary: Получить список цен тарифов
 *     responses:
 *       200:
 *         description: Список записей
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/TariffPrice'
 *   post:
 *     tags: [Цены тарифов]
 *     summary: Создать цену тарифа
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TariffPrice'
 *     responses:
 *       200:
 *         description: Созданная запись
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TariffPrice'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   delete:
 *     tags: [Цены тарифов]
 *     summary: Удалить все записи цен тарифов
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
/**
 * @swagger
 * /api/tariffprices/{tariffId}/{categoryId}:
 *   get:
 *     tags: [Цены тарифов]
 *     summary: Получить цену тарифа по ключу
 *     parameters:
 *       - in: path
 *         name: tariffId
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *       - in: path
 *         name: categoryId
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         description: Найденная запись
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/TariffPrice'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *   put:
 *     tags: [Цены тарифов]
 *     summary: Изменить цену тарифа
 *     parameters:
 *       - in: path
 *         name: tariffId
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *       - in: path
 *         name: categoryId
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/TariffPrice'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   delete:
 *     tags: [Цены тарифов]
 *     summary: Удалить цену тарифа
 *     parameters:
 *       - in: path
 *         name: tariffId
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *       - in: path
 *         name: categoryId
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
module.exports = app => {
  require("./crud.routes.js")(app, "/api/tariffprices", require("../controllers/tariffprice.controller.js"));
};
