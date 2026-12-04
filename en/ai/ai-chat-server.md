---
title: "Ask Questions About Published Data with AI Chat"
sidebarTitle: "AI Chat (Server)"
description: "Ask questions in the AI tab on a published data page. Sort and filter the results, or request changes as the owner."
---

Open a published data page on exploratory.io and select the **AI** tab (❶). To start with a suggested question, click a button in the middle of the chat, such as **Summarize the key metrics** (❷).

![The full published data page with the AI tab at the top and the Summarize the key metrics button in the middle of the chat](images/en/ai-chat-server-01.png)

In the row at the top of the page, the **AI** tab (❶) is just to the right of **Table**.

![A closer view of the AI tab next to Table](images/en/ai-chat-server-01-detail.png)

The **AI** tab requires a published data page backed by the full dataset. Sign in with an account that can view the page and its rows and has permission to use SQL. Access through a shared link alone does not give you access to AI. The AI tab is unavailable for data that uses parameters.

You can ask questions when CSV downloads are disabled if you have access to the rows. If CSV downloads are limited to the owner and the rows are withheld, viewers cannot use AI.

## Ask about sales by store

To follow this example, open a published dataset with columns for store names and sales amounts. When you filter the table, choose a store from your data.

1. In the chat box at the bottom (❶), type “What were the sales by store?”

   ![The AI tab with What were the sales by store? entered in the chat box](images/en/ai-chat-server-02.png)

2. Click the upward arrow, **Send** (❶), on the right of the chat box. The answer appears below your question.

   ![The question in the chat box and the Send button at the bottom right](images/en/ai-chat-server-03.png)

To send with the keyboard, press `⌘ Enter` on a Mac or `Ctrl Enter` on Windows.

## Read the answer and its tables

AI answers in text. If the result has several rows, such as sales by store, AI may include a table. An answer can include up to three tables.

![A text answer about sales by store with a table below it](images/en/ai-chat-server-04.png)

Scroll down in a table to load more rows. If the table has a display limit, the note above it shows how many rows you can view. Scroll up in the chat to read older messages.

When a table opens, Exploratory runs the same query against the published data again. If the data changed after the answer, a note above the table shows when the data changed. The values in the table may differ from those in the answer text.

### Sort the table by sales

1. Click the **Total sales** column heading (❶). An arrow appears next to the heading, and the stores appear from lowest to highest sales.

   ![The Total sales column heading and the table sorted in ascending order](images/en/ai-chat-server-05.png)

Click the same heading again to sort from highest to lowest sales.

### Filter the table to a single store

1. Click the filter icon (❶) to the right of **Store**. The **Store** filter opens.

   ![The filter icon in the Store column of the answer table](images/en/ai-chat-server-06.png)

2. On **Values**, select the checkbox for **Hakata** (❶).

   ![The Hakata checkbox in the Store filter](images/en/ai-chat-server-07.png)

3. Click **Apply** (❶).

   ![The filter with Hakata selected and the Apply button at the bottom right](images/en/ai-chat-server-08.png)

   The table shows only the row for Hakata. The active filter appears above the table.

   ![The filtered answer table showing only the Hakata row](images/en/ai-chat-server-09.png)

## Request changes as an owner (Author)

If you own the published data, you can ask AI to wrangle it. Members of the team that owns the data can also request changes. Team members on the Viewer plan see the viewer interface.

1. Before you start a conversation, click **Clean up this data** (❶) in the middle of the chat. AI checks the data and proposes changes. If you already have a conversation open, type the same request in the chat box.

   ![The owner's AI tab with the Clean up this data button in the middle of the chat](images/en/ai-chat-server-10.png)

2. Review **Wrangling proposal** (❶). In this example, AI proposes converting the text “None” in **Notes** to missing values and moving the raw date and amount columns to the end. **Proposed, not applied** means the published data has yet to change.

   ![A wrangling proposal to clean up notes and move the raw columns to the end](images/en/ai-chat-server-11.png)

3. To revise the proposal, describe the changes in the chat box (❷) and send your request. To apply the proposal as shown, click **Run** (❶) at the bottom of the card.

   ![The Run button at the bottom of the proposal card and the chat box below it](images/en/ai-chat-server-12.png)

   If the run succeeds, the chat shows **Applied to the published data**. **Run** on the right of the collapsed proposal means it has already run. You can expand the **Wrangling proposal** row to review its steps. Select **View in Table** (❶) on the result card to see the updated data.

   ![The Applied to the published data card with the View in Table button](images/en/ai-chat-server-13.png)

Pages with a **Wrangling Steps** tab also show **View in Wrangling Steps**. To go back to the data before the changes, see [Restore an older version](/en/share/restore).

## Ask questions as a viewer (Viewer)

When you open the **AI** tab as a viewer, the heading reads **Ask AI questions about this data**. The buttons in the middle of the chat include **Summarize the key metrics**.

![The viewer's AI tab before the conversation starts, with three question buttons](images/en/ai-chat-server-14.png)

You can ask questions and read answers and tables for the data shared with you. Here is an answer to “What were the sales by country?”

![The answer and table of sales by country in a viewer's chat](images/en/ai-chat-server-15.png)

If the owner limits rows or columns in **Data Limit**, AI uses only the data within those limits.

Viewers do not receive wrangling proposals and cannot change the published data from the AI tab. Each account has its own conversation for the data page.

## AI credits

The AI tab uses the credits of the person who uses it. The AI tab and AI Assistant in Exploratory Desktop use the same credit balance.

If you run out of credits, the chat shows **You've used all your AI credits for this month**. **Current Plan** and **Reset Date** appear when their respective values are available. The notice links to plan upgrades and additional credit purchases. Once credits are available again, you can retry the same request.

## Related pages

- [Use the Data Catalog on the server](/en/data-catalog/server-ui)
- [Publish data](/en/data-catalog/publish)
