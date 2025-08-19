import axios from 'axios';



fetch('https://task-manager.codionslab.com/api/login', {
  method: 'POST',
  headers: {
    'Content-Type': 'application/json',
  },
  body: JSON.stringify({
    email: 'sheikhahmad@gmail.com',
    password: 'Ahmad@696',
  }),
})
.then(response => response.json())
.then(data => console.log(data))
.catch(error => console.error('Error:', error));
const instance = axios.create({
  baseURL:"https://api.themoviedb.org/3",
  params: {
    api_key: "f81980ff410e46f422d64ddf3a56dddd",
    language: 'en-US'
  },
});

export default instance;