Architecture
In this project I used two frontend styles. The Express side renders simple server driven pages with HTML and route based navigation. The Angular SPA is client driven and updates views without full page reloads using components routes and services. The backend used MongoDB because trip data is document based and flexible, which fits changing fields and nested content better than a rigid relational schema.

Functionality
JSON is a text data format while JavaScript is a programming language. JSON connects frontend and backend because the API sends and receives trip and auth data in JSON for both Angular and Express layers. I refactored logic into reusable services and components such as TripDataService, AuthenticationService, TripCard, and Navbar, which reduced duplicate code and made updates faster and safer.

Testing
I tested API methods by endpoint and intent. GET /api/trips verified retrieval and rendering, POST and PUT verified create and update flows, and auth routes verified token return and credential checks. Security added complexity because protected endpoints require valid bearer tokens, so testing had to include authorized and unauthorized cases to confirm 200 versus 401 behavior.

Reflection
This course helped me connect frontend, backend, database, and auth into one working full stack system. I strengthened skills in Angular component design, Express API development, MongoDB integration, JWT based authentication, debugging, and endpoint testing. These are practical skills employers look for in full stack and software engineering roles.
