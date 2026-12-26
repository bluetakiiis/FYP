# LeafLine

### A Web-Based Plant Disease Detection System

**BSc (Hons) Computer Science | University of Wolverhampton**
**Module:** 6CS007 – Project and Professionalism
**Project status:** Frontend development completed; backend and ML integration in progress

LeafLine is an individual final-year project exploring a confidence-aware web application that provides an initial indication of possible plant disease from a leaf photograph. It is intended to support home gardeners and small-scale growers, not replace professional agricultural diagnosis.

## Project overview

A user will be able to upload or capture a leaf image and receive a prediction from a machine-learning model trained as part of this project. The model is intended to run locally in the browser, with a confidence indication so that uncertain predictions are not presented as definitive.

For low-confidence predictions, the application is planned to offer an optional second opinion through the Gemini API. It will also provide optional historical weather information as supporting context and allow signed-in users to review and manage their diagnosis history.

The project investigates whether combining local image inference, explicit uncertainty communication, selective AI assistance and contextual weather information can make image-based predictions more useful and reliable.

## Planned features

- User registration, login and profile management
- Leaf image upload or camera capture, with input validation
- Locally running plant-disease classification model
- Prediction results with confidence scores and uncertainty messaging
- Optional Gemini second opinion for low-confidence predictions
- Optional historical weather context
- Personal diagnosis history, including viewing and deleting records
- Offline local diagnosis after the model has been downloaded
- Short video tutorial explaining image submission and results

The system will focus on a selected set of crops and disease classes supported by the chosen dataset. It will provide an initial indication only. It will not claim laboratory-level pathogen identification or provide pesticide doses.

## Development status

The frontend interface has been developed across the main application pages and reusable components. This includes:

- Landing page and navigation
- User account and authentication interfaces
- Profile and account settings interfaces
- Image upload and camera capture interface
- Diagnosis processing and results interfaces
- Diagnosis history and record management interface
- Tutorial page and supporting UI components

Backend integration, database persistence, authentication services and machine-learning functionality are being developed separately. The frontend interfaces may be refined as these components are integrated and tested.

## Planned technology stack

| Area                    | Planned technologies              |
| ----------------------- | --------------------------------- |
| Frontend                | Next.js, TypeScript, Tailwind CSS |
| Backend/API             | Node.js, Express                  |
| Database                | PostgreSQL                        |
| Model development       | Python, TensorFlow, Keras         |
| Browser inference       | TensorFlow.js                     |
| Optional second opinion | Gemini API                        |
| Historical weather      | Open-Meteo Historical Weather API |
| Version control         | Git and GitHub                    |

These are the technologies proposed in the project plan. The final implementation may be refined during development and evaluation.

## Research and evaluation

The project will evaluate the model using a held-out test set and measures including accuracy, per-class precision and recall, macro F1-score and a confusion matrix. Browser inference time and model size will also be recorded.

Testing will cover uncertain and unsupported images, invalid uploads, offline use, Gemini failures, weather-service failures and access control for diagnosis history. Local-only and hybrid workflows will be compared. Results and limitations will be documented rather than assuming that the proposed targets will be achieved.

## Data and responsible use

The initial model work is planned to use public or appropriately licensed plant-image datasets. Dataset sources, licences and class selection will be recorded.

Raw leaf photographs will not be stored by default. Location use for weather context will be optional. AI-generated text and model predictions will be presented as indicative information, not definitive agricultural advice.

Any usability testing involving people will take place only after the required ethics review and approval.

## Project structure

The repository is organised into three main areas:

```text
LeafLine/
│
├── frontend/
│   ├── public/
│   └── src/
│       ├── app/                 # Application routes and layouts
│       ├── components/
│       │   ├── account/         # Account and authentication
│       │   ├── diagnosis/       # Diagnosis workflow and service
│       │   ├── history/          # History and storage
│       │   ├── home/             # Homepage sections
│       │   ├── navigation/       # Navbar and footer
│       │   ├── tutorial/         # Tutorial components
│       │   └── ui/               # Reusable UI components
│       └── context/              # Shared React contexts
│
├── backend/
│   └── src/
│       ├── routes/
│       ├── types/
│       └── server.ts
│
├── machine-learning/
│   ├── datasets/
│   ├── preprocessing/
│   ├── training/
│   ├── evaluation/
│   ├── models/
│   └── requirements.txt
│
└── README.md
```

The frontend contains the Next.js application, including App Router entry points, feature-specific components, reusable UI components and shared React contexts.

The backend contains the Express API, including server configuration, route definitions and API types. Additional services can be introduced as the application develops.

The machine-learning directory contains the Python environment and the planned workflow for dataset preparation, preprocessing, model training, evaluation and saved models.

## Frontend design tokens

Shared styles and light and dark theme values are defined in:

`frontend/src/app/globals.css`

Reusable UI components are maintained in:

`frontend/src/components/ui/`

Feature-specific components and supporting logic are organised within their respective component directories.

## Run locally

Use a separate terminal for each application.

### Frontend

```powershell
cd frontend
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Backend

The example local environment file can be copied before starting the API:

```powershell
cd backend
Copy-Item .env.example .env
npm install
npm run dev
```

The health endpoint is available at:

[http://localhost:4000/api/health](http://localhost:4000/api/health)

### Machine learning

From the repository root, activate the virtual environment in PowerShell:

```powershell
.\machine-learning\.venv\Scripts\Activate.ps1
```

Python dependencies are listed in `machine-learning/requirements.txt`. Install them when beginning model development:

```powershell
pip install -r machine-learning/requirements.txt
```

TensorFlow and other machine-learning dependencies are managed separately from the frontend and backend environments.

## Academic context

This project is being undertaken individually for **6CS007 – Project and Professionalism**, as part of the **BSc (Hons) Computer Science** programme associated with the University of Wolverhampton.

The project is currently in development. Features and technologies described as planned are subject to refinement during implementation, testing and evaluation.

---

_This README will be updated as the project develops._
