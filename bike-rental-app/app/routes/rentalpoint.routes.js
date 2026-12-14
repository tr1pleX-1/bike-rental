// Пункты проката: /api/rentalpoints
/**
 * @swagger
 * components:
 *   schemas:
 *     RentalPoint:
 *       type: object
 *       required: [name, address, phone]
 *       properties:
 *         id:
 *           type: integer
 *           readOnly: true
 *           example: 1
 *         name:
 *           type: string
 *           maxLength: 100
 *           example: Набережная
 *         address:
 *           type: string
 *           maxLength: 200
 *           example: 'г. Симферополь, ул. Набережная, 25'
 *         phone:
 *           type: string
 *           maxLength: 20
 *           example: '+7 978 100-10-01'
 *         workHours:
 *           type: string
 *           maxLength: 50
 *           example: '09:00–21:00'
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
 * /api/rentalpoints:
 *   get:
 *     tags: [Пункты проката]
 *     summary: Получить список пунктов проката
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
 *                 $ref: '#/components/schemas/RentalPoint'
 *   post:
 *     tags: [Пункты проката]
 *     summary: Создать пункт проката
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RentalPoint'
 *     responses:
 *       200:
 *         description: Созданная запись
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RentalPoint'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   delete:
 *     tags: [Пункты проката]
 *     summary: Удалить все записи пунктов проката
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
/**
 * @swagger
 * /api/rentalpoints/{id}:
 *   get:
 *     tags: [Пункты проката]
 *     summary: Получить пункт проката по ключу
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         description: Найденная запись
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/RentalPoint'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *   put:
 *     tags: [Пункты проката]
 *     summary: Изменить пункт проката
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/RentalPoint'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   delete:
 *     tags: [Пункты проката]
 *     summary: Удалить пункт проката
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
module.exports = app => {
  const rentalPoints = require("../controllers/rentalpoint.controller.js");
  var router = require("./crud.routes.js")(app, "/api/rentalpoints", rentalPoints);

  //get bikes of rental point (?status=...)
  /**
   * @swagger
   * /api/rentalpoints/{id}/bikes:
   *   get:
   *     tags: [Пункты проката]
   *     summary: Велосипеды пункта проката (с фильтром по статусу)
   *     parameters:
   *       - $ref: '#/components/parameters/id'
   *       - in: query
   *         name: status
   *         required: false
   *         schema:
   *           type: string
   *           enum: [Доступен, Выдан, На обслуживании, Списан]
   *         description: статус велосипеда
   *     responses:
   *       200:
   *         description: Велосипеды пункта
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Bike'
   */
  router.get("/:id/bikes", rentalPoints.getBikes);
};
