---
title: "Import Data with AI Assistant"
sidebarTitle: "Import data"
description: "Drop a file on the window to import it, replace data with a new file, and import from the web or a database."
---

AI Assistant can import data from files, web pages, databases, and more. To import data, you need to [allow create, edit and delete](/en/ai/ai-assistant/settings#allow).

<a id="file"></a>

## Import a file

1. Drag the file onto the AI Assistant window and drop it. You can also click **+** (❶) at the bottom left of the input box and choose **Add files**.

   ![The "+" button at the bottom left of the input box](images/import-01.png)

2. Choices that match your file appear above the input box. Click the one you want (❶).

   ![Import choices for an Excel file with several sheets](images/import-02.png)

The choices depend on what you attach.

| What you attach | Example choices |
| --- | --- |
| One file, such as a CSV | Import that file |
| Excel with several sheets | Merge all sheets, or select sheets |
| Several files | Merge them into one, or make separate data frames |
| A folder | Merge all files, or choose some of them |
| PDF or Word | Extract the tables and import them |

To decide how the import works yourself, do not click a choice. Write a request and send it.

```text
Import only the sales sheet. Skip the first row because it is a title
```

If a file has title rows above the table, the AI looks for the header row and imports from there. The reply says which rows it skipped, so check that together with the row count.

To read tables in a PDF, your computer needs software called `docling`. If it is not installed, a confirmation card appears before the AI installs it.

For an EDF file, the EDF import dialog opens after you confirm.

<a id="replace"></a>

## Replace data with a new file

Use this when you get a file with the same layout every month. Your wrangling steps and charts stay, and they are calculated again with the new data.

1. Drop the new file on the window. Do not click a choice. Write this and send it.

   ```text
   Replace the orders data with this file
   ```

2. The confirmation card shows which data will be replaced and with which file. Check the names and click **Run** (❶).

   ![The confirmation card for replacing data, with the names of the old and new files](images/import-03.png)

3. Check the row count in the reply. If a column in the old file is missing from the new one, the reply names that column.

   ![The reply after the replacement, with the new row count](images/import-04.png)

<a id="web"></a>

## Import from the web

If you know the page, write its URL.

```text
Import the table from https://en.wikipedia.org/wiki/List_of_Japanese_prefectures_by_population
```

If you do not know where the data is, describe it. The AI searches the web for it.

```text
Find the population of each prefecture in Japan on the web and import it
```

![Population data by prefecture imported from the web, and the reply that names the source](images/import-05.png)

Before you use the data, check the source in the reply and the year of the data.

<a id="connection"></a>

## Import from a database or cloud service

1. Click **+** in the input box and choose a connection (❶) under **Data connections**.

   ![The list of data connections in the "+" menu](images/import-06.png)

2. Describe the data you want and send it.

   ```text
   Import daily sales for the last 30 days from the orders table
   ```

If you do not have a connection yet, the AI opens the dialog that creates one. Enter passwords only in that dialog. Do not write them in the conversation.

Each request can use either files or a connection, not both.

## What to read next

- [Example requests](/en/ai/ai-assistant/use)
- [Fix errors](/en/ai/ai-assistant/fix-errors)
