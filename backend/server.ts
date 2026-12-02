import express from "express";
import cors from "cors";
import helmet from "helmet";

// File routes
import router from "./routes/productRoutes.ts";
import limiter from "./middlewares/rateLimit.ts";
import { initDB } from "./tables/table.ts";
import logger from "./utils/logger.ts";
import { errorHandler } from "./middlewares/error.ts";

const app = express();
const PORT = process.env.PORT || 5050;

// middlewares
app.use(cors());
app.use(express.json());
app.use(helmet());
app.use(express.urlencoded({ extended: true }));

app.use("/api/v1", limiter, router);
app.use(errorHandler);

initDB().then(() => {
  app.listen(PORT, () => {
    logger.info(`Server is listening on PORT:- ${PORT}`);
  });
}).catch((error) => {
    logger.error('Error connecting to the DB')
})
