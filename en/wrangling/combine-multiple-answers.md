---
title: "Combine Multiple Response Columns into One"
sidebarTitle: "Combine Multiple Response Columns"
description: "Use Combine Multiple Response Columns into One to turn multiple-response data, split into one 0/1 column per option, into a single column that lists the selected option names separated by commas."
---

In a survey, a multiple-response question is often stored as one column per option, with 1 for "selected" and 0 for "not selected". In that form, you cannot analyze which options each respondent chose as a single column. With Combine Multiple Response Columns into One, you can combine the columns into one column that lists the selected option names separated by commas.

This page uses a fictional customer survey (2,000 rows, 16 columns) from the CSV file "survey_multi_en.csv". The six columns that start with "Q5_", such as "Q5_Delivery" and "Q5_Price", are the options of a multiple-response question about areas to improve.

## Import the data

1. Click the "+" to the right of "Data Frames" in the left pane. (❶)

   ![The "+" button to the right of "Data Frames"](images/combine-multiple-answers-01.png)

2. Select "File" from the menu. (❶)

   !["File" in the "+" menu](images/combine-multiple-answers-02.png)

3. The "File Data Source" dialog opens. On the "Local" tab, click "Text (CSV, Delimited)". (❶)

   !["Text (CSV, Delimited)" in the "File Data Source" dialog](images/combine-multiple-answers-03.png)

4. On the "Local - Select CSV Files" screen, select the check box for "survey_multi_en.csv". (❶)

   ![The file list with "survey_multi_en.csv" selected](images/combine-multiple-answers-04.png)

   If you do not see the file, click the "Folder" button (❷) and select the folder that contains the CSV file.

5. Click the "Import" button at the bottom right. (❶)

   ![The "Import" button on the file selection screen](images/combine-multiple-answers-05.png)

6. The "Local - Import Text File Data" screen opens with a preview of the data. Scroll the preview table to the right to show the columns that start with "Q5_".

7. Check that the six columns from "Q5_Delivery" to "Q5_Payment" are "Numeric". (❶)

   ![Six "Numeric" columns that start with "Q5_"](images/combine-multiple-answers-06.png)

8. Click the "Import" button at the bottom right. (❶)

   ![The "Import" button on the import screen](images/combine-multiple-answers-07.png)

9. The "Create Data Frame" dialog opens. Leave the name as it is, and click the "Create" button. (❶)

   ![The "Create Data Frame" dialog](images/combine-multiple-answers-08.png)

10. The data frame is created, and the data appears on the "Summary" tab. "2,000 Rows 16 Columns" appears to the right of the tabs. (❶)

    ![The "Summary" tab with the imported data](images/combine-multiple-answers-09.png)

## Check the 0/1 columns

1. Click the "Table" tab. (❶)

   ![The "Table" tab](images/combine-multiple-answers-10.png)

2. Scroll the table to the right to show the columns that start with "Q5_".

3. Look at the six columns from "Q5_Delivery" to "Q5_Payment". Each option has its own column, and every row has a 0 or a 1. (❶)

   ![Six columns that start with "Q5_", filled with 0 and 1](images/combine-multiple-answers-11.png)

## Select the columns and open Combine Multiple Response Columns into One

1. Click the column header of "Q5_Delivery". The column is selected and highlighted. (❶)

   ![The column header of "Q5_Delivery"](images/combine-multiple-answers-12.png)

2. Hold the Shift key and click the column header of "Q5_Payment". The six columns from "Q5_Delivery" to "Q5_Payment" are selected. (❶)

   ![The column header of "Q5_Payment"](images/combine-multiple-answers-13.png)

3. On any of the selected column headers, click the down arrow to the right of the column name. (❶)

   ![The arrow button on a column header](images/combine-multiple-answers-14.png)

4. Select "Combine Multiple Response Columns into One" from the menu. (❶)

   !["Combine Multiple Response Columns into One" in the column header menu](images/combine-multiple-answers-15.png)

5. The "Combine Multiple Response Columns into One" dialog opens. Under "Columns", the field below "Select Column Names" shows the names of the six selected columns. Click this field. (❶)

   ![The dialog with the selected columns under "Columns"](images/combine-multiple-answers-16.png)

