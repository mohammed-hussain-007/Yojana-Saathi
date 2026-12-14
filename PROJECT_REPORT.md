# PROJECT REPORT
# ON
# YOJANA SAATHI: NATIONAL CITIZEN WELFARE & ELIGIBILITY PLATFORM

---

**Academic Year:** 2025–2026  
**Project Domain:** Web Engineering, Cloud Computing & e-Governance  
**Technologies Used:** Next.js 16, React 19, Tailwind CSS, Google Cloud Firestore, Firebase Authentication  

---

## TABLE OF CONTENTS (INDEX)

| Section No. | Topic / Chapter Title | Page Reference |
| :--- | :--- | :--- |
| **1.** | **Introduction** | **5** |
| **2.** | **Preliminary Investigation** | **6** |
| | 2.1 Problems with Existing System | 6 |
| | 2.2 Proposed System | 6 |
| | 2.3 Feasibility Study | 7 |
| | 2.4 Technology Stack | 8 |
| | 2.5 Stack Holder (Stakeholders) | 9 |
| **3.** | **Description of Modules** | **10** |
| **4.** | **Gantt Chart** | **13** |
| **5.** | **Diagrams** | **14** |
| | 5.1 Entity Relationship Diagram (ERD) | 14 |
| | 5.2 Class Diagram | 15 |
| | 5.3 Use Case Diagram | 16 |
| | 5.4 Activity Diagrams | 17 |
| | 5.5 Sequence Diagrams | 24 |
| | 5.6 Deployment Diagram | 31 |
| **6.** | **Screenshots & User Interface Specifications** | **32** |
| **7.** | **Codes (Core Implementation Modules)** | **51** |
| **8.** | **Table Structure (Database Schema)** | **123** |
| **9.** | **Testing & Quality Assurance** | **126** |
| **10.** | **Future Enhancements** | **127** |
| **11.** | **Bibliography & References** | **128** |

---

# 1. INTRODUCTION

The socio-economic landscape of modern India is characterized by a vibrant democracy comprising over 1.4 billion citizens spanning 28 states and 8 union territories. To address socio-economic disparities, foster inclusive growth, and support vulnerable sections of society, both the Union Government of India and various State Governments have formulated and launched thousands of welfare schemes, financial subsidies, healthcare grants, educational scholarships, and livelihood directives. 

These programs encompass initiatives such as the **Pradhan Mantri Kisan Samman Nidhi (PM-KISAN)** for agrarian support, **Ayushman Bharat (PM-JAY)** for universal health coverage, **Pradhan Mantri Awas Yojana (PMAY)** for rural and urban housing, **National Social Assistance Programme (NSAP)** for elderly and destitute citizens, and thousands of targeted state-level scholarship and women empowerment directives.

Despite the allocation of hundreds of thousands of crores of rupees toward these public welfare funds annually, a stark disparity persists between policy intention and grassroots realization. The underlying impediment is not an absence of schemes, but rather an acute **information asymmetry, discovery deficit, and bureaucratic friction**. 

A typical underprivileged citizen—be it a marginal farmer in Vidarbha, an artisanal weaver in Varanasi, a widowed mother in rural Bihar, or a first-generation college aspirant in Tamil Nadu—faces immense hurdles in answering three fundamental questions:
1. *Which welfare programs am I legally and administratively eligible for?*
2. *What exact documentation is mandatory to validate my claim?*
3. *Where and how can I apply without falling prey to unauthorized middlemen or navigating byzantine departmental portals?*

**Yojana Saathi** is conceptualized and built as a centralized, citizen-centric, automated **National Citizen Welfare & Eligibility Platform**. By synthesizing modern web architecture with an algorithmic multi-attribute rule evaluation engine, Yojana Saathi allows citizens to establish a standardized, unified socio-demographic profile (encompassing age, gender, geographic location, annual household income, caste/category, educational attainment, occupation, marital status, and disability attributes). 

Once defined, the platform's high-performance algorithmic matcher dynamically compares the citizen’s profile against hundreds of official state and central welfare directives in milliseconds. It provides an instantaneous breakdown of eligible schemes, reasons for eligibility or disqualification, step-by-step application workflows, and a digital channel to submit and track government applications under the supervision of authorized welfare officers.

### Objectives of the Project
- **Democratize Welfare Discovery:** Eradicate information barriers by providing a unified, free, and accessible single-window portal for discovering Central and State Government schemes.
- **Automated Algorithmic Matching:** Replace manual policy interpretation with a deterministic, multi-criteria algorithmic evaluation engine that provides 100% transparent matching results.
- **Transparency in Application Lifecycle:** Enable citizens to submit digital applications and track their status in real-time across four distinct administrative stages (*Pending*, *Under Review*, *Approved*, and *Rejected*).
- **Administrative Governance & Auditability:** Equip welfare officers and administrators with a dedicated management portal to catalog schemes, fine-tune dynamic eligibility criteria, and review applicant dossiers with mandatory audit remarks for rejections.
- **Eradication of Exploitative Middlemen:** Direct citizen-to-government interaction that eliminates predatory agents and illicit commission-taking at grassroots levels.

---

# 2. PRELIMINARY INVESTIGATION

The preliminary investigation phase represents the foundational baseline of the software development lifecycle (SDLC). During this stage, comprehensive field research, review of existing government portals, stakeholder interviews, and technical feasibility analyses were conducted to establish the operational boundaries and core imperatives of the proposed platform.

```
+-----------------------------------------------------------------------------------+
|                            PRELIMINARY INVESTIGATION                              |
+-----------------------------------------------------------------------------------+
|  [Problems With Existing]  -->  [Proposed System]  -->  [Feasibility Analysis]   |
|  - Scattered Portals           - Unified Discovery      - Technical Feasibility  |
|  - Opaque Criteria             - Algorithmic Matcher    - Economic Feasibility   |
|  - Middlemen Exploitation      - Transparent Auditing   - Operational Feasibility|
|  - Complex Paperwork           - Single Digital Profile - Legal & Security       |
+-----------------------------------------------------------------------------------+
```

---

## 2.1 PROBLEMS WITH EXISTING SYSTEM

A critical examination of the current welfare dissemination ecosystem reveals multiple structural deficiencies:

1. **Fragmented and Siloed Portals:**
   Government schemes are dispersed across dozens of disparate central ministries (e.g., Ministry of Agriculture, Ministry of Social Justice and Empowerment, Ministry of Women and Child Development, Ministry of Rural Development) and hundreds of independent state departmental portals. A citizen must visit numerous unconnected websites, each with distinct user interfaces, separate login systems, and inconsistent navigation paradigms.

2. **Complex and Opaque Eligibility Criteria:**
   Eligibility clauses are frequently published as dense, legalese-laden PDF gazette notifications spanning tens of pages. Ordinary citizens, particularly those with basic literacy skills, cannot decipher complex clauses involving compound rules (e.g., *"annual income below ₹2,00,000 provided applicant belongs to rural OBC or SC category and owns less than 2.5 hectares of unirrigated land"*).

3. **Absence of Unified Citizen Profiling:**
   In the legacy ecosystem, a citizen must repeatedly enter their personal, financial, and demographic information every single time they explore a new scheme. There is no persistent citizen profile that can be evaluated holistically across the entire gamut of welfare programs.

4. **Predatory Middlemen and Grassroots Corruption:**
   Due to the complexity of the existing procedures, illiterate or semi-literate citizens are forced to depend on unauthorized local agents, cyber cafe operators, and touts who charge exorbitant fees and commission cuts simply to fill out basic forms or check eligibility.

5. **Lack of Transparent Application Tracking:**
   Paper-based submissions or fragmented regional departmental counters leave citizens completely unaware of the status of their submitted claims. When an application is rejected, applicants are rarely provided with structured or written explanations, leaving them without recourse or understanding of why their claims failed.

6. **Administrative Bottlenecks and Manual Verification Overhead:**
   Government welfare officers are inundated with thousands of non-qualifying applications because there is no pre-submission eligibility screening. Processing unqualified dossiers consumes an immense amount of administrative time that should otherwise be devoted to genuine beneficiaries.

---

## 2.2 PROPOSED SYSTEM

**Yojana Saathi** overcomes the deficiencies of the legacy paradigm through an integrated, automated, and secure web application:

1. **Unified National Welfare Catalog:**
   A centralized database holding verified Central and State Government schemes, categorized by target beneficiaries (Agriculture, Education, Healthcare, Women & Child, Housing, Social Welfare, and MSME/Business).

2. **Persistent Demographic Citizen Profile:**
   Citizens create a single profile capturing 11 standardized attributes:
   - *Date of Birth (automated age calculation)*
   - *Gender*
   - *State of Domicile*
   - *District*
   - *Annual Family Income (numeric evaluation)*
   - *Caste/Category (General, OBC, SC, ST, Minority, etc.)*
   - *Occupation*
   - *Employment Status*
   - *Marital Status*
   - *Educational Qualification*
   - *Residence Type (Rural / Urban)*
   - *Disability Status (Boolean evaluation)*

3. **Deterministic Multi-Criteria Algorithmic Matcher:**
   A fast, deterministic evaluation engine executes client-side and server-side rules. It inspects every scheme’s multi-attribute criteria against the citizen profile, yielding two categorized result sets:
   - **Eligible Schemes:** Fully matching programs with verified qualification criteria.
   - **Non-Eligible Schemes:** Clear, human-readable explanations detailing exactly which criteria failed (e.g., *"Maximum annual income allowed: ₹1,50,000; Your profile: ₹2,40,000"*).

4. **Digital Application Pipeline with Anti-Duplicate Guards:**
   Citizens apply directly through the platform with pre-filled profile information, statement of necessity, and document checklists. The system includes built-in duplicate prevention logic (`hasUserApplied`) preventing redundant submissions for the same scheme.

5. **Role-Based Officer Workflow & Transparent Governance:**
   Dedicated administrative interfaces (`/admin/schemes` and `/admin/applications`) enable government officers to inspect dossiers, review submitted demographic snapshots, and transition application statuses (*Pending* $\rightarrow$ *Under Review* $\rightarrow$ *Approved* / *Rejected*). If an application is rejected, an administrative remark is strictly mandated by the system before status commitment can occur.

---

## 2.3 FEASIBILITY STUDY

A comprehensive four-dimensional feasibility analysis was conducted prior to system development.

```
                  +----------------------------------+
                  |       FEASIBILITY MATRIX         |
                  +----------------------------------+
                                   |
       +-------------------+-------+-------+
       |                   |               |                   
+--------------+    +--------------+  +---------------+  
|  TECHNICAL   |    |   ECONOMIC   |  |  OPERATIONAL  | 
| - Next.js 16 |    | - Zero-Cost  |  | - Frictionless|  
| - React 19   |    |   Serverless |    Citizen UX    |  
| - Firestore  |    | - Open-Source|  | - Zero Training|    
| - Tailwind   |    |   Libraries  |  |   Required    |  
+--------------+    +--------------+  +---------------+  
```

