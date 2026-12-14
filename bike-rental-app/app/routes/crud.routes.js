// Маршруты CRUD по образцу bikecategory.routes.js:
// url — базовый маршрут сущности, controller — её контроллер
/**
 * @swagger
 * components:
 *   parameters:
 *     id:
 *       in: path
 *       name: id
 *       required: true
 *       schema:
 *         type: integer
 *         example: 1
 *       description: идентификатор записи
 *   schemas:
 *     Message:
 *       type: object
 *       properties:
 *         message:
 *           type: string
 *           example: Bike was updated successfully.
 *   responses:
 *     Message:
 *       description: Результат операции (если запись не найдена — сообщение Cannot ...)
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Message'
 *     BadRequest:
 *       description: Ошибка в данных — пустое тело, нарушение проверки или внешнего ключа
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Message'
 *     ServerError:
 *       description: Ошибка сервера или БД (например, удаление категории, на которую ссылаются велосипеды)
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Message'
 *     NotFound:
 *       description: Запись не найдена
 *       content:
 *         application/json:
 *           schema:
 *             $ref: '#/components/schemas/Message'
 */
module.exports = (app, url, controller) => {
  var router = require("express").Router();
  // "/:id" или "/:tariffId/:categoryId" для составного ключа
  const key = "/" + controller.keys.map(k => ":" + k).join("/");

  router.post("/", controller.create);
  router.get("/", controller.findAll);
  router.get(key, controller.findOne);
  router.put(key, controller.update);
  router.delete(key, controller.delete);
  router.delete("/", controller.deleteAll);

  app.use(url, router);
  console.log(`router for ${url} initialized`);
  return router;
};
