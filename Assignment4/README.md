# CareerCompass — Assignment 4

CareerCompass is a career guidance website for students. It continues the group's earlier website work and adds AI generated career recommendations, career comparison, an Explore Careers advisor, MongoDB persistence, and learning roadmaps.

## Features

- **Career assessment:** Students submit their answers and receive three personalized career recommendations.
- **Saved results and roadmaps:** Assessment answers and recommendations are stored in MongoDB Atlas. The result and roadmap pages load the saved recommendation by its assessment ID.
- **Career comparison:** Students can compare two to four careers. Gemini returns information about responsibilities, skills, education, tools, entry roles, growth, and suitable interests. The comparison is saved in MongoDB.
- **Explore Careers:** Students can browse career cards, sort them by name, and request three AI career suggestions based on their interests.
- **Shared navigation and footer:** Common site navigation and footer content are rendered across pages.

## AI and API integrations

The server uses Express, the Vercel AI SDK, and Google Gemini. API keys stay on the server in environment variables; browser scripts call the Express endpoints.

| Feature | Endpoint | Purpose |
| --- | --- | --- |
| Assessment | `POST /api/assessment` | Validate submitted answers, request three recommendations, save them, and return the saved ID and results. |
| Results | `GET /api/results/:assessmentId` | Load a saved assessment result for the results and roadmap pages. |
| Compare careers | `POST /api/compare` | Generate a comparison for two to four submitted careers and save the result. |
| Explore advisor | `POST /api/explore-advisor` | Suggest three careers from the student's described interests. |

The assessment and compare API request/response details and recorded prompts are in [API-Related-docs/Assessment-API.md](API-Related-docs/Assessment-API.md). The Explore advisor prompt is defined in `routes/exploreAdvisor.js`.

## Technology

- HTML, CSS, and browser JavaScript
- Node.js and Express
- Google Gemini through `ai` and `@ai-sdk/google`
- MongoDB Atlas through Mongoose

## Run locally

1. Install dependencies with `npm install`.
2. Create a `.env` file in the project root with the required values:

   ```env
   MONGO_URI=your_mongodb_connection_string
   GOOGLE_GENERATIVE_AI_API_KEY=your_google_ai_api_key
   ```

3. Start the app with `npm run dev`.
4. Open `http://localhost:3000`.

Do not commit or share `.env`. MongoDB Atlas network access must allow the machine or deployment to connect.

## Project structure

```text
Assignment3/
├── API-Related-docs/
│   └── Assessment-API.md
├── public/
│   ├── assets/
│   ├── pages/
│   │   ├── assessment.html / .css / .js
│   │   ├── careerresult.html / .css / .js
│   │   ├── comparecareer.html / .css / .js
│   │   ├── explorecareer.html / .css / .js
│   │   └── roadmap.html / .css / .js
│   ├── index.html / index.css / index.js
│   └── formValidation/
├── routes/
│   ├── assessment.js
│   ├── compare.js
│   ├── exploreAdvisor.js
│   └── results.js
├── server.js
├── package.json
└── README.md
```

## Deployment and source links

Add the group's actual GitHub repository URL and deployed Vercel URL here before submission. The previous README contained placeholder URLs, so they have been removed rather than presented as real links.

- GitHub repository: https://github.com/AmnaAbaidUllah-cmd/WAD-324



https://github.com/BENAZIR16CS/WAD-CS324



- Live website: _add the actual Vercel URL_

## Contributions

