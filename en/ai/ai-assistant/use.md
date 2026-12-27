---
title: "Example Requests for AI Assistant"
sidebarTitle: "Example requests"
description: "How to ask AI Assistant for wrangling, charts, analyses, notes, and dashboards, and what you get."
---

The examples on this page use the order data you imported in [Get started](/en/ai/ai-assistant/get-started#import). You can paste them into the input box as they are. The wording of the reply and the details of the chart vary a little each time.

## How to write a clear request

Include these three things to get the result you expect.

- **The columns to use**: Write the column names in your data, such as "sales" and "prefecture".
- **How to summarize**: Say whether you want the total, the average, or the count. If you only write "sales by prefecture", the AI decides.
- **What to create**: Say whether you want a bar chart, a table, or a note.

If you do not know what to ask for, ask "What analyses can I do with this data?" The AI looks at the columns and suggests some.

If you select a data frame before you open the window, the AI takes your request to be about that data. To use other data, write its name, such as "Use the stores data".

<a id="ask"></a>

## Just ask a question

```text
Which month had the highest sales? How far ahead of the second month was it?
```

The AI summarizes the data and answers with text and a small table. If you want only the answer, add "Do not create a chart".

![A reply that gives the month with the highest sales in text and a table](images/use-01.png)

<a id="wrangle"></a>

## Wrangle data

```text
Create a year and month column from the order date
```

A new step appears under **Steps** on the right. It is the same kind of step you add by hand, so you can open it, check it, and edit it.

![The step the AI added and the new year and month column](images/use-02.png)

You can also ask the AI to plan several steps at once.

```text
Suggest wrangling that makes this data easier to analyze
```

A **Wrangling proposal** card appears. Your data has not changed yet. Read the proposal and click **Run** (❶) to add the steps.

![The wrangling proposal card and the "Run" button](images/use-03.png)

<a id="chart"></a>

## Make a chart

```text
Make a line chart of total sales by month, colored by channel
```

![A line chart of monthly sales, colored by channel](images/use-04.png)

You can also ask for a map.

```text
Color a map of Japan by total sales in each prefecture
```

The map opens at a size that shows all of Japan.

![A map of Japan colored by sales in each prefecture](images/use-05.png)

When you color a chart by a column with a very large number of values, the AI keeps the 20 values with the most rows and groups the rest as "Others". The reply tells you when it does this. To show every value, ask "Do not group values into Others".

<a id="analytics"></a>

## Run an analysis

```text
Check whether average sales differ between returned and not returned orders
```

The AI chooses a suitable method and creates the analysis under **Analytics**. The reply says what the result shows and what to be careful about when you read it.

![The analysis the AI created and the reply that explains the result](images/use-06.png)

If you already know which method you want, name it, such as "Use a t-test".

<a id="note"></a>

## Create a note

```text
Summarize the sales trends in a note, with charts by prefecture and by month
```

The note opens as soon as it is ready.

![A note the AI created, with headings, text, and charts](images/use-07.png)

Say who will read the note to change how detailed it is. For example, write "Keep it short because I will show it in a sales meeting".

<a id="dashboard"></a>

## Create a dashboard

```text
Create a dashboard with sales by prefecture, sales by month, and sales by channel
```

A dashboard also opens as soon as it is ready.

![A dashboard the AI created with three charts](images/use-08.png)

## Export to a file

```text
Export this note as a PDF
```

PDF, HTML, and CSV files are saved in the `Exploratory` folder inside **Downloads** on your computer. Click **Open Folder** (❶) in the reply to see the file.

![The reply after the export and the "Open Folder" button](images/use-09.png)

## Ask from a note or dashboard

The editor for notes and dashboards also has the round button at the bottom right. Open the window there to ask about the note or dashboard you have open. For example, write "Shorten the first paragraph to three lines".

## Ask from the project list

Before you open a project, you can click the round button on the project list and ask how to use Exploratory. If you ask for work that needs data, the AI asks which project to use. When you choose one, that project opens and your request starts in a new session.

The conversation on the project list is deleted when you log out.

## What to read next

- [Check and correct results](/en/ai/ai-assistant/review)
- [Import data](/en/ai/ai-assistant/import)
