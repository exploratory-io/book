---
title: "Working with Categorical Data"
sidebarTitle: "Work with Categories"
description: "Use Set Value Order to put the values of a character column in the order you want. The order carries over to the Summary tab and charts. You can also add values that do not exist in the data, or order values by another column."
---

A character column sorts its values alphabetically by default. With Set Value Order, you can show categories whose order has meaning, such as a 5-level rating, in the order you want.

This page uses a fictional customer survey (2,000 rows, 11 columns) from the CSV file "survey_text_en.csv".

## Import the data

1. Click the "+" to the right of "Data Frames" in the left pane. (❶)

   ![The "+" button to the right of "Data Frames"](images/categories-01.png)

2. Select "File" from the menu. (❶)

   !["File" in the "+" menu](images/categories-02.png)

3. The "File Data Source" dialog opens. On the "Local" tab, click "Text (CSV, Delimited)". (❶)

   !["Text (CSV, Delimited)" in the "File Data Source" dialog](images/categories-03.png)

4. On the "Local - Select CSV Files" screen, select the check box for "survey_text_en.csv". (❶)

   ![The file list with "survey_text_en.csv" selected](images/categories-04.png)

   If you do not see the file, click the "Folder" button (❷) and select the folder that contains the CSV file.

5. Click the "Import" button at the bottom right. (❶)

   ![The "Import" button on the file selection screen](images/categories-05.png)

6. The "Local - Import Text File Data" screen opens with a preview of the data. Check the column names and the column types (for example, "overall_rating" is "Character").

   ![Data preview before the import](images/categories-06.png)

7. Click the "Import" button at the bottom right. (❶)

   ![The "Import" button on the import screen](images/categories-07.png)

8. The "Create Data Frame" dialog opens. Leave the name as it is, and click the "Create" button. (❶)

   ![The "Create Data Frame" dialog](images/categories-79.png)

9. The data frame is created and the data appears on the "Summary" tab. "2,000 Rows 11 Columns" appears next to the tabs. (❶)

   ![The imported data on the "Summary" tab](images/categories-08.png)

## Set the order of a 5-level rating

### See the default order

"overall_rating" has 5 levels: "Very dissatisfied", "Dissatisfied", "Neutral", "Satisfied", and "Very satisfied". Respondents pick one.

1. Make sure the "Summary" tab is selected. Exploratory opens it right after the import. (❶)

   ![The "Summary" tab](images/categories-09.png)

2. Look at the values of "overall_rating". They are listed by count, from the largest to the smallest, not from the lowest rating to the highest. (❶)

   ![The values of "overall_rating" on the "Summary" tab](images/categories-10.png)

3. Click the "Chart" tab. (❶)

   ![The "Chart" tab](images/categories-11.png)

   Leave "Type" as "Pivot Table", the default.

4. Click "Choose..." under "Row". (❶)

   !["Choose..." under "Row"](images/categories-12.png)

5. Select "overall_rating" from the list. (❶)

   ![The list of columns for "Row"](images/categories-13.png)

6. "overall_rating" is set in "Row", "(Number of Rows)" is set automatically in "Value", and the pivot table appears. The values are in alphabetical order. "Dissatisfied" comes first, "Very satisfied" comes last, and "Very dissatisfied" comes after "Satisfied".

   ![The pivot table of "overall_rating" in alphabetical order](images/categories-14.png)

### Open Set Value Order

1. Click the "Table" tab. (❶)

   ![The "Table" tab](images/categories-15.png)

2. Click the menu (down arrow) in the column header of "overall_rating". (❶)

   ![The menu in the column header of "overall_rating"](images/categories-16.png)

3. Select "Set Value Order" from the menu. (❶)

   !["Set Value Order" in the column menu](images/categories-17.png)

4. The "Set Value Order" dialog opens. The values of the source column are loaded into the list in alphabetical order.

   ![The "Set Value Order" dialog](images/categories-18.png)

### Check the target column and how to set the values

1. Check that "Target column" shows the column to set the order for. When you open the dialog from a column header menu, that column is selected. (❶)

   ![The target column](images/categories-19.png)

   With "Overwrite Target Columns" selected (the default), the order is applied to the original column. This page keeps that setting and does not use "Create New Column".

2. Check that "How to set the values" is "From an existing column". This is the default. In the drop-down menu on the right, you select the column that the values come from. (❶)

   ![How to set the values and the source column](images/categories-20.png)

### Remove a value

When you remove a value from the list, that value becomes a missing value after the conversion. To see how this works, remove "Very satisfied", and then restore it.

