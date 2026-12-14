// Тарифы: /api/tariffs
/**
 * @swagger
 * components:
 *   schemas:
 *     Tariff:
 *       type: object
 *       required: [name, startDate, timeUnit]
 *       properties:
 *         id:
 *           type: integer
 *           readOnly: true
 *           example: 1
 *         name:
 *           type: string
 *           maxLength: 50
 *           example: Почасовой
 *         startDate:
 *           type: string
 *           format: date
 *           example: '2026-01-01'
 *         timeUnit:
 *           type: string
 *           enum: [Час, Сутки]
 *           example: Час
 *         endDate:
 *           type: string
 *           format: date
 *           example: '2026-12-31'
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
 * /api/tariffs:
 *   get:
 *     tags: [Тарифы]
 *     summary: Получить список тарифов
 *     parameters:
 *       - in: query
 *         name: name
 *         required: false
 *         schema:
 *           type: string
 *         description: поиск по полю name (часть строки, без учёта регистра)
 *     responses:
 *       200:
 *         description: Список записей
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Tariff'
 *   post:
 *     tags: [Тарифы]
 *     summary: Создать тариф
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Tariff'
 *     responses:
 *       200:
 *         description: Созданная запись
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Tariff'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   delete:
 *     tags: [Тарифы]
 *     summary: Удалить все записи тарифов
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
/**
 * @swagger
 * /api/tariffs/{id}:
 *   get:
 *     tags: [Тарифы]
 *     summary: Получить тариф по ключу
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         description: Найденная запись
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Tariff'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *   put:
 *     tags: [Тарифы]
 *     summary: Изменить тариф
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Tariff'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   delete:
 *     tags: [Тарифы]
 *     summary: Удалить тариф
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
module.exports = app => {
  require("./crud.routes.js")(app, "/api/tariffs", require("../controllers/tariff.controller.js"));
};
