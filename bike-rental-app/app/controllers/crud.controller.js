const db = require("../models");
const Op = db.Sequelize.Op;

// Общие CRUD-методы по образцу bikecategory.controller.js.
// Model — модель Sequelize, title — имя сущности в сообщениях,
// search — текстовое поле для поиска в findAll (GET ...?<search>=текст).
module.exports = (Model, title, search) => {
  // первичный ключ: ["id"] или составной (["tariffId", "categoryId"])
  const keys = Model.primaryKeyAttributes;
  const fields = Object.keys(Model.rawAttributes)
    .filter(f => !["id", "createdAt", "updatedAt"].includes(f));

  // из тела запроса берём только атрибуты модели
  const pick = body => {
    const obj = {};
    fields.forEach(f => { if (body[f] !== undefined) obj[f] = body[f]; });
    return obj;
  };
  const whereKey = params => {
    const where = {};
    keys.forEach(k => { where[k] = params[k]; });
    return where;
  };
  const keyText = params => keys.map(k => `${k}=${params[k]}`).join(", ");

  // ошибки проверки данных и внешних ключей — 400, остальные — 500
  const fail = (res, err, text) => {
    const bad = err instanceof db.Sequelize.ValidationError ||
      err instanceof db.Sequelize.ForeignKeyConstraintError;
    res.status(bad ? 400 : 500).send({ message: err.message || text });
  };

  return {
    keys,

    // Create and Save a new record
    create: (req, res) => {
      if (!req.body || Object.keys(pick(req.body)).length == 0) {
        res.status(400).send({ message: "Content can not be empty!" });
        return;
      }
      Model.create(pick(req.body))
        .then(data => res.send(data))
        .catch(err => fail(res, err, `Some error occurred while creating the ${title}.`));
    },

    // Retrieve all records from the database (with optional search)
    findAll: (req, res) => {
      const value = search ? req.query[search] : null;
      var condition = value ? { [search]: { [Op.iLike]: `%${value}%` } } : null;

      Model.findAll({ where: condition })
        .then(data => res.send(data))
        .catch(err => fail(res, err, `Some error occurred while retrieving ${title}.`));
    },

    // Find a single record by primary key
    findOne: (req, res) => {
      Model.findOne({ where: whereKey(req.params) })
        .then(data => {
          if (data) {
            res.send(data);
          } else {
            res.status(404).send({ message: `Cannot find ${title} with ${keyText(req.params)}.` });
          }
        })
        .catch(err => fail(res, err, `Error retrieving ${title} with ${keyText(req.params)}`));
    },

    // Update a record by primary key
    update: (req, res) => {
      Model.update(pick(req.body || {}), { where: whereKey(req.params) })
        .then(([num]) => {
          if (num == 1) {
            res.send({ message: `${title} was updated successfully.` });
          } else {
            res.send({ message: `Cannot update ${title} with ${keyText(req.params)}. Maybe ${title} was not found or req.body is empty!` });
          }
        })
        .catch(err => fail(res, err, `Error updating ${title} with ${keyText(req.params)}`));
    },

    // Delete a record by primary key
    delete: (req, res) => {
      Model.destroy({ where: whereKey(req.params) })
        .then(num => {
          if (num == 1) {
            res.send({ message: `${title} was deleted successfully!` });
          } else {
            res.send({ message: `Cannot delete ${title} with ${keyText(req.params)}. Maybe ${title} was not found!` });
          }
        })
        .catch(err => fail(res, err, `Could not delete ${title} with ${keyText(req.params)}`));
    },

    // Delete all records from the table
    deleteAll: (req, res) => {
      Model.destroy({ where: {}, truncate: false })
        .then(nums => res.send({ message: `${nums} ${title} records were deleted successfully!` }))
        .catch(err => fail(res, err, `Some error occurred while removing all ${title}.`));
    }
  };
};
