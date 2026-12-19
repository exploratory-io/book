---
title: "Show Multiple Levels in One Chart with a Treemap"
sidebarTitle: "Treemap"
description: "Use a treemap to show sales by region, category, and sub category in one chart. Covers coloring tiles by profit, showing percentages, grouping small categories into Others, and filtering by clicking a tile."
---

A pie chart can show only one level. A treemap shows several levels in one chart, such as "Sub Category (Detail)" inside "Category" inside "Region". The tile size shows sales, and the color shows profit.

![Finished treemap that shows sales by region, category, and sub category as tile size and profit as color](images/treemap-01.png)

This page builds a treemap from sample sales order data. Then it sets the color, the percentages, the "Others" group, and filtering by clicking a tile.

## Sample data

This page uses the following data. It has 712 rows of sales orders and 13 columns: "Region", "Category", "Sub Category (Detail)", "Sales Channel", "Customer ID", "Priority", "Returned", "Order Date", "Sales", "Profit", "Quantity", "Discount (%)", and "Satisfaction [1-5]". One row is one order.

You can download [this data (CSV)](https://raw.githubusercontent.com/exploratory-io/book/master/en/viz/data/treemap_sales.csv) and try it. Import the downloaded CSV file and name the data frame "Sales Orders". At the end of the import, the "Create Data Frame" dialog opens. Enter "Sales Orders" in "Name" ❶ and click "Create".

![In the Create Data Frame dialog, enter Sales Orders in Name](images/treemap-02.png)

Open "Sales Orders" and check the data in the Table view.

1. Click "Sales Orders" ❶ on the left.

![Click Sales Orders in the data frame list on the left](images/treemap-03.png)

2. The top of the screen shows "712 Rows 13 Columns" ❶.

![The top of the screen shows 712 Rows 13 Columns](images/treemap-04.png)

3. Click the "Chart" tab ❶.

![Click the Chart tab](images/treemap-05.png)

## 1. Build a treemap

1. Select "Treemap" ❶ from the "Type" menu.

![Select Treemap from the Type menu](images/treemap-06.png)

2. In the "Category" shelf, assign columns from the largest level to the smallest. First select the column "Region" ❶.

![Assign the column Region to the first row of the Category shelf](images/treemap-07.png)

3. Select the column "Category" ❶ in the next row.

![Assign the column Category to the second row of the Category shelf](images/treemap-08.png)

4. Select the column "Sub Category (Detail)" ❶ in the third row.

![Assign the column Sub Category (Detail) to the third row of the Category shelf](images/treemap-09.png)

5. Select "Sales" ❶ in the "Size" shelf. The aggregation is sum (SUM).

![Assign Sales to the Size shelf](images/treemap-10.png)

The treemap nests "Category" tiles inside "Region" tiles, and "Sub Category (Detail)" tiles inside "Category" tiles. A larger tile means a larger sum of sales.

![Treemap that shows the sum of sales as tile size](images/treemap-11.png)

## 2. Show profit with color

1. Select "Profit" ❶ in the "Color" shelf. The aggregation is sum (SUM).

![Assign Profit to the Color shelf](images/treemap-12.png)

2. Select "Color, Group, & Sort" ❶ from the menu of the "Color" shelf.

![Select Color, Group, & Sort from the menu of the Color shelf](images/treemap-13.png)

3. Select "Red/Blue" ❶ from "Color Palette".

![Select Red/Blue in Color Palette](images/treemap-14.png)

4. Set "Color Direction" to "Right to Left" ❶. Tiles with small values become red, and tiles with large values become blue.

![Set Color Direction to Right to Left](images/treemap-15.png)

5. Click "Apply" ❶.

![Apply the color settings](images/treemap-16.png)

The tiles get colors from red to blue, based on the sum of profit.

![Treemap that shows the sum of profit as color](images/treemap-17.png)

The colors come from five equal-width groups of the sum of profit. The legend groups and colors are as follows.

| Sum of profit | Color |
| --- | --- |
| -693,990.00 to -528,366.60 | Red |
| -528,366.60 to -362,743.20 | Orange |
| -362,743.20 to -197,119.80 | Gray |
| -197,119.80 to -31,496.40 | Light blue |
| -31,496.40 to 134,127.00 | Dark blue |

The dark blue group also includes small losses, up to -31,496.40. A small loss still gives a dark blue tile.

The parent tiles for regions and categories also get a color from the sum of profit of the tile. For example, the parent tile for "Kanto" is red. The red outline around the tiles is the color of this parent tile.

## 3. Set percentages, sort order, and spacing

Show percentages on the tiles, then adjust the sort order and the spacing.

1. Click the gear icon ❶ next to "Type".

![Click the gear icon next to Type](images/treemap-18.png)

2. Click the "Values" tab ❶.

![Click the Values tab](images/treemap-19.png)

3. Check "% of Total" ❶. The tile shows its share of the total sales.

![Select % of Total](images/treemap-20.png)

4. Check "% of Parent" ❶. The tile shows its share of the sales one level up.

![Select % of Parent](images/treemap-21.png)

5. Click "Apply" ❶.

![Click Apply](images/treemap-22.png)

Each tile shows two percentages. For example, "Computers" in "Electronics" in "Kanto" shows 15.5% of the total and 49.8% of its parent (Electronics in Kanto).

![Tile that shows the percentage of the total and the percentage of the parent](images/treemap-23.png)

Next, change the category settings on the same "Values" tab.

6. Select "Category Order" ❶ from "Sort". The tiles follow the category order instead of the size order.

![Select Category Order in Sort](images/treemap-24.png)

7. Clear "Show Missing Values (NA)" ❶. Tiles with missing values disappear.

![Clear Show Missing Values (NA)](images/treemap-25.png)

8. Click "Apply" ❶.

![Click Apply](images/treemap-26.png)

Finally, widen the spacing between tiles.

9. Click the "General" tab ❶.

![Click the General tab](images/treemap-27.png)

10. Set "Tile Spacing (px)" to `6` ❶. The default is 2.

![Set Tile Spacing (px) to 6](images/treemap-28.png)

11. Click "Apply" ❶.

![Click Apply](images/treemap-29.png)

The tiles are in order, the tiles with missing values are gone, and the spacing is wider. To close the settings, click "Close".

![Treemap with the sort order, missing values, and spacing set](images/treemap-30.png)

## 4. Group small categories into "Others"

When a column has many categories, small tiles pile up and the chart gets hard to read. You can keep only the top categories by sales and group the rest into one "Others" tile. Here you try it in a new chart that uses only the column "Sub Category (Detail)".

1. Click the "+" ❶ on the left of the chart tabs to create a new chart.

![Click the plus to create a new chart](images/treemap-31.png)

2. The type of the new chart is Pivot Table. Select "Treemap" ❶ from the "Type" menu.

![Set the type of the new chart to Treemap](images/treemap-32.png)

3. Select the column "Sub Category (Detail)" ❶ in the "Category" shelf.

![Assign the column Sub Category (Detail) to the Category shelf](images/treemap-33.png)

4. Select "Sales" ❶ in the "Size" shelf.

![Assign Sales to the Size shelf](images/treemap-34.png)

"Sub Category (Detail)" has many values, such as "Files" and "Limited Item 1" to "Limited Item 6".

![Treemap by Sub Category (Detail)](images/treemap-35.png)

5. Select "'Others' Group" ❶ from the menu of the "Sub Category (Detail)" column.

![Select 'Others' Group from the column menu](images/treemap-36.png)

6. Select "Values Outside Top N by Size" ❶ from "Candidates for 'Others'".

![Select Values Outside Top N by Size in Candidates for 'Others'](images/treemap-37.png)

7. Enter `9` ❶ in "Top N (by Size)".

![Set Top N (by Size) to 9](images/treemap-38.png)

8. Click "Apply" ❶.

![Click Apply](images/treemap-39.png)

The chart now has the top 9 sub categories by sales, and one "Others" tile for the rest. The legend lists Computers, Smartphones, Refrigerators, Tables, Chairs, Bookcases, Notebooks, and Pens in order of sales, followed by Others and (NA). "Files" and "Limited Item 1" to "Limited Item 6" go into "Others".

![Legend of the treemap with the top 9 by sales and the Others group](images/treemap-40.png)

## 5. Click a tile to filter

When you click a tile, a bar with "Keep Only", "Exclude", and "Show Detail" appears.

1. Click the "Computers" tile ❶. Then choose an action from "Keep Only", "Exclude", and "Show Detail" ❷.

![Bar with Keep Only, Exclude, and Show Detail that appears when you click a tile](images/treemap-41.png)

2. Click "Show Detail". "View Data" opens, and you can check the original rows of the tile. "Computers" has 75 rows.

![View Data dialog that shows the rows of Computers](images/treemap-42.png)

3. Click the × ❶ at the top right of "View Data" to close it.

![Click the x at the top right of View Data to close it](images/treemap-43.png)

4. Click the "Computers" tile ❶ again, and then click "Exclude" ❷.

![Click the Computers tile, and then click Exclude](images/treemap-44.png)

The treemap no longer has that tile, and "Filter" changes to "Filter (1)".

![Treemap without Computers. The button shows Filter (1)](images/treemap-45.png)

Click "Keep Only" to keep only that tile.
