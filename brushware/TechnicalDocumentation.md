# **1. Introduction**

Welcome to the technical documentation for Brushware, the NZ Brush ordering and customization software. This comprehensive guide is tailored to provide developers, system administrators, internal stakeholders, and any technical audience needing an in-depth understanding of the platform's architecture, functionalities, and inner workings.

While this document is technical in nature, it's designed for a diverse audience, from seasoned developers to internal stakeholders who wish to understand the platform's inner workings. This includes, but is not limited to, software engineers, system administrators, project managers, and our client's technical team.

Throughout the document you will find details ranging from high-level architectural overviews to granular code explanations. It covers the software's modules, their interdependencies, data flow diagrams, API references, and more. However, it's crucial to note that this documentation doesn't address end-user instructions or user interface interactions, as those are covered in separate end-user documentation.

The Brushware is a new platform tailored for the unique brush market of New Zealand. The application empowers users to seamlessly order brushes and offers an intuitive customization module, allowing for bespoke design and features. Built with scalability and flexibility in mind, this platform stands as a testament to modern software engineering tailored to niche market needs.

# **2. System Architecture**

The front end components are built using the React.js framework, written in TypeScript which helps ensure type safety due to its strong and statically typed nature. The use of Tailwind CSS provides utility-first CSS classes, aiding in rapidly building custom designs. The front end also uses the promise-based HTTP client Axios for making requests to the backend/server.

The back end is also programmed in TypeScript and was built using Node.js with Express. This serves as the backbone of the application, managing routes, handling requests and responses, and interfacing with the database. Express handles middleware and routing, which includes authentication and API endpoint definitions. 

As for the database, Brushware uses MongoDB which is a NoSQL database that provides flexibility due to its schema-less nature. You will need to create a

Please refer to the diagram of the tech stack below.

![Alt text](biggerDiagram.png)

### **Interactions:**

The frontend (both the admin UI and end user UI) makes API calls to the backend using Axios. The backend processes these requests using Express, interacts with the MongoDB database as necessary, and sends back the appropriate response.

The admin UI and end user UI, though served on different ports, fundamentally function by interacting with the same backend to retrieve or send data.

# 3. Installation and Set Up

Before doing anything with the source code you must ensure the project is properly set up and installed. This section will walk you through the necessary steps. 

### **Prerequisites**

