import axios from 'axios';

const baseUrl = 'http://localhost:3000';

const getAllToDo = (setToDo) => {
  axios.get(baseUrl)
    .then(({ data }) => {
      console.log(data);
      setToDo(data);
    })
    .catch((error) => {
      console.error('Error fetching data:', error);
    });
};

const addToDo = (text, setText, setToDo) => {
  axios.post(`${baseUrl}/save`, { text })
    .then(({ data }) => {
      console.log(data);
      setText('');
      getAllToDo(setToDo);
    })
    .catch((error) => {
      console.error('Error adding data:', error);
    });
};

const updateToDo = (toDoId, text, setToDo, setText, setIsUpdating) => {
  axios.post(`${baseUrl}/update`, { _id: toDoId, text })
    .then(({ data }) => {
      setText('');
      setIsUpdating(false);
      getAllToDo(setToDo);
    })
    .catch((error) => {
      console.error('Error updating data:', error);
    });
};

const deleteToDo = (_id, setToDo) => {
  axios.post(`${baseUrl}/delete`, { _id })
    .then(({ data }) => {
      console.log(data);
      getAllToDo(setToDo);
    })
    .catch((error) => {
      console.error('Error deleting data:', error);
    });
};

export { getAllToDo, addToDo, updateToDo, deleteToDo };
