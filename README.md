# CareSummary: PM Intern Assignment (Cimba.ai)

**Live Demo:** [https://cimba-care-summary.vercel.app/](https://cimba-care-summary.vercel.app/)

## Overview
CareSummary is a prototype built for the Cimba.ai Product Management Intern assignment (focusing on Situation 4: Medical Records for Aging Parents). 

The application is designed to solve the problem of fragmented medical histories for long-distance caregivers by using load-bearing AI to extract and structure data from messy, handwritten medical reports.

## Features Demonstrated
*   **Patient Dashboard:** A clean UI summarizing the patient's vitals and active medications.
*   **Human-in-the-Loop Verification:** A critical demonstration of how the app handles AI failure modes. The verification screen shows how users can cross-reference the AI's "low confidence" data extraction (e.g., misread dosages) directly against the original cropped image of the doctor's prescription.

## Tech Stack
*   Next.js 14 (App Router)
*   React
*   Tailwind CSS
*   Lucide React (Icons)

## Running Locally
First, install the dependencies:
```bash
npm install
```

Then, run the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.
