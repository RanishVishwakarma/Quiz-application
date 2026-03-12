import express from "express";
import morgan from "morgan";
import cors from "cors";
import { config } from "dotenv";
import router from "./router/route.js";

/** import database connection */
import connect from "./database/conn.js";

const app = express();

/** load env variables */
config();

/** middlewares */
app.use(morgan("tiny"));
app.use(cors());
app.use(express.json());

/** application port */
const port = process.env.PORT || 8080;

/** routes */
app.use("/api", router);

/** health check */
app.get("/", (req, res) => {
  res.json("Server is running");
});

/** start server only when DB is connected */
connect()
  .then(() => {
    app.listen(port, () => {
      console.log(`✅ Server running at http://localhost:${port}`);
    });
  })
  .catch((error) => {
    console.error("❌ Invalid Database Connection", error);
  });
