---
title: "Import Data with AI Assistant"
sidebarTitle: "Import data"
description: "Drop a file on the window to import it, replace data with a new file, and import from the web or a database."
---

AI Assistant can import data from files, web pages, databases, and more. To import data, you need to [allow create, edit and delete](/en/ai/ai-assistant/settings#allow).

<a id="file"></a>

## Import a file

1. Drag the file onto the AI Assistant window and drop it. You can also click **+** (❶) at the bottom left of the input box and choose **Add Files** (❷).

   ![The "+" button at the bottom left of the input box, and "Add Files" in its menu](images/import-01.png)

2. Choices that match your file appear above the input box. Click the one you want (❶).

   ![Import choices for an Excel file with several sheets](images/import-02.png)

To import a whole folder, use the folder button just to the left of **+**.

The choices depend on what you attach.

| What you attach | Example choices |
| --- | --- |
| One file, such as a CSV | Import that file |
| Excel with several sheets | Merge all sheets, or select sheets |
| Several files | Merge them into one, or make separate data frames |
| A folder | Merge all files, or choose some of them |
| PDF or Word | Extract the tables and import them |

To decide how the import works yourself, do not click a choice. Write a request and send it.

```text wrap
Import only the sales sheet. Skip the first row because it is a title
```

You can also ask what is in a file first, such as "What data is in this file?", and import it later. A file you send leaves the input box, but its name stays next to your request. In the same session, you can then ask "Import the file from before". If you moved or deleted the file after you sent it, attach it again.

If a file has title rows above the table, the AI looks for the header row and imports from there. The reply says which rows it skipped, so check that together with the row count.

To read tables in a PDF, your computer needs software called `docling`. If it is not installed, a confirmation card appears before the AI installs it.

For an EDF file, the EDF import dialog opens after you confirm.

<a id="replace"></a>

## Replace data with a new file

Use this when you get a file with the same layout every month. Your wrangling steps and charts stay, and they are calculated again with the new data. In this example, data imported from `orders_2024.csv` is replaced with `orders_2025.csv`.

The two files in this example are not provided. When you try this with your own files, replace the names.

1. Import the original file first, and check its name under **Data Frames** on the left.

2. Drop the new file on the window. Do not click a choice. Write this and send it.

   ```text wrap
   Replace the data in orders_2024 with this file
   ```

3. By default, a confirmation card appears. It shows which data will be replaced and with which file. Check the names and click **Run** (❶).

   ![The confirmation card for replacing data, with the names of the old and new files](images/import-03.png)

4. Check the row count in the reply. In this example, it changed from 24,241 to 25,759 rows. The data frame keeps its name. If a column in the old file is missing from the new one, the reply names that column.

   ![The reply after the replacement, with the new row count](images/import-04.png)

<a id="web"></a>

## Import from the web

If you know the page, write its URL.

```text wrap
Import the table from https://en.wikipedia.org/wiki/List_of_Japanese_prefectures_by_population
```

If you do not know where the data is, describe it. The AI searches the web for it.

```text wrap
Find the population of each prefecture in Japan on the web and import it
```

![Population data by prefecture imported from the web, and the reply that describes the imported table](images/import-05.png)

If your project already has the same data, the AI may describe that data instead of importing it again.

If the page has several tables, the AI may ask which one to import. Choose one of the numbered options.

Before you use the data, check in the reply which table was imported and what year the data is from.

<a id="connection"></a>

## Import from a database or cloud service

1. Click **+** at the bottom left of the input box.

2. Choose **Data connections** (❶) in the menu. Then choose a connection in the list that opens. If you do not have one yet, choose **Add connection** (❷) and create it. The picture below shows the list when there are no connections yet.

   !["Data connections" in the "+" menu, and "Add connection" in the list that opens](images/import-06.png)

   Enter passwords only in the connection dialog. Do not write them in the conversation.

3. Describe the data you want and send it.

   ```text wrap
   Import daily sales for the last 30 days from the orders table
   ```

You cannot use files and a connection in the same request. You can attach several files at once.

## What to read next

- [Example requests](/en/ai/ai-assistant/use)
- [Fix errors](/en/ai/ai-assistant/fix-errors)
