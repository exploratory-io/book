---
title: "Import Data from Files in Dropbox"
sidebarTitle: "Dropbox"
description: "Import CSV files from Dropbox into Exploratory without downloading them first. Covers connecting to Dropbox, selecting files in a folder, merging multiple files, and searching by file name."
---

If your files live in Dropbox, you can import the data directly. You don't need to download the files to your computer first, and you don't need to write R script.

This page shows how to import a sales order CSV file from a Dropbox folder as a single file, and then merge two files into one data frame.

## What the Dropbox data source is

The Dropbox data source imports files from Dropbox. It has the following features.

- You choose the file type from three options: Excel, Text (CSV, Delimited), and Parquet. This page uses CSV.
- Exploratory only reads your Dropbox files. It cannot modify them.
- You allow access to Dropbox once. From the second time, you don't need to do it again.
- You can import one file, or merge multiple files while importing.

## What to prepare

Prepare the following.

- A Dropbox account
- Two sales order CSV files in a Dropbox folder named `Exploratory_Sample`

This page uses the following two files. Both have the same 14 columns, including `order_id`, `order_date`, `region`, `prefecture`, `channel`, `customer_id`, `product_id`, `quantity`, `unit_price`, `discount_rate`, `sales`, and `profit`.

| File | Rows |
| --- | --- |
| `orders_2024_en.csv` | 24,241 rows |
| `orders_2025_en.csv` | 25,759 rows |

## 1. Connect to Dropbox

You create the connection the first time you import a file. After you connect once, you can pick files right after step 4 from the next time.

1. Click the + next to "Data Frames" on the left.
2. Select "Cloud Storage" ❶ from the menu.

   ![Click + next to Data Frames, then select Cloud Storage from the menu](images/dropbox-01.png)

   The "Cloud Storage Data Source" dialog opens.

3. Click the "Dropbox" tab ❶ at the top.

   ![Click the Dropbox tab](images/dropbox-02.png)

   The "Dropbox" tab shows three types: Excel, Text (CSV, Delimited), and Parquet.

4. Select "Text (CSV, Delimited)" ❶.

   ![Select Text (CSV, Delimited)](images/dropbox-03.png)

   If you are not connected to Dropbox yet, the "Access Permission Setup" dialog opens. If you are already connected, the "Dropbox - Select CSV Files" dialog opens. In that case, go to "2. Select a file and import it".

5. Click "Grant Permission" ❶.

   ![Click Grant Permission in the Access Permission Setup dialog](images/dropbox-04.png)

   Your browser opens and shows the Dropbox permission page. The Exploratory screen does not change at this point.

6. In the browser, log in to Dropbox. You do this yourself in the browser.
7. Follow the instructions on the browser page to allow Exploratory to access Dropbox. You do this yourself in the browser too. Exploratory only reads your Dropbox files.
8. Go back to Exploratory and click "Sync" ❶.

   ![Click Sync in the Access Permission Setup dialog](images/dropbox-05.png)

   "Dropbox Connection is successfully created." appears, and the Dropbox account you connected appears below it.

   ![Dropbox Connection is successfully created. appears with the connected Dropbox account](images/dropbox-06.png)

   This image hides the account.

9. Click "Close" ❶.

   ![Click Close in the Access Permission Setup dialog](images/dropbox-07.png)

   You return to the "Cloud Storage Data Source" dialog. Select "Text (CSV, Delimited)" again, and the "Dropbox - Select CSV Files" dialog opens.

## 2. Select a file and import it

Here you import `orders_2025_en.csv` in the `Exploratory_Sample` folder as a single file.

1. In the "Dropbox - Select CSV Files" dialog, click the `Exploratory_Sample` folder ❶ in the list.

   ![Click the Exploratory_Sample folder in the list](images/dropbox-08.png)

   The list shows the folders and files in your own Dropbox. This image hides every row except `Exploratory_Sample`.

2. "Dropbox / Exploratory_Sample" appears above the list, and the files in the folder appear. Select the check box ❶ for `orders_2025_en.csv`.

   ![Select the check box for orders_2025_en.csv](images/dropbox-09.png)

   "1 files selected" appears at the bottom left of the dialog. This image hides rows for files that are not part of this guide.

3. Click "Import" ❶.

   ![Click Import](images/dropbox-10.png)

   The "Dropbox - Import Text File Data" dialog opens.