1. Click the "×" at the right end of the "Very satisfied" row. (❶)

   ![The "×" on a value row](images/categories-21.png)

2. The "Confirmation" dialog appears: "This value exists in the current data. If you remove it from the category value list, it will no longer be included in the factor levels. Do you want to continue?" Click "Remove". (❶) To stop, click "Cancel". (❷)

   ![The dialog that confirms the removal of a value](images/categories-22.png)

3. A warning appears below the list. "Some values in the current data are not included in the category value list. These values will become missing values after the conversion: Very satisfied" shows the value that would become a missing value. (❶)

   ![The warning that shows the value that becomes a missing value](images/categories-23.png)

   If you click "Run" in this state, "Very satisfied" is treated as a missing value. To bring the value back, follow the next two steps.

4. Click the "Reset" button at the bottom left. (❶)

   ![The "Reset" button and the empty list](images/categories-24.png)

   The list becomes empty, and a red message appears: "Add at least one category value." Below it, a yellow warning lists the 5 values in the current data after "These values will become missing values after the conversion:".

5. Click the "Apply" button. The values of the source column are loaded into the list in alphabetical order. (❶)

   ![The "Apply" button and the reloaded list](images/categories-25.png)

   After "Reset" and "Apply", the list is back in alphabetical order. In the next section, you reorder the values from the lowest rating to the highest.

### Reorder the values

The order of the rows in the list is the display order of the categories. Starting from the alphabetical list, change the order to "Very dissatisfied", "Dissatisfied", "Neutral", "Satisfied", and "Very satisfied", from the top.

1. Check the sort buttons above the list ("Data order", "Ascending", "Descending", "By count", and "Reverse"). This page does not use them. You reorder the rows by hand in the next steps. (❶)

   ![The sort buttons](images/categories-26.png)

2. Drag the handle (the icon with three horizontal lines) at the left end of the "Very dissatisfied" row (4th row) to the position of the 2nd row, between "Dissatisfied" and "Neutral". (❶)

   ![The handle of the "Very dissatisfied" row](images/categories-27.png)

   The row moves to the drop position, and "Very dissatisfied" becomes the 2nd row.

3. Click the up arrow at the right of the "Very dissatisfied" row (2nd row). (❶)

   ![The up arrow on the "Very dissatisfied" row](images/categories-28.png)

4. "Very dissatisfied" moves up one row. Check that the order is now "Very dissatisfied", "Dissatisfied", "Neutral", "Satisfied", and "Very satisfied", from the top. (❶)

   ![The list in the order you want](images/categories-29.png)

   Each click on an arrow button moves the row by one row.

### Decide whether to treat the column as an Ordered Factor, and run

1. Check "Treat as an Ordered Factor" below the list. It is selected by default. (❶)

   ![The "Treat as an Ordered Factor" check box](images/categories-30.png)

   Below the check box, this description appears: "Converts the column to an Ordered Factor with defined value levels. This is used for statistical analyses that assume an ordered categorical variable." Keep it selected for categories whose order has meaning, such as a 5-level rating.

2. Keep it selected, and click the "Run" button at the bottom right of the dialog. (❶)

   ![The "Run" button](images/categories-31.png)

   To start over before you run, click the "Reset" button at the bottom left. To close the dialog, click the "Close" button.

3. The dialog closes, and "2. Set Value Order" is added to the steps. (❶)

   !["2. Set Value Order" added to the steps](images/categories-32.png)

### Check the result

1. Click the "Summary" tab. (❶)

   ![The "Summary" tab](images/categories-33.png)

2. Look at the "overall_rating" column. The column type is now "Factor", and "Number of Levels" and "Base Level" appear. The values are listed in the order you set. (❶)

   ![The "overall_rating" summary as a Factor](images/categories-34.png)

3. Click the "Chart" tab. (❶)

   ![The "Chart" tab](images/categories-35.png)

   The chart is built from the data at the pinned step, so the order has not changed yet.

4. Drag the pin button (❶) to the latest step (❷).

   ![Dragging the pin button of the chart to the latest step](images/categories-36.png)

5. The chart also shows the 5 levels in the order you set.

   ![The chart in the order you set](images/categories-37.png)

6. You can also see the step in the step diagram. Click the button at the top right of the steps pane. (❶) When you point at it, the tooltip "Show Step Diagram" appears.

   ![The button that shows the step diagram](images/categories-38.png)

7. "Data Wrangling Steps - Step Diagram" shows the "Set Value Order" step. (❶)

   ![The step diagram with the "Set Value Order" step](images/categories-39.png)