### 2.3.1 Technical Feasibility
The platform leverages the cutting-edge **Next.js 16** full-stack framework with React 19 Server and Client Components, paired with **Google Cloud Firestore** (NoSQL real-time document database) and **Firebase Authentication**.
- **Performance:** Server-side rendering (SSR) and Edge API routes provide sub-second page loads and instantaneous rule evaluations.
- **Scalability:** Firestore's auto-scaling document model easily handles millions of concurrent citizen records without manual sharding or database maintenance.
- **Security:** Firebase Security Rules enforce strict isolation so that citizens can only read and mutate their own profile and application records, while administrative functions require a verified administrative token.
- **Conclusion:** The project is **technically feasible** and establishes high standards for cloud web engineering.

### 2.3.2 Economic Feasibility
- **Development Costs:** The entire platform was constructed using enterprise-grade, open-source technologies (React, Next.js, Node.js, Tailwind CSS, Lucide Icons) requiring zero proprietary software licensing fees.
- **Infrastructure & Hosting Costs:** Firebase and Vercel provide generous free tiers (Spark Plan) covering thousands of daily active users, document reads/writes, and authentication operations at zero initial capital expenditure.
- **Return on Investment (ROI):** By eliminating physical paperwork, reducing departmental footfall, and automating preliminary screening, the operational cost savings to the public welfare machinery are immense.
- **Conclusion:** The system demonstrates **exceptional economic feasibility**.

### 2.3.3 Operational Feasibility
- **Citizen Usability:** The user interface adheres to WCAG accessibility principles, utilizing high-contrast emerald and amber visual palettes, intuitive iconography, responsive layouts across mobile devices, and plain-language forms.
- **Zero Training Curve:** Citizens do not require technical computer literacy. The 11-step profile form is simple, and eligibility matching is executed automatically with a single button press.
- **Administrative Adoption:** Welfare officers are provided with streamlined review dashboards featuring status filters, detailed applicant views, and one-click sanctioning.
- **Conclusion:** The system is **operationally feasible** and ready for deployment across civic centers and Common Service Centers (CSCs).

### 2.3.4 Legal & Compliance Feasibility
- **Data Protection:** The system complies with the provisions of India’s **Information Technology Act, 2000** and the **Digital Personal Data Protection (DPDP) Act, 2023**.
- **Consent-Driven Processing:** Citizen demographic information is collected strictly with informed consent, solely for the purpose of welfare eligibility computation and application processing.
- **Conclusion:** The project is **legally sound and fully compliant**.

---

## 2.4 TECHNOLOGY STACK

The technology stack is strategically chosen to provide maximum developer productivity, high client performance, strict type and data validation, and resilient cloud persistence:

```
+--------------------------------------------------------------------------+
|                         APPLICATION ARCHITECTURE                         |
+--------------------------------------------------------------------------+
|  CLIENT TIER       | Next.js 16 (App Router) + React 19 + Tailwind CSS 4 |
+--------------------+-----------------------------------------------------+
|  MIDDLEWARE / API  | Next.js Route Handlers (Edge/Node) + Auth Guard     |
+--------------------+-----------------------------------------------------+
|  SERVICES & LOGIC  | Algorithmic Eligibility Engine + Profile Completer  |
+--------------------+-----------------------------------------------------+
|  CLOUD BACKEND     | Firebase Auth (JWT) + Cloud Firestore (NoSQL)       |
+--------------------+-----------------------------------------------------+
```

| Layer | Technology | Version | Purpose & Rationale |
| :--- | :--- | :--- | :--- |
| **Frontend Framework** | **Next.js** | `16.3.5` | React framework featuring App Router architecture, nested layouts, server components, and route handlers. |
| **Core UI Library** | **React** | `19.2.8` | Declarative, component-driven user interface architecture with optimized state reconciliation. |
| **Styling & Design** | **Tailwind CSS** | `^4.0.0` | Utility-first CSS engine delivering optimized, purgeable stylesheets with custom color tokens. |
| **Iconography** | **Lucide React** | `^1.45.0` | Clean, lightweight SVG icon system for e-governance workflows. |
| **Form Handling** | **React Hook Form** | `^7.88.0` | Performant, uncontrolled form state management minimizing unnecessary component re-renders. |
| **Data Validation** | **Zod** | `^4.6.5` | TypeScript-first schema declaration and runtime data validation for input sanitization. |
| **Authentication** | **Firebase Auth** | `^12.19.0` | Secure email/password and identity token management with automatic session persistence. |
| **Primary Database** | **Cloud Firestore**| `^12.19.0` | Distributed, serverless NoSQL document database offering sub-100ms querying and schema flexibility. |
| **Admin Operations** | **Firebase Admin** | `^14.4.0` | Privileged server-side SDK for bulk scheme ingestion and elevated administrative operations. |
| **ETL Utilities** | **csv-parser, dotenv**| `^3.2.1` | Automated parsing of open-government CSV datasets and local environment configuration. |

---

## 2.5 STACK HOLDER (STAKEHOLDERS)

The primary stakeholders involved in the Yojana Saathi ecosystem are categorized into internal and external actors:

```
                          +-----------------------------------+
                          |      STAKEHOLDER ECOSYSTEM        |
                          +-----------------------------------+
                                            |
         +----------------------------------+----------------------------------+
         |                                                                     |
+------------------------------------+               +------------------------------------+
|         CITIZEN ACTORS             |               |       ADMINISTRATIVE ACTORS        |
+------------------------------------+               +------------------------------------+
| - Rural & Marginalized Citizens    |               | - Welfare Verification Officers    |
| - Agrarian Workers & Farmers       |               | - Departmental Supervisors         |
| - Students & Scholarship Seekers   |               | - Scheme Catalog Managers          |
| - Women & Self-Help Group Members  |               | - Central / State Policy Analysts  |
| - Small Business & MSME Owners     |               | - System Security Administrators   |
+------------------------------------+               +------------------------------------+
```

### 1. Citizens & Beneficiaries (Primary Users)
- **Marginalized & Low-Income Families:** Citizens seeking basic subsistence benefits, ration assistance, and public health coverage.
- **Farmers & Agricultural Workers:** Beneficiaries seeking crop insurance, fertilizer subsidies, and tractor mechanization grants.
- **Students & Youth:** Aspirants seeking matriculation scholarships, competitive exam fee waivers, and skill training programs.
- **Women & Child Welfare Applicants:** Mothers and women entrepreneurs seeking maternity financial aid, girl-child education incentives, and self-help group credit lines.
- **Senior Citizens & Divyangjan (Disabled):** Citizens needing old-age pensions, disability assistive devices, and transport concessions.

### 2. Administrative & Government Stakeholders
- **Welfare Verification Officers:** Field and desk officers tasked with inspecting applicant dossiers, cross-verifying identity credentials, and updating application status.
- **Departmental Scheme Curators:** Administrative personnel responsible for updating scheme details, guidelines, subsidy amounts, and eligibility parameters.
- **Policy Decision-Makers & Analysts:** Bureaucrats who observe application submission metrics, identify underserved demographic segments, and refine policy allocation.

### 3. System Operators & Technical Maintainers
- **System Administrators:** Engineers responsible for cloud database uptime, authentication integrity, security rule enforcement, and bulk dataset synchronization.

---

# 3. DESCRIPTION OF MODULES

The Yojana Saathi platform is architected into **9 cohesive, loosely-coupled functional modules**:

```
+-----------------------------------------------------------------------------------+
|                           YOJANA SAATHI MODULAR BREAKDOWN                         |
+-----------------------------------------------------------------------------------+
| [M1: Auth & Access]        [M2: Profile Management]    [M3: Scheme Catalog]       |
|  - Registration/Login       - 11 Demographic Fields     - Search & Faceted Filter |
|  - Role-Based Guard         - Completeness Tracker      - Category Classification |
+-----------------------------------------------------------------------------------+
| [M4: Eligibility Engine]   [M5: Bookmarks/Saved]       [M6: Application Pipeline] |
|  - Multi-Criteria Math      - Instant Bookmarks         - Anti-Duplicate Checker  |
|  - Reason Generator         - Personalized Quick-Access - Dossier Generation      |
+-----------------------------------------------------------------------------------+
| [M7: Admin Governance]     [M8: Scheme Catalog CRUD]   [M9: Data Ingestion ETL]   |
|  - Sanction/Reject Console  - Rule Bounds Configurator  - CSV Cleanser & Mapper   |
|  - Audit Remark Enforcer    - Status Activation Toggle  - Batch Firestore Importer|
+-----------------------------------------------------------------------------------+
```

---

### Module 1: Authentication & Role-Based Access Control Module
- **Purpose:** Manages citizen onboarding, session security, password recovery, and role separation between standard citizens and administrative officers.
- **Key Functions:**
  - `registerUser(name, email, password)`: Provisions a Firebase Auth account, assigns the default `role: "user"`, and initializes a document in the `users` Firestore collection.
  - `loginUser(email, password)`: Authenticates user credentials and issues signed JSON Web Tokens (JWT).
  - `AuthGuard({ children, allowedRoles })`: Client-side security wrapper checking authentication states and blocking unauthorized navigation to protected or administrative pages.
  - `resetPassword(email)`: Dispatches secure password reset tokens via email.

---

### Module 2: Citizen Demographic Profile Management Module
- **Purpose:** Collects, sanitizes, and maintains the 11 key attributes defining a citizen's socio-economic identity for eligibility evaluation.
- **Key Functions:**
  - Evaluates profile completeness via `isProfileComplete(profile)` checking:
    1. Date of Birth (`dateOfBirth`)
    2. Gender (`gender`)
    3. State of Residence (`state`)
    4. District of Residence (`district`)
    5. Annual Family Income (`annualIncome`)
    6. Occupation (`occupation`)
    7. Employment Status (`employmentStatus`)
    8. Social Category / Caste (`category`)
    9. Marital Status (`maritalStatus`)
    10. Educational Qualification (`educationLevel`)
    11. Residence Type (`residenceType`)
  - Calculates dynamic profile completion percentages ($0\%\text{ to }100\%$) displayed as visual progress indicators on the citizen dashboard.

---

### Module 3: Welfare Scheme Catalog & Exploration Module
- **Purpose:** Serves as the public-facing and authenticated directory of government programs.
- **Key Functions:**
  - Real-time text search indexing title, descriptions, tags, and category keywords.
  - Faceted filtering by Government Level (*Central* vs. *State*) and Welfare Category (*Agriculture*, *Education*, *Healthcare*, *Women & Child*, *Housing*, *Business*).
  - Detailed scheme view (`/schemes/[id]`) showing benefits, qualification guidelines, required document lists, and official source attributions.

---

