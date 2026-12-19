# Glossary

One name for each thing. App names are checked against the Google Play build (`playBuild` in `src/data/product.ts`) and must match its capitalisation. When the app renames something, this file changes first, then the pages.

## App features and screens

| Use                        | Not                                          | Meaning                                                                                                                      |
| -------------------------- | -------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Safe to spend**          | safe-to-spend, available to spend, spendable | What you can spend today without touching what's set aside. "Safe to spend today" on Home                                    |
| **On hand**                | balance (for the total), cash                | The money you have across your accounts now                                                                                  |
| **Payday**                 | next money (as a screen name), salary day    | The app's screen and term for when money next comes in. "Until your next money" is fine in prose for people paid irregularly |
| **Plan**                   | budget (as the tab name)                     | The tab for the month's plan. "Budget" is fine in prose                                                                      |
| **Goals**                  | savings targets, pots                        | Money kept aside for something, outside Safe to spend                                                                        |
| **Debts**                  | loans (for the screen)                       | Loans, cards, Fuliza and money from family, with a repayment plan                                                            |
| **Debt-free by**           | payoff date                                  | The date the debt plan says you'll be clear                                                                                  |
| **Financial Health Index** | health score, FHI, financial score           | The score from four pillars: Spend, Save, Borrow, Plan. Bands: Coping and Healthy. "The index" after first use               |
| **Insights**               | analytics, reports (personal)                | The tab for patterns, breakdowns and the forecast                                                                            |
| **Your week**              | weekly report                                | The weekly check-in                                                                                                          |
| **Your year**              | wrapped, annual report                       | The year review, shown in December and January                                                                               |
| **Ask**                    | AI assistant, chatbot, Ask AI                | Questions in plain words, answered from your own records on the phone                                                        |
| **Review**                 | inbox, triage                                | Messages the app couldn't read for sure, waiting for you to check                                                            |
| **Spaces**, a **space**    | workspaces, profiles, accounts               | Separate encrypted sets of records                                                                                           |
| **Personal**               | Me, My money                                 | The default space                                                                                                            |
| **Business**               | Shop, Company                                | A space that sells products, services or both                                                                                |
| **Household**              | Family, Home                                 | A space for shared home costs                                                                                                |
| **Savings group**          | Chama (as the space name), Sacco             | A space for a group's contributions, payouts and loans. "Chama" is fine in prose                                             |
| **Rental property**        | Rental, Landlord                             | A space for rent and property costs                                                                                          |
| **Farm**                   | Agriculture                                  | A space for inputs, labour and harvest sales                                                                                 |
| **Something else**         | Other, Custom                                | Any other space                                                                                                              |
| **Sell**                   | POS, checkout                                | The business sales keypad                                                                                                    |
| **Close the day**          | end of day, Z-report                         | Counting the drawer and closing the day's sales                                                                              |
| **Tabs**                   | credit accounts, IOUs                        | Open customer tabs in a business                                                                                             |
| **Running low**            | low stock alert                              | The stock tag                                                                                                                |
| **Set aside for tax**      | tax reserve, tax pot                         | Money kept back for tax                                                                                                      |
| **Backup and restore**     | sync, cloud                                  | The screen for encrypted `.pcbackup` files you keep. "Backups" is fine in prose                                              |
| **Vault**                  | cloud backup, our cloud                      | The optional encrypted server copy, which needs sign-in                                                                      |
| **Recovery key**           | backup code, seed                            | The key that restores a backup without the passphrase                                                                        |
| **Base currency**          | home currency, default currency              | The currency the space's records are kept in                                                                                 |
| **App lock**               | PIN lock, passcode                           | Locking the app on the phone                                                                                                 |

## Platforms and builds

| Use                             | Not                          | Meaning                                                |
| ------------------------------- | ---------------------------- | ------------------------------------------------------ |
| **Google Play**                 | Play Store, the store        | Where the Android app is released                      |
| **the Google Play version**     | the stable build, production | The build on Google Play (`playBuild`)                 |
| **test builds**, **In testing** | beta, preview, nightly       | Builds on GitHub, not on Google Play                   |
| **the F-Droid version**         | FOSS build, F-Droid app      | The build without Google libraries. Not published yet  |
| **iPhone**                      | iOS app, Apple version       | The iPhone app. Test builds only; not in the App Store |
| **Android 7.0 or later**        | Android 7+, Nougat           | The minimum Android version                            |

## Money terms

| Use                         | Not                                       | Notes                                                                             |
| --------------------------- | ----------------------------------------- | --------------------------------------------------------------------------------- |
| **money in**, **money out** | income/expenses (in headings), inflows    | "Income" and "spending" are fine in prose                                         |
| **M-Pesa**                  | MPESA, Mpesa, M-PESA                      | M-PESA only inside a quoted message                                               |
| **Fuliza**                  | overdraft (alone)                         | Safaricom's M-Pesa overdraft. Explain once per page: "Fuliza, M-Pesa's overdraft" |
| **Pochi la Biashara**       | Pochi                                     |                                                                                   |
| **Paybill**, **Till**       | pay bill, till number                     |                                                                                   |
| **KES**                     | Ksh, Kshs, KSh, /=                        | Ksh only inside a quoted message                                                  |
| **Turnover Tax**            | TOT (alone)                               | "Turnover Tax (TOT)" on first use                                                 |
| **withholding tax**         | WHT (alone)                               | "withholding tax (WHT)" on first use                                              |
| **VAT**                     | value added tax                           |                                                                                   |
| **eTIMS**                   | ETIMS, e-TIMS                             | KRA's electronic tax invoice system. Receipts aren't eTIMS tax invoices           |
| **KRA**                     | Kenya Revenue Authority (after first use) |                                                                                   |
| **statement**               | e-statement, PDF statement                | "M-Pesa statement" or "bank statement"                                            |

## Privacy and technology

| Use                                        | Not                                           | Notes                                                                                 |
| ------------------------------------------ | --------------------------------------------- | ------------------------------------------------------------------------------------- |
| **on your phone**                          | on-device, locally, offline-first             |                                                                                       |
| **encrypted**                              | secured, locked, bank-grade                   |                                                                                       |
| **what leaves your phone**                 | data sharing, telemetry                       | The name of the table on /privacy/                                                    |
| **update check**                           | heartbeat, ping                               |                                                                                       |
| **counting**                               | analytics, tracking, telemetry                | The monthly random number that counts active phones                                   |
| **crash reports**                          | diagnostics, error tracking                   | Sent only if you say yes each time                                                    |
| **open source**                            | open-source software (as a noun phrase), FOSS | Hyphenate only before a noun: "open-source code"                                      |
| **AGPL-3.0**                               | AGPL, GPL                                     |                                                                                       |
| **rayo**, **ujumbe**, **akili**, **ngome** | Rayo, Ujumbe                                  | Lowercase codenames; explain once: "rayo, our engine for running models on the phone" |