8. Click the "×" at the top right to close the step diagram. (❶)

   ![The "×" button of the step diagram](images/categories-40.png)

## Add a value that does not exist in the data

Next, add a value that no row in the data has.

A filter can leave no row for an answer. That answer then does not appear on the Summary tab or in charts. Here, filter the data to the 14 rows where "prefecture" is "Yamagata".

### Filter to "Yamagata"

1. Click the "Table" tab. (❶)

   ![The "Table" tab](images/categories-41.png)

2. Scroll the table to the right until the "prefecture" column appears.

3. Click the menu (down arrow) in the column header of "prefecture". (❶)

   ![The menu in the column header of "prefecture"](images/categories-42.png)

4. Point at "Filter" in the menu, and select "Is (Single Value) ..." from the submenu. (❶)

   !["Is (Single Value) ..." under "Filter" in the column menu](images/categories-43.png)

5. In the "Filter" dialog that opens, click the "Value" box. (❶)

   ![The "Value" box in the "Filter" dialog](images/categories-44.png)

6. Select "Yamagata" from the list. (❶)

   ![Selecting Yamagata in the "Filter" dialog](images/categories-45.png)

7. Click the "Run" button. (❶)

   ![The "Run" button of the "Filter" dialog](images/categories-46.png)

8. The data is filtered to 14 rows, and the row count at the top changes to "14 Rows 11 Columns". (❶)

   ![The row count after the filter](images/categories-47.png)

### Add a value that does not exist

1. Click the "Summary" tab. (❶)

   ![The "Summary" tab](images/categories-48.png)

2. Scroll down until "support_rating" appears.

3. Look at the values of "support_rating". "Neutral" is not listed. (❶)

   !["support_rating" without "Neutral"](images/categories-49.png)

4. Click the "Table" tab. (❶)

   ![The "Table" tab](images/categories-50.png)

5. Click the menu (down arrow) in the column header of "support_rating". (❶)

   ![The menu in the column header of "support_rating"](images/categories-51.png)

6. Select "Set Value Order" from the menu. (❶)

   !["Set Value Order" in the column menu](images/categories-52.png)

7. The values appear in the list of the dialog. The "Missing" row at the end shows the number of rows where the data is empty (3 here). It has no handle, no arrows, and no "×". (❶)

   ![The value list with the "Missing" row](images/categories-53.png)

8. Type "Neutral" in the box below the list ("Enter a new value (does not have to exist in the data)"). (❶)

   ![The box for a new value](images/categories-54.png)

9. Click the "Add" button. (❶)

   ![The "Add" button](images/categories-55.png)

10. The value you added appears at the end of the list (above the "Missing" row) as "0 — not in data". (❶)

    ![The value added with a count of 0](images/categories-56.png)

11. Drag the added row between "Dissatisfied" and "Satisfied". (❶)

    ![Moving the added value](images/categories-57.png)

12. Drag the "Very dissatisfied" row to the top. The order is now "Very dissatisfied", "Dissatisfied", "Neutral", "Satisfied", and "Very satisfied", from the top. (❶)

    ![Moving "Very dissatisfied" to the top](images/categories-58.png)

13. Click the "Run" button. (❶)

    ![The "Run" button](images/categories-59.png)

14. Click the "Summary" tab. (❶)

    ![The "Summary" tab](images/categories-48.png)

15. Scroll down until "support_rating" appears.

16. The unanswered value also appears, as "Neutral (0)". (❶)

    ![The value with 0 answers in the summary](images/categories-60.png)

## Set the values by typing or pasting

You can also set all the values by typing them or by pasting them from your own data. From here on, you use the 2,000-row data from before the filter.

First, import "survey_text_en.csv" again with the same operations as in "Import the data".

1. Click the "+" to the right of "Data Frames" in the left pane. (❶)

   ![The "+" button to the right of "Data Frames"](images/categories-01.png)

2. Select "File" from the menu. (❶)

   !["File" in the "+" menu](images/categories-02.png)

3. On the "Local" tab, click "Text (CSV, Delimited)". (❶)

   !["Text (CSV, Delimited)" in the "File Data Source" dialog](images/categories-03.png)

4. Select the check box for "survey_text_en.csv". (❶)

   ![The file list with "survey_text_en.csv" selected](images/categories-04.png)

5. Click the "Import" button at the bottom right. (❶)

   ![The "Import" button on the file selection screen](images/categories-05.png)

6. When the data preview appears, click the "Import" button at the bottom right. (❶)

   ![The "Import" button on the import screen](images/categories-07.png)

