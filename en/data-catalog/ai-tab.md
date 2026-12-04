---
title: "Ask questions about published data in the AI tab"
sidebarTitle: "AI tab"
description: "Ask questions about published data and explore the results. Owners can run wrangling proposals."
---

Use the **AI** tab on an exploratory.io data page to ask questions such as which countries had the highest GDP growth. AI queries the published data and answers with text and tables.

Sign in to use the **AI** tab. Your account needs access to the data page and its rows, as well as permission to use SQL. The tab is unavailable when your only access is through a share link or when the data uses parameters. You can ask questions when CSV downloads are disabled if you have access to the rows.

## Ask a question

This example uses published GDP data. To try the steps with your own data, use the fields and terms from your dataset.

1. Select the **AI** tab (❶) on the data page. The chat opens.

   ![AI tab on a published data page](images/en/ai-tab/01-ai-tab.png)

2. Type a question in the chat box (❶). For example, enter “What were the top 10 countries by percentage growth in GDP from 2015 to 2023? Show the results as a table.”

   ![Chat field with the placeholder Ask to wrangle this data or ask about it](images/en/ai-tab/02-question.png)

3. Click the upward arrow, **Send** (❶). The answer appears in the chat. Hover over the arrow to see the shortcut. Press `⌘ Enter` on a Mac or `Ctrl Enter` on Windows.

   ![A question in the chat box and the Send shortcut](images/en/ai-tab/03-send.png)

## Read the answer and its tables

AI answers in text. For a result with several rows, such as GDP growth by country, AI may also show a table. An answer can include up to three tables.

![A text answer and a table of GDP growth by country](images/en/ai-tab/04-answer.png)

Scroll down inside a table to load more rows. If the table has a scroll limit, the note above it shows how many rows you can view. Scroll up in the chat to load older messages.

When the table loads, Exploratory runs the same query against the published data again. If the data changed after the answer, a note above the table reads “Recalculated with data updated after this answer (date and time). Values may differ from those in the answer text.”

### Sort a table

1. Click the heading of the column to sort by (❶). In this example, **GDP 2023** sorts the smallest values first. Click the same heading again to sort in descending order.

   ![GDP 2023 column heading and the results in ascending order](images/en/ai-tab/05-sort.png)

### Filter a table

1. Click the filter icon (❶) to the right of a column heading. In this example, the **Country** filter opens.

   ![Filter icon next to the Country column heading](images/en/ai-tab/06-filter.png)

2. On **Values**, select the checkbox for the value to keep (❶). In this example, select **Guyana**.

   ![The Country filter with a checkbox for Guyana](images/en/ai-tab/07-filter-value.png)

3. Click **Apply** (❶). The table shows only the row for Guyana.

   ![Apply button in the Country filter with Guyana selected](images/en/ai-tab/08-filter-apply.png)

## Use a wrangling proposal as an owner (Author)

If you own the data, you can ask AI to wrangle it. After answering a question, AI may also suggest changes that help with future queries. The same options are available to members of the team that owns the data. Team members on the Viewer plan have viewer access.

In this example, the request asks AI to convert the GDP year columns to numbers and treat “no data” as missing. A **Wrangling proposal** lists the steps, explains their purpose, and shows which columns they affect. **Proposed, not applied** means the published data is still unchanged. Describe changes in the chat box to ask AI to revise the proposal.

1. To apply the proposed steps, click **Run** (❶). If the run succeeds, the chat shows **Applied to the published data**.

   ![GDP wrangling proposal and Run button](images/en/ai-tab/09-proposal.png)

Check the results in **Table** and the new steps in **Wrangling Steps**. You can restore the previous version from the version history.

## Ask questions as a viewer (Viewer)

Viewers can ask questions and read answers and tables for the data shared with them. If the owner limits rows or columns in **Data Limit**, AI uses only the data within those limits.

Viewers do not receive wrangling proposals and cannot change the published data from the AI tab. Each account has its own conversation for the data page.

## AI credits

Each question uses the credits of the person who asks it. The AI tab and AI Assistant in Exploratory Desktop use the same credit balance.

If you run out of credits, the chat shows **You've used all your AI credits for this month** with your **Current Plan** and **Reset Date**. To continue before the reset, choose **Upgrade Plan** or **Buy AI Credits**. When you have credits again, click **Retry** to send the same question again.

## Related pages

- [Use the Data Catalog on the server](/en/data-catalog/server-ui)
- [Publish data](/en/data-catalog/publish)
