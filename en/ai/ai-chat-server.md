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

You can ask questions when CSV downloads are disabled if you have access to the rows. If **CSV Download** is set to **Only Author** and the rows are withheld, viewers cannot use AI.

## Ask about sales by channel

To follow this example, open a published dataset with columns for sales channels and sales amounts. When you filter the table, choose a channel from your data.

1. In the chat box at the bottom (❶), type “What were the sales by channel?”

   ![The AI tab with What were the sales by channel? entered in the chat box](images/en/ai-chat-server-02.png)

2. Click the upward arrow, **Send** (❶), on the right of the chat box. The answer appears below your question.

   ![The question in the chat box and the Send button at the bottom right](images/en/ai-chat-server-03.png)

To send with the keyboard, press `⌘ Enter` on a Mac or `Ctrl Enter` on Windows.

## Read the answer and its tables

AI answers in text. If the result has several rows, such as sales by channel, AI may include a table. An answer can include up to three tables.

![A text answer about sales by channel with a table below it](images/en/ai-chat-server-04.png)

Scroll down in a table to load more rows. If the table has a display limit, the note above it shows how many rows you can view. Scroll up in the chat to read older messages.

When a table opens, Exploratory runs the same query against the published data again. If the data changed after the answer, a note above the table shows when the data changed. The values in the table may differ from those in the answer text.

### Sort the table by sales

1. Click the **Total sales** column heading (❶). An arrow appears next to the heading, and the channels appear from lowest to highest sales.

   ![The Total sales column heading and the table sorted in ascending order](images/en/ai-chat-server-05.png)

Click the same heading again to sort from highest to lowest sales.

### Filter the table to a single channel

1. Click the filter icon (❶) to the right of **Channel**. The **Channel** filter opens.

   ![The filter icon in the Channel column of the answer table](images/en/ai-chat-server-06.png)

2. On **Values**, select the checkbox for **Store** (❶).

   ![The Store checkbox in the Channel filter](images/en/ai-chat-server-07.png)

3. Click **Apply** (❶).

   ![The filter with Store selected and the Apply button at the bottom right](images/en/ai-chat-server-08.png)

   The table shows only the row for Store. The active filter appears above the table.

   ![The filtered answer table showing only the Store row](images/en/ai-chat-server-09.png)

## Request changes as an owner (Author)

If you own the published data, you can ask AI to wrangle it. Members of the team that owns the data can also request changes. Team members on the Viewer plan see the viewer interface.

1. Before you start a conversation, click **Clean up this data** (❶) in the middle of the chat. AI checks the data and proposes changes. If you already have a conversation open, type the same request in the chat box.

   ![The owner's AI tab with the Clean up this data button in the middle of the chat](images/en/ai-chat-server-10.png)

2. Review **Wrangling proposal** (❶). In this example, AI proposes adding the number of days from order to shipment and the month of each order. **Proposed, not applied** means the published data has yet to change.

   ![A wrangling proposal to add shipping time and order month](images/en/ai-chat-server-11.png)

3. To revise the proposal, describe the changes in the chat box (❷) and send your request. To apply the proposal as shown, click **Run** (❶) at the bottom of the card.

   ![The Run button at the bottom of the proposal card and the chat box below it](images/en/ai-chat-server-12.png)

   When the run succeeds, the card says **Applied to the published data**. It includes **View in Table** (❶). If the page has a **Wrangling Steps** tab, the card also includes **View in Wrangling Steps** (❷).

   ![The result card with buttons for the table and wrangling steps](images/en/ai-chat-server-13.png)

**Run** on the collapsed **Wrangling proposal** row means the proposal has already run.

### Check the updated table and steps

1. Click **View in Table** on the result card. The **Table** tab shows the updated values. In this example, the new **days_to_ship** column (❶) shows how many days each order took to ship.

   ![The new days_to_ship column in the Table tab](images/en/ai-chat-server-13a.png)

   The **days_to_ship** heading (❶) shows **Numeric**. The **order_month** column next to it shows the first day of each order’s month.

   ![The days_to_ship column and the number of days for each order](images/en/ai-chat-server-13a-detail.png)

2. On the result card in the **AI** tab, click **View in Wrangling Steps**. The **Wrangling Steps** tab shows the steps AI added after the existing ones, including the calculation that creates the **order_month** column (❶).

   ![The new calculation for order month in the wrangling diagram](images/en/ai-chat-server-13b.png)

### Accept a step after it has been applied

Steps marked **Proposed** already affect the published data. You can review and accept each one.

1. Click **Proposed** (❶) at the top right of the diagram. The steps available for review appear on the right.

   ![The Proposed button above the diagram](images/en/ai-chat-server-13c.png)

2. Click the row for the step you want to review (❶). Here, select the calculation that adds the order month.

   ![The order month calculation in the list of proposed steps](images/en/ai-chat-server-13d.png)

3. Read the reason and expression in the expanded row. Click **Accept** (❶) to keep that step.

   ![The order month expression and the Accept button in the expanded row](images/en/ai-chat-server-13e.png)

   The step leaves the list on the right. It stays in the diagram (❶) and its **Proposed** label disappears.

   ![The accepted calculation in the diagram without the Proposed label](images/en/ai-chat-server-13f.png)

   The list on the right has gone from 2 proposed steps to **1 remaining** (❶), step 16 for days to ship.

   ![One proposed step remaining after accepting step 17](images/en/ai-chat-server-13f-detail.png)

### Restore the version before the changes

1. Click the **…** menu (❶) at the top right of the published data page.

   ![The three-dot menu at the top right of the page](images/en/ai-chat-server-13g.png)

2. Select **Version History** (❶).

   ![Version History in the open menu](images/en/ai-chat-server-13h.png)

3. Find the version immediately before the AI changes by its timestamp (❶). In this example, it is **2026/11/18 11:58:12 JST**.

   ![The timestamp of the version before the AI changes](images/en/ai-chat-server-13i.png)

4. Click **Restore** (❶) on the right of that row.

   ![The Restore button for the selected version](images/en/ai-chat-server-13j.png)

5. Check the timestamp in **Restore Version**, then click **Restore** (❶). The published data returns to that version.

   ![The version timestamp and the Restore button in the confirmation dialog](images/en/ai-chat-server-13k.png)

Version History keeps all previous versions, including the one with the AI changes.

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