7. In the "Create Data Frame" dialog, keep the default name and click the "Create" button. (❶)

   ![The "Create Data Frame" dialog](images/categories-79.png)

8. A new data frame is created, and the 2,000 rows appear on the "Summary" tab. (❶)

   ![The data frame you imported again](images/categories-08.png)

9. In the "Data Frames" list in the left pane, check that the new data frame, "survey_text_en - 1", is selected. If it is not, click it. (❶)

   ![Selecting the data frame you imported again from the list](images/categories-61.png)

10. Click the "Table" tab. (❶)

    ![The "Table" tab](images/categories-15.png)

11. Click the menu (down arrow) in the column header of "delivery_rating". (❶)

    ![The menu in the column header of "delivery_rating"](images/categories-62.png)

12. Select "Set Value Order" from the menu. (❶)

    !["Set Value Order" in the column menu](images/categories-63.png)

    From here, you work in the "Set Value Order" dialog for the "delivery_rating" column.

13. Select "Type / paste values" for "How to set the values". (❶)

    ![Selecting "Type / paste values" for "How to set the values"](images/categories-64.png)

14. In the box that appears ("Enter one value per line."), type or paste one value per line. Here you type 5 lines, from the lowest rating to the highest: "Very dissatisfied", "Dissatisfied", "Neutral", "Satisfied", and "Very satisfied". (❶)

    ![The box with one value per line](images/categories-65.png)

15. Click the "Apply" button. The values are listed in the order you typed them. (❶)

    ![The values in the order you typed them](images/categories-66.png)

16. Click the "Run" button. (❶)

    ![The "Run" button](images/categories-67.png)

17. The dialog closes, and "2. Set Value Order" is added to the steps. (❶)

    !["2. Set Value Order" added to the steps](images/categories-68.png)

## Set the order based on another column's values

You can also order categories by an aggregate value of a numeric column, such as the average. Here you order "age_band" by the average of "overall_score", from the highest. You run Set Value Order again on the same data frame, so the settings are added to the existing "2. Set Value Order" step.

1. Scroll the table to the right until the "age_band" column appears.

2. Click the menu (down arrow) in the column header of "age_band". (❶)

   ![The menu in the column header of "age_band"](images/categories-69.png)

3. Select "Set Value Order". (❶)

   !["Set Value Order" in the column menu](images/categories-70.png)

4. Select "Based on another column's values" for "How to set the values". (❶)

   ![Selecting "Based on another column's values"](images/categories-71.png)

   On the right, drop-down menus for the base column and the aggregate function appear. Below them, the "Ascending" and "Descending" buttons and a table with a "Summary value" column appear. The name of the option is cut off in the drop-down menu because the menu is narrow.

5. In the drop-down menu for the base column, select "overall_score". (❶)

   ![Selecting the base column](images/categories-72.png)

6. In the drop-down menu on its right, select the aggregate function. For a numeric column, you can choose "mean", "median", "sum", "minimum", or "maximum". The default is "mean". Keep "mean" here. (❶)

   ![Selecting the aggregate function](images/categories-73.png)

7. Click the "Descending" button so that the age band with the highest average comes first. (❶)

   ![The "Descending" button](images/categories-74.png)

8. Check the average for each age band in the "Summary value" column: "60+" is 3.85, "40s" is 3.77, "50s" is 3.74, "30s" is 3.73, "20s" is 3.72, and "Teens" is 3.66. The differences between the age bands are small. This example is for learning the steps. (❶)

   ![The table of values for each age band](images/categories-75.png)

9. Click the "Run" button. (❶)

   ![The "Run" button](images/categories-76.png)

10. Click the "Summary" tab. (❶)

    ![The "Summary" tab](images/categories-33.png)

11. Scroll down until "age_band" appears.

12. Check that "age_band" is now a "Factor". (❶)

    ![The "age_band" summary as a Factor](images/categories-77.png)

13. In the steps pane, point at the "age_band" setting. A tooltip shows the settings: "Target column: age_band" and "Order by: overall_score (mean, Descending)". (❶)

    ![The tooltip that shows the settings of the step](images/categories-78.png)

With this setting, the dialog shows "The order updates whenever the data changes."

## Related

* [Creating Buckets or Categories for Numeric Column Values](https://blog.exploratory.io/creating-buckets-or-clusters-for-numeric-column-values-in-exploratory-d04901b32d35)

* [An introduction to factor - create and manage categories](https://blog.exploratory.io/why-factor-is-one-of-the-most-amazing-things-in-r-e967fe27d292)
