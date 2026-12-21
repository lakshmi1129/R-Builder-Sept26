SDLC- Software Development Lifecycle
------------------------------------------------

1. Structured way of building a software used to plan, develop, test , deploy and maintain a project.
2. Phases in SDLC   
    Requirements Analysis --> Planning --> System Design --> Development --> Testing -->Deployment --> maintainance. 
3. SDLC for Ai RBUILDER App
    - Requirement Analysis:
        - Functional requirements:  Create a new resume, Edit an existion resume, View a saved button, Download resume, view all saved resumes, Remove saved resume.
        - Non Functional Requirements : Responsive UI, REST API Integration, Easy Navigation.
    - Planning Phase
        - UI design- 2days, React setup- 1/2 day , CRUD API- 2 days, Ai Integration - 1 days, Resume data management - 2 days.
    - System Design:
        - React Pages: Home Page, Resume page, User info page, View page, All saved resume page.
        - React Components used : Header, Footer, User input, preview, edit preview..
        - Folder Structure: pages, components, services, API...
        - JSON Schema :
                {
                    "fullName": "Lakshmi Priya",
                    "location": "Kochi",
                    "job": "DevOps Engineer",
                }
                downloads:[
                    {
                        timestap:"", resumeImage:"", resumeId:"",jobRole:""
                    }
                ]
        - REST API DESIGN   
            - Methods            Endpoints                purpose
               POST              /resumes                  Save resume in JSON file
               PUT               /resumes/id               Edit existing resume in json file
               GET               /resumes/id               View a resume from json file
               GET               /resumes                  View all resume from json file
               DELETE            /resumes/id               Remove a resume from json file
               GET               /downloads                View all downloads resume
               DELETE            /downloads/id             Remove a resume from json file.
   - Development
      - FrontEnd : React
      - Database- JSON server
   - Deployment
      - Vercel/Netlify, Render


STEPS TO FOLLOW WHEN PROJECT CREATED>>>
------------------------------------------
1. Create project using the command npm create vite@latest name -- --template react
2. Open in VS code
3. If we want to open it automatically in the default browser in local host 5173 - package.json file --> scripts tag -->dev tag --> vite --open
4. Profile important links to html page
5. Clear the index.css file and add some universal styles, also clear app.css and unwanted codes in app.jsx
6. Create pages and components.
7. Routing using React-Router-DOM, 
8. Install Material UI and react icons for styling
9. Designing the pages and Components


Project Folder structure
------------------------------------------


src 
 - API Folder
    - AxiosInstance.js : used to create axios instance and add interceptors
    - AxiosService.js : used to make comman api call function
 - Service folder 
    - apiService.js file : used to define api call and return output to components.
