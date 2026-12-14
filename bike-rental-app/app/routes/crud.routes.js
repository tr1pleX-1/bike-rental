// Маршруты CRUD по образцу bikecategory.routes.js:
// url — базовый маршрут сущности, controller — её контроллер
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
