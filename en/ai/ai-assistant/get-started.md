---
title: "Get Started with AI Assistant"
sidebarTitle: "Get started"
description: "Open AI Assistant, import a CSV file, and make your first chart."
---

You will import a CSV file of orders and make a bar chart of sales by prefecture.

## What you need

- Exploratory Desktop on a plan that includes AI features. Log in to the server and connect to the internet.
- The practice CSV file. [orders_en.csv](https://raw.githubusercontent.com/exploratory-io/book/master/en/ai/ai-assistant/data/orders_en.csv) has 50,000 order rows from a fictional retailer in Japan. Its columns include the order date, prefecture, channel, quantity, sales, and whether the item was returned.

If you use your own data, replace the column names with yours.

## 1. Open AI Assistant

1. Create a new project and open it.

2. Click the round purple button (❶) at the bottom right of the screen.

   ![The round purple button at the bottom right of the project screen](images/get-started-01.png)

   The AI Assistant window opens. In a project with no data yet, it shows four ways to import data.

   ![The window in a project with no data, showing choices such as "Import a file"](images/get-started-02.png)

If you cannot find the round button, see [The round button does not appear](/en/ai/ai-assistant/troubleshooting#no-button).

<a id="import"></a>

## 2. Import the CSV file

1. Click **Import a file** (❶) and choose `orders_en.csv` in the dialog that opens.

   ![The "Import a file" choice](images/get-started-03.png)

2. A choice appears above the input box. Click **Import orders_en.csv** (❶).

   ![The "Import orders_en.csv" choice that appears after you attach the file](images/get-started-04.png)

3. The first time the AI is about to create something in your project, it asks "Allow create, edit and delete?" Click **Allow and Continue** (❶).

   ![The card that asks for permission to create, edit and delete, with the "Allow and Continue" button](images/get-started-05.png)

   You only allow this once. You can turn it off later in [Settings](/en/ai/ai-assistant/settings#allow).

When the import finishes, the AI tells you the number of rows and columns. The new data also appears under **Data Frames** on the left.

![The reply after the import, and the new data in the data frame list on the left](images/get-started-06.png)

Check that the reply says 50,000 rows.

## 3. Ask for a chart

1. Write this in the input box (❶).

   ```text
   Make a bar chart of total sales by prefecture, sorted from highest to lowest
   ```

2. Click the send button (❷). You can also press Command + Return on a Mac or Ctrl + Enter on Windows.

   ![The input box with a request, and the send button](images/get-started-07.png)

While the AI works, the conversation shows what it is doing. When the chart is ready, it opens on the screen behind the window, and the window explains the result. In this data, Tokyo has the highest sales.

![The bar chart of sales by prefecture and the reply that explains it](images/get-started-08.png)

If the window covers the chart, drag the top of the window to move it, or click the round button to hide it. Hiding the window does not delete the conversation.

## 4. Ask for more

**What you can do next** appears below the reply. Click a numbered choice to send it as your next request.

![The choices under "What you can do next" below the reply](images/get-started-09.png)

For anything else, write in the input box. Within one session, the AI remembers what you said before, so a short request such as "Show only the top 10 in this chart" is enough.

## What to read next

- [Example requests](/en/ai/ai-assistant/use)
- [Check and correct results](/en/ai/ai-assistant/review)
