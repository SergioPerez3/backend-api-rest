
import app from "./app.js";

const PORT = process.env.PORT || 3001; 


app.listen(PORT, () => console.log(`http://localhost:${PORT}`));

// server.listen(3000, () => console.log("http://localhost:3000"));



