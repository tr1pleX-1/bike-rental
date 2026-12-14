// Клиенты: /api/clients
/**
 * @swagger
 * components:
 *   schemas:
 *     Client:
 *       type: object
 *       required: [document, lastName, firstName, phone]
 *       properties:
 *         id:
 *           type: integer
 *           readOnly: true
 *           example: 1
 *         document:
 *           type: string
 *           maxLength: 50
 *           example: '3914 123456'
 *         lastName:
 *           type: string
 *           maxLength: 50
 *           example: Абибуллаев
 *         firstName:
 *           type: string
 *           maxLength: 50
 *           example: Рустем
 *         middleName:
 *           type: string
 *           maxLength: 50
 *           example: Серверович
 *         phone:
 *           type: string
 *           maxLength: 20
 *           example: '+7 978 200-20-01'
 *         email:
 *           type: string
 *           maxLength: 100
 *           example: rustem@mail.ru
 *         regDate:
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
 * /api/clients:
 *   get:
 *     tags: [Клиенты]
 *     summary: Получить список клиентов
 *     parameters:
 *       - in: query
 *         name: lastName
 *         required: false
 *         schema:
 *           type: string
 *         description: поиск по полю lastName (часть строки, без учёта регистра)
 *     responses:
 *       200:
 *         description: Список записей
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 $ref: '#/components/schemas/Client'
 *   post:
 *     tags: [Клиенты]
 *     summary: Создать клиента
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Client'
 *     responses:
 *       200:
 *         description: Созданная запись
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Client'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   delete:
 *     tags: [Клиенты]
 *     summary: Удалить все записи клиентов
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
/**
 * @swagger
 * /api/clients/{id}:
 *   get:
 *     tags: [Клиенты]
 *     summary: Получить клиента по ключу
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         description: Найденная запись
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Client'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *   put:
 *     tags: [Клиенты]
 *     summary: Изменить клиента
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Client'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   delete:
 *     tags: [Клиенты]
 *     summary: Удалить клиента
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
module.exports = app => {
  const clients = require("../controllers/client.controller.js");
  var router = require("./crud.routes.js")(app, "/api/clients", clients);

  //get client contracts
  /**
   * @swagger
   * /api/clients/{id}/contracts:
   *   get:
   *     tags: [Клиенты]
   *     summary: Договоры клиента
   *     parameters:
   *       - $ref: '#/components/parameters/id'
   *     responses:
   *       200:
   *         description: Договоры клиента (новые первыми)
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Contract'
   */
  router.get("/:id/contracts", clients.getContracts);

  //get bikes rented by client
  /**
   * @swagger
   * /api/clients/{id}/bikes:
   *   get:
   *     tags: [Клиенты]
   *     summary: Велосипеды, которые брал клиент
   *     parameters:
   *       - $ref: '#/components/parameters/id'
   *     responses:
   *       200:
   *         description: Велосипеды клиента
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Bike'
   */
  router.get("/:id/bikes", clients.getBikes);
};
