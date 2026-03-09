import swaggerJsdoc from "swagger-jsdoc";
import {config} from "./index";
import path from "path";

const swaggerDefinition = {
  openapi: "3.0.0",
  info: {
    title: "Company Incorporation API",
    version: "1.0.0",
    description:
      "API for managing company incorporation and registration process",
    contact: {
      name: "API Support",
    },
  },
  servers: [
    {
      url: `http://localhost:${config.port}`,
      description: "Development server",
    },
  ],
  components: {
    securitySchemes: {
      BearerAuth: {
        type: "http",
        scheme: "bearer",
        bearerFormat: "JWT",
        description: "Enter your JWT token",
      },
    },
    schemas: {
      Company: {
        type: "object",
        properties: {
          id: {
            type: "string",
            format: "uuid",
            description: "Unique identifier for the company",
          },
          name: {
            type: "string",
            description: "Company name",
            example: "Acme Corporation",
          },
          numberOfShareholders: {
            type: "integer",
            minimum: 1,
            maximum: 100,
            description: "Number of shareholders",
            example: 3,
          },
          totalCapital: {
            type: "number",
            description: "Total capital in USD",
            example: 100000,
          },
          status: {
            type: "string",
            enum: ["DRAFT", "COMPLETED"],
            description: "Company registration status",
            example: "DRAFT",
          },
          createdAt: {
            type: "string",
            format: "date-time",
            description: "Creation timestamp",
          },
          updatedAt: {
            type: "string",
            format: "date-time",
            description: "Last update timestamp",
          },
          shareholders: {
            type: "array",
            items: {
              $ref: "#/components/schemas/Shareholder",
            },
          },
        },
      },
      Shareholder: {
        type: "object",
        properties: {
          id: {
            type: "string",
            format: "uuid",
            description: "Unique identifier for the shareholder",
          },
          firstName: {
            type: "string",
            description: "Shareholder first name",
            example: "John",
          },
          lastName: {
            type: "string",
            description: "Shareholder last name",
            example: "Doe",
          },
          nationality: {
            type: "string",
            description: "Shareholder nationality",
            example: "American",
          },
          companyId: {
            type: "string",
            format: "uuid",
            description: "Associated company ID",
          },
        },
      },
      CreateCompanyInput: {
        type: "object",
        required: ["name", "numberOfShareholders", "totalCapital"],
        properties: {
          name: {
            type: "string",
            description: "Company name",
            example: "Acme Corporation",
          },
          numberOfShareholders: {
            type: "integer",
            minimum: 1,
            maximum: 100,
            description: "Number of shareholders",
            example: 3,
          },
          totalCapital: {
            type: "number",
            minimum: 1,
            description: "Total capital in USD",
            example: 100000,
          },
        },
      },
      UpdateCompanyInput: {
        type: "object",
        properties: {
          name: {
            type: "string",
            description: "Company name",
            example: "Acme Corporation",
          },
          numberOfShareholders: {
            type: "integer",
            minimum: 1,
            maximum: 100,
            description: "Number of shareholders",
            example: 3,
          },
          totalCapital: {
            type: "number",
            minimum: 1,
            description: "Total capital in USD",
            example: 100000,
          },
        },
      },
      CreateShareholdersInput: {
        type: "object",
        required: ["shareholders"],
        properties: {
          shareholders: {
            type: "array",
            items: {
              type: "object",
              required: ["firstName", "lastName", "nationality"],
              properties: {
                firstName: {
                  type: "string",
                  description: "First name",
                  example: "John",
                },
                lastName: {
                  type: "string",
                  description: "Last name",
                  example: "Doe",
                },
                nationality: {
                  type: "string",
                  description: "Nationality",
                  example: "American",
                },
              },
            },
          },
        },
      },
      AdminLoginInput: {
        type: "object",
        required: ["email", "password"],
        properties: {
          email: {
            type: "string",
            format: "email",
            description: "Admin email",
            example: "admin@example.com",
          },
          password: {
            type: "string",
            format: "password",
            description: "Admin password",
            example: "password123",
          },
        },
      },
      LoginResponse: {
        type: "object",
        properties: {
          token: {
            type: "string",
            description: "JWT authentication token",
          },
          admin: {
            type: "object",
            properties: {
              id: {
                type: "string",
                format: "uuid",
              },
              email: {
                type: "string",
                format: "email",
              },
            },
          },
        },
      },
      Error: {
        type: "object",
        properties: {
          message: {
            type: "string",
            description: "Error message",
          },
          errors: {
            type: "array",
            description: "Validation errors (if any)",
            items: {
              type: "object",
            },
          },
        },
      },
    },
  },
};

const options: swaggerJsdoc.Options = {
  definition: swaggerDefinition,
  apis: [path.resolve(__dirname, "../docs/*.yaml")],
};

export const swaggerSpec = swaggerJsdoc(options);
