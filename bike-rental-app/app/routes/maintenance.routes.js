// Обслуживание велосипедов: /api/maintenances
/**
 * @swagger
 * components:
 *   schemas:
 *     Maintenance:
 *       type: object
 *       required: [bikeId, employeeId, workType, startDate]
 *       properties:
 *         id:
 *           type: integer
 *           readOnly: true
 *           example: 1
 *         bikeId:
 *           type: integer
 *           example: 5
 *         employeeId:
 *           type: integer
 *           example: 2
 *         workType:
 *           type: string
 *           maxLength: 100
 *           example: Замена цепи
 *         description:
 *           type: string
 *           example: Цепь растянута
 *         startDate:
 *           type: string
 *           format: date
 *           example: '2026-12-05'
 *         endDate:
 *           type: string
 *           format: date
 *           example: '2026-12-06'
 *         cost:
 *           type: number
 *           minimum: 0
 *           example: 800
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
 * /api/maintenances:
 *   get:
 *     tags: [Обслуживание]
 *     summary: Получить список записей обслуживания
 *     parameters:
 *       - in: query
 *         name: workType
 *         required: false
 *         schema:
 *           type: string
 *         description: поиск по полю workType (часть строки, без учёта регистра)
 *     responses:
 *       200:
 *         description: Список записей
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Maintenance'
 *   post:
 *     tags: [Обслуживание]
 *     summary: Создать запись обслуживания
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Maintenance'
 *     responses:
 *       200:
 *         description: Созданная запись
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Maintenance'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   delete:
 *     tags: [Обслуживание]
 *     summary: Удалить все записи записей обслуживания
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
/**
 * @swagger
 * /api/maintenances/{id}:
 *   get:
 *     tags: [Обслуживание]
 *     summary: Получить запись обслуживания по ключу
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         description: Найденная запись
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Maintenance'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *   put:
 *     tags: [Обслуживание]
 *     summary: Изменить запись обслуживания
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Maintenance'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   delete:
 *     tags: [Обслуживание]
 *     summary: Удалить запись обслуживания
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
module.exports = app => {
  require("./crud.routes.js")(app, "/api/maintenances", require("../controllers/maintenance.controller.js"));
};
