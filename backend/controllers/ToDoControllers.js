// controllers/ToDoControllers.js
const ToDoModel = require('../models/ToDoModels.js');

module.exports.getToDo = async (req, res) => {
  try {
    const todo = await ToDoModel.find();
    res.send(todo);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

module.exports.saveToDo = async (req, res) => {
  const { text } = req.body;

  try {
    const data = await ToDoModel.create({ text });
    console.log('Added Successfully');
    console.log(data);
    res.send(data);
  } catch (error) {
    res.status(500).send(error.message);
  }
};

module.exports.updateToDo = async (req, res) => {
  const { _id, text } = req.body;

  try {
    await ToDoModel.findByIdAndUpdate(_id, { text });
    res.send('Updated Successfully....');
  } catch (error) {
    console.log(error);
    res.status(500).send(error.message);
  }
};

module.exports.deleteToDo = async (req, res) => {
  const { _id } = req.body;

  try {
    await ToDoModel.findByIdAndDelete(_id);
    res.send('Deleted Successfully....');
  } catch (error) {
    console.log(error);
    res.status(500).send(error.message);
  }
};