### Module 4: Automated Algorithmic Eligibility Matching Engine
- **Purpose:** The computational core of the platform. Executes deterministic rule matching between a citizen's profile and active welfare schemes.
- **Key Functions:**
  - `checkEligibility(profile, scheme)`: Performs granular validation across:
    - **Age Bounds:** Dynamically computes chronological age from `dateOfBirth` and enforces `minAge <= age <= maxAge`.
    - **Income Ceiling:** Converts `annualIncome` to numeric values and checks against scheme caps.
    - **Demographic Arrays:** Matches strings against permitted sets for state, district, category, gender, occupation, employment, marital status, and education.
    - **Boolean Directives:** Strict comparison of boolean flags such as `disabilityStatus`.
  - Generates clear audit arrays: `matchedCriteria`, `failedCriteria`, and plain-language `reasons` for non-qualification.
  - Server-side batch evaluation via `POST /api/schemes` utilizing the Firebase Admin SDK.

---

### Module 5: Bookmarking & Scheme Tracking Module
- **Purpose:** Enables citizens to save interesting or future-relevant schemes to a personalized bookmarks list.
- **Key Functions:**
  - `updateSavedSchemes(uid, savedSchemes)`: Persists array of saved scheme IDs into the user's Firestore profile.
  - Quick toggle button on all scheme cards with immediate UI feedback and dedicated dashboard management.

---

### Module 6: Scheme Application & Citizen Tracking Module
- **Purpose:** Provides a straightforward digital channel for citizens to apply for schemes they qualify for.
- **Key Functions:**
  - `createApplication(data)`: Captures applicant contact details (phone, physical address, justification statement), binds an immutable snapshot of the user's demographic profile at the time of submission, and initializes status to `"Pending"`.
  - `hasUserApplied(uid, schemeId)`: Anti-duplicate guard preventing multiple simultaneous submissions for the same scheme.
  - `getUserApplications(uid)`: Retrieves submitted applications with real-time status badges (*Pending*, *Under Review*, *Approved*, *Rejected*).

---

### Module 7: Administrative Review & Governance Module
- **Purpose:** Provides welfare officers with an audit console to inspect applicant dossiers and make decisions on benefit disbursements.
- **Key Functions:**
  - `getAllApplications()`: Fetches all submitted applications across all schemes.
  - Status progression console: Officers transition applications from *Pending* to *Under Review*, and ultimately *Approved* or *Rejected*.
  - **Mandatory Rejection Auditing:** The system enforces validation rejecting empty remarks when declining an application (`rejectionReason` is strictly mandatory).

---

### Module 8: Scheme Catalog Administration & Rule Configuration Module
- **Purpose:** Allows administrators to author new schemes and configure eligibility rule bounds without writing software code.
- **Key Functions:**
  - `addScheme(schemeData, admin_uid)`: Creates new welfare scheme entries with metadata and guidelines.
  - `updateSchemeEligibility(schemeId, eligibility)`: Visual rules editor to set age brackets, income thresholds, and multi-select demographic criteria.
  - `toggleSchemeStatus(schemeId, currentStatus)`: One-click scheme activation/deactivation toggle.

---

### Module 9: Data Processing & Ingestion Pipeline (ETL)
- **Purpose:** Automated scripts processing external open-government datasets into standardized Firestore collections.
- **Key Scripts:**
  - `cleanSchemes.js`: Strips HTML tags, trims whitespace, standardizes casing, and assigns unique identifiers.
  - `mapEligibility.js`: Parses unstructured eligibility text using regular expressions to extract structured age bounds, income figures, and demographic constraints.
  - `importSchemes.js`: Executes chunked batch writes (`adminDb.batch()`, 400 documents per batch) into Cloud Firestore with error handling.

---

# 4. GANTT CHART

The development lifecycle spanned a **16-week structured waterfall-agile hybrid methodology**, divided into 8 distinct engineering phases:

```mermaid
gantt
    title Yojana Saathi: Project Engineering Lifecycle (16 Weeks)
    dateFormat  YYYY-MM-DD
    section Phase 1: Inception
    Problem Discovery & Field Research      :done, p1, 2025-10-01, 2025-10-14
    Literature Survey & Feasibility Study   :done, p2, 2025-10-15, 2025-10-21
    section Phase 2: System Design
    SRS Documentation & Architectural Design:done, p3, 2025-10-22, 2025-11-04
    Database Modeling & Firestore Schema    :done, p4, 2025-11-05, 2025-11-12
    section Phase 3: Data Pipeline
    Dataset Acquisition (Kaggle/myScheme)   :done, p5, 2025-11-13, 2025-11-20
    ETL Scripting (Clean & Rule Mapping)    :done, p6, 2025-11-21, 2025-11-30
    section Phase 4: Core Engine
    Algorithmic Matcher Development         :done, p7, 2025-12-01, 2025-12-14
    Serverless API Route Handlers           :done, p8, 2025-12-15, 2025-12-22
    section Phase 5: Citizen UI
    Auth, Context & Protected Routes        :done, p9, 2025-12-23, 2026-01-05
    Demographic Profile & Scheme Catalog UI :done, p10, 2026-01-06, 2026-01-18
    Application Submission & Tracking UI    :done, p11, 2026-01-19, 2026-01-28
    section Phase 6: Admin Portal
    Admin Dashboard & Scheme CRUD Tools     :done, p12, 2026-01-29, 2026-02-08
    Visual Eligibility Configurator Form    :done, p13, 2026-02-09, 2026-02-18
    Application Review & Sanction Pipeline  :done, p14, 2026-02-19, 2026-02-28
    section Phase 7: Verification
    Unit & Integration Testing (Test Cases) :done, p15, 2026-03-01, 2026-03-12
    Security Auditing & Rule Hardening      :done, p16, 2026-03-13, 2026-03-20
    section Phase 8: Deployment
    Vercel Production Deployment & Config   :done, p17, 2026-03-21, 2026-03-25
    Final Documentation & Project Report    :done, p18, 2026-03-26, 2026-03-31
```

---

# 5. DIAGRAMS

---

## 5.1 ENTITY RELATIONSHIP DIAGRAM (ERD)

The entity relationship model documents the primary Firestore collections (`users`, `schemes`, and `applications`) along with embedded document structures representing citizen demographic profiles and scheme eligibility boundaries.

```mermaid
erDiagram
    USER ||--o{ APPLICATION : submits
    SCHEME ||--o{ APPLICATION : receives
    USER ||--o| CITIZEN_PROFILE : contains
    SCHEME ||--|| ELIGIBILITY_RULES : defines

    USER {
        string uid PK
        string name
        string email
        string role
        string[] savedSchemes
        timestamp createdAt
        timestamp updatedAt
    }

    CITIZEN_PROFILE {
        string dateOfBirth
        string gender
        string state
        string district
        number annualIncome
        string occupation
        string employmentStatus
        string category
        string maritalStatus
        string educationLevel
        string residenceType
        boolean disabilityStatus
        string phone
    }

    SCHEME {
        string id PK
        string name
        string slug
        string description
        string benefits
        string eligibilityText
        string application
        string[] documents
        string level
        string[] categories
        string[] tags
        string status
        string createdBy FK
        timestamp createdAt
        timestamp updatedAt
    }

    ELIGIBILITY_RULES {
        number minAge
        number maxAge
        number minIncome
        number maxIncome
        string[] gender
        string[] state
        string[] district
        string[] category
        string[] occupation
        string[] employmentStatus
        string[] maritalStatus
        string[] educationLevel
        string[] residenceType
        boolean disabilityStatus
    }

    APPLICATION {
        string id PK
        string userId FK
        string userName
        string userEmail
        string schemeId FK
        string schemeName
        string phone
        string address
        string reason
        string status
        string rejectionReason
        json profileSnapshot
        timestamp createdAt
        timestamp updatedAt
    }
```

---

## 5.2 CLASS DIAGRAM

The class diagram visualizes the object-oriented structure, domain models, controllers, and services powering the Next.js and Firebase application architecture:

```mermaid
classDiagram
    class User {
        +String uid
        +String name
        +String email
        +String role
        +List~String~ savedSchemes
        +CitizenProfile profile
        +isProfileComplete() Boolean
        +hasSaved(schemeId) Boolean
    }

    class CitizenProfile {
        +String dateOfBirth
        +String gender
        +String state
        +String district
        +Double annualIncome
        +String occupation
        +String employmentStatus
        +String category
        +String maritalStatus
        +String educationLevel
        +String residenceType
        +Boolean disabilityStatus
        +calculateAge() Integer
    }

    class Scheme {
        +String id
        +String name
        +String slug
        +String description
        +String benefits
        +String eligibilityText
        +String application
        +List~String~ documents
        +String level
        +List~String~ categories
        +String status
        +EligibilityCriteria eligibility
    }

    class EligibilityCriteria {
        +NumberRange age
        +NumberRange annualIncome
        +List~String~ gender
        +List~String~ state
        +List~String~ district
        +List~String~ category
        +List~String~ occupation
        +List~String~ employmentStatus
        +List~String~ maritalStatus
        +List~String~ educationLevel
        +List~String~ residenceType
        +Boolean disabilityStatus
    }

    class EligibilityEngine {
        +checkEligibility(profile, scheme) Result
        +checkAllSchemes(profile, schemes) List~Result~
        +getEligibleSchemes(profile, schemes) List~Scheme~
        -calculateAge(dob) Integer
        -checkArrayCriteria(val, allowed, field, matched, failed, reasons)
    }

    class Application {
        +String id
        +String userId
        +String schemeId
        +String userName
        +String schemeName
        +String phone
        +String address
        +String reason
        +String status
        +String rejectionReason
        +CitizenProfile profileSnapshot
        +Timestamp createdAt
        +Timestamp updatedAt
    }

    class ApplicationService {
        +createApplication(data) String
        +hasUserApplied(uid, schemeId) Boolean
        +getUserApplications(uid) List~Application~
        +getApplicationById(id) Application
        +getAllApplications() List~Application~
        +updateApplicationStatus(id, status, reason) Void
    }

    User *-- CitizenProfile
    Scheme *-- EligibilityCriteria
    User "1" --> "0..*" Application : places
    Scheme "1" --> "0..*" Application : fulfills
    EligibilityEngine ..> CitizenProfile : evaluates
    EligibilityEngine ..> Scheme : evaluates
    ApplicationService ..> Application : manages
```

---

## 5.3 USE CASE DIAGRAM

The use case diagram illustrates interactions between the two primary system actors: the **Citizen (Applicant)** and the **Administrative Welfare Officer**.

