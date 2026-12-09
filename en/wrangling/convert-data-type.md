---
title: "Convert Data Type"
sidebarTitle: "Convert Data Type"
description: "Use the Convert Data Type dialog to convert the data type of one or more columns, check the result in a preview before you run it, and catch NA values caused by a wrong date order."
---

Convert Data Type changes the data type of one or more columns, for example from Character to Date or Numeric. The dialog has a preview that shows the original values next to the new values. The preview updates automatically when you change a setting, so you can check the result before you click Run.

This matters most for dates. If you pick the wrong order for the original data, the values that cannot be read become NA. The preview shows the NA values before anything changes in your data.

## Before You Start

To follow the examples, you need a data frame whose date columns and amount columns are text (the Character data type).

The examples use a data frame named `orders_text_en` with 50,000 rows and 11 columns, all Character. Order Date has values such as `12/19/2025`, Ship Date has `December 8, 2025`, and Discount has `$3,600`. This data is not distributed. With your own data, the column names, values, and row counts will be different.

## How to Open the Dialog

You can open the dialog in two ways: from "Add a new step", or from the menu of a column.

### Open It from "Add a new step"

1. In the Steps area on the right, click ❶ "Add a new step". A menu opens.

![Add a new step button marked in the Steps area](images/convert-data-type-01-add-step-button.png)

2. Click ❶ "Create Calculation". A submenu opens.
3. Click ❷ "Convert Data Type". The "Convert Data Type" dialog opens.

![Create Calculation and Convert Data Type marked in the menu](images/convert-data-type-02-add-step-menu.png)

### Open It from a Column Menu

1. In the Summary view, click ❶ the arrow icon of the column you want to convert. This example uses Order Date. The column menu opens.

![Arrow icon of the Order Date column marked](images/convert-data-type-03-column-menu-button.png)

2. In the column menu, click ❶ "Change Data Type". A list of conversions opens.

![Change Data Type marked in the column menu](images/convert-data-type-03b-change-data-type.png)

3. Click ❶ "Convert to Date / Time". A list of date orders opens under "Original Data Order".
4. Click ❷ "Month, Day, Year", the order of values such as 12/19/2025. The "Convert Data Type" dialog opens.

![Convert to Date / Time and Month, Day, Year marked in the column menu](images/convert-data-type-04-column-menu.png)

## What You See in the Dialog

When you open the dialog from the column menu, the column and the options are already filled in. This example shows ❶ "Target Columns" set to Order Date. ❷ marks "Convert To", set to Date, and "Order of the Original Data", set to Month, Day, Year.

![Convert Data Type dialog with the target column and the conversion settings marked](images/convert-data-type-05-dialog.png)

- "Target Columns": the columns to convert. You can select more than one column.
- "Overwrite the target columns" and "Create new columns": where to put the result.
- "Convert To": the new data type. Examples are Numeric, Character, Date, and Datetime.
- "Order of the Original Data": appears when you convert to Date. The text under it shows an example, such as "Example: 03/15/2026 is Month, Day, Year".
- "Preview": a button above the table. The table shows "Original Values", "New Values", and "# of Rows".
- "Reset", "Run", and "Close": reset the settings, run the conversion, and close the dialog.

## Example 1: Convert Text to Dates

In Order Date, the values are in the order Month, Day, Year. First, see what happens with the wrong order.

### See What a Wrong Order Does

Start with a new dialog. If the dialog from the column menu is still open, click "Close", then open it again from "Add a new step".

1. In ❶ "Target Columns", select Order Date.
2. In ❷ "Convert To", select Date.

![Target Columns and Convert To marked](images/convert-data-type-06-date-settings.png)

3. Check ❶ "Order of the Original Data". A new dialog starts with "Year, Month, Day", so ❷ "New Values" shows NA.

![Order of the Original Data and NA values marked](images/convert-data-type-07-date-wrong-order.png)

The values do not match the order, so they cannot be read as dates. For example, 12/19/2025 becomes NA, with 145 rows.

### Pick the Correct Order

1. In ❶ "Order of the Original Data", select "Month, Day, Year". The preview updates, and ❷ "New Values" shows dates.

![Correct order and converted dates marked](images/convert-data-type-08-date-correct-order.png)

Now 12/19/2025 becomes 2025-12-19. The text under the table says "Showing 731 values. (50 rows per page)".

### Values That Are Not Dates Become NA

Ship Date has values such as `December 8, 2025` and `TBD`. TBD is not a date.

1. In ❶ "Target Columns", select Ship Date only. Keep "Convert To" as Date and "Order of the Original Data" as "Month, Day, Year".
2. Check ❷ the first row of the preview. TBD becomes NA, and "# of Rows" shows 1503.

![Ship Date selected and the TBD row marked](images/convert-data-type-09-ship-date-tbd.png)

December 8, 2025 becomes 2025-12-08. TBD becomes NA because it is not a date. This is the expected result.

## Example 2: Convert Text to Numbers

In Discount, the values look like `$3,600`. This column is Character.

1. In ❶ "Target Columns", select Discount.
2. In ❷ "Convert To", select Numeric. The preview updates.

![Discount selected and Convert To set to Numeric](images/convert-data-type-10-numeric-settings.png)

The preview shows the numbers without the dollar sign and the comma. For example, $0 becomes 0, with 21818 rows, and $3,600 becomes 3600. The text under the table says "Showing top 1,000 # of rows. (50 rows per page)".

3. Check ❶ "Decimal Mark" and "Grouping Mark". They show a period and a comma.

![Decimal Mark and Grouping Mark fields marked](images/convert-data-type-11-numeric-marks.png)

## Convert Multiple Columns at Once

1. In ❶ "Target Columns", select Discount, Unit Price, and Sales.
2. In ❷ "Convert To", select Numeric. The setting applies to all three columns.

![Three target columns and Numeric marked](images/convert-data-type-12-multi-columns.png)

3. Next to the "Preview" button, click one of ❶ the column name buttons. The preview switches to that column.

![Column name buttons next to the Preview button marked](images/convert-data-type-13-multi-column-buttons.png)

## Choose Where the Result Goes

With "Overwrite the target columns", the converted values replace the original values. To keep the original columns, create new columns instead.

1. In "Target Columns", select Ship Date and Order Date.
2. In the area marked ❶, set "Convert To" to Date.
3. In the same area, set "Order of the Original Data" to "Month, Day, Year".

![Date conversion settings marked](images/convert-data-type-15-new-date-settings.png)

4. Check that ❶ "Target Columns" lists both columns.
5. Click ❷ "Create new columns". "Column name_" and a text box appear.

![Two target columns and Create new columns marked](images/convert-data-type-14-create-new-columns.png)

The text box contains Date, and the example next to it says "Example: Ship Date_Date". The name of a new column is the original column name, an underscore, and the text in the box.

## Run the Conversion

1. Click ❶ the "Order Date" button to check the preview of the second column.
2. Click ❷ "Run".

![Order Date button and Run button marked](images/convert-data-type-16-run.png)

3. In the Steps area, check ❶ the new step "2. Convert Data Type". The line under the step name starts with "Ship Date, Order Date: Character". The rest is cut off.
4. Find ❷ the new column Ship Date_Date. Its type is Date.

![New step and new Ship Date_Date column marked](images/convert-data-type-17-after-run.png)

The data frame now has 13 columns, two more than before. The number of rows stays at 50,000.

## Notes

- Some steps choose columns by a rule, such as a range or a name pattern. When you edit such a step, the "Create Calculation for Multiple Columns" dialog opens instead.
