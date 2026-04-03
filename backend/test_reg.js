const axios = require('axios');
(async () => {
  try {
    const res = await axios.post('http://localhost:5000/api/auth/register', {
      name: "Chirag Gupta",
      email: "chiragg@example.com",
      password: "password123",
      role: "patient",
      age: 20,
      gender: "Male"
    });
    console.log("Success:", res.data);
  } catch (err) {
    if (err.response) {
      console.log("Error:", err.response.data);
    } else {
      console.log("Error:", err.message);
    }
  }
})();
