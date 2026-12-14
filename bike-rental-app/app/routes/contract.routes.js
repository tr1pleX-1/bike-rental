// Договоры проката: /api/contracts
/**
 * @swagger
 * components:
 *   schemas:
 *     Contract:
 *       type: object
 *       required: [clientId, employeeId, tariffId, issueTime, plannedReturn, deposit]
 *       properties:
 *         id:
 *           type: integer
 *           readOnly: true
 *           example: 1
 *         clientId:
 *           type: integer
 *           example: 1
 *         employeeId:
 *           type: integer
 *           example: 1
 *         tariffId:
 *           type: integer
 *           example: 1
 *         issueTime:
 *           type: string
 *           format: date-time
 *           example: '2026-12-10T10:00:00.000Z'
 *         plannedReturn:
 *           type: string
 *           format: date-time
 *           example: '2026-12-10T13:00:00.000Z'
 *         actualReturn:
 *           type: string
 *           format: date-time
 *           example: '2026-12-10T12:50:00.000Z'
 *         deposit:
 *           type: number
 *           minimum: 0
 *           example: 2000
 *         totalCost:
 *           type: number
 *           minimum: 0
 *           example: 450
 *         status:
 *           type: string
 *           enum: [Открыт, Закрыт, Аннулирован]
 *           example: Открыт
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
 * /api/contracts:
 *   get:
 *     tags: [Договоры проката]
 *     summary: Получить список договоров
 *     parameters:
 *       - in: query
 *         name: status
 *         required: false
 *         schema:
 *           type: string
 *         description: поиск по полю status (часть строки, без учёта регистра)
 *     responses:
 *       200:
 *         description: Список записей
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Contract'
 *   post:
 *     tags: [Договоры проката]
 *     summary: Создать договор
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Contract'
 *     responses:
 *       200:
 *         description: Созданная запись
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Contract'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   delete:
 *     tags: [Договоры проката]
 *     summary: Удалить все записи договоров
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
/**
 * @swagger
 * /api/contracts/{id}:
 *   get:
 *     tags: [Договоры проката]
 *     summary: Получить договор по ключу
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         description: Найденная запись
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Contract'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *   put:
 *     tags: [Договоры проката]
 *     summary: Изменить договор
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Contract'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   delete:
 *     tags: [Договоры проката]
 *     summary: Удалить договор
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
module.exports = app => {
  const contracts = require("../controllers/contract.controller.js");
  var router = require("./crud.routes.js")(app, "/api/contracts", contracts);

  //get bikes of contract
  /**
   * @swagger
   * /api/contracts/{id}/bikes:
   *   get:
   *     tags: [Договоры проката]
   *     summary: Велосипеды, выданные по договору
   *     parameters:
   *       - $ref: '#/components/parameters/id'
   *     responses:
   *       200:
   *         description: Велосипеды договора
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Bike'
   */
  router.get("/:id/bikes", contracts.getBikes);
};
