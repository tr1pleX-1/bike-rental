/**
 * @swagger
 * components:
 *   schemas:
 *     BikeCategory:
 *       type: object
 *       required: [name]
 *       properties:
 *         id:
 *           type: integer
 *           readOnly: true
 *           example: 1
 *         name:
 *           type: string
 *           maxLength: 50
 *           example: Городской
 *         description:
 *           type: string
 *           example: Городские велосипеды для прогулок
 *         createdAt:
 *           type: string
 *           format: date-time
 *           readOnly: true
 *         updatedAt:
 *           type: string
 *           format: date-time
 *           readOnly: true
 */
module.exports = app => {
  const bikeCategories = require("../controllers/bikecategory.controller.js");

  var router = require("express").Router();

  // Create a new BikeCategory
  /**
   * @swagger
   * /api/bikecategories:
   *   post:
   *     tags: [Категории велосипедов]
   *     summary: Создать категорию
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/BikeCategory'
   *     responses:
   *       200:
   *         description: Созданная запись
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/BikeCategory'
   *       400:
   *         $ref: '#/components/responses/BadRequest'
   */
  router.post("/", bikeCategories.create);

  // Retrieve all BikeCategories
  /**
   * @swagger
   * /api/bikecategories:
   *   get:
   *     tags: [Категории велосипедов]
   *     summary: Получить список категорий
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
   *                 $ref: '#/components/schemas/BikeCategory'
   */
  router.get("/", bikeCategories.findAll);

  // Retrieve a single BikeCategory with id
  /**
   * @swagger
   * /api/bikecategories/{id}:
   *   get:
   *     tags: [Категории велосипедов]
   *     summary: Получить категорию по ключу
   *     parameters:
   *       - $ref: '#/components/parameters/id'
   *     responses:
   *       200:
   *         description: Найденная запись
   *         content:
   *           application/json:
   *             schema:
   *               $ref: '#/components/schemas/BikeCategory'
   *       404:
   *         $ref: '#/components/responses/NotFound'
   */
  router.get("/:id", bikeCategories.findOne);

  // Update a BikeCategory with id
  /**
   * @swagger
   * /api/bikecategories/{id}:
   *   put:
   *     tags: [Категории велосипедов]
   *     summary: Изменить категорию
   *     parameters:
   *       - $ref: '#/components/parameters/id'
   *     requestBody:
   *       required: true
   *       content:
   *         application/json:
   *           schema:
   *             $ref: '#/components/schemas/BikeCategory'
   *     responses:
   *       200:
   *         $ref: '#/components/responses/Message'
   *       500:
   *         $ref: '#/components/responses/ServerError'
   */
  router.put("/:id", bikeCategories.update);

  // Delete a BikeCategory with id
  /**
   * @swagger
   * /api/bikecategories/{id}:
   *   delete:
   *     tags: [Категории велосипедов]
   *     summary: Удалить категорию
   *     parameters:
   *       - $ref: '#/components/parameters/id'
   *     responses:
   *       200:
   *         $ref: '#/components/responses/Message'
   *       500:
   *         $ref: '#/components/responses/ServerError'
   */
  router.delete("/:id", bikeCategories.delete);

  // Delete all BikeCategories
  /**
   * @swagger
   * /api/bikecategories:
   *   delete:
   *     tags: [Категории велосипедов]
   *     summary: Удалить все записи категорий
   *     responses:
   *       200:
   *         $ref: '#/components/responses/Message'
   *       500:
   *         $ref: '#/components/responses/ServerError'
   */
  router.delete("/", bikeCategories.deleteAll);

  app.use("/api/bikecategories", router);
  console.log("router for /api/bikecategories initialized");
};
