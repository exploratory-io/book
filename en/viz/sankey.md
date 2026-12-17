---
title: "Show the Flow of People Across Stages with a Sankey Diagram"
sidebarTitle: "Sankey"
description: "Use a Sankey diagram to show how website visitors flow from source to landing page, outcome, and next action in one chart. Covers stage setup, colors, percentage labels, limiting to the top values, node order, and filtering by clicking."
---

A Sankey diagram draws a flow through several stages as links whose width shows the amount. You don't need to reshape the data into a flow-only format such as Source and Target. Just put the columns you want as stages in order.

![Finished Sankey diagram that shows the flow from source to landing page, outcome, and next action](images/sankey-01.png)

This page builds a Sankey diagram from website visitor data. Then it sets the color, the percentage labels, the top values, the node order, and filtering by clicking.

## Sample data

This page uses the following data. It has 1,000 rows of visitor behavior and 6 columns: "Visitor ID", "Source", "Landing Page", "Outcome", "Next Action", and "Purchase Amount". One row is one visitor.

- Source: 5 values (Search, Social, Ads, Email, Direct)
- Landing Page: 4 values (Home, Product Page, Blog, Campaign)
- Outcome: 3 values (Bounced, Signed Up, Purchased)
- Next Action: 10 values, such as Dormant, Returned, Opened Email, Used Coupon, and Installed App

