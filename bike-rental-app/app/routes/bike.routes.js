// Велосипеды: /api/bikes
/**
 * @swagger
 * components:
 *   schemas:
 *     Bike:
 *       type: object
 *       required: [invNumber, categoryId, pointId, model]
 *       properties:
 *         id:
 *           type: integer
 *           readOnly: true
 *           example: 1
 *         invNumber:
 *           type: string
 *           maxLength: 20
 *           example: 'BK-001'
 *         categoryId:
 *           type: integer
 *           example: 1
 *         pointId:
 *           type: integer
 *           example: 1
 *         model:
 *           type: string
 *           maxLength: 100
 *           example: 'Stels Navigator 300'
 *         releaseYear:
 *           type: integer
 *           minimum: 1990
 *           example: 2022
 *         status:
 *           type: string
 *           enum: [Доступен, Выдан, На обслуживании, Списан]
 *           example: Доступен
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
 * /api/bikes:
 *   get:
 *     tags: [Велосипеды]
 *     summary: Получить список велосипедов
 *     parameters:
 *       - in: query
 *         name: model
 *         required: false
 *         schema:
 *           type: string
 *         description: поиск по полю model (часть строки, без учёта регистра)
 *     responses:
 *       200:
 *         description: Список записей
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Bike'
 *   post:
 *     tags: [Велосипеды]
 *     summary: Создать велосипед
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Bike'
 *     responses:
 *       200:
 *         description: Созданная запись
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Bike'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   delete:
 *     tags: [Велосипеды]
 *     summary: Удалить все записи велосипедов
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
/**
 * @swagger
 * /api/bikes/{id}:
 *   get:
 *     tags: [Велосипеды]
 *     summary: Получить велосипед по ключу
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         description: Найденная запись
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Bike'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *   put:
 *     tags: [Велосипеды]
 *     summary: Изменить велосипед
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Bike'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   delete:
 *     tags: [Велосипеды]
 *     summary: Удалить велосипед
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
module.exports = app => {
  const bikes = require("../controllers/bike.controller.js");
  var router = require("./crud.routes.js")(app, "/api/bikes", bikes);

  //get bike category name
  /**
   * @swagger
   * /api/bikes/{id}/categoryname:
   *   get:
   *     tags: [Велосипеды]
   *     summary: Название категории велосипеда
   *     parameters:
   *       - $ref: '#/components/parameters/id'
   *     responses:
   *       200:
   *         description: Название категории
   *         content:
   *           application/json:
   *             schema:
   *               type: object
   *               properties:
   *                 name:
   *                   type: string
   *                   example: Городской
   *       404:
   *         $ref: '#/components/responses/NotFound'
   */
  router.get("/:id/categoryname", bikes.getCategoryName);

  //get bike category
  /**
   * @swagger
   * /api/bikes/{id}/category:
   *   get:
   *     tags: [Велосипеды]
   *     summary: Категория велосипеда
   *     parameters:
   *       - $ref: '#/components/parameters/id'
   *     responses:
   *       200:
   *         description: Категория велосипеда
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/BikeCategory'
   *       404:
   *         $ref: '#/components/responses/NotFound'
   */
  router.get("/:id/category", bikes.getCategory);

  //get bike maintenances
  /**
   * @swagger
   * /api/bikes/{id}/maintenances:
   *   get:
   *     tags: [Велосипеды]
   *     summary: История обслуживания велосипеда
   *     parameters:
   *       - $ref: '#/components/parameters/id'
   *     responses:
   *       200:
   *         description: Записи обслуживания
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Maintenance'
   */
  router.get("/:id/maintenances", bikes.getMaintenances);
};