Keep the existing contribution descriptions below, and make sure each member's section accurately describes their work and that all names and roll numbers are correct before submission.
### Ruqia Rasooli 
Ruqia worked on Part 1, Points 1 and 2. For Dynamic Content Rendering, she helped replace repeated hardcoded content with content generated from JavaScript data. The career information is kept as structured data, and JavaScript creates the required page elements and places the content into the existing layout. This makes the content easier to manage because the information and the way it appears on the page are handled separately. For the Reusable Dynamic Navbar and Footer point, she worked on building shared navigation and footer content through JavaScript so it could be added across the website’s pages instead of being copied into every HTML file. She also made the mobile menu interactive: when the hamburger button is clicked, an event listener changes a CSS class to show or hide the navigation links. This helped keep the website’s layout consistent across pages and made the navigation usable on smaller screens. She also did restructuring of folders properly which was requirement of part 4 point 1.
### Ruqia Rasooli — Career Workshop Registration Form
For Part 3, Ruqia made a Career Workshop Registration form. It asks for the visitor’s full name, email address, age, phone number, workshop topic, attendance mode, and preferred workshop date. The form checks that the name is not blank and uses a regular expression to allow only letters and spaces. It checks the email format with a second regular expression. For the phone number, its regular expression accepts a Pakistani number written either as 11 digits beginning with `03` or in the `+923` format. The age must be at least 16, and the selected workshop date cannot be in the past. The visitor must also choose a workshop topic and select either online or on-campus attendance. When the form is submitted, JavaScript prevents the normal submission and displays an error message beside each field that needs correction. If all the entered information passes validation, it shows a registration-success alert. Ruqia also added focus and blur behavior to the name field, and change listeners for the workshop topic and attendance options so their messages clear when the visitor makes a selection.

### Amna Abaid Ullah 
Amna completed Part 1, Point 3: Image Lazy Loading. She set up images to keep their file paths in data-src until they are close to the visible part of the page. JavaScript checks the image’s position when the page loads and when the user scrolls or resizes the window. Once an image enters the viewport, its data-src value is assigned to src, which allows the browser to load it. This avoids loading every image immediately, especially images farther down the page. 
Amna also prepared the project documentation for Part 4, Point 2 by setting up the README.md and describing the project and member contributions. 
### Amna Abaid Ullah — Sign-up Form
Amna’s individual form is a CareerCompass sign-up form. It has five required main fields: full name, email address, phone number, password, and current education level. It also asks the user to choose a preferred study location using radio buttons; the interests checkboxes are optional. The name validation uses a regular expression to allow letters and spaces only. The email validation checks for a correctly arranged email address, and the phone validation uses a regular expression to require exactly 11 digits beginning with `03`. The password must not be blank and must have at least eight characters. The education dropdown and study-location radio group must also have a selection. While the user types or changes a selection, the form shows a message beside an invalid field and marks it visually. When the user submits, JavaScript prevents the normal submission, checks the fields, and shows one alert if there are errors. The form also uses focus and blur listeners to change the appearance of text fields.


### Benazir
Benazir implemented Part 2, Points 1 and 2 on the Explore Careers page. For Data Filtering, she connected the category buttons to the career data. When a visitor selects a category, JavaScript uses .filter() to find careers that belong to it, then updates the displayed cards. If no careers match the chosen category, the page shows a message instead of leaving the results area confusingly blank. For Data Sorting, she added a dropdown that lets visitors arrange careers alphabetically from A to Z or from Z to A. JavaScript uses .sort() with a comparison function to order the career names before displaying the cards. Together, these controls make it easier for visitors to browse the career list and find information in a useful order. 
### Benazir — Feedback Form

Benazir’s individual form collects feedback about CareerCompass. Its fields are role, name, email, rating, comments, and a Yes/No answer about whether the website was easy to use. The role dropdown and usability radio group must have a selection. The name regular expression accepts letters and spaces and requires at least three characters. The email regular expression checks the basic email format. The rating must be a number from 1 to 5, and the comment must contain at least 15 characters. When the user submits, JavaScript prevents the page’s normal form submission, validates each field, and shows an alert for either successful feedback or fields that need correction. The form also validates text fields when they lose focus and checks the dropdown and radio selection when they change. Error messages and CSS classes show which fields need attention.
For Part 4, Point 3, she also pushed the Assignment 3 folder to her own WAD GitHub repository and deployed her own website on Vercel, then added her links to the README table.





# Bonus Tasks

## Bonus 1: GitHub Open-Source Collaboration

* **Group Leader:** Name (Roll No.) — Repo URL
* **Contributors & PR Summary:** Explain who contributed what and on whose repository.

## Bonus 2: Persistent Navbar

* Explain how `localStorage` was used to persist navbar state.

## Bonus 3: Individual Bonus Implementations

* List and briefly explain any individual bonus files added in `bonuses/`.