```mermaid
graph TD
    Citizen((Citizen User))
    Admin((Welfare Officer / Admin))

    subgraph "Yojana Saathi Application Boundary"
        UC1[Register & Authenticate]
        UC2[Maintain 11-Point Demographic Profile]
        UC3[Explore & Filter Scheme Catalog]
        UC4[Run Automated Eligibility Matcher]
        UC5[Inspect Qualification Audit Reasons]
        UC6[Bookmark / Save Schemes]
        UC7[Submit Scheme Application]
        UC8[Track Application Status in Real-Time]

        UC9[Access Administrator Console]
        UC10[Manage Scheme Catalog (CRUD)]
        UC11[Configure Eligibility Rule Bounds]
        UC12[Toggle Scheme Active/Inactive Status]
        UC13[Inspect Submitted Applications Queue]
        UC14[Sanction / Approve Application]
        UC15[Reject Application with Mandatory Remarks]
    end

    Citizen --> UC1
    Citizen --> UC2
    Citizen --> UC3
    Citizen --> UC4
    Citizen --> UC6
    Citizen --> UC7
    Citizen --> UC8

    UC4 -.->|<<include>>| UC5
    UC7 -.->|<<include>>| UC2
    UC7 -.->|<<extend>>| UC8

    Admin --> UC9
    Admin --> UC10
    Admin --> UC11
    Admin --> UC12
    Admin --> UC13
    Admin --> UC14
    Admin --> UC15

    UC15 -.->|<<include>>| UC13
    UC14 -.->|<<include>>| UC13
```

---

## 5.4 ACTIVITY DIAGRAMS

### Activity Diagram 1: Citizen Scheme Discovery & Eligibility Matching Flow

```mermaid
flowchart TD
    Start([Citizen Accesses Yojana Saathi]) --> CheckAuth{Is Citizen Logged In?}
    CheckAuth -- No --> GoLogin[Navigate to Login / Register Page]
    GoLogin --> DoAuth[Authenticate with Email & Password]
    DoAuth --> CheckAuth
    CheckAuth -- Yes --> CheckProfile{Is Profile Complete?}
    
    CheckProfile -- No --> PromptProfile[Display Incomplete Banner & Progress %]
    PromptProfile --> EditProfile[Navigate to /profile to Enter Missing Attributes]
    EditProfile --> SaveProfile[Persist Profile to Firestore]
    SaveProfile --> CheckProfile

    CheckProfile -- Yes --> GoMatcher[Navigate to /eligibility Matcher]
    GoMatcher --> FetchSchemes[Fetch Active Schemes from Database]
    FetchSchemes --> RunEngine[Execute checkEligibility Algorithm]
    
    RunEngine --> EvalAge{Age within Min/Max?}
    EvalAge -- No --> AddFailAge[Flag Failed Age Criterion & Add Reason]
    EvalAge -- Yes --> AddPassAge[Flag Matched Age Criterion]

    AddFailAge --> EvalInc{Income <= Scheme Cap?}
    AddPassAge --> EvalInc{Income <= Scheme Cap?}

    EvalInc -- No --> AddFailInc[Flag Failed Income & Add Reason]
    EvalInc -- Yes --> AddPassInc[Flag Matched Income]

    AddFailInc --> EvalArrays{State, Category, Gender Matched?}
    AddPassInc --> EvalArrays{State, Category, Gender Matched?}

    EvalArrays -- No --> AddFailArr[Flag Failed Demographic Arrays]
    EvalArrays -- Yes --> AddPassArr[Flag Matched Demographic Arrays]

    AddFailArr --> CompileResult[Aggregate Matched/Failed Lists]
    AddPassArr --> CompileResult

    CompileResult --> HasFails{Any Failed Criteria?}
    HasFails -- Yes --> ShowOther[Display in Non-Eligible Tab with Reasons]
    HasFails -- No --> ShowEligible[Display in 100% Eligible Tab with Apply Action]
    
    ShowEligible --> BookmarkOrApply{Citizen Action}
    BookmarkOrApply -- Bookmark --> SaveBookmark[Save Scheme to Bookmarks]
    BookmarkOrApply -- Apply --> LaunchApply[Redirect to /apply/:id]
    ShowOther --> InspectReasons[Citizen Reviews Failure Explanations]
    
    SaveBookmark --> EndNode([Session Complete])
    LaunchApply --> EndNode
    InspectReasons --> EndNode
```

---

### Activity Diagram 2: Scheme Application Submission & Anti-Duplicate Flow

```mermaid
flowchart TD
    Start([Citizen Clicks 'Apply for Scheme']) --> VerifyGuard{Authenticated User?}
    VerifyGuard -- No --> RedirectLogin[Redirect to /login with Callback URL]
    VerifyGuard -- Yes --> LoadScheme[Fetch Scheme by ID]

    LoadScheme --> CheckDuplicate{Has User Already Applied?}
    CheckDuplicate -- Yes --> BlockApply[Render 'Already Applied' Banner with View Status Link]
    BlockApply --> End([Termination])

    CheckDuplicate -- No --> PrefillForm[Prefill Phone, District, State from Citizen Profile]
    PrefillForm --> CitizenInput[Citizen Enters Contact Details & Statement of Need]
    CitizenInput --> AckDocs[Citizen Acknowledges Required Documents Checkbox]
    
    AckDocs --> FormValid{All Required Fields Present?}
    FormValid -- No --> ShowError[Render Validation Error Alert]
    ShowError --> CitizenInput

    FormValid -- Yes --> SubmitAction[Click 'Submit Application']
    SubmitAction --> CreateDoc[Create Record in 'applications' Collection]
    CreateDoc --> SetStatus[Set Status = 'Pending' & Attach Profile Snapshot]
    SetStatus --> AuditTimestamp[Generate Server Timestamps]
    AuditTimestamp --> ShowConfirmation[Render Success Screen with Application Tracking ID]
    ShowConfirmation --> ViewTracker[Citizen Redirected to My Applications Page]
    ViewTracker --> End
```

---

### Activity Diagram 3: Administrative Application Review & Mandatory Audit Remark Flow

```mermaid
flowchart TD
    Start([Welfare Officer Accesses /admin]) --> VerifyRole{Is Role == 'admin'?}
    VerifyRole -- No --> Render403[Render Unauthorized Access Shield Screen]
    Render403 --> End([Access Denied])

    VerifyRole -- Yes --> OpenQueue[Access Applications Review Queue]
    OpenQueue --> SelectApp[Select Specific Application to Inspect]
    SelectApp --> DisplayDossier[Display Scheme Details, Citizen Contacts, Profile Snapshot]
    
    DisplayDossier --> DecisionChoice{Administrative Decision}

    DecisionChoice -- Under Review --> SetUnderReview[Update Status = 'Under Review']
    SetUnderReview --> SaveUnderReview[Commit to Firestore with Timestamp]
    SaveUnderReview --> NotifySuccess[Display Success Banner]

    DecisionChoice -- Approve --> SetApproved[Update Status = 'Approved']
    SetApproved --> ClearRejection[Clear Rejection Reason]
    ClearRejection --> CommitApprove[Commit to Firestore with Audit Log]
    CommitApprove --> NotifySuccess

    DecisionChoice -- Reject --> SelectReject[Select Status = 'Rejected']
    SelectReject --> CheckRemark{Is Rejection Reason Provided?}
    CheckRemark -- No / Empty --> BlockReject[Render Error: 'Rejection Reason Mandatory']
    BlockReject --> SelectReject
    CheckRemark -- Yes --> AttachRemark[Attach Official Remark to Record]
    AttachRemark --> CommitReject[Commit Rejection & Reason to Firestore]
    CommitReject --> NotifySuccess

    NotifySuccess --> RefreshQueue[Update Dashboard Counter Metrics]
    RefreshQueue --> EndSuccess([Review Workflow Complete])
```

---

## 5.5 SEQUENCE DIAGRAMS

### Sequence Diagram 1: User Authentication & Profile Synchronization

```mermaid
sequenceDiagram
    autonumber
    actor Citizen as Citizen User
    participant Browser as Web Browser (Client)
    participant AuthContext as AuthContext Provider
    participant FirebaseAuth as Firebase Auth Service
    participant Firestore as Cloud Firestore DB

    Citizen->>Browser: Enters email and password on /register
    Browser->>FirebaseAuth: createUserWithEmailAndPassword(auth, email, pwd)
    FirebaseAuth-->>Browser: Returns UserCredential (uid, token)
    Browser->>FirebaseAuth: updateProfile(user, { displayName })
    Browser->>Firestore: setDoc(users/uid, { uid, name, email, role: 'user' })
    Firestore-->>Browser: Document Created (200 OK)
    
    FirebaseAuth->>AuthContext: onAuthStateChanged(currentUser)
    AuthContext->>Firestore: getDoc(users/uid)
    Firestore-->>AuthContext: Returns User Profile Data
    AuthContext-->>Browser: Sets global { user, profile, loading: false }
    Browser-->>Citizen: Redirects to /dashboard with Citizen Portal Badge
```

---

### Sequence Diagram 2: Algorithmic Eligibility Evaluation (`POST /api/schemes`)

```mermaid
sequenceDiagram
    autonumber
    actor Citizen as Citizen User
    participant Client as /eligibility Page
    participant API as Route Handler (POST /api/schemes)
    participant AdminSDK as Firebase Admin SDK
    participant Firestore as Cloud Firestore
    participant Engine as lib/eligibility.js (checkAllSchemes)

    Citizen->>Client: Navigates to /eligibility
    Client->>Client: Verifies isProfileComplete(profile) == true
    Client->>API: HTTP POST /api/schemes { profile }
    API->>AdminSDK: adminDb.collection("schemes").where("status", "==", "active").get()
    AdminSDK->>Firestore: Query Active Schemes Documents
    Firestore-->>AdminSDK: Return Scheme Document Snapshots
    AdminSDK-->>API: Array of 500+ Active Schemes
    API->>Engine: checkAllSchemes(profile, schemes)
    
    loop For Every Scheme in Array
        Engine->>Engine: calculateAge(profile.dateOfBirth)
        Engine->>Engine: Evaluate minAge <= Age <= maxAge
        Engine->>Engine: Evaluate annualIncome <= maxIncome
        Engine->>Engine: Check Demographic Arrays (state, gender, category, etc.)
        Engine->>Engine: Compile matchedCriteria & failedCriteria
    end

    Engine-->>API: Returns Array of Evaluated Scheme Results
    API-->>Client: HTTP 200 { success: true, totalSchemes, eligibleCount, results }
    Client-->>Citizen: Renders Eligible vs. Other Tabs with Clear Audit Badges
```

---

### Sequence Diagram 3: Application Submission & Administrative Decision Pipeline

