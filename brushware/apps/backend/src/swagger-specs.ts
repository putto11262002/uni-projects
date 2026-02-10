import swaggerJsdoc from "swagger-jsdoc"


const options = {
    swaggerDefinition: {
      openapi: "3.0.1",
      info: {
        title: "NZ BRUSH API",
        version: "0.1.0",
        description:
          "Brush ordering system"
        // license: {
        //   name: "MIT",
        //   url: "https://spdx.org/licenses/MIT.html",
        // },
        // contact: {
        //   name: "LogRocket",
        //   url: "https://logrocket.com",
        //   email: "info@email.com",
        // },

      },
      basePath: "/api",
      components: {
        securitySchemes: {
          bearerAuth: {
            type: 'http',
            scheme: 'bearer',
            bearerFormat: 'JWT'
          }
        }
      },
      servers: [
        {
          url: "http://localhost:3001"
        }
      ]
    },
    failOnErrors: true,
    apis: ["**/*.{ts,js}"]
  };

  const specs = swaggerJsdoc(options);

  export default specs