import express, {Application} from "express";
import cors from "cors";
import swaggerUi from "swagger-ui-express";
import routes from "./routes";
import {notFoundHandler, errorHandler} from "./middleware/error.middleware";
import {requestLogger} from "./middleware/logger.middleware";
import {responseHandler} from "./middleware/response.middleware";
import {config} from "./config";
import {swaggerSpec} from "./config/swagger";

const app: Application = express();

// Middleware
app.use(cors({origin: "*"})); // Enable CORS for all routes

app.use(express.json());
app.use(express.urlencoded({extended: true}));
app.use(requestLogger);
app.use(responseHandler);

// Swagger Documentation
app.use("/api-docs", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

// Routes
app.use(routes);

// Error handlers
app.use(notFoundHandler);
app.use(errorHandler);

// Start server
app.listen(config.port, () => {
  console.log(`🚀 Server is running on http://localhost:${config.port}`);
  console.log(`📝 Environment: ${config.nodeEnv}`);
  console.log(
    `📚 API Documentation available at http://localhost:${config.port}/api-docs`,
  );
});

export default app;
