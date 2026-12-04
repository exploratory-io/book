---
title: "Ask questions about published data in the AI tab"
sidebarTitle: "AI tab"
description: "Ask questions about published data and explore the results. Owners can run wrangling proposals."
---

Use the **AI** tab on an exploratory.io data page to ask questions such as how much each store sold. AI queries the published data and answers with text and tables.

Viewers can ask questions and work with tables, while owners can also request and apply changes to the published data.

Sign in to use the **AI** tab. Your account needs access to the data page and its rows, as well as permission to use SQL. The tab stays hidden if you have the share link and your account has no permission to view the data page. The tab is also unavailable for data that uses parameters. You can ask questions when CSV downloads are disabled if you have access to the rows.

## Ask a question

This example uses published sales orders. To try the steps with your own data, use the fields and terms from your dataset.

1. Select the **AI** tab (❶) on the data page. The chat opens.

   ![AI tab on a published data page](images/en/ai-tab/01-ai-tab.png)

2. Type a question in the chat box (❶).

   > Show the sum of Sales amount by Store. Use two columns: Store and Sales total (JPY).

   ![Chat field with the placeholder Ask to wrangle this data or ask about it](images/en/ai-tab/02-question.png)

3. Click the upward arrow, **Send** (❶). The answer appears in the chat.

   ![A question in the chat box and the Send shortcut](images/en/ai-tab/03-send.png)

The keyboard shortcut is `⌘ Enter` on a Mac or `Ctrl Enter` on Windows.

## Read the answer and its tables

AI answers in text. For a result with several rows, such as sales by store, AI may also show a table. An answer can include up to three tables.

![A text answer and a table of total sales by store](images/en/ai-tab/04-answer.png)

Scroll down inside a table to load more rows. If the table has a scroll limit, the note above it shows how many rows you can view. Scroll up in the chat to load older messages.

When the table loads, Exploratory runs the same query against the published data again. If the data changed after the answer, a note above the table reads “Recalculated with data updated after this answer (date and time). Values may differ from those in the answer text.”

### Sort a table

1. Click the **Sales total (JPY)** column heading (❶). The table lists stores from lowest to highest sales.

   ![Sales total (JPY) column heading and the results in ascending order](images/en/ai-tab/05-sort.png)

Clicking the same heading again sorts in descending order.

### Filter a table

1. Click the filter icon (❶) to the right of **Store**. The filter opens.

   ![Filter icon next to the Store column heading](images/en/ai-tab/06-filter.png)

2. On **Values**, select the checkbox for **Hakata** (❶).

   ![The Store filter with a checkbox for Hakata](images/en/ai-tab/07-filter-value.png)

3. Click **Apply** (❶). The table shows only the row for Hakata.

   ![Apply button in the Store filter with Hakata selected](images/en/ai-tab/08-filter-apply.png)

## Use a wrangling proposal as an owner (Author)

If you own the data, you can ask AI to wrangle it. After answering a question, AI may also suggest changes that help with future queries. The same options are available to members of the team that owns the data. Team members on the Viewer plan have viewer access.

This example adds a column for the order month.

1. Type the request in the chat box (❶).

   > Propose one step to add an Order month column. Round Order date down to the first day of its month.

   ![A request to add an Order month column in the chat box](images/en/ai-tab/09-request.png)

2. Click **Send** (❶). AI proposes a change based on your request.

   ![Send button for the wrangling request](images/en/ai-tab/10-request-send.png)

3. Review the step that adds the month column in **Wrangling proposal** (❶). **Proposed, not applied** means the change is pending.

   ![One-step wrangling proposal to add an Order month column](images/en/ai-tab/11-proposal.png)

4. To apply the proposal to the published data, click **Run** (❶). If the run succeeds, the chat shows **Applied to the published data**.

   ![Run button for the wrangling proposal](images/en/ai-tab/12-run.png)

AI can revise the proposal based on your feedback. Follow steps 1 and 2 (figures 09 and 10) to send a revised request.

You can check the results with **View in Table**. **View in Wrangling Steps** also appears on pages with a **Wrangling Steps** tab. You can restore the previous version from **Version History**.

## Ask questions as a viewer (Viewer)

Viewers can ask questions and read answers and tables for the data shared with them. If the owner limits rows or columns in **Data Limit**, AI uses only the data within those limits.

Viewers do not receive wrangling proposals and cannot change the published data from the AI tab. Each account has its own conversation for the data page.

## AI credits

The AI tab uses the credits of the person who uses it. The AI tab and AI Assistant in Exploratory Desktop use the same credit balance.

If you run out of credits, the chat shows **You've used all your AI credits for this month**. **Current Plan** and **Reset Date** appear when their respective values are available. The notice links to plan upgrades and additional credit purchases. Once credits are available again, you can retry the same request.

## Related pages

- [Use the Data Catalog on the server](/en/data-catalog/server-ui)
- [Publish data](/en/data-catalog/publish)