You can download [this data (CSV)](https://raw.githubusercontent.com/exploratory-io/book/master/en/viz/data/visitor_flow.csv) and try it. Import the downloaded CSV file and name the data frame "Visitor Journeys". At the end of the import, the "Create Data Frame" dialog opens. Enter "Visitor Journeys" in "Name" ❶ and click "Create".

![In the Create Data Frame dialog, enter Visitor Journeys in Name](images/sankey-02.png)

Open "Visitor Journeys" and check the data in the Summary view.

1. Click "Visitor Journeys" ❶ on the left.

![Click Visitor Journeys in the data frame list on the left](images/sankey-03.png)

2. The top of the screen shows "1,000 Rows 6 Columns" ❶.

![The top of the screen shows 1,000 Rows 6 Columns](images/sankey-04.png)

3. Click the "Chart" tab ❶.

![Click the Chart tab](images/sankey-05.png)

## 1. Build a Sankey diagram

1. Select "Sankey" ❶ from the "Type" menu.

![Select Sankey from the Type menu](images/sankey-06.png)

2. In the "Stages" shelf, assign columns in the order of the flow. First select "Source" ❶.

![Assign Source to the first row of the Stages shelf](images/sankey-07.png)

3. Select "Landing Page" ❶ in the next row.

![Assign Landing Page to the second row of the Stages shelf](images/sankey-08.png)

4. Select "Outcome" ❶ in the next row.

![Assign Outcome to the third row of the Stages shelf](images/sankey-09.png)

5. Select "Next Action" ❶ in the next row.

![Assign Next Action to the fourth row of the Stages shelf](images/sankey-10.png)

"Value" is set to the number of rows (CNT) by default. So the width of each link shows the number of visitors in that flow. The stages line up from left to right in the order you set.

![Sankey diagram with four stages, from Source to Next Action](images/sankey-11.png)

## 2. Color by outcome

By default, "Base Stage" is "First". Each source gets a color, and the links keep that color. To color the flow by outcome, change the base.

1. Select "Specify" ❶ from "Base Stage".

![Select Specify from Base Stage](images/sankey-12.png)

2. Select "Outcome" ❶ from "Color By Stage".

![Select Outcome from Color By Stage](images/sankey-13.png)

The links get the colors of Bounced, Signed Up, and Purchased. You can follow the links to see which sources and landing pages led to a purchase.

![Sankey diagram colored by outcome](images/sankey-14.png)

"Base Stage" also has "Last" and "Source".

## 3. Show values and percentages in the labels

Show the number of visitors and the percentage in the labels, in addition to the stage names.

1. Click the gear icon ❶ next to "Type".

![Click the gear icon next to Type](images/sankey-15.png)

2. Click the "Values" tab ❶.

![Click the Values tab](images/sankey-16.png)

3. Check "Value" ❶ under "Stage Formatting".

![Check Value under Stage Formatting](images/sankey-17.png)

4. Check "Percentage" ❶ under "Stage Formatting".

![Check Percentage under Stage Formatting](images/sankey-18.png)

5. Select "Within Stage" ❶ from "Percentage Base". You can choose "Total" or "Within Stage".

![Select Within Stage from Percentage Base](images/sankey-19.png)

6. Click "Apply" ❶.

![Click Apply](images/sankey-20.png)

The stage labels show the category name, the value, and the percentage. For example, the source "Search" shows 347 visitors and 34.7%. The landing page "Home" shows 310 visitors and 31.0%.

![Sankey diagram whose stage labels show the category name, value, and percentage](images/sankey-21.png)

In this example, every stage totals 1,000 visitors. So the percentage within a stage is the number of visitors divided by 1,000. To close the settings, click "Close".

You can also show values and percentages in the link labels. Use "Link Formatting" on the same "Values" tab.

## 4. Tidy up the flow

Keep only the top values by number of visitors in a stage that has many values, so the chart is easier to read.

1. Select "Limit Values" ❶ from the menu of the "Next Action" column.

![Select Limit Values from the menu of the stage column](images/sankey-22.png)

2. Select "Top" ❶ from "Type".

![Select Top from Type](images/sankey-23.png)

3. Enter `5` ❶ in "Number of Results".

![Set Number of Results to 5](images/sankey-24.png)

4. Click "Apply" ❶.

![Click Apply](images/sankey-25.png)

"Next Action" now has only the top 5 values by number of visitors: Dormant, Returned, Opened Email, Used Coupon, and Installed App. Visitors with other actions drop out of the chart, so the numbers in the other stages get smaller too. For example, "Bounced" becomes 622, "Signed Up" becomes 129, and "Purchased" becomes 66.

![Right side of the Sankey diagram with Next Action limited to the top 5](images/sankey-26.png)

Next, order the nodes from the largest value.

5. Click the gear icon ❶ next to "Type".

![Click the gear icon next to Type](images/sankey-27.png)

6. Click the "General" tab ❶.

![Click the General tab](images/sankey-28.png)

7. Select "Largest First" ❶ from "Node Order". The default is "Auto".

![Select Largest First from Node Order](images/sankey-29.png)

8. Click "Apply" ❶.

![Click Apply](images/sankey-30.png)

The nodes of each stage line up from the top in order of the number of visitors. In this data, "Auto" already gave the same order, so the chart looks the same as before. "Largest First" keeps this order.

![Sankey diagram with the nodes ordered from the largest value](images/sankey-31.png)

The "General" tab also lets you change the "Direction" of the flow, the node width and spacing, and the link opacity.

## 5. Make the links gray

To focus on the differences between nodes without link colors, turn the link colors off.

1. Select "Off" ❶ for "Link Color".

![Select Off for Link Color](images/sankey-32.png)

The links turn gray.

![Sankey diagram with Link Color off](images/sankey-33.png)

2. To bring the colors back, select "On" ❶ for "Link Color".

![Select On for Link Color](images/sankey-34.png)

## 6. Click nodes and links to filter

When you click a node or a link, a bar with "Keep Only", "Exclude", and "Show Detail" appears.

1. Click the "Purchased" node ❶ of the outcome. Then choose an action from "Keep Only", "Exclude", and "Show Detail" ❷.

![Bar with Keep Only, Exclude, and Show Detail that appears when you click a node](images/sankey-35.png)

2. Click "Show Detail". "View Data" opens, and you can check the rows where "Outcome" is "Purchased". "Purchased" has 66 rows.

![View Data dialog that shows the rows where Outcome is Purchased](images/sankey-36.png)

3. To select several nodes, first click the "Signed Up" node ❶.

![Click the Signed Up node](images/sankey-37.png)

4. Then hold down the Command key (Ctrl key on Windows) and click the "Purchased" node ❶. The bar shows "2 items selected" ❷.

![After Signed Up, Command-click the Purchased node to select 2 items](images/sankey-38.png)

"Keep Only" keeps only the selected part. "Exclude" removes the selected part.
