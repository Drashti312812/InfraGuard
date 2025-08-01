const express = require("express");
const cors = require("cors");
const config = require("./utils/config.json")
const costRouter = require('./routes/costs')
const authRouter = require('./routes/auth')

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => res.send("InfraGuard Backend Running..."));      //testing
app.use('/api',costRouter)
app.use('/auth', authRouter)

const PORT = config.port || 5000;
app.listen(PORT, ()=> console.log(`Server running on port ${PORT}`))