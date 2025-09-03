import axios from 'axios';

const baseUrl = 'http://localhost:3000';

const getAllToDo = (setToDo, setLoading, setError) => {
  setLoading(true);
  setError(null);
  axios.get(baseUrl)
    .then((response) => {
      // Ensure we're getting an array from the response
      const data = response.data || [];
      setToDo(Array.isArray(data) ? data : []);
      setLoading(false);
    })
    .catch((error) => {
      console.error('Error fetching data:', error);
      setError(error.message);
      setToDo([]); // Set to empty array on error
      setLoading(false);
    });
};

const addToDo = (text, setText, setToDo, setError) => {
  setError(null);
  axios.post(`${baseUrl}/save`, { text })
    .then((response) => {
      console.log(response.data);
      setText('');
      // Instead of calling getAllToDo again, we can optimistically update
      setToDo(prevToDo => Array.isArray(prevToDo) ? [...prevToDo, response.data] : [response.data]);
    })
    .catch((error) => {
      console.error('Error adding data:', error);
      setError(error.message);
    });
};

const updateToDo = (toDoId, text, setToDo, setText, setIsUpdating, setError) => {
  setError(null);
  axios.post(`${baseUrl}/update`, { _id: toDoId, text })
    .then((response) => {
      setText('');
      setIsUpdating(false);
      // Optimistically update the specific todo
      setToDo(prevToDo => 
        Array.isArray(prevToDo) 
          ? prevToDo.map(item => 
              item._id === toDoId ? {...item, text} : item
            )
          : []
      );
    })
    .catch((error) => {
      console.error('Error updating data:', error);
      setError(error.message);
    });
};

const deleteToDo = (_id, setToDo, setError) => {
  setError(null);
  axios.post(`${baseUrl}/delete`, { _id })
    .then((response) => {
      console.log(response.data);
      // Optimistically remove the todo
      setToDo(prevToDo => 
        Array.isArray(prevToDo) 
          ? prevToDo.filter(item => item._id !== _id)
          : []
      );
    })
    .catch((error) => {
      console.error('Error deleting data:', error);
      setError(error.message);
    });
};

export { getAllToDo, addToDo, updateToDo, deleteToDo };