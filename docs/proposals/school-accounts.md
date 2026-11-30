# Proposal: school accounts, saved progress and a teacher dashboard

Status: **agreed on 28 November 2026; on hold since 30 November 2026.** The owner will choose
between Fasthosts and a managed service later in the project, so nothing is built yet. The
owner's answers are in:

- sold by a sole trader;
- `jedhunt.co.uk` for now;
- leavers deleted on the next 1 September;
- six roles, including heads of maths and parents.

Nothing here is built yet.

## Why

Learn Maths keeps each pupil's progress only in their browser. That's private and simple, but a
teacher can't see how their class is doing, and a pupil who changes device starts again. To sell
Learn Maths to schools, it needs:

- school, staff, pupil and parent accounts;
- progress saved to a server;
- a dashboard for teachers, and a simple one for parents;
- a way to run all of this that is secure and meets UK GDPR.

This proposal sets out how, in small steps. Each step lists the jobs only the owner can do, with
plain instructions.

## What this changes

`CLAUDE.md` promises "no accounts, no tracking and no pupil data leaves the device". That stays
true for anyone who uses Learn Maths **without logging in** (guest mode). Pupils whose school has
an account log in, and their progress is saved on our server so their teachers, and parents the
school links to them, can see it.
`CLAUDE.md` and the Learn Maths privacy page will be reworded to say exactly this.

## Decisions

1. **Guest mode stays.** Anyone can still use Learn Maths with no account, with progress kept on
   the device as now. Logging in adds saving to the server and teacher tracking.

2. **Built around schools.** A school is a customer. Every person and class belongs to exactly one
   school, and the server checks this on every request, so one school can never see another
   school's data.

3. **Six roles,** each seeing only what it needs.

   | Role          | Who                                | What they can see and do                                                                                                                                  |
   | ------------- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- |
   | Owner         | You                                | Create schools after a sale, invite each school's first admin, see usage counts. Can't see pupils' names or progress.                                     |
   | School admin  | Someone the school chooses         | Everything in the school: every class, pupil and staff member. Invite and remove staff, choose their roles, move pupils up a year, export or delete data. |
   | Head of maths | The head of department             | Every maths class and pupil in the school, and every dashboard. Make classes and give them to teachers.                                                   |
   | Teacher       | Any maths teacher                  | Only their own classes: add pupils, print login cards, reset pupils' passwords, see those classes' dashboards.                                            |
   | Pupil         | Years 7 to 11                      | Log in and do lessons. Sees only their own progress.                                                                                                      |
   | Parent        | A parent or carer the school links | A simple web page of their own child's progress (or each child's, for siblings). Nothing about any other pupil.                                           |

   A school can have more than one admin, and one person can be both an admin and a teacher.

4. **Teachers make pupil logins.** Pupils need no email address.
   - **Adding pupils:** the teacher pastes in first names and initials, and the app makes each a
     username (such as `amy.k7`) and an easy password of three words (such as `river-lamp-seven`).
   - **Login cards:** the app prints one card per pupil.
   - **Logging in:** a pupil types the school's code, their username and their password.
   - **Later:** "Sign in with Google" or "Sign in with Microsoft" can come after the first sales,
     because schools may ask for it.

5. **Staff log in with email and password, and a code from an authenticator app (two-factor
   authentication).**
   - **When it's needed:** the code is required for you, school admins and heads of maths, and
     offered to teachers.
   - **How staff join:** they're invited by email and set their own password.

6. **Parents are linked by the school, never by searching for a name.**
   - **The parent code:** the teacher or admin prints a letter for each pupil with a one-time
     parent code. It works once and expires after 30 days.
   - **Joining:** the parent makes an account with their email and a password, then types the code
     to link it to their child. A parent with two children at the school types both codes.
   - **Removing a link:** a school admin can see and remove any parent's link, for example if a
     court order means a parent mustn't have access.
   - **The parent page:** lessons done this week and this term, the pupil's streak, the topics
     finished, and two or three things to practise next. It has no class lists, rankings or
     comparisons with other pupils.
   - **What we keep about a parent:** their email, a hashed password and which children they're
     linked to. Their account is deleted when their last linked child's is.

7. **Store as little as possible about pupils.** We keep only:
   - a display name (first name and last initial);
   - their username;
   - a scrambled form of their password (a hash);
   - their year and class;
   - their progress.

   We keep no surname, date of birth, email, address, gender or special-needs information. The
   less we hold, the less can leak, and the easier the school's GDPR checks are.

8. **Where it runs.**
   - **The app:** it stays on GitHub Pages as now. It holds no personal data.
   - **The server:** a small login-and-progress server (an API) runs on the Fasthosts web hosting
     package, at `api.learnmaths.jedhunt.co.uk`. It's written in PHP because that's what the
     package runs, and it talks to the Fasthosts MySQL database.
   - **Pupil data:** it all stays in the UK, in Fasthosts's data centres.

9. **Two copies of everything.**
   - **A staging copy** (`api-staging…`, with its own database) holds test accounts with made-up
     names only.
   - **The live copy** holds real schools.
   - **No mixing:** real pupil data is never copied into staging or into this repository.

10. **The school is in charge of its data; we look after it for them.** In GDPR terms the school is
    the _data controller_ and you, as a sole trader, are the _data processor_. Schools will
    expect three documents from us: a data processing agreement, a privacy notice and a short
    security statement (see step 6).

11. **Progress is saved as it happens.**
    - **While logged in:** the app still keeps progress in the browser, so it works on a poor
      connection. Each finished lesson is also sent to the server.
    - **Logging in on another device:** the app loads the pupil's progress from the server.
    - **Guest progress:** it's never uploaded unless the pupil chooses to, when they first log in.

12. **Leavers are deleted on the next 1 September.**
    - **The rule:** a pupil who leaves the school is deleted on the first 1 September after they
      leave. That covers Year 11 leavers and pupils who move school partway through a year.
    - **What's deleted:** their account, progress and parent links.
    - **An example:** a Year 11 pupil who leaves in July 2027 is deleted on 1 September 2027.
    - **Before then:** pupils who've left can't log in, but the school can still see and export
      their results.
    - **Warning the school:** the school admin is reminded in July which pupils will be deleted.

## Security from the start

The design builds these in from the start:

- **Passwords:** stored only as Argon2id hashes, using PHP's built-in `password_hash`. They're
  never stored as written, never put in logs and never sent by email.
- **Who sees what:** the server checks every request against the person's role and school: a
  teacher's own classes, a head of maths's department, a parent's own linked children. Tests try
  each role against data it mustn't see.
- **Logins:**
  - **Limits on guessing:** repeated wrong passwords slow the account down, then lock it for a
    while.
  - **Login cookies:** they can't be read by page code and are only sent over HTTPS.
  - **Ending sessions:** a session ends after a period of no use.
- **Database queries:** every one uses prepared statements, so typed-in text can never change a
  query (no SQL injection). Every one is also limited to the user's own school.
- **The database user:** the API's database user can only read and write its own tables. It can't
  create or drop tables. A separate user runs the changes to the tables (migrations).
- **Secrets:** database passwords and keys live in a settings file on the server, outside the
  website's public folder. They're never in GitHub.
- **Cross-site requests:** the server only accepts requests from the Learn Maths app's own
  address, with protection against forged requests from other sites (CSRF).
- **Audit log:** a log records logins, password resets, exports and deletions. It never records
  what pupils answered.
- **Backups:**
  - **How often:** a nightly database backup, kept for 30 days.
  - **Testing:** restoring from a backup is tried once a term to prove it works.
- **Updates:**
  - **Dependencies:** they're kept up to date, and GitHub's Dependabot warns of known problems.
  - **Tests:** automated tests check that one school can never read another school's data.
- **Before the first paid school:**
  - an independent penetration test (a check by security testers);
  - **Cyber Essentials** certification, which many schools and councils ask suppliers for.

## Steps

Each step is a separate pull request, checked in the browser as now. **Your jobs** are the things
only you can do. I write the code, tests and documents.

### Step 0. Paperwork, before any real school's data

None of these needs any code. The owner will do them once there's a working example on staging.
Staging holds only made-up data, so building can go ahead before they're done. They **must** be
done before the first real school's data goes into the live copy.

1. **Register with the ICO.** Go to ico.org.uk, search "data protection fee", and pay the fee for a
   small organisation (about £52 a year; check the current amount). You need this before you hold
   anyone's personal data in a business.
   Register in your own name as a **sole trader**. You can add "trading as Learn Maths".
2. **Tell HMRC you're self-employed** if you haven't already. Search "register as a sole trader"
   on gov.uk.
3. **Get insurance quotes** for professional indemnity and cyber cover. As a sole trader you are
   personally responsible for the business's debts and claims, so this matters more than it would
   for a company. Schools sometimes ask to see it.

### Step 1. Set up Fasthosts (your jobs, with these instructions)

In the Fasthosts control panel:

1. **Check what's included.** Under your hosting package, check that it includes:
   - at least **two MySQL databases**;
   - **PHP 8.2 or newer**;
   - **SFTP or SSH** access;
   - **scheduled tasks (cron jobs)**.

   Tell me if any are missing.

2. **Make two databases:** `learnmaths_staging` and `learnmaths_live`.
   - **Passwords:** for each, Fasthosts shows a host name, database name, user name and password.
     Keep these in a password manager, not in an email or a document.
   - **Don't paste them into chat with me.** At step 2 I'll show you where they go.
3. **Make two subdomains,** `api-staging.learnmaths.jedhunt.co.uk` and
   `api.learnmaths.jedhunt.co.uk`, each pointing to its own new folder. If `jedhunt.co.uk`'s DNS
   isn't at Fasthosts, add the records where it is; I'll tell you which.
4. **Turn on SSL** (the free certificate) for both subdomains, so they work over HTTPS.
5. **Set PHP 8.2 or newer** for both folders.
6. **Make an SFTP login** limited to those two folders, for automatic deploys from GitHub. Add its
   details to the repository's GitHub **Settings → Secrets and variables → Actions**. I'll give you
   the exact names to use. Secrets saved there are never shown again, not even to me.
7. **Turn on backups,** if your package offers automatic database backups.

### Step 2. The server and test accounts (staging only)

I build the PHP API:

- the database tables;
- logins for all six roles, and the checks on who sees what;
- an **owner console**, to create a school and invite its admin;
- tests that prove each school only sees its own data;
- automatic deploys to staging when a pull request merges.

I add a script that fills staging with a made-up **Demo School**:

- an admin and a head of maths;
- two teachers;
- three classes;
- about 60 pupils with invented names and some progress, so the dashboards have something to show;
- two parents, one of them with two children.

**Your jobs:**

- Log in as each role on staging and try things. Make a class, print cards, reset a password,
  link a parent, and log in as a pupil.
- Check each role sees what it should and nothing more. For example, a teacher shouldn't see
  another teacher's class.
- Keep your own owner login protected with an authenticator app (such as Microsoft Authenticator
  or Google Authenticator).

### Step 3. Logging in to Learn Maths

In the app:

- **The welcome screen:** it gets a "Log in with your school" option next to "Just practise".
- **After logging in,** the pupil sees their own progress, and it's saved to the server as they go.
- **Guest mode** is unchanged.
- **Moving guest progress:** a pupil who used it as a guest is asked once whether to bring that
  progress into their account.

### Step 4. The teacher dashboard (first version)

For each class:

- who has logged in this week;
- lessons done;
- each pupil's position in the course;
- skills the class finds hard, from wrong answers and common mistakes;
- reviews that are overdue;
- a pupil page with their history.

Teachers can export the class's results as a spreadsheet. Heads of maths and school admins see
the same, for every class, with a summary by year group.

It's built on the existing `apps/practice` teacher set-up, so classes and the timetable come
together later. I'll write a separate short proposal with sketches for you to agree before it's
built.

### Step 4b. The parent page

A simple, phone-friendly page, as described in decision 6. Parents sign in from a link on the
Learn Maths home page.

### Step 5. Running it safely

The jobs that keep it working and keep schools in control of their data:

- **Nightly backups.**
- **Deleting old data:**
  - **Leavers:** a scheduled task deletes them on 1 September (decision 12).
  - **Parents:** their accounts go when their last linked child's does.
  - **Schools that leave:** a school's data is deleted 30 days after its subscription ends.
- **Exports for schools:** a school admin can download all of the school's data, for a subject
  access request.
- **Error alerts:** errors come to you by email, with no pupil details in them.
- **A written breach plan:** if data is ever exposed, tell the school without delay. The school
  then has 72 hours to tell the ICO.

### Step 6. Ready to sell

I draft these documents for you (and a solicitor or a school's data protection officer can
check them):

- **Data processing agreement:** the contract that says how we handle the school's data.
- **Privacy notice:** for schools to pass on to pupils and parents.
- **Security statement:** a one-page summary of the security measures in this proposal.
- **Pre-filled data protection impact assessment (DPIA):** schools must do one before using a new
  app, and a filled-in draft makes it quick for them.
- **List of sub-processors:** the other companies that handle data for us. That's Fasthosts, and
  any email-sending service. GitHub only hosts the app's code and holds no personal data.
- **Terms of service and a pricing page.**

**Your jobs:**

- **Reminder: choose the product's web address.** Selling under its own domain (for example
  `learnmaths.co.uk`) looks more trustworthy than `jedhunt.co.uk`. I'll raise this with you when
  step 6 starts. The moves are:
  - buy the domain;
  - point the app and API at it;
  - update the data processing agreement and privacy notice.
- Get **Cyber Essentials**. It's a self-assessment with a fee of a few hundred pounds, through an
  IASME certification body.
- Arrange a **penetration test** of the live service.
- Run a free **pilot with one friendly school** for a half-term before charging anyone.

### Later

- **School sign-in:** sign-in with Google and Microsoft school accounts.
- **Automatic class lists:** linking to the school's management information system (MIS), through
  a service such as Wonde, so classes fill themselves.
- **Billing:** card payments and invoices.
- **Other subjects:** if Learn Maths grows, heads of department beyond maths.

## Answers from the owner (28 November 2026)

1. **Who sells it:** Learn Maths is sold by the owner as a **sole trader**.
2. **Web address:** `jedhunt.co.uk` is fine for now. There's a reminder at step 6 to move to a
   product domain before selling.
3. **When pupils are deleted:** on the first 1 September after they leave (decision 12).
4. **Roles:** a school admin who sees everything, a head of maths who sees every class, teachers
   who see their own classes, and parents who see their own child's progress (decisions 3 and 6).