6. In the list that opens, check that the six selected columns are checked. (❶)

   ![The list of columns under "Columns"](images/combine-multiple-answers-17.png)

7. Click the "Close" button at the bottom right of the list to close it. Do not click the "Close" button at the bottom right of the dialog. (❶)

   ![The "Close" button of the list](images/combine-multiple-answers-18.png)

## Check Selected Value

1. Look at "Selected Value". The initial value is "1". In this data, a selected option is 1, so leave it as it is. (❶)

   !["Selected Value" set to "1"](images/combine-multiple-answers-19.png)

   Below the field, the dialog says "The value that marks a selected option, e.g. 1 or TRUE."

## Choose the option names

"Option Name" decides which part of each column name is used as the option name in the combined column.

1. Under "Option Name", check that "No Prefix" is selected. (❶)

   !["No Prefix" under "Option Name"](images/combine-multiple-answers-20.png)

2. Look at "Prefix to Remove". The shared beginning of all the column names, "Q5_", is filled in and marked "Auto Detect". (❶)

   ![The "Q5_" prefix under "Prefix to Remove"](images/combine-multiple-answers-21.png)

   With this setting, the option names are the column names without "Q5_", such as "Delivery" and "Price".

### See what changes when you select "Full Name"

This section is optional. You can skip it and go to the next section.

1. Click "Full Name". The "Prefix to Remove" field is no longer displayed. (❶)

   !["Full Name" selected](images/combine-multiple-answers-22.png)

2. Click "No Prefix" to select it again. The "Prefix to Remove" field is displayed again. (❶)

   !["No Prefix" selected again](images/combine-multiple-answers-23.png)

## Set the output column name and the separator

1. "Output Column Name" is filled in with "Q5_" at first. Replace it with "Improvement Areas". (❶)

   ![Entering "Improvement Areas" in "Output Column Name"](images/combine-multiple-answers-24.png)

2. Check that "Separator" is "Comma (,)". The selected option names are joined with this character. (❶)

   !["Separator" set to "Comma (,)"](images/combine-multiple-answers-25.png)

## Set the original columns and the case when nothing is selected

1. Under "Output Options", "Remove Original Columns" is checked at first. To compare the result with the original columns on this page, click the check box to clear it. (❶)

   !["Remove Original Columns" cleared](images/combine-multiple-answers-26.png)

2. Under "When Nothing Is Selected", check that "Missing Value (NA)" is selected. (❶)

   !["Missing Value (NA)" under "When Nothing Is Selected"](images/combine-multiple-answers-27.png)

   The other choice is "Leave Blank".

## Run and check the result

1. Click the "Run" button at the bottom right of the dialog. (❶)

   ![The "Run" button](images/combine-multiple-answers-28.png)

2. "2. Combine Multiple Response Columns into One" is added to "Steps" on the right. The step name is cut off in the "Steps" pane, so you see "2. Combine Multiple Respon...". (❶)

   ![The new step "2. Combine Multiple Response Columns into One" in "Steps"](images/combine-multiple-answers-29.png)

3. A new column, "Improvement Areas", is added to the right of "age_band". A row where only "Q5_Delivery" is 1 shows "Delivery", and a row where only "Q5_Price" is 1 shows "Price". A row where more than one column is 1 lists the option names separated by commas, such as "Delivery,Price,Support,Quality". A row where every column is 0 shows `<NA>` (missing value). (❶)

   ![The new column "Improvement Areas"](images/combine-multiple-answers-30.png)

4. Click the "Summary" tab. (❶)

   ![The "Summary" tab](images/combine-multiple-answers-31.png)

5. Scroll down to show the "Improvement Areas" tile.

6. Check "NA (Missing Values)". It is 504 (25.20%), the respondents who did not select any option. A combination of several options, such as "Delivery,Price" or "Price,Support", is counted as one value. (❶)

   ![The "Improvement Areas" tile on the "Summary" tab](images/combine-multiple-answers-32.png)

## Notes

### Remove the original columns

If you run the step with "Remove Original Columns" checked, the six columns that start with "Q5_" are not kept, and only the new column remains. With this data, "2,000 Rows 11 Columns" appears at the top.

![The result with "Remove Original Columns" checked](images/combine-multiple-answers-33.png)