```mermaid
sequenceDiagram
    autonumber
    actor Citizen as Citizen User
    actor Officer as Welfare Officer
    participant AppUI as Application UI (/apply/:id)
    participant AppLib as lib/applications.js
    participant AdminUI as Admin Queue (/admin/applications)
    participant Firestore as Cloud Firestore

    Citizen->>AppUI: Fills Phone, Address, Reason & Clicks 'Submit'
    AppUI->>AppLib: hasUserApplied(uid, schemeId)
    AppLib->>Firestore: Query applications where userId==uid and schemeId==schemeId
    Firestore-->>AppLib: Empty Snapshot (Not Applied)
    AppLib->>Firestore: addDoc("applications", { uid, schemeId, profileSnapshot, status: "Pending" })
    Firestore-->>AppUI: Application Created (ID: app_98234)
    AppUI-->>Citizen: Displays Submission Confirmation

    Note over Officer, Firestore: Administrative Processing Phase

    Officer->>AdminUI: Navigates to /admin/applications
    AdminUI->>AppLib: getAllApplications()
    AppLib->>Firestore: getDocs("applications")
    Firestore-->>AdminUI: Returns Array of Applications
    Officer->>AdminUI: Selects Application app_98234
    Officer->>AdminUI: Reviews Profile Snapshot & Sets Status = "Approved"
    AdminUI->>AppLib: updateApplicationStatus(app_98234, "Approved", "")
    AppLib->>Firestore: updateDoc(applications/app_98234, { status: "Approved", updatedAt })
    Firestore-->>AdminUI: Document Updated
    AdminUI-->>Officer: Displays "Status updated successfully"
    
    Citizen->>AppUI: Navigates to /applications
    AppUI->>Firestore: getUserApplications(uid)
    Firestore-->>AppUI: Returns Updated Record (status: "Approved")
    AppUI-->>Citizen: Displays Green "Approved" Benefit Sanction Badge
```

---

## 5.6 DEPLOYMENT DIAGRAM

The deployment diagram illustrates the physical and cloud topology supporting the production release of Yojana Saathi:

```mermaid
graph TD
    subgraph ClientDevice ["Client Tier (Citizen / Officer Device)"]
        Browser["Modern Web Browser (Chrome / Edge / Safari / Mobile)<br/>Executes React 19 SPA & Client Hydration"]
    end

    subgraph VercelEdge ["Vercel Cloud Edge & Serverless Environment"]
        CDN["Vercel Global Edge Network (CDN)<br/>Static Assets, JavaScript Chunks, CSS Cache"]
        NextServer["Next.js 16 Production Runtime (Node.js 20.x)<br/>Server-Side Rendering (SSR)<br/>API Route Handlers (/api/schemes)"]
    end

    subgraph GoogleCloud ["Google Cloud Platform / Firebase Infrastructure"]
        FirebaseAuth["Firebase Authentication Service<br/>JWT Generation, Token Refresh, Email Auth"]
        FirestoreCluster["Cloud Firestore Distributed Cluster<br/>Multi-Region Document Storage<br/>Collections: users, schemes, applications"]
        SecurityEngine["Firebase Security Rules Engine<br/>Role Validation & Attribute Isolation"]
    end

    Browser -- HTTPS / HTTP2 (Port 443) --> CDN
    CDN -- Serves Cached Bundles --> Browser
    Browser -- Dynamic API Calls & SSR Requests --> NextServer
    NextServer -- Firebase Admin SDK (Private Service Account) --> FirestoreCluster
    Browser -- Direct Client SDK (Firestore Client) --> SecurityEngine
    SecurityEngine --> FirestoreCluster
    Browser -- Auth Transactions (login/register) --> FirebaseAuth
```

---

# 6. SCREENSHOTS & USER INTERFACE SPECIFICATIONS

The user interface of Yojana Saathi was engineered adhering to modern e-governance design standards, ensuring high contrast, responsiveness, accessibility, and visual clarity.

---

### Screen 1: Home Landing Page & Hero Scheme Search (`/`)
- **Header:** Brand emblem, National Citizen Welfare designation, direct navigation to Browse Schemes, Eligibility Matcher, and Login/Register.
- **Hero Banner:** Deep emerald gradient background with amber badge: *"National Citizen Welfare & Eligibility Platform"*. Headline: *"Find Every Government Scheme You Are Eligible For"*.
- **Interactive Search Bar:** Centered high-impact search box allowing immediate queries by keyword (e.g., *"Farmer subsidy"*, *"Scholarship"*, *"Housing"*).
- **Quick Category Pills:** Instant filters for Agriculture, Education, Healthcare, Women & Child, Housing, and Business/MSME.
- **Featured Schemes Grid:** Displays top Central and State initiatives with category badges, deadline indicators, and benefit summaries.
- **Citizen FAQ Accordion:** Interactive questions addressing platform safety, eligibility algorithms, and required documentation.

```
+-----------------------------------------------------------------------------------------+
| [Emblem] YOJANA SAATHI   [Browse Schemes]  [Eligibility Matcher]     [Login] [Register] |
+-----------------------------------------------------------------------------------------+
|                                                                                         |
|       (*) National Citizen Welfare & Eligibility Platform                               |
|       FIND EVERY GOVERNMENT SCHEME YOU ARE ELIGIBLE FOR                                 |
|       Empowering Indian citizens with automated welfare discovery and direct tracking   |
|                                                                                         |
|       +-------------------------------------------------------------+---------+         |
|       | [Search Icon] Search schemes by keyword, ministry, benefit...| SEARCH  |         |
|       +-------------------------------------------------------------+---------+         |
|       [Agriculture]  [Education]  [Healthcare]  [Women]  [Housing]  [Business]          |
|                                                                                         |
+-----------------------------------------------------------------------------------------+
| FEATURED GOVERNMENT SCHEMES                                                             |
| +-------------------------+ +-------------------------+ +-------------------------+     |
| | PM-KISAN Samman Nidhi   | | Ayushman Bharat PM-JAY  | | Post-Matric Scholarship |     |
| | Category: Agriculture   | | Category: Healthcare    | | Category: Education     |     |
| | Financial Grant: Rs 6000| | Health Cover: Rs 5 Lakh | | Full Tuition Waiver     |     |
| | [Check Eligibility]     | | [Check Eligibility]     | | [Check Eligibility]     |     |
| +-------------------------+ +-------------------------+ +-------------------------+     |
+-----------------------------------------------------------------------------------------+
```

---

### Screen 2: Citizen Login & Registration Portals (`/login`, `/register`)
- **Visual Design:** Split-card layout with secure authentication badge, emerald submission buttons, error alert callouts, and direct links to password reset.
- **Form Controls:** Full Name, Valid Email Address, and Secure Password with client-side character length validation.

```
+-------------------------------------------------------------------+
|                        CITIZEN REGISTRATION                       |
|           Create an account to discover welfare entitlements       |
+-------------------------------------------------------------------+
|  Full Legal Name:                                                 |
|  [ Ramesh Kumar Verma                                           ] |
|                                                                   |
|  Email Address:                                                   |
|  [ ramesh.verma@example.com                                     ] |
|                                                                   |
|  Password:                                                        |
|  [ ****************                                             ] |
|                                                                   |
|  [  REGISTER NEW CITIZEN ACCOUNT  ]                               |
|                                                                   |
|  Already registered? Sign in here                                 |
+-------------------------------------------------------------------+
```

---

### Screen 3: Citizen Demographic Profile Portal (`/profile`)
- **Purpose:** Centralized form collecting the 11 socio-economic criteria evaluated by the algorithmic matching engine.
- **Attributes Configured:**
  - Date of Birth (calendar date picker for automatic age computation).
  - Gender (Male, Female, Transgender).
  - State & District of Domicile.
  - Annual Household Income (numeric Indian Rupee input).
  - Social Category / Caste (General, OBC, SC, ST, EWS).
  - Occupation & Employment Status.
  - Marital Status (Single, Married, Widowed, Divorced).
  - Educational Attainment (Below 10th, 10th, 12th, Graduate, Post Graduate).
  - Residence Classification (Rural / Urban).
  - Person with Disability (PwD / Divyangjan) toggle.

```
+-----------------------------------------------------------------------------------------+
| CITIZEN DEMOGRAPHIC PROFILE                                                             |
| Maintain accurate information to ensure 100% precision during eligibility evaluation   |
+-----------------------------------------------------------------------------------------+
| 1. Date of Birth: [ 1994-06-15 ]             2. Gender: [ Male               v ]        |
| 3. State:         [ Uttar Pradesh    v ]     4. District: [ Varanasi         v ]        |
| 5. Annual Income: [ 140000             ]     6. Occupation: [ Farmer         v ]        |
| 7. Employment:    [ Self-Employed    v ]     8. Category: [ OBC              v ]        |
| 9. Marital Status:[ Married          v ]     10. Education: [ 10th Standard  v ]        |
| 11. Residence:    [ Rural            v ]     12. Disability: ( ) Yes  (*) No            |
|                                                                                         |
| [  SAVE & UPDATE CITIZEN PROFILE  ]                                                     |
+-----------------------------------------------------------------------------------------+
```

---

### Screen 4: Automated Scheme Eligibility Matcher (`/eligibility`)
- **Metric Header:** Displays total active catalog schemes evaluated vs. count of schemes where the citizen is 100% qualified.
- **Categorized Tabs:**
  - **Tab 1: Eligible Schemes (Green Badge):** Displays cards for schemes where every single qualification criterion passed. Includes an active *"Apply Now"* button.
  - **Tab 2: Other Schemes (Amber Badge):** Displays schemes where one or more criteria were not satisfied.
- **Audit Explanation Panel:** Expanding any non-eligible scheme exposes an audit log showing matched criteria in green checkmarks and failed criteria in red crossbars with clear explanations.

```
+-----------------------------------------------------------------------------------------+
| SCHEME ELIGIBILITY EVALUATION RESULTS                                                   |
| Profile Evaluated: Ramesh Kumar Verma (Age: 31 | Income: Rs 1,40,000 | State: UP)       |
+-----------------------------------------------------------------------------------------+
| [  ELIGIBLE SCHEMES (18)  ]          [  OTHER SCHEMES IN CATALOG (482)  ]              |
+-----------------------------------------------------------------------------------------+
| [ELIGIBLE] PM-KISAN SAMMAN NIDHI                                                        |
| Category: Agriculture | Benefit: Rs 6,000/year direct bank transfer                     |
| [x] Age: 31 (Req: 18-70)  [x] Occupation: Farmer  [x] Landholder: Small/Marginal        |
| [  APPLY ONLINE NOW  ]   [  SAVE TO BOOKMARKS  ]                                        |
+-----------------------------------------------------------------------------------------+
| [NON-ELIGIBLE] POST-MATRIC SCHOLARSHIP FOR SC STUDENTS                                  |
| Category: Education | Reason for Non-Qualification:                                     |
| [!] Category mismatch: Scheme requires 'SC'; Your profile specifies 'OBC'.              |
| [!] Education Level mismatch: Scheme requires 'Enrolled in Post-Matric Studies'.        |
+-----------------------------------------------------------------------------------------+
```

---

### Screen 5: Scheme Application Submission Screen (`/apply/[id]`)
- **Scheme Overview:** Title, sponsoring ministry, financial assistance quantum, and statutory document checklist.
- **Prefilled Applicant Dossier:** Verified Name, Email, and District pulled automatically from the citizen's profile.
- **Contact & Need Submission:** Input fields for Mobile Contact Number, Detailed Postal Address, and Citizen Statement of Need / Justification.
- **Document Acknowledgment Checkbox:** Mandatory confirmation certifying possession of valid original identity credentials.

