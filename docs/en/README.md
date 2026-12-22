# Resume

## Basic Information

| Key           | Value                                                                    |
| ------------- | ------------------------------------------------------------------------ |
| Name          | Takaya Ebino                                                             |
| Date of Birth | March 18, 1999                                                           |
| Education     | Osaka University, School of Engineering, Applied Science and Engineering |

---

## Social Media Accounts

<p>
  <a href="https://github.com/takaya787" target="_blank"><img alt="Github" src="https://img.shields.io/badge/takaya787-%2312100E.svg?&style=flat-square&logo=Github&logoColor=white" /></a>
  <a href="https://qiita.com/takaya787" target="_blank"><img alt="Medium" src="https://img.shields.io/badge/takaya787-55C500.svg?&style=flat-square&logo=qiita&logoColor=white" /></a>
</p>

---

## Summary & Key Strengths

Software engineer with **over 4 years of full-stack development experience** across both entertainment and fintech. At my first company, DeNA, I developed the live streaming service Voice Pococha; at my second, STORES, I design and migrate payment and payout platforms.

**Core Strengths:**

- User-facing product development in entertainment (Voice Pococha, Rails/Vue) and introduction of new payment methods (Amazon Pay, Apple Pay, Google Pay)
- Design and implementation of payment and payout platforms in fintech (GMO, Stripe, 3D Secure), with domain knowledge of the entire platform including merchant screening
- Defined release strategies that completed, with zero downtime and phased rollouts, a payment migration (Stripe→GMO) for a service with monthly GMV of about 1.5 billion yen and an integration into the company-wide payout platform
- Team management of 7 members as Scrum Master, and Tech Lead experience for teams of 2–3
- Full-stack development using Ruby on Rails, Java/Spring Boot, TypeScript (React/Vue)

---

## Self-Introduction

**Engineer who can own both entertainment product development and fintech platform reliability**

At my first company, DeNA, I developed user-facing features for the live streaming service Voice Pococha, serving as Development Leader in my second year and Scrum Master in my third. I also introduced three payment methods — Amazon Pay, Apple Pay, and Google Pay — handling money-related implementation even in the entertainment domain.

At my second company, STORES, I shifted my focus to fintech and completed a zero-downtime payment migration from Stripe to GMO for a service with monthly GMV of about 1.5 billion yen. I mainly owned payments, up to defining the release strategy, and have since consistently worked on payments and payouts — leading the payment rate revision release and serving as Tech Lead for the integration into the company-wide payout platform.

My strength is having the judgment for both: entertainment development that delivers user experiences quickly, and fintech platform development that can neither stop nor make mistakes. I can tackle technical challenges that demand reliability, such as 3D Secure redirects with server-side state management, third-party card data migration with integrity verification, and zero-downtime migration through dual writes and automated reconciliation. Going forward, I aim to build on this experience to take part in building larger-scale platforms and in technical decision-making.

---

## Technical Skills

### Languages

<p>
  <img alt="Ruby" src="https://img.shields.io/badge/-Ruby-CC342D?style=flat-square&logo=Ruby&logoColor=white" />
  <img alt="Java" src="https://img.shields.io/badge/Java-ED8B00?style=flat-square&logo=Java&logoColor=white" />
  <img alt="TypeScript" src="https://img.shields.io/badge/-TypeScript-007ACC?style=flat-square&logo=typescript&logoColor=white" />
  <img alt="JavaScript" src="https://img.shields.io/badge/-JavaScript-F7DF1E?style=flat-square&logo=JavaScript&logoColor=white" />
</p>

### Frameworks & Technologies

<p>
  <img alt="Ruby-on-Rails" src="https://img.shields.io/badge/-Rails-CC0000?style=flat-square&logo=Ruby-on-Rails&logoColor=white" />
  <img alt="SpringBoot" src="https://img.shields.io/badge/SpringBoot-6DB33F?style=flat-square&logo=Spring&logoColor=white">
  <img alt="React" src="https://img.shields.io/badge/-React-45b8d8?style=flat-square&logo=react&logoColor=white" />
  <img alt="Vue" src="https://img.shields.io/badge/-Vue.js-4FC08D?style=flat-square&logo=Vue.js&logoColor=white" />
  <img alt="Docker" src="https://img.shields.io/badge/-Docker-46a2f1?style=flat-square&logo=docker&logoColor=white" />
  <img alt="AWS" src="https://img.shields.io/badge/AWS-%23FF9900.svg?logo=amazon-aws&style=flat" />
  <img alt="CircleCI" src="https://img.shields.io/badge/CircleCI-%23161616.svg?logo=circleci&style=flat" />
</p>

### Design & Infrastructure

- System design with eventual consistency across multiple services in microservice architecture
- Infrastructure construction and maintenance in AWS environments

---

## Professional Experience

### STORES, Inc. | Software Engineer (February 2025 - Present)

**[Project 1] STORES Payment and STORES Integration Enhancement**
_Period: February 2025 - May 2025 | Team Size: 8 people | Technology: Java 8, Spring Boot | Role: Member_

**Purpose:**

- **Enhancing product value through strengthened inter-service integration**

**Responsibilities:**

- Implemented STORES login support for STORES Payment using OIDC
- Developed data integration features with STORES onboarding service
- Handled service design with eventual consistency across multiple services in STORES' microservice architecture

---

**[Project 2] STORES Reservation Payment System (PSP) Migration**
_Period: June 2025 - June 2026 | Team Size: 4 people | Technology: Rails 8, Ruby 3.4 | Role: Member_

**Overview:**

- **Migrated the PSP from Stripe to GMO Payment Gateway (GMO PG) for STORES Reservation, a service with monthly GMV of approximately 1.5 billion yen, covering all merchants capable of advance payment (tens of thousands of merchants)**
- The goal was to reduce payment fees by tens of millions of yen per year by moving payouts to an in-house payout platform, and to improve operations through in-house systems

**Role:**

- The PSP migration project comprised three epics — payments, screening, and payouts. I mainly owned payments and defined the payment release strategy, and also contributed to development of the payout epic

**Challenges and Constraints:**

- About 80% of payments were monthly tuition charges, concentrated between midnight and 5 a.m. on the first day of each month. Migrating without stopping these tuition payments was the biggest constraint
- Stripe had handled merchant screening itself, so moving to GMO PG required building an in-house screening system

**Migration Decisions:**

- Separated screening and payouts into their own platforms, building the payout platform from scratch with future unification of payout functions in mind
- Chose the merchant, not the store, as the migration unit. Migrating store by store would have left some stores of the same merchant able to take payments and others not, which would have been hard to explain to customers; a unified experience per customer was preferable. Card data was also shared within a merchant, so the granularity of card migration was aligned with the payment switch
- Started new merchants on GMO PG from the outset to validate behavior, then migrated existing merchants in five batches to limit the impact on tuition payments

**Execution:**

- Designed and implemented the redirect mechanism for 3D Secure authentication and server-side payment state management
- Migrated card data through a third-party transfer between Stripe and GMO PG; our side submitted the target IDs, mapped them to our user IDs, and re-registered cards based on the transfer results. After re-registration, asynchronously verified every migrated user, confirming from the last four digits and brand that the correct card was registered with GMO PG
- Built the payout platform: payout amount management, bank account registration, creation of payout schedules and payout data, and a GraphQL API receiving the event data that payouts are based on

**Difficulties Faced:**

- About three months after release, an inquiry revealed that Amex cards alone could not complete payments. Amex security codes are four digits, but card data had been tokenized at the point three digits were entered. The test environment did not validate security codes, so the issue did not reproduce there, and the error was indistinguishable from fraudulent card use, which delayed detection
  - Response: prepared a test merchant in the production environment usable with all brands, and added payment confirmation for each brand to the test items

**Outcomes:**

- Completed the migration of tens of thousands of merchants with no downtime and no maintenance window
- Enabled inquiry handling that was impossible through Stripe, such as redoing a payout for a specific merchant, on the in-house platform
- This payout platform later took on the online store business as well, becoming the company-wide payout platform

---

**[Project 3] STORES Reservation Payment Fee Reduction for SMBs**
_Period: July 2026 - August 2026 | Team Size: 2 people | Technology: Rails 8, Ruby 4.0 | Role: Lead Engineer_

**Overview:**

- **Revising payment rates for all stores alongside a plan change, reducing payment fees for SMBs that meet the application criteria**
- The fee reduction covered about 30% of all stores (tens of thousands); the eligibility criteria came from the business side and the rate structure from the planning team

**Role:**

