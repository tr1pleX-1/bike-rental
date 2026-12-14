// Состав договора (ключ contractId + bikeId): /api/contractitems
/**
 * @swagger
 * components:
 *   schemas:
 *     ContractItem:
 *       type: object
 *       required: [contractId, bikeId]
 *       properties:
 *         contractId:
 *           type: integer
 *           example: 1
 *         bikeId:
 *           type: integer
 *           example: 1
 *         returnState:
 *           type: string
 *           maxLength: 200
 *           example: Без замечаний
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
 * /api/contractitems:
 *   get:
 *     tags: [Состав договора]
 *     summary: Получить список позиций договора
 *     parameters:
 *       - in: query
 *         name: returnState
 *         required: false
 *         schema:
 *           type: string
 *         description: поиск по полю returnState (часть строки, без учёта регистра)
 *     responses:
 *       200:
 *         description: Список записей
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/ContractItem'
 *   post:
 *     tags: [Состав договора]
 *     summary: Создать позицию договора
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ContractItem'
 *     responses:
 *       200:
 *         description: Созданная запись
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/ContractItem'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   delete:
 *     tags: [Состав договора]
 *     summary: Удалить все записи позиций договора
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
/**
 * @swagger
 * /api/contractitems/{contractId}/{bikeId}:
 *   get:
 *     tags: [Состав договора]
 *     summary: Получить позицию договора по ключу
 *     parameters:
 *       - in: path
 *         name: contractId
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *       - in: path
 *         name: bikeId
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
 *               $ref: '#/components/schemas/ContractItem'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *   put:
 *     tags: [Состав договора]
 *     summary: Изменить позицию договора
 *     parameters:
 *       - in: path
 *         name: contractId
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *       - in: path
 *         name: bikeId
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/ContractItem'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   delete:
 *     tags: [Состав договора]
 *     summary: Удалить позицию договора
 *     parameters:
 *       - in: path
 *         name: contractId
 *         required: true
 *         schema:
 *           type: integer
 *           example: 1
 *       - in: path
 *         name: bikeId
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
  require("./crud.routes.js")(app, "/api/contractitems", require("../controllers/contractitem.controller.js"));
};