```
+-----------------------------------------------------------------------------------------+
| APPLICATION FOR: PM-KISAN SAMMAN NIDHI                                                  |
| Ministry of Agriculture & Farmers Welfare | National Directive                          |
+-----------------------------------------------------------------------------------------+
| APPLICANT CONTACT & DETAILS:                                                            |
| Full Name: Ramesh Kumar Verma            Registered Email: ramesh.verma@example.com     |
| Contact Phone Number:  [ +91 98765 43210                                              ] |
| Residential Address:   [ Vill-Shivpur, Post-Babarpur, District-Varanasi, UP - 221002  ] |
| Statement of Need:     [ Applying for marginal farmer annual fertilizer grant         ] |
|                                                                                         |
| [X] I hereby declare that I possess valid Aadhaar, Land Record & Bank Passbook docs.    |
|                                                                                         |
| [  SUBMIT BENEFIT APPLICATION  ]                    [ Cancel and Return ]               |
+-----------------------------------------------------------------------------------------+
```

---

### Screen 6: Citizen Application Tracking Console (`/applications`)
- **Real-Time Tracking Table:** Lists all claims submitted by the logged-in citizen.
- **Columns:** Scheme Title, Submission Date, Current Review Stage (*Pending*, *Under Review*, *Approved*, *Rejected*), and Administrative Feedback Remarks.

```
+-----------------------------------------------------------------------------------------+
| MY SUBMITTED APPLICATIONS                                                               |
+-----------------------+--------------+------------------+-------------------------------+
| Scheme Name           | Submitted On | Current Status   | Department Remarks            |
+-----------------------+--------------+------------------+-------------------------------+
| PM-KISAN Samman Nidhi | Oct 12, 2025 | [ APPROVED ]     | Land record verified by Tehsildar|
| National Health Card  | Nov 04, 2025 | [ UNDER REVIEW ] | Awaiting district verification|
| Rural Housing Grant   | Dec 01, 2025 | [ REJECTED ]     | Annual income exceeds scheme cap|
+-----------------------+--------------+------------------+-------------------------------+
```

---

### Screen 7: Administrator Governance Dashboard (`/admin`)
- **Metrics Summary:** 4 high-impact metric cards: Total Catalog Schemes, Active Schemes Count, Pending Application Dossiers, and Sanctioned Benefit Grants.
- **Administrative Stations:** Quick links to Scheme Catalog Directory, Add New Welfare Directive, and Application Verification Queue.

```
+-----------------------------------------------------------------------------------------+
| [ADMIN] WELFARE GOVERNANCE & ADMINISTRATIVE PORTAL                                      |
+---------------------+---------------------+---------------------+---------------------+
| ACTIVE SCHEMES      | PENDING REVIEWS     | APPROVED GRANTS     | TOTAL SUBMISSIONS   |
|        528          |         43          |        1,209        |        1,452        |
+---------------------+---------------------+---------------------+---------------------+
| [ Manage Schemes Catalog ]   [ Review Application Queue ]   [ Launch New Scheme Form ]  |
+-----------------------------------------------------------------------------------------+
```

---

### Screen 8: Scheme Eligibility Rule Bounds Configurator (`/admin/schemes/[id]/eligibility`)
- **Administrative Tool:** Provides a visual editor to modify qualification conditions for any cataloged scheme without touching code.
- **Controls:** Minimum/Maximum Age boundaries, Minimum/Maximum Annual Income caps, and demographic multi-select tags for states, categories, and occupations.

```
+-----------------------------------------------------------------------------------------+
| CONFIGURE ELIGIBILITY CRITERIA: PRADHAN MANTRI AWAS YOJANA (GRAMIN)                     |
+-----------------------------------------------------------------------------------------+
| Minimum Age:    [ 18   ]                   Maximum Age:    [ 70   ]                     |
| Min Annual Inc: [ 0    ]                   Max Annual Inc: [ 180000 ]                   |
| Allowed States: [ All States & UTs                                                    ] |
| Categories:     [ [x] SC   [x] ST   [x] BPL Minority   [ ] General                    ] |
| Residence:      [ [x] Rural Only   [ ] Urban                                          ] |
|                                                                                         |
| [  SAVE & COMMIT ELIGIBILITY RULES  ]               [ Discard Changes ]                 |
+-----------------------------------------------------------------------------------------+
```

---

### Screen 9: Administrative Application Review & Decision Console (`/admin/applications/[id]`)
- **Applicant Snapshot:** Displays complete demographic profile of the citizen at the time of submission.
- **Status Progression Controls:** Radio selectors for *Pending*, *Under Review*, *Approved*, and *Rejected*.
- **Mandatory Rejection Remark Box:** Activated when *Rejected* is selected, enforcing documented administrative reasons for transparency.

```
+-----------------------------------------------------------------------------------------+
| APPLICATION DOSSIER #APP-98234                                                          |
| Applicant: Ramesh Kumar Verma | Scheme: PM-KISAN | Mobile: +91 9876543210               |
+-----------------------------------------------------------------------------------------+
| ATTACHED CITIZEN PROFILE AT SUBMISSION:                                                 |
| - Age: 31 | Gender: Male | State: Uttar Pradesh | District: Varanasi                    |
| - Annual Income: Rs 1,40,000 | Category: OBC | Occupation: Marginal Farmer              |
+-----------------------------------------------------------------------------------------+
| ADMINISTRATIVE DECISION:                                                                |
| ( ) Pending   ( ) Under Review   (*) Approved   ( ) Rejected                            |
|                                                                                         |
| Official Sanction / Rejection Remarks:                                                  |
| [ Verified land possession certificate against revenue records. Approved for grant.   ] |
|                                                                                         |
| [  COMMIT ADMINISTRATIVE DECISION  ]                                                    |
+-----------------------------------------------------------------------------------------+
```

---

# 7. CODES (CORE IMPLEMENTATION MODULES)

---

### 7.1 Algorithmic Multi-Criteria Matching Engine (`src/lib/eligibility.js`)

```javascript
/**
 * Core Algorithmic Eligibility Matching Engine for Yojana Saathi
 * Evaluates demographic citizen profile against multi-attribute scheme criteria.
 */

export function checkEligibility(profile, scheme) {
  if (!profile || !scheme) {
    return {
      eligible: false,
      matchedCriteria: [],
      failedCriteria: [],
      reasons: ["Profile or scheme information is missing."],
    };
  }

  const criteria = scheme.eligibility;
  if (!criteria) {
    return {
      eligible: false,
      matchedCriteria: [],
      failedCriteria: [],
      reasons: ["Structured eligibility criteria are not available for this scheme."],
    };
  }

  const matchedCriteria = [];
  const failedCriteria = [];
  const reasons = [];

  // 1. AGE BOUNDS EVALUATION
  if (criteria.age) {
    const age = calculateAge(profile.dateOfBirth);
    if (age === null) {
      failedCriteria.push("Age");
      reasons.push("Date of birth is missing or invalid in your profile.");
    } else {
      let agePassed = true;
      const minAge = Number(criteria.age.min);
      const maxAge = Number(criteria.age.max);

      if (criteria.age.min !== null && criteria.age.min !== undefined && !Number.isNaN(minAge) && age < minAge) {
        agePassed = false;
        reasons.push(`Minimum age required: ${criteria.age.min} years (Your age: ${age})`);
      }
      if (criteria.age.max !== null && criteria.age.max !== undefined && !Number.isNaN(maxAge) && age > maxAge) {
        agePassed = false;
        reasons.push(`Maximum age allowed: ${criteria.age.max} years (Your age: ${age})`);
      }

      if (agePassed) {
        matchedCriteria.push("Age");
      } else {
        failedCriteria.push("Age");
      }
    }
  }

  // 2. ANNUAL HOUSEHOLD INCOME EVALUATION
  if (criteria.annualIncome) {
    const income = Number(profile.annualIncome);
    if (profile.annualIncome === null || profile.annualIncome === undefined || profile.annualIncome === "" || Number.isNaN(income)) {
      failedCriteria.push("Annual income");
      reasons.push("Annual income is missing or invalid in your profile.");
    } else {
      let incomePassed = true;
      const minIncome = Number(criteria.annualIncome.min);
      const maxIncome = Number(criteria.annualIncome.max);

      if (criteria.annualIncome.min !== null && criteria.annualIncome.min !== undefined && !Number.isNaN(minIncome) && income < minIncome) {
        incomePassed = false;
        reasons.push(`Minimum annual income required: ₹${criteria.annualIncome.min}`);
      }
      if (criteria.annualIncome.max !== null && criteria.annualIncome.max !== undefined && !Number.isNaN(maxIncome) && income > maxIncome) {
        incomePassed = false;
        reasons.push(`Maximum annual income allowed: ₹${criteria.annualIncome.max} (Your income: ₹${income})`);
      }

      if (incomePassed) {
        matchedCriteria.push("Annual income");
      } else {
        failedCriteria.push("Annual income");
      }
    }
  }

  // 3. DEMOGRAPHIC ARRAY CONSTRAINTS
  checkArrayCriteria(profile.gender, criteria.gender, "Gender", matchedCriteria, failedCriteria, reasons);
  checkArrayCriteria(profile.state, criteria.state, "State", matchedCriteria, failedCriteria, reasons);
  checkArrayCriteria(profile.district, criteria.district, "District", matchedCriteria, failedCriteria, reasons);
  checkArrayCriteria(profile.category, criteria.category, "Category", matchedCriteria, failedCriteria, reasons);
  checkArrayCriteria(profile.occupation, criteria.occupation, "Occupation", matchedCriteria, failedCriteria, reasons);
  checkArrayCriteria(profile.employmentStatus, criteria.employmentStatus, "Employment status", matchedCriteria, failedCriteria, reasons);
  checkArrayCriteria(profile.maritalStatus, criteria.maritalStatus, "Marital status", matchedCriteria, failedCriteria, reasons);
  checkArrayCriteria(profile.educationLevel, criteria.educationLevel, "Education level", matchedCriteria, failedCriteria, reasons);
  checkArrayCriteria(profile.residenceType, criteria.residenceType, "Residence type", matchedCriteria, failedCriteria, reasons);

  // 4. DISABILITY STATUS BOOLEAN VALIDATION
  if (criteria.disabilityStatus !== null && criteria.disabilityStatus !== undefined) {
    if (profile.disabilityStatus === null || profile.disabilityStatus === undefined) {
      failedCriteria.push("Disability status");
      reasons.push("Disability status is missing from your profile.");
    } else if (normalizeBoolean(profile.disabilityStatus) === normalizeBoolean(criteria.disabilityStatus)) {
      matchedCriteria.push("Disability status");
    } else {
      failedCriteria.push("Disability status");
      reasons.push("Disability status does not match scheme requirements.");
    }
  }

  return {
    eligible: failedCriteria.length === 0,
    matchedCriteria,
    failedCriteria,
    reasons,
  };
}

function calculateAge(dateOfBirth) {
  if (!dateOfBirth) return null;
  const birthDate = new Date(dateOfBirth);
  if (Number.isNaN(birthDate.getTime())) return null;

  const today = new Date();
  let age = today.getFullYear() - birthDate.getFullYear();
  const monthDifference = today.getMonth() - birthDate.getMonth();
  if (monthDifference < 0 || (monthDifference === 0 && today.getDate() < birthDate.getDate())) {
    age--;
  }
  return age;
}

function checkArrayCriteria(profileValue, criteriaValues, fieldName, matchedCriteria, failedCriteria, reasons) {
  if (criteriaValues === null || criteriaValues === undefined || criteriaValues === "") return;
  const allowedValues = Array.isArray(criteriaValues) ? criteriaValues : [criteriaValues];
  const validValues = allowedValues.filter((val) => val !== null && val !== undefined && val !== "");
  if (validValues.length === 0) return;

  if (profileValue === null || profileValue === undefined || profileValue === "") {
    failedCriteria.push(fieldName);
    reasons.push(`${fieldName} information is missing from your profile.`);
    return;
  }

  const userValue = String(profileValue).trim().toLowerCase();
  const allowedValuesLower = validValues.map((v) => String(v).trim().toLowerCase());

  if (allowedValuesLower.includes(userValue)) {
    matchedCriteria.push(fieldName);
  } else {
    failedCriteria.push(fieldName);
    reasons.push(`${fieldName} does not match scheme requirements.`);
  }
}

function normalizeBoolean(value) {
  if (value === true || value === "true" || value === "True" || value === 1 || value === "1") return true;
  if (value === false || value === "false" || value === "False" || value === 0 || value === "0") return false;
  return value;
}

export function checkAllSchemes(profile, schemes) {
  if (!profile || !Array.isArray(schemes)) return [];
  return schemes.map((scheme) => {
    const result = checkEligibility(profile, scheme);
    return {
      ...scheme,
      eligible: result.eligible,
      reasons: result.reasons,
      matchedCriteria: result.matchedCriteria,
      failedCriteria: result.failedCriteria,
    };
  });
}
```

