# CS 465 - Full Stack Development

## Architecture

Throughout this project, I worked with different types of frontend development. Express HTML and Handlebars were used to create the customer-facing website, where pages were rendered on the server. JavaScript was used to handle application logic and dynamic functionality. Angular was used to create a single-page application (SPA) for the administrative side, allowing administrators to manage trips without having to reload the entire page.

MongoDB was used for the backend because it provides a flexible way to store data in documents instead of traditional relational tables. It also works well with JavaScript and the other technologies used in the project.

## Functionality

JavaScript is a programming language, while JSON is a format used to store and exchange data. JSON connects the frontend and backend by allowing information, such as trip details, to be transferred through API requests.

One example of refactoring was converting the static travel page into a dynamic page that displayed trip information. Another example was creating reusable Angular components, such as the trip cards. Reusable UI components reduce repeated code, make updates easier, and help maintain consistency throughout the application.

## Testing

Testing a full stack application involves making sure the frontend, backend, and database communicate correctly. I used Postman to test API endpoints and verify that HTTP methods such as GET, POST, and PUT worked properly. GET retrieves information, POST creates new information, and PUT updates existing information. Endpoints are specific API locations where these requests are sent.

Adding security made testing more complicated because certain requests required authentication. I tested protected endpoints with missing or invalid authentication tokens to verify that unauthorized users could not modify trip information. This helped me understand the importance of securing the backend instead of relying only on the frontend login page.

## Reflection

This course helped me develop a better understanding of how full stack applications are designed and built. Before this course, I had some experience with programming, but working with the MEAN stack helped me understand how different technologies can work together within one application.

I gained experience with Angular, Express, Node.js, MongoDB, REST APIs, authentication, and API testing. I also became more comfortable using Git and GitHub to manage different stages of development. These skills will help me become a more marketable candidate as I pursue a career in software development. Completing an entire full stack application also gives me a project that I can include in my professional portfolio.
