// Оплаты: /api/payments
/**
 * @swagger
 * components:
 *   schemas:
 *     Payment:
 *       type: object
 *       required: [contractId, payType, payMethod, amount, payTime]
 *       properties:
 *         id:
 *           type: integer
 *           readOnly: true
 *           example: 1
 *         contractId:
 *           type: integer
 *           example: 1
 *         employeeId:
 *           type: integer
 *           example: 1
 *         payType:
 *           type: string
 *           enum: [Залог, Прокат, Доплата, Возврат залога]
 *           example: Залог
 *         payMethod:
 *           type: string
 *           enum: [Наличные, Карта, Онлайн]
 *           example: Наличные
 *         amount:
 *           type: number
 *           minimum: 0.01
 *           example: 2000
 *         payTime:
 *           type: string
 *           format: date-time
 *           example: '2026-12-10T10:00:00.000Z'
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
 * /api/payments:
 *   get:
 *     tags: [Оплаты]
 *     summary: Получить список оплат
 *     parameters:
 *       - in: query
 *         name: payType
 *         required: false
 *         schema:
 *           type: string
 *         description: поиск по полю payType (часть строки, без учёта регистра)
 *     responses:
 *       200:
 *         description: Список записей
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Payment'
 *   post:
 *     tags: [Оплаты]
 *     summary: Создать оплату
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Payment'
 *     responses:
 *       200:
 *         description: Созданная запись
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Payment'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   delete:
 *     tags: [Оплаты]
 *     summary: Удалить все записи оплат
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
/**
 * @swagger
 * /api/payments/{id}:
 *   get:
 *     tags: [Оплаты]
 *     summary: Получить оплату по ключу
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         description: Найденная запись
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Payment'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *   put:
 *     tags: [Оплаты]
 *     summary: Изменить оплату
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Payment'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   delete:
 *     tags: [Оплаты]
 *     summary: Удалить оплату
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
module.exports = app => {
  require("./crud.routes.js")(app, "/api/payments", require("../controllers/payment.controller.js"));
};