---

### 7.2 Serverless Eligibility API Route Handler (`src/app/api/schemes/route.js`)

```javascript
import { NextResponse } from "next/server";
import { checkAllSchemes } from "@/lib/eligibility";
import { adminDb } from "@/lib/firebaseAdmin";

export async function POST(request) {
  try {
    const body = await request.json();
    const { profile } = body;

    if (!profile) {
      return NextResponse.json(
        { success: false, error: "Profile information is required." },
        { status: 400 }
      );
    }

    // Fetch active schemes from Firestore via Admin SDK
    const snapshot = await adminDb
      .collection("schemes")
      .where("status", "==", "active")
      .get();

    const schemes = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    // Evaluate algorithmic eligibility across catalog
    const results = checkAllSchemes(profile, schemes);
    const eligibleSchemes = results.filter((scheme) => scheme.eligible === true);

    return NextResponse.json({
      success: true,
      totalSchemes: results.length,
      eligibleCount: eligibleSchemes.length,
      schemes: eligibleSchemes,
      results,
    });
  } catch (error) {
    console.error("Eligibility API error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Unable to determine scheme eligibility." },
      { status: 500 }
    );
  }
}
```

---

### 7.3 Application Management Controller (`src/lib/applications.js`)

```javascript
import { addDoc, collection, doc, getDoc, getDocs, query, serverTimestamp, updateDoc, where } from "firebase/firestore";
import { db } from "@/lib/firebase";

// Create a new citizen benefit application
export async function createApplication(applicationData) {
  try {
    const applicationsRef = collection(db, "applications");
    const application = {
      ...applicationData,
      status: "Pending",
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    const applicationRef = await addDoc(applicationsRef, application);
    return applicationRef.id;
  } catch (error) {
    console.error("Error creating application:", error);
    throw error;
  }
}

// Anti-duplicate application guard
export async function hasUserApplied(uid, schemeId) {
  try {
    const applicationsRef = collection(db, "applications");
    const q = query(
      applicationsRef,
      where("userId", "==", uid),
      where("schemeId", "==", schemeId)
    );
    const snapshot = await getDocs(q);
    return !snapshot.empty;
  } catch (error) {
    console.error("Error checking existing application:", error);
    throw error;
  }
}

// Update status with mandatory rejection audit remark
export async function updateApplicationStatus(applicationId, status, rejectionReason = "") {
  try {
    if (!applicationId) throw new Error("Application ID is required.");

    const allowedStatuses = ["Pending", "Under Review", "Approved", "Rejected"];
    if (!allowedStatuses.includes(status)) {
      throw new Error("Invalid application status.");
    }

    if (status === "Rejected" && !rejectionReason.trim()) {
      throw new Error("A rejection reason is strictly required when declining an application.");
    }

    const applicationRef = doc(db, "applications", applicationId);
    await updateDoc(applicationRef, {
      status,
      rejectionReason: status === "Rejected" ? rejectionReason.trim() : "",
      updatedAt: serverTimestamp(),
    });
  } catch (error) {
    console.error("Error updating application status:", error);
    throw error;
  }
}
```

---

### 7.4 Global Authentication Context Provider (`src/context/AuthContext.jsx`)

```javascript
"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { getUserProfile, logoutUser } from "@/lib/auth";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  async function refreshProfile(uid) {
    try {
      const userProfile = await getUserProfile(uid);
      setProfile(userProfile);
      return userProfile;
    } catch (error) {
      console.error("Error refreshing user profile:", error);
      throw error;
    }
  }

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (currentUser) => {
      try {
        if (currentUser) {
          setUser(currentUser);
          const userProfile = await getUserProfile(currentUser.uid);
          setProfile(userProfile);
        } else {
          setUser(null);
          setProfile(null);
        }
      } catch (error) {
        console.error("Error loading auth state:", error);
        setUser(null);
        setProfile(null);
      } finally {
        setLoading(false);
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <AuthContext.Provider
      value={{ user, profile, loading, refreshProfile, logout: logoutUser }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth must be used inside an AuthProvider");
  return context;
}
```

---

# 8. TABLE STRUCTURE (DATABASE SCHEMA)

Google Cloud Firestore utilizes a distributed NoSQL document-oriented model. The logical schema definitions for the three collections are structured as follows:

---

### 8.1 Collection: `users`
- **Primary Key:** `uid` (Firebase Auth Unique Identifier string)
- **Description:** Stores registered user identities, authorization roles, bookmarked schemes, and demographic profiles.

| Field Name | Data Type | Nullable | Description & Constraints |
| :--- | :--- | :--- | :--- |
| `uid` | `string` | No | Unique identity hash generated by Firebase Authentication. |
| `name` | `string` | No | Citizen's full legal name. |
| `email` | `string` | No | Unique registered email address. |
| `role` | `string` | No | Authorization role: `"user"` (default citizen) or `"admin"`. |
| `savedSchemes` | `array<string>`| Yes | List of scheme ID references bookmarked by the user. |
| `createdAt` | `timestamp` | No | Firestore server timestamp of account creation. |
| `updatedAt` | `timestamp` | No | Timestamp of latest profile mutation. |
| **`profile`** | **`map` (object)** | **Yes** | **Embedded citizen demographic profile (11 attributes):** |
| `profile.dateOfBirth` | `string` | Yes | Format: `YYYY-MM-DD`. Evaluated for chronological age. |
| `profile.gender` | `string` | Yes | `"male"`, `"female"`, `"transgender"`, `"other"`. |
| `profile.state` | `string` | Yes | State of legal domicile (e.g., `"Uttar Pradesh"`). |
| `profile.district` | `string` | Yes | District of legal residence (e.g., `"Varanasi"`). |
| `profile.annualIncome`| `number` | Yes | Total annual household income in Indian Rupees. |
| `profile.occupation` | `string` | Yes | Trade or vocation (e.g., `"Farmer"`, `"Student"`, `"Artisan"`). |
| `profile.employmentStatus`| `string` | Yes | `"Employed"`, `"Unemployed"`, `"Self-Employed"`, `"Student"`. |
| `profile.category` | `string` | Yes | Caste classification: `"General"`, `"OBC"`, `"SC"`, `"ST"`, `"EWS"`.|
| `profile.maritalStatus`| `string` | Yes | `"Single"`, `"Married"`, `"Widowed"`, `"Divorced"`. |
| `profile.educationLevel`| `string` | Yes | Educational attainment (e.g., `"10th"`, `"Graduate"`). |
| `profile.residenceType`| `string` | Yes | Domicile classification: `"Rural"` or `"Urban"`. |
| `profile.disabilityStatus`| `boolean` | Yes | `true` if Person with Disability (PwD); otherwise `false`. |
| `profile.phone` | `string` | Yes | 10-digit mobile contact number. |

---

### 8.2 Collection: `schemes`
- **Primary Key:** `id` (Auto-generated or sanitized slug string)
- **Description:** Stores government welfare programs, guidelines, benefits, and eligibility rules.

| Field Name | Data Type | Nullable | Description & Constraints |
| :--- | :--- | :--- | :--- |
| `id` | `string` | No | Unique scheme identifier. |
| `name` | `string` | No | Official title of the government scheme. |
| `slug` | `string` | No | URL-safe slug for dynamic routing (`/schemes/[id]`). |
| `description` | `string` | Yes | Comprehensive overview of the initiative. |
| `benefits` | `string` | Yes | Description of financial or material assistance. |
| `eligibilityText`| `string` | Yes | Original text of eligibility criteria from the official gazette. |
| `application` | `string` | Yes | Step-by-step instructions on how to apply. |
| `documents` | `array<string>`| Yes | List of mandatory verification documents. |
| `level` | `string` | No | Government level: `"Central"` or `"State"`. |
| `categories` | `array<string>`| Yes | Target sectors (e.g., `["Agriculture", "Financial Aid"]`). |
| `tags` | `array<string>`| Yes | Search keywords for indexing. |
| `status` | `string` | No | Operational status: `"active"` or `"inactive"`. |
| `createdBy` | `string` | Yes | Admin UID who cataloged the scheme. |
| `createdAt` | `timestamp` | No | Server timestamp of scheme creation. |
| `updatedAt` | `timestamp` | No | Server timestamp of last criteria modification. |
| **`eligibility`** | **`map` (object)** | **No** | **Structured rules evaluated by the matching engine:** |
| `eligibility.age` | `map` | Yes | Nested map: `{ min: number, max: number }`. |
| `eligibility.annualIncome`| `map` | Yes | Nested map: `{ min: number, max: number }`. |
| `eligibility.gender` | `array<string>`| Yes | Allowed genders (e.g., `["female"]`). Empty if all allowed. |
| `eligibility.state` | `array<string>`| Yes | Qualifying states. Empty if open pan-India. |
| `eligibility.district`| `array<string>`| Yes | Qualifying districts for targeted state directives. |
| `eligibility.category`| `array<string>`| Yes | Qualifying caste categories (e.g., `["SC", "ST"]`). |
| `eligibility.occupation`| `array<string>`| Yes | Qualifying professions (e.g., `["Farmer", "Weaver"]`). |
| `eligibility.employmentStatus`| `array<string>`| Yes | Qualifying employment classifications. |
| `eligibility.maritalStatus`| `array<string>`| Yes | e.g., `["Widowed"]` for widow pension schemes. |
| `eligibility.educationLevel`| `array<string>`| Yes | Qualifying minimum education levels. |
| `eligibility.residenceType`| `array<string>`| Yes | `["Rural"]`, `["Urban"]`, or both. |
| `eligibility.disabilityStatus`| `boolean` | Yes | `true` if scheme is reserved exclusively for Divyangjan. |