- As Lead Engineer, set the overall direction, then split the work in a team of 2 into external-system integration around plans and internal data around rates; personally implemented the internal data side

**Challenges and Constraints:**

- Switch the prepayment rates of all merchants uniformly to the new rates from 00:00 on the release date
- Rates also change through user flows such as plan applications, so concurrent changes had to be reflected without gaps

**Key Decisions:**

- Together with the PM, treated the release as a must-ship and set the scope by separating what was required at release from what was not
- Pre-registered the new rates with the release date as their effective date, and in user flows fixed the effective date to max(release date, current time), migrating all merchants at once with no missed updates

**Execution:**

- Introduced a scheduled batch that verifies post-payment rates and an audit trail of rate diffs, so incorrect rates could be detected and traced early after release

**Results:**

- Completed the migration of all merchants to the new rates with zero rate errors at release
- The scheduled batch detected cases where rates were not propagated from an external system on the first payment, allowing them to be resolved before reaching user inquiries

---

**[Project 4] STORES Online Shop Payout System Platform Integration**
_Period: August 2026 - December 2026 | Team Size: 3 people | Technology: Rails, MongoDB | Role: Tech Lead_

**Overview:**

- **Consolidating the EC business's payout processing, which ran on a dedicated EC-only system, into the company-wide payout platform already used by other businesses**
- Covered monthly payouts and same-day payouts (early access to sales proceeds), involving millions of sales records and monthly payouts in the billions of yen

**Role:**

- Served as Tech Lead in a team of 3, responsible for design, migration planning, implementation, QA, and coordination with related departments

**Challenges and Constraints:**

- Keep the payout dates and amounts visible to merchants unchanged through the migration
- Migrate without downtime while payments were continuously being processed
- Guarantee the correctness of payout amounts before and after the migration, since payout errors directly affect merchants' cash flow
- The legacy system and the new platform shared the same MongoDB, so the migration meant switching which system handles payout processing on the same database rather than moving data to a different database

**Key Decisions:**

- Released first a flow in which newly opened merchants receive payouts on the new platform from the start
- For existing merchants, set up a period of dual writes in which the legacy and new payout processing recorded their results to different tables in the same data store (MongoDB), and adopted a phased rollout that allowed switchover and rollback per merchant
- Defined the migration criterion as "unpaid balances match across both systems," and advanced to each next phase only after automated reconciliation of the records in both tables showed no discrepancies

**Execution:**

- Inventoried business requirements and decided, for each process unique to the legacy system, whether to consolidate it into the shared platform or retire it, finalizing the integration scope in agreement with business stakeholders
- Systematized verification to guarantee migration quality: automated QA with AI agents to compare old and new payout results in a production-equivalent environment, and rehearsed the production migration schedule in advance
- Drove cross-department consensus building and the design of migration operations, reaching agreement with accounting, customer support, PMs, and the payout operations team on bank accounts, operations, customer-facing messaging, and the year-end payout schedule

**Results:**

- Completed the migration of all merchants, unifying the EC-only payout processing on the shared platform
- Reduced the operational burden of payout processing and laid the foundation for future payout feature development

---

### DeNA Co., Ltd. | Software Engineer (April 2022 - January 2025)

**[Project] Voice Pococha**
_Period: July 2022 - January 2025 | Team Size: 7 people | Technology: Rails 6, Vue(TypeScript)_

**Year 1 (July 2022 - June 2023): Engineer**

**Responsibilities:**

- Server development, database design, and AWS infrastructure operations for a high-traffic live streaming application

**Year 2 (July 2023 - June 2024): Development Leader**

**Purpose:**

- **Delivering a major feature update with a 4-member development team**

**Responsibilities:**

- **Project progress management and coordination as development leader for 6-month projects**
- Database design for new features considering scalability
- Progress management of team development using Scrum methodology

**Year 3 (July 2024 - January 2025): Scrum Master & Engineer**

**Purpose:**

- **Improving development productivity of a 7-member engineering team**
- **Improving profit margins by introducing new payment methods**

**Responsibilities:**

- Progress management of member tasks for each sprint
- Support for task estimation and sprint planning
- Led the project to introduce new payment methods
  - Implementation of Amazon Pay payment functionality
  - Implementation of Apple Pay payment functionality using GMO Payment Gateway
  - Implementation of Google Pay payment functionality using GMO Payment Gateway

---