You must first make sure you have Node.js and the node package manager (NPM) installed. You can download the latest version from this link: [Download Node.js](https://nodejs.org/en/download). 

Verify the installations are at least v18 and v9 respectively: node -v, npm -v

**Setup**

Next you will want to either clone the git project into the directory of your choosing, or simply open a terminal in the folder the project is already in. Using the node package manager you will be able to install all the libraries and dependencies required to run this application.

Install the server dependencies by running `npm install` in the root directory of your project.

Now either open a terminal in the frontend folder, or navigate there using ‘cd’ (change directory). Once again repeat the command `npm install`. You should also repeat this process for the admin folder.

The project uses environment variables to perform tasks such as connecting to the database and the base API Url to send requests to. These will not come with the source code and you will need to make your own. Within the Backend, Frontend, and Admin folders of the project, create a file named .env and enter the required data as specified in the example.env file of that sub-project. 

The backend requires the MongoDB URI that you can access by clicking database > connect > drivers, and using the link shown within your code. Make sure to replace <username> and <password> with your MongoDB Atlas database access credentials. The frontend and admin .env files simply require the base API Url.

# **4. API Documentation**

Brushwares API route structure is set up using many routers each with its own specific purpose and scope. The different routers are all connected by a singular index router that the server mounts. This section describes the API endpoints for all the different modules, detailing the request methods, expected inputs, outputs, and relevant error codes.

### **Authentication routes**

Endpoint: `/auth/login`

- Method: `POST`

- Description: Authenticate a user with either an email or username.

- Request Body:
  
  - `usernameOrEmail`: String (required) - User's username or email.
  
  - `password`: String (required) - User's password.

- Response Body: 
  
  - `auth`: Object containing user's role, creation date, update date, ID, associated resource ID, and type.
  
  - `accessToken`: String indicating the generated access token.
  
  - `exp`: String detailing the token's expiration date.

- Possible Status and Error Codes:
  
  - `401 Unauthorized` if the user doesn't exist or the password is incorrect.
  
  - Validation errors if the provided data doesn't meet the required format.

Endpoint: `/auth/token`

- Method: `POST`

- Description: Retrieve a new access token using the refresh token stored in an HTTP cookie. If the refresh token is not present or is invalid a UnathenticatedException is thrown.

- Request Body:
  
  - Checks for refresh token in cookies.

- Response Body:
  
  - `accessToken`: Newly generated access token.
  
  - `exp`: String detailing the token's expiration date.

- Possible Status and Error Codes:
  
  - `401 Unauthorized` if the refresh token is not present, invalid, or the associated user doesn't exist.

Endpoint: `/auth/logout`

- Method: `POST`

- Description: Logs out the authenticated user before the token expiration.

- Authentication: Requires an authenticated user (bearer token should be attached)

- Request Body:
  
  - Empty

- Response Body:
  
  - `message`: String indicating successful logout.

- Possible Status and Error Codes:
  
  - `401 Unauthorized` if the user is not authenticated.

Endpoint: `/auth/me`

- Method: `GET`

- Description: Fetch the authenticated user's details.

- Authentication: Requires an authenticated user (bearer token should be attached)

- Request Body:
  
  - Empty

- Response: 
  
  - `auth`: Object containing user's role, ID, creation date, update date, associated resource ID, and type.

- Possible Status and Error Codes:
  
  - `401 Unauthorized` if the user is not authenticated.

### **Order routes**

Endpoint: `/api/orders`

- Method: `POST`

- Description: Create a new order based on brush specifications.

- Request Body:
  
  - `purpose`: String indicating the order's purpose.
  
  - `quantity`: Number specifying the number of items in the order.
  
  - `specification`: Object detailing the base brush type and all the other specific characteristics.

- Response Body: 
  
  - Message indicating successful order submission.
  
  - `_id`: ID of the saved order.

- Possible Status and Error Codes:
  
  - `400 Bad Request` if the payload doesn't conform to the expected schema.
  
  - `500 Internal Server Error` for any server-side errors.

Endpoint: `/api/orders`

- Method: `GET`

- Description: Retrieve a list of all orders.

- Request Body:
  
  - Empty

- Response Body: 
  
  - An array of orders with their details.

- Possible Status and Error Codes:
  
  - `500 Internal Server Error` for any server-side errors.

Endpoint: `api/orders/:orderId`

- Method: `GET`

- Description: Fetch all the details of an individual order based on its ID.

- Request Body:
  
  - `orderId`: The ID of the order to fetch.

- Response Body: 
  
  - Details of the order matching the provided ID.

- Possible Status and Error Codes:
  
  - `400 Bad Request` if an invalid order ID is provided.
  - `403 Forbidden` if the user doesn't have the appropriate permissions.
  - `404 Not Found` if the order doesn't exist.
  - `200 OK` is request is successful

Endpoint: `api/orders/:orderId`

- Method: `PUT`

- Description: Update the details of an existing order.

- Request Body:
  
  - Data specifying which parts of the order to update (e.g., `purpose`, `specification`, `quantity`).
  - `orderId`: The ID of the order to update.

- Response Body: 
  
  - Message indicating successful order update.

- Possible Status and Error Codes:
  
  - `400 Bad Request` if the payload doesn't conform to the expected schema or if an invalid order ID is provided.
  - `404 Not Found` if the order doesn't exist.
  - `500 Internal Server Error` for any server-side errors.

Endpoint: `/api/orders/:orderId`

- Method: `DELETE`

- Description: Delete an order based on its ID.

- Request Body:
  
  - `orderId`: The ID of the order to delete.

- Response Body: 
  
  - Message indicating successful order deletion.

- Possible Status and Error Codes:
  
  - `400 Bad Request` if an invalid order ID is provided.    
  - `404 Not Found` if the order doesn't exist.
  - `500 Internal Server Error` for any server-side errors.

### **Sign up, staff management and messaging routes**

Endpoint: `/api/signup`

- Method: `POST`

- Description: Register as a new customer on the platform.

- Request Body:
  
  - `email`: Email address of the customer. Must be a valid email format.
  - `phoneNumber`: Contact number of the customer.
  - `contactName`: Name of the contact person.
  - `companyName`: Name of the customer's company.
  - `address`: Physical address of the customer or company.
  - `region`: The region where the customer resides.
  - `city`: City of the customer.
  - `postCode`: Postal code associated with the customer's address.
  - `password`: Password for accessing the platform. Will be hashed for security purposes.

- Response Body: 
  
  - Message indicating successful registration.

- Possible Status and Error Codes:
  
  - `400 Bad Request` if the payload doesn't conform to the expected schema.
  - `409 Conflict` if a customer with the given email already exists.
  - `500 Internal Server Error` for any server-side errors.

Endpoint: `api/signup/staff`

- Method: `POST`

- Description: Register as a new staff member on the platform.

- Request Body:
  
  - `firstName`: First name of the staff member.
  - `lastName`: Last name of the staff member.
  - `email`: Email address of the staff member. Must be a valid email format.
  - `password`: Password for accessing the platform.
  - `type`: Specifies the type of the staff (can be either `admin` or `staff`).

- Response Body: 
  
  - Message indicating successful registration.

- Possible Status and Error Codes:
  
  - `400 Bad Request`: Payload doesn't conform to the expected schema.
  - `409 Conflict`: A staff member with the given email already exists.
  - `500 Internal Server Error`: Generic error for any server-side issues.

Endpoint: `api/messages`

- Method: `POST`

- Description: Save a new message to the database.

- Request Body:
  
  - `message`: The content of the message.
  - `email`: Email address from which the message originates.
  - `subject`: Subject of the message.

- Response Body: 
  
  - Message indicating successful receipt and saving of the message.

- Possible Status and Error Codes:
  
  - `201 Created`: Message was successfully received and stored.
  - `500 Internal Server Error`: Issues encountered when saving the message.

Endpoint: `/api/messages`

- Method: `GET`

- Description: Retrieve all user-submitted messages.

- Request Body:
  
  - Empty

- Response Body: 
  
  - An array of messages.

- Possible Status and Error Codes:
  
  - `200 OK`: Successfully retrieved messages.
  - `500 Internal Server Error`: Any server-side issues.

Endpoint: `/api/messages/:messageId`

- Method: `DELETE`

- Description: Delete a message using its unique ID.

- Request Body:
  
  - `messageId`: Unique ID of the message to be deleted.

- Response Body: 
  
  - Status indicating successful deletion.

- Possible Status and Error Codes:
  
  - `400 Bad Request`: Provided Message ID is invalid.   
  - `404 Not Found`: Message for the provided ID was not found.
  - `204 No Content`: Successful deletion without a response body.
  - `500 Internal Server Error`: Any server-side issues.

Endpoint: `api/admin/staff`

- Method: `GET`

- Description: Retrieve details of staff members.

- Request Body: 
  
  - Empty

- Response Body: 
  
  - An array containing details of staff members.

- Possible Status and Error Codes:
  -  `200 OK`: Successfully retrieved staff details.
  -   `500 Internal Server Error`: Any server-side issues.

Endpoint: `api/documents/guests`

- Method: `POST`

- Description: Register a new guest customer.

- Request Body:
  
  - `Email`
  
  - `Contact Name`
  
  - `Company Name`
  
  - `Phone Number`
  
  - `Address`
  
  - `Region`
  
  - `City`
  
  - `Post Code`

- Response Body: 
  
  - Message indicating registration status and data of the registered guest.

- Possible Status and Error Codes:
  -  `201 Created`: Successfully registered the guest.
  -   `400 Bad Request`: Validation failed or provided data format is incorrect.
  -    `409 Conflict`: Email already exists in the system.
  -    500 Internal Server Error: Any server-side issues.

Endpoint: `/api/customers/me/orders`

- Method: `GET`

- Description: Retrieve paginated orders of the authenticated customer.

- Request Body:
  
  - `page`: (Optional) Current page number.
  - `pageSize`: (Optional) Number of records per page.

- Response Body: 
  
  - Array of orders, pagination details such as current page, previous page, next page, and total pages.

- Possible Status and Error Codes:
  
  - `200 OK`: Successfully retrieved the orders.
  - `400 Bad Request`: Validation failed for provided query parameters.
  - `404 Not Found`: Orders not found for the authenticated user.
  - `500 Internal Server Error`: Any server-side issues.

# **5. Security Measures**

Ensuring the CIA (confidentiality, integrity, and availability) of the software is of paramount importance. Given the nature of online platforms and the potential vulnerabilities they could expose, security has been integrated into every facet of the NZ Brush Ordering and Customization Software. Here's a breakdown of the security measures implemented:

**Authentication**

Brushware uses JSON Web Tokens (JWTs) as its authentication method. JWTs are employed to authenticate users once they have logged in. Upon a successful log in, a token is generated by the server and sent to the client.

Instead of local or session storage, which can be vulnerable to cross-site scripting (XSS) attacks, the tokens are securely stored in HTTP-only cookies, making them inaccessible to JavaScript running in the browser and thus protecting against potential XSS. 

With JWTs, server-side session management is minimized. Each token encapsulates the user's session information, and its validity is checked with each request. By utilizing JWTs, we ensure the authentication process is stateless, meaning it is not required for the server to remember the user between requests. This is particularly useful for having effective scalability.

**Authorization**

Once authenticated, JWTs are also used in authorizing users to access particular routes, services, or resources. The payload of a JWT can store user roles or permissions, enabling fine-grained access control.

**Encryption**

Bcrypt is an adaptive password hashing function that's built to be secure against both brute-force attacks and more advanced threats. When users create their passwords, bcrypt is used to hash these passwords before they're stored in the database. In addition to hashing, bcrypt automatically handles the generation of salt – random data that's added to the password before hashing. This salting mechanism ensures that even if two users have the same password, their password hashes will be distinct, adding an extra layer of security against rainbow table attacks. One significant advantage of bcrypt is its adaptability. As computers become more powerful, the cost factor (or "work factor") of bcrypt can be increased, ensuring it remains slow and thus resistant to brute-force attacks over time.

# 6. Extending and Modifying the Codebase

This guide provides a high-level overview of the to go about altering the project and offers direction for both adding new features and modifying existing ones. 

**System Architecture**

The first step to extending and modifying the codebase is making sure you have a strong understanding of the system architecture. Section 2 of this document can provide a more specific overview of the architecture.

The system is built around modular components. Each serves a distinct functionality and interacts with other components in a defined manner.

APIs are integrated into the system and play a significant role. Familiarizing oneself with these integrations can provide insights into potential data sources or external dependencies. 

**Adding New/Modifying existing Functionalities**

Begin with a clear understanding of what the new functionality intends to achieve and why it is necessary. Don’t forget to document the expected inputs, processes, and outputs.

Determine if the new feature can be integrated into an existing component or if there's a need for a new component altogether.

Understand if the new feature requires new data sources, storage considerations, or any modifications to the existing data schema.

To add a new API router, create a typescript file in the `routes` folder that you can find following this path: 
- /apps/backend/src/routes

Once the router is set up, make sure to import it to `index.ts` and mount it within the main router so it can be accessed.

To add a new page, create a new `.tsx` file within the `src` folder that can be found by following this path:
- /apps/frontend/src

The same process can be followed to modify existing features, but instead of creating a file, you just locate the correct file and make the necessary changes. Understanding what each file does should be simple to understand due to the directory structure and intuitive naming of all the assets.



