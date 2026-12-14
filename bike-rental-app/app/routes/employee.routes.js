// Сотрудники: /api/employees
/**
 * @swagger
 * components:
 *   schemas:
 *     Employee:
 *       type: object
 *       required: [pointId, lastName, firstName, position, phone, hireDate]
 *       properties:
 *         id:
 *           type: integer
 *           readOnly: true
 *           example: 1
 *         pointId:
 *           type: integer
 *           example: 1
 *         lastName:
 *           type: string
 *           maxLength: 50
 *           example: Сейтумеров
 *         firstName:
 *           type: string
 *           maxLength: 50
 *           example: Эрнест
 *         middleName:
 *           type: string
 *           maxLength: 50
 *           example: Ленурович
 *         position:
 *           type: string
 *           maxLength: 50
 *           example: Администратор
 *         phone:
 *           type: string
 *           maxLength: 20
 *           example: '+7 978 300-30-01'
 *         hireDate:
 *           type: string
 *           format: date
 *           example: '2024-03-01'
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
 * /api/employees:
 *   get:
 *     tags: [Сотрудники]
 *     summary: Получить список сотрудников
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
 *                 $ref: '#/components/schemas/Employee'
 *   post:
 *     tags: [Сотрудники]
 *     summary: Создать сотрудника
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Employee'
 *     responses:
 *       200:
 *         description: Созданная запись
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Employee'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   delete:
 *     tags: [Сотрудники]
 *     summary: Удалить все записи сотрудников
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
/**
 * @swagger
 * /api/employees/{id}:
 *   get:
 *     tags: [Сотрудники]
 *     summary: Получить сотрудника по ключу
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         description: Найденная запись
 *         content:
 *           application/json:
 *             schema:
 *               $ref: '#/components/schemas/Employee'
 *       404:
 *         $ref: '#/components/responses/NotFound'
 *   put:
 *     tags: [Сотрудники]
 *     summary: Изменить сотрудника
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Employee'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 *   delete:
 *     tags: [Сотрудники]
 *     summary: Удалить сотрудника
 *     parameters:
 *       - $ref: '#/components/parameters/id'
 *     responses:
 *       200:
 *         $ref: '#/components/responses/Message'
 *       400:
 *         $ref: '#/components/responses/BadRequest'
 */
module.exports = app => {
  const employees = require("../controllers/employee.controller.js");
  var router = require("./crud.routes.js")(app, "/api/employees", employees);

  //get employee payments (?from=...&to=...)
  /**
   * @swagger
   * /api/employees/{id}/payments:
   *   get:
   *     tags: [Сотрудники]
   *     summary: Оплаты, принятые сотрудником за период
   *     parameters:
   *       - $ref: '#/components/parameters/id'
   *       - in: query
   *         name: from
   *         required: false
   *         schema:
   *           type: string
   *           format: date
   *           example: '2026-12-01'
   *         description: начало периода (по умолчанию 2000-01-01)
   *       - in: query
   *         name: to
   *         required: false
   *         schema:
   *           type: string
   *           format: date
   *           example: '2026-12-31'
   *         description: конец периода включительно (по умолчанию 2100-01-01)
   *     responses:
   *       200:
   *         description: Оплаты за период
   *         content:
   *           application/json:
   *             schema:
   *               type: array
   *               items:
   *                 $ref: '#/components/schemas/Payment'
   */
  router.get("/:id/payments", employees.getPayments);
};