---

### 8.3 Collection: `applications`
- **Primary Key:** `id` (Auto-generated Firestore document ID)
- **Description:** Records citizen scheme benefit submissions, attached profile snapshots, and administrative decisions.

| Field Name | Data Type | Nullable | Description & Constraints |
| :--- | :--- | :--- | :--- |
| `id` | `string` | No | Unique application record identifier. |
| `userId` | `string` | No | Foreign Key $\rightarrow$ `users.uid`. |
| `userName` | `string` | No | Applicant name at submission. |
| `userEmail` | `string` | No | Applicant email address. |
| `schemeId` | `string` | No | Foreign Key $\rightarrow$ `schemes.id`. |
| `schemeName` | `string` | No | Title of the applied welfare program. |
| `phone` | `string` | No | Contact telephone number. |
| `address` | `string` | No | Full residential mailing address. |
| `reason` | `string` | Yes | Citizen's statement of need/justification. |
| `profile` | `map` (object) | No | Immutable snapshot of citizen's 11 demographic attributes at time of submission. |
| `status` | `string` | No | Current review stage: `"Pending"`, `"Under Review"`, `"Approved"`, `"Rejected"`. Default: `"Pending"`. |
| `rejectionReason`| `string` | Yes | Mandatory explanation provided by the administrative officer if rejected. |
| `createdAt` | `timestamp` | No | Server timestamp of application submission. |
| `updatedAt` | `timestamp` | No | Server timestamp of last administrative decision update. |

---

# 9. TESTING & QUALITY ASSURANCE

Testing was conducted across **Unit Testing, Integration Testing, and User Acceptance Testing (UAT)** to ensure algorithmic accuracy, security rule isolation, and end-to-end reliability.

---

### 9.1 Test Execution Table

| Test ID | Module / Component | Test Scenario / Objective | Input Data | Expected Result | Actual Result | Status |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| **TC01** | Authentication | Register citizen with valid credentials | Name: `"Anita Sharma"`, Email: `"anita@test.com"`, Pwd: `"Pass@1234"` | Account created in Auth, document created in `users` collection | Account & document created successfully | **PASS** |
| **TC02** | Authentication | Register with duplicate email | Email: `"anita@test.com"` | Registration fails with `auth/email-already-in-use` | Caught error, alert shown | **PASS** |
| **TC03** | AuthGuard | Unauthenticated access to `/dashboard` | Direct URL navigation without session | Redirected immediately to `/login` | Redirected to `/login` | **PASS** |
| **TC04** | AuthGuard | Citizen accessing administrative `/admin` | User with role `"user"` navigating to `/admin` | Access blocked, renders Unauthorized screen | Access blocked | **PASS** |
| **TC05** | Profile | Profile completeness evaluation | 10 of 11 fields filled (Income missing) | `isProfileComplete()` returns `false`, progress = 91% | Returns `false`, progress = 91% | **PASS** |
| **TC06** | Profile | Complete profile evaluation | All 11 attributes filled | `isProfileComplete()` returns `true`, progress = 100% | Returns `true`, badge rendered | **PASS** |
| **TC07** | Eligibility Engine | Age bounds check - applicant under min age | DOB = `2012-01-01` (Age 14), Scheme min age = 18 | `eligible: false`, `failedCriteria: ["Age"]` | Flagged failed with age explanation | **PASS** |
| **TC08** | Eligibility Engine | Age bounds check - applicant qualifies | DOB = `1995-05-10` (Age 30), Scheme age = 18–60 | `eligible: true`, `matchedCriteria: ["Age"]` | Passed age criterion | **PASS** |
| **TC09** | Eligibility Engine | Income ceiling check - income exceeds cap | Income = ₹3,00,000, Scheme max income = ₹2,00,000 | `eligible: false`, `failedCriteria: ["Annual income"]` | Flagged failed with income explanation | **PASS** |
| **TC10** | Eligibility Engine | Demographic array check - Category mismatch | User Category = `"General"`, Scheme Category = `["SC", "ST"]` | `eligible: false`, `failedCriteria: ["Category"]` | Flagged failed with category explanation | **PASS** |
| **TC11** | Eligibility Engine | Demographic array check - State restriction | User State = `"Bihar"`, Scheme State = `["Maharashtra"]` | `eligible: false`, `failedCriteria: ["State"]` | Flagged failed with state explanation | **PASS** |
| **TC12** | Eligibility Engine | Disability status check | User PwD = `false`, Scheme PwD = `true` | `eligible: false`, `failedCriteria: ["Disability status"]` | Flagged failed with disability explanation | **PASS** |
| **TC13** | Eligibility Engine | Fully qualified applicant | All 11 criteria meet scheme bounds | `eligible: true`, `failedCriteria: []` | Scheme placed in Eligible Tab | **PASS** |
| **TC14** | Scheme Catalog | Keyword search functionality | Query: `"Kisan"` | Returns only schemes with "Kisan" in title/tags | 14 matching schemes returned | **PASS** |
| **TC15** | Application | Citizen application submission | Valid phone, address, and profile snapshot | Document added to `applications` with `status: "Pending"` | Document added, ID returned | **PASS** |
| **TC16** | Application | Duplicate application submission prevention | Re-submitting for same `schemeId` by same `uid` | Blocked by `hasUserApplied()`, renders alert | Submission blocked | **PASS** |
| **TC17** | Bookmarking | Save/Unsave scheme toggle | User clicks bookmark icon on scheme card | `savedSchemes` array updated in `users/uid` document | Array updated in Firestore | **PASS** |
| **TC18** | Admin Review | Welfare officer approves application | Status updated to `"Approved"` | Firestore status updated to `"Approved"`, citizen sees green badge | Status updated successfully | **PASS** |
| **TC19** | Admin Review | Rejecting application without reason | Status = `"Rejected"`, `rejectionReason = ""` | Operation blocked with error: "Rejection reason required" | Blocked with validation error | **PASS** |
| **TC20** | Admin Review | Rejecting application with valid remark | Status = `"Rejected"`, remark = `"Income exceeds limit"` | Record updated with status & remark | Record updated successfully | **PASS** |

---

# 10. FUTURE ENHANCEMENTS

While Yojana Saathi provides a robust, production-ready foundation for welfare discovery and tracking, several technical enhancements are planned for future versions:

1. **Multilingual Voice Assistant Powered by Bhashini AI:**
   Integrate the Government of India's **Bhashini (National Language Translation Mission) API** to enable voice-based interactions in 22 scheduled Indian languages (including Hindi, Bengali, Tamil, Telugu, Marathi, Gujarati, Kannada, and Urdu). Illiterate citizens can simply speak into their mobile phones (*"I am a 40-year-old widow from Gorakhpur, what schemes can I get?"*) and receive spoken audio guidance.

2. **Direct DigiLocker & Aadhaar e-KYC Integration:**
   Partner with the **National e-Governance Division (NeGD)** to link DigiLocker APIs. Instead of manual self-declaration, citizens can authenticate via Aadhaar OTP to automatically verify income certificates, caste certificates, and land ownership records directly from issuer repositories.

3. **Automated SMS & WhatsApp Proactive Alerts:**
   Integrate cloud telephony APIs (such as Gupshup or Twilio) to notify citizens via WhatsApp or SMS whenever a new government scheme matching their demographic profile is launched by Central or State ministries.

4. **Offline-First Progressive Web App (PWA) with Local Sync:**
   Implement Service Workers, Background Sync, and IndexedDB caching to enable field workers in rural areas with poor internet connectivity to collect citizen applications offline and automatically synchronize them when a network connection is re-established.

5. **Direct Benefit Transfer (DBT) & PFMS Integration:**
   Integrate with the **Public Financial Management System (PFMS)** and Unified Payments Interface (UPI) to enable tracking of direct bank transfers directly within the application tracking console.

---

# 11. BIBLIOGRAPHY & REFERENCES

### Academic Literature & Technical Documentation
1. **Next.js 16 Documentation**, Vercel Inc., *App Router Architecture, Server Components, and Edge API Handlers*, Available at: `https://nextjs.org/docs` (Accessed October 2025).
2. **React 19 Official Guide**, Meta Platforms Inc. & Open Source Community, *Optimistic UI, Actions, and Hooks Reference*, Available at: `https://react.dev` (Accessed October 2025).
3. **Google Cloud Firestore Architecture Whitepaper**, Google LLC, *Designing Scalable NoSQL Document Databases and Security Rules*, Available at: `https://firebase.google.com/docs/firestore` (Accessed November 2025).
4. **Tailwind CSS v4 Engine Guide**, Tailwind Labs Inc., *Next-Generation Utility Styling and Theme Tokens*, Available at: `https://tailwindcss.com` (Accessed November 2025).
5. **Pressman, Roger S. & Maxim, Bruce R.**, *Software Engineering: A Practitioner's Approach*, 9th Edition, McGraw-Hill Education, 2020.
6. **Sommerville, Ian**, *Software Engineering*, 10th Edition, Pearson Education, 2016.

### Government Portals & Policy Frameworks
7. **myScheme National Platform**, Ministry of Electronics and Information Technology (MeitY), Government of India, Available at: `https://www.myscheme.gov.in` (Accessed September 2025).
8. **National Portal of India**, National Informatics Centre (NIC), Government of India, Available at: `https://www.india.gov.in` (Accessed September 2025).
9. **Digital India Programme**, Ministry of Electronics and Information Technology (MeitY), Government of India, *e-Kranti: Electronic Delivery of Services*, Available at: `https://www.digitalindia.gov.in` (Accessed October 2025).
10. **The Digital Personal Data Protection Act, 2023 (Act No. 22 of 2023)**, Ministry of Law and Justice, Government of India, Gazette of India, August 2023.

### Open Data Sources
11. **Indian Government Schemes Dataset**, Kaggle Open Datasets Repository, Curated by Jainam Gada, Available at: `https://www.kaggle.com/datasets/jainamgada45/indian-government-schemes` (Accessed November 2025).