4. Check the file contents and the columns in the preview. The left side of the dialog shows settings such as "Character Encoding" and "Data Separator".
5. When the preview looks right, click "Import" ❶.

   ![After checking the preview, click Import](images/dropbox-11.png)

   The "Create Data Frame" dialog opens.

6. Check that "Name" shows the file name, `orders_2025_en`.
7. Click "Create" ❶ as it is.

   ![After checking the name, click Create](images/dropbox-12.png)

   The data frame is created, and the "Summary" tab opens.

8. `orders_2025_en` ❶ appears in the data frame list on the left. Check that "25,759 Rows 14 Columns" ❷ appears at the top of the data frame.

   ![The imported data frame shows 25,759 Rows 14 Columns](images/dropbox-13.png)

## 3. Merge two files and import them

Here you merge `orders_2024_en.csv` and `orders_2025_en.csv` and import them as one data frame. The two files have the same columns.

If you are already connected, the permission dialog does not open, and the file list opens after step 4. The images for steps 3 and 4 are the same as steps 3 and 4 in "1. Connect to Dropbox".

1. Click the + next to "Data Frames" on the left.
2. Select "Cloud Storage" ❶ from the menu.

   ![Select Cloud Storage from the menu](images/dropbox-14.png)

3. Click the "Dropbox" tab ❶ at the top.

   ![Click the Dropbox tab (same image as step 3 in "1. Connect to Dropbox")](images/dropbox-02.png)

4. Select "Text (CSV, Delimited)" ❶.

   ![Select Text (CSV, Delimited) (same image as step 4 in "1. Connect to Dropbox")](images/dropbox-03.png)

   The "Dropbox - Select CSV Files" dialog opens.

5. Click the `Exploratory_Sample` folder ❶ in the list to go into the folder.

   ![Click the Exploratory_Sample folder in the list](images/dropbox-08.png)

6. Select the check box ❶ for `orders_2024_en.csv`.

   ![Select the check box for orders_2024_en.csv](images/dropbox-15.png)

   "1 files selected" appears at the bottom left of the dialog.

7. Select the check box ❶ for `orders_2025_en.csv`.

   ![Select the check box for orders_2025_en.csv](images/dropbox-16.png)

   "2 files selected" appears at the bottom left of the dialog.

8. Click "Import & Merge" ❶.

   ![Click Import & Merge](images/dropbox-17.png)

   The "Dropbox - Import & Merge Text File Data" dialog opens.

9. Check that "Folder Path" shows `/Exploratory_Sample` and that the two file names you selected appear below it. The first column in the preview, "id", holds the name of the file each row came from.
10. When everything looks right, click "Import" ❶.

    ![In the Import & Merge dialog, click Import](images/dropbox-18.png)

    The "Create Data Frame" dialog opens.

11. Check that "Name" shows the first file name, `orders_2024_en`.
12. Click "Create" ❶ as it is.

    ![After checking the name, click Create](images/dropbox-19.png)

    The data frame is created.

13. `orders_2024_en` ❶ appears in the data frame list on the left. Check that "50,000 Rows 15 Columns" ❷ appears at the top of the data frame.

    ![The merged data frame shows 50,000 Rows 15 Columns](images/dropbox-20.png)

    The 24,241 rows and the 25,759 rows from the two files are combined into one data frame. The original 14 columns plus the "id" column make 15 columns. The summary of the "id" column shows the number of rows for each file name.

## Search by file name

When you have many files, you can type part of a file name in the search field at the top right of the list. If you search from the top-level "Dropbox", the search also finds files in subfolders. The search runs when you type in the field and press Enter.

1. If you are inside a folder, click the `<` ❶ icon at the top left of the list, at the left end of the path display, to go up one level.

   ![Click the back arrow icon at the top left of the list](images/dropbox-21.png)

2. Check that the path above the list shows only "Dropbox" ❶ (the top-level folder).

   ![The path above the list shows Dropbox](images/dropbox-22.png)

3. Type `orders_202` in the search field ❶ at the top right.

   ![Type orders_202 in the search field](images/dropbox-23.png)

4. Press the Enter key.

   ![The list after you type in the search field and press Enter](images/dropbox-24.png)

   The list shows the files whose names contain `orders_202`, including `orders_2024_en.csv` and `orders_2025_en.csv`. The "Folder" column shows the folder that contains each file, `/Exploratory_Sample`. This image hides rows for files that are not part of this guide.

To import from a different server, see [Import Data from Files on an SFTP Server](/en/import/sftp).
