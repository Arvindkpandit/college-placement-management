<div align="center">

# 🎓 Student Placement Management System

**A Salesforce application for managing campus recruitment, automating eligibility checks and visualizing placement performance.**

### Designed and Developed by [Arvind Pandit](https://github.com/Arvindkpandit)

[![Salesforce](https://img.shields.io/badge/Salesforce-Platform-00A1E0?style=for-the-badge&logo=salesforce&logoColor=white)](https://www.salesforce.com/)
![Apex](https://img.shields.io/badge/Apex-Backend-032D60?style=for-the-badge)
![LWC](https://img.shields.io/badge/LWC-Frontend-0176D3?style=for-the-badge)
![Experience Cloud](https://img.shields.io/badge/Experience_Cloud-Published-0176D3?style=for-the-badge)

[![Live Demo](https://img.shields.io/badge/Live_Demo-Launch_Application-16A34A?style=for-the-badge)](https://playful-panda-p4ao2x-dev-ed.trailblaze.my.site.com/placement)
[![GitHub](https://img.shields.io/badge/GitHub-Source_Code-181717?style=for-the-badge&logo=github)](https://github.com/Arvindkpandit/college-placement-management)
![Tests](https://img.shields.io/badge/Controller_Tests-8%2F8_Passed-16A34A?style=for-the-badge)

**No Salesforce login required for the public demo.**

</div>

---

## Contents

- [Project Overview](#project-overview)
- [Live Demo](#live-demo)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [System Architecture](#system-architecture)
- [Data Model](#data-model)
- [Business Automation](#business-automation)
- [Dashboards and Analytics](#dashboards-and-analytics)
- [Security](#security)
- [Project Structure](#project-structure)
- [Installation and Deployment](#installation-and-deployment)
- [Testing and Results](#testing-and-results)
- [Troubleshooting](#troubleshooting)
- [Limitations and Future Enhancements](#limitations-and-future-enhancements)
- [Author](#author)

## Project Overview

The Student Placement Management System centralizes student profiles, job opportunities, job applications, eligibility evaluation and interview outcomes on the Salesforce Platform. It replaces repetitive manual eligibility checks with Apex automation and provides an interactive Lightning Web Component dashboard for monitoring placement activity.

The project demonstrates Salesforce administration, backend development, frontend development, declarative automation, access control, analytics and public deployment through Experience Cloud.

| Project at a glance | Details |
|---|---|
| Developer | Arvind Pandit |
| Platform | Salesforce |
| Application type | Campus recruitment management |
| Backend | Apex, SOQL, Triggers, Salesforce Flow |
| Frontend | Lightning Web Components, HTML, CSS, JavaScript |
| Public hosting | Salesforce Experience Cloud (LWR) |
| Controller test result | 8 passed, 0 failed |
| Public demo | Published; guest access tested by developer |

## Live Demo

### [Launch the Student Placement Dashboard](https://playful-panda-p4ao2x-dev-ed.trailblaze.my.site.com/placement)

1. Open the link in a browser. No Salesforce account is required.
2. Select a fictional student from the dropdown.
3. Explore application statistics, eligibility and placement analytics.
4. Search or filter applications and try the CSV export, refresh and reset controls.

The public demo is a separate, read-only implementation using fictional data. It does not query or modify the internal Salesforce student database.

| Demo student | CGPA | Applications | Eligible | Selected | Rejected |
|---|---:|---:|---:|---:|---:|
| Rahul Sharma | 8.75 | 3 | 2 | 1 | 1 |
| Priya Verma | 9.20 | 3 | 3 | 2 | 0 |
| Aman Gupta | 7.40 | 2 | 1 | 0 | 1 |

## Key Features

| Module | Capabilities |
|---|---|
| Student management | Student profiles, enrollment, branch, CGPA and graduation year |
| Job opportunities | Job details and minimum CGPA requirements |
| Applications | Student-to-job mapping, eligibility, interview and application status tracking |
| Eligibility automation | Bulk-oriented Apex trigger and service logic |
| Interview automation | Salesforce Flow updates application status from interview outcomes |
| Internal dashboard | Student selection, statistics, analytics, search, filters, sorting, pagination, CSV export and record navigation |
| Public demo | Fictional data, statistics, analytics, search, filters, pagination, CSV export, refresh and reset |
| Reporting | Application status, student performance and eligibility analysis |
| Security | Sharing settings, permission sets and isolated guest access |
| Data quality | CGPA and date validation rules |

## Technology Stack

| Layer | Technologies |
|---|---|
| CRM and data | Salesforce Platform, Custom Objects, SOQL |
| Backend | Apex, Apex Triggers, Handler and Service classes |
| Frontend | LWC, HTML5, CSS3, JavaScript, Lightning base components |
| Automation | Salesforce Flow, Validation Rules |
| Analytics | Salesforce Reports and Dashboards |
| Security | OWD, Permission Sets, Apex sharing, Guest User Profile |
| Deployment | Experience Cloud, Experience Builder, Salesforce CLI |
| Development | VS Code, Salesforce Extensions, Git, GitHub |
| Testing | Apex Test Classes, manual functional testing |

## System Architecture

```mermaid
flowchart TD
    U[Authenticated placement user] --> L[placementDashboard LWC]
    L --> C[PlacementDashboardController]
    C --> D[(Salesforce custom objects)]
    U --> D
    D --> T[JobApplicationTrigger]
    T --> H[JobApplicationTriggerHandler]
    H --> E[EligibilityService]
    E --> D
    D --> F[Interview result Flow]
    F --> D
    D --> R[Reports and Dashboards]
    G[Public visitor] --> P[Experience Cloud LWR site]
    P --> M[placementDemoDashboard LWC]
    M --> A[PlacementDemoController]
    A --> S[Fictional sample data only]
```

The authenticated application and public demo have separate Apex controllers. The public controller contains no SOQL queries or DML operations.

## Data Model

```mermaid
erDiagram
    STUDENT ||--o{ JOB_APPLICATION : submits
    JOB_OPPORTUNITY ||--o{ JOB_APPLICATION : receives
```

| Custom object | Important fields |
|---|---|
| `Student__c` | Name, `Enrollment_Number__c`, `Email__c`, `CGPA__c`, `Branch__c`, `Graduation_Year__c` |
| `Job_Opportunity__c` | Name, `Required_CGPA__c` |
| `Job_Application__c` | `Student__c`, `Job_Opportunity__c`, `Application_Status__c`, `Eligibility_Status__c`, `Interview_Result__c`, `Interview_Date__c`, `Application_Date__c` |

Job Application is the central object connecting students with job opportunities. Each student and opportunity can be associated with multiple applications.

## Business Automation

### Apex eligibility evaluation

When a new job application is inserted, `JobApplicationTrigger` invokes `JobApplicationTriggerHandler`, which delegates eligibility checking to `EligibilityService`.

```mermaid
flowchart TD
    A[New job application] --> B[Before insert trigger]
    B --> C[Trigger handler]
    C --> D[Collect student and job IDs]
    D --> E[Query related records using sets and maps]
    E --> F{Student CGPA meets required CGPA?}
    F -->|Yes| G[Eligible]
    F -->|No| H[Not Eligible]
```

The service queries related records outside application-processing loops, demonstrating bulkification and separation of responsibilities.

### Salesforce Flow

The **Update Application Status Based on Interview Result** flow synchronizes application status with the interview outcome. For example, a Selected interview result updates the application status to Selected.

### Validation rules

| Rule | Purpose |
|---|---|
| `Valid_CGPA` | Restricts CGPA to the range 0–10 |
| `Application_Date_Cannot_Be_Future` | Prevents future application dates |
| Interview date validation | Requires an interview date when the configured interview-result condition is met |

## Dashboards and Analytics

The internal LWC dashboard retrieves student information and applications using cacheable Apex methods. It calculates and displays total, eligible, selected and rejected application counts, as well as percentage-based analytics.

The public LWC uses a dedicated controller with three fictional students and eight sample applications. It offers an interactive demonstration without access to actual student records.

### Salesforce reports

| Report | Visualization |
|---|---|
| Job Applications by Status | Donut chart |
| Student Application Performance | Bar chart |
| Application Eligibility Analysis | Donut chart |

These reports support the **Student Placement Analytics** dashboard in the internal Salesforce application.

## Security

### Internal application

| Object | Internal organization-wide default |
|---|---|
| Student | Private |
| Job Opportunity | Public Read Only |
| Job Application | Private |

The `Placement Management User` permission set is configured to grant read access to students and job opportunities, and read/create/edit access to job applications. Effective permissions also depend on the user's profile and other permission assignments.

`PlacementDashboardController` uses `with sharing` for record-level sharing enforcement. Sharing alone does not enforce object or field-level permissions; these must be reviewed separately before production use.

### Public Experience Cloud site

- Guest users receive access to `PlacementDemoController` only for this demo's Apex functionality.
- Do not grant guest access to the internal controller or placement custom objects.
- No real record IDs, SOQL queries or DML operations are required by the public demo controller.
- Public data is fictional and read-only.
- Keep guest sharing rules and unnecessary permissions disabled.

## Project Structure

Key source files and expected Salesforce DX directories are shown below. The exact metadata available in a clone depends on what has been retrieved and committed from the org.

```text
college-placement-management/
├── force-app/main/default/
│   ├── classes/
│   │   ├── PlacementDashboardController.cls
│   │   ├── PlacementDashboardControllerTest.cls
│   │   ├── PlacementDemoController.cls
│   │   ├── JobApplicationTriggerHandler.cls
│   │   └── EligibilityService.cls
│   ├── triggers/
│   │   └── JobApplicationTrigger.trigger
│   ├── lwc/
│   │   ├── placementDashboard/
│   │   └── placementDemoDashboard/
│   │       ├── placementDemoDashboard.html
│   │       ├── placementDemoDashboard.js
│   │       ├── placementDemoDashboard.css
│   │       ├── placementDemoDashboard.js-meta.xml
│   │       └── __tests__/
│   ├── objects/
│   ├── flows/
│   ├── permissionsets/
│   ├── reports/
│   └── dashboards/
├── sfdx-project.json
└── README.md
```

## Installation and Deployment

### Prerequisites

- Salesforce Developer Edition or another suitable development org
- [Salesforce CLI](https://developer.salesforce.com/tools/salesforcecli)
- [Visual Studio Code](https://code.visualstudio.com/) with Salesforce Extensions
- Git
- Experience Cloud enabled for public site deployment

### 1. Clone the repository

```bash
git clone https://github.com/Arvindkpandit/college-placement-management.git
cd college-placement-management
```

### 2. Authenticate Salesforce

```bash
sf org login web --alias placement-org --set-default
sf org list
```

### 3. Deploy available metadata

```bash
sf project deploy start --source-dir force-app/main/default --target-org placement-org
```

If required metadata is missing, retrieve it from the source org or recreate the relevant objects, fields, flows, permissions, app and reports before deploying dependent components. A fresh-org deployment has not been independently verified.

### 4. Assign permissions

```bash
sf org assign permset --name Placement_Management_User --target-org placement-org
```

Verify the permission set API name in Setup before running this command. Review the object's permissions and field access for the intended user.

### 5. Run controller tests

```bash
sf apex run test --tests PlacementDashboardControllerTest --target-org placement-org --result-format human --wait 10
```

### 6. Verify the internal application

Open the Student Placement Management Lightning app. Create a fictional student with CGPA 8.75, a job with required CGPA 7.50, and a related application. Confirm that eligibility becomes Eligible. Enter an interview date and a Selected interview result, then verify the application status and dashboard counts.

### 7. Configure the public Experience Cloud site

The public demo source code is included in the repository. Site-specific Experience Cloud metadata and settings may require separate retrieval or manual configuration.

1. Enable Digital Experiences in Salesforce Setup.
2. Create a **Build Your Own (LWR)** site named Student Placement Management.
3. Deploy `PlacementDemoController` and `placementDemoDashboard` if not already deployed.
4. In Experience Builder, add **Placement Demo Dashboard** to the Home page. Do not add the internal dashboard to the public page.
5. Enable public access and grant the guest profile Apex access to `PlacementDemoController` only for the demo. Do not grant access to the placement objects or internal controller.
6. Review guest permissions, publish and activate the site if necessary.
7. Open the generated URL in an incognito window and verify the fictional data and public controls.

Never commit authentication tokens, credentials, private student records or local Salesforce authentication files.

## Testing and Results

| Test area | Recorded result |
|---|---|
| `PlacementDashboardControllerTest` | 8 passed, 0 failed (100% test pass rate) |
| Eligibility automation | Manually verified |
| Interview status automation | Manually verified |
| Validation rules | Manually verified |
| Internal dashboard | Manually verified |
| Public Experience Cloud publishing | Successful |
| Public guest access | Confirmed working by developer |

The eight-test result refers to the internal Apex controller test class, not total project coverage. Separate automated coverage of the public controller, trigger and service is not established here. Individual public controls and mobile compatibility have not been independently verified.

## Troubleshooting

| Issue | Resolution |
|---|---|
| Expired Salesforce CLI token | Run `sf org login web --alias placement-org --set-default` again |
| LWC missing from Experience Builder | Verify `isExposed` and `lightningCommunity__Page` in its metadata, redeploy and refresh Builder |
| Public dropdown fails to load | Check guest Apex access to `PlacementDemoController`; do not grant internal object access |
| CSP warning for unknown script | Test with browser extensions disabled; do not trust unknown script hosts |
| Site publishing popup remains open | Dismiss the confirmation, check publishing email and All Sites status |
| Git LF/CRLF warning | Windows line-ending conversion warning; check the actual commit/push result |

## Limitations and Future Enhancements

Current limitations:

- The public demo intentionally uses hardcoded fictional data, not the live student database.
- The current demo dataset is smaller than the page size, so multiple-page pagination is not demonstrated.
- Full automated test coverage and clean-org deployment are not established.

Potential enhancements include additional demo records, dedicated trigger and demo-controller tests, stronger CRUD/FLS enforcement, server-side pagination, student self-service with authenticated access, notifications and automated CI/CD.

## Author

<div align="center">

### Arvind Pandit

**Project Developer | Salesforce Platform Developer | Java & Apex**

Designed and developed the Salesforce application, including its data model, Apex automation, Lightning Web Components, reporting, security configuration and Experience Cloud public demo.

[![GitHub Profile](https://img.shields.io/badge/GitHub-Arvindkpandit-181717?style=for-the-badge&logo=github)](https://github.com/Arvindkpandit)
[![Project Demo](https://img.shields.io/badge/Portfolio-Live_Project-0176D3?style=for-the-badge)](https://playful-panda-p4ao2x-dev-ed.trailblaze.my.site.com/placement)

If you find this project useful, consider starring the repository.

**Developed by Arvind Pandit**

</div>

## License

No open-source license is asserted in this README. Refer to the repository's LICENSE file if one is provided.
