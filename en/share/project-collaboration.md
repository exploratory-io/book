---
title: "Project Collaboration"
---

This page explains how to work on one project together with your team members. You will learn how to bring in other members' changes, how to choose when you each changed the same thing, and how to switch a project that is already published.

## Introduction

Each member edits the project in their own Exploratory Desktop. You share your changes with the team by publishing, and you bring in other members' changes with "Get the Latest Version".

If members changed different parts of the project, the changes are merged automatically when you get the latest version. Only when you and a teammate changed the same setting to different values do you choose which one to use.

Publishing a project is available on the Business plan or higher.

This page uses the project "Sales Analysis" as an example. The data frame is "Orders", and the charts are "Sales by Region" and "Sales by Channel". To learn about the version history that is kept each time you publish, see [Version History](/en/share/version-history).

## Publish a Project

Click "Publish" in the toolbar at the top left to open the "Publish" dialog. To share the project with a team, do the following.

1. Click the ▾ on the "Publish" button (❶). A menu with "As Individual" and "As Team" opens.
2. Under "As Team", click the team you want to share with (❷). When "Ready to Publish?" appears, click "OK".

![The Publish dialog, with the arrow on the Publish button and the team list under As Team marked](images/project-collaboration-publish-team_en.png)

When you edit a project that is already published and republish it, you may see the following "Warning" if another member published first.

"Another member published this project. Get the latest version with "Get the Latest Version" in the project menu (your changes are merged automatically), and publish again."

Click "Close" (❶) and continue to "Bring In the Team's Changes".

![The Warning dialog shown when another member published first, with the Close button marked](images/project-collaboration-publish-warning_en.png)

## Bring In the Team's Changes

"Get the Latest Version" brings the team's latest changes into your project.

1. In the toolbar at the top left, click "Get the Latest Version", the down arrow to the right of "Publish" (❶).

   ![The toolbar next to the project name, with the down-arrow Get the Latest Version button marked](images/project-collaboration-pull-button_en.png)

   The project's ≡ menu also has "Get the Latest Version". To use the menu, click it there (❶).

   ![The project's ≡ menu, with Get the Latest Version marked](images/project-collaboration-pull-menu_en.png)

2. A "Confirmation" dialog shows "The following will change with the latest version on the server:" and a list of what will change. In this example, "Orders" and "Sales by Region" are "Updated", and "Sales by Channel" is "New". Check the list and click "OK" (❶).

   ![The Confirmation dialog, with the list of changes and the OK button marked](images/project-collaboration-pull-confirm_en.png)

3. If there are no conflicts, the latest version is retrieved and an "Information" dialog appears. It shows "Got the latest version. The following were updated:" followed by the updated items. Click "OK" to close it (❶).

   ![The Information dialog, with the list of updated items and the OK button marked](images/project-collaboration-pull-result_en.png)

As the "Information" dialog says, the merged result is not yet shared with the team. To share it, publish again.

If you changed the same setting to a different value, the "Conflicting Changes" dialog opens after step 2. You resolve it in the next section.

## Resolve Conflicts

When you and a team member changed the same setting to different values, the "Conflicting Changes" dialog opens. The list on the left shows the objects with conflicts, and the right side shows the details of the selected object. In the "You" and "Team" columns of the list, you choose whose change to use for each row. The details show "Your changes" and "Team's changes" side by side.

This section uses a different set of changes from the previous section. You and the team changed the following.

- Data frame "Orders": you added a filter for the online store, and the team added a filter that excludes returns
- Chart "Sales by Region": you changed the type to Line, and the team changed it to Pie / Donuts
- Chart "Sales by Channel": the team deleted it, and you changed its sort order to Ascending

You can also choose for all rows at once. The "You" checkbox in the header is "Use Your Changes for All", and the "Team" checkbox is "Use Team's Changes for All". To use one side for every row, click the checkbox in the header (❶).

![The list on the left of the Conflicting Changes dialog, with the You and Team checkboxes in the header marked](images/project-collaboration-conflict-dialog_en.png)

To choose row by row, follow these steps.

1. Click a row in the list to see its details on the right. For the row "Chart Sales by Region", the dialog shows "You and the team changed the following settings to different values." and lists the "Type" changes.

   ![The details on the right: for Sales by Region, your Type change from Bar to Line and the team's change from Bar to Pie / Donuts](images/project-collaboration-conflict-chart-detail_en.png)

   Here we use the team's change, so click the "Team" circle in this row (❶).

   ![The Sales by Region row in the list, with the Team circle marked](images/project-collaboration-conflict-chart_en.png)

2. A row marked "Both allowed" lets you keep both changes. For the row "Data Frame Orders", the dialog shows "You and the team both added steps after the same step."

   ![The details on the right, showing the filter step you added and the filter step the team added](images/project-collaboration-conflict-keep-both-detail_en.png)

   Check both "You" and "Team" (❶). Both steps are kept: your step comes first, and the team's step follows.

   ![The Orders row in the list, with both the You and Team checkboxes marked](images/project-collaboration-conflict-keep-both_en.png)

3. When one side deleted something and the other changed it, the dialog shows "The team deleted this, and you changed it."

   ![The details on the right for Sales by Channel: your change (Sort from Descending to Ascending) and the team's change (Chart deleted)](images/project-collaboration-conflict-delete-detail_en.png)

   For the row "Chart Sales by Channel", choose "You" to keep the chart and use your changes (❶). Choose "Team" to delete the chart.

   ![The Sales by Channel row in the list, with the You circle marked](images/project-collaboration-conflict-delete_en.png)

4. When you have chosen for every row, you can click "Merge" (❶). While any row is left without a choice, "Merge" is disabled.

   ![The Merge button at the bottom of the dialog, marked](images/project-collaboration-conflict-merge_en.png)

Click "Cancel" to stop getting the latest version. The project stays as it was before.

After the merge, a result dialog opens. In this example it shows "The steps of Orders were joined: yours first, then the team's." As in the previous section, the merged result is not published yet. Publish again to share it with the team.

## Convert an Existing Project to the New Sharing Format

When you republish a project that was published in the previous format, you are asked whether to convert it to the new sharing format. "Get the Latest Version" and conflict resolution work with projects in the new sharing format.

This section uses the project "Sales Report" as an example.

1. In the published project, open the "Publish" dialog and click "Republish" (❶). When "Ready to Republish?" appears, click "OK". The "Convert to the New Sharing Format" dialog opens.

   ![The Republish button at the bottom of the Publish dialog, marked](images/project-collaboration-convert-republish_en.png)

2. Read the message and click "Convert and Publish" (❶).

   ![The Convert to the New Sharing Format dialog, with the Convert and Publish button marked](images/project-collaboration-convert-confirm_en.png)

Check the following before you convert.

- When you click "Convert and Publish", the existing version history on the server is deleted and cannot be restored. For the history, see [Version History](/en/share/version-history) and [Restore Old Versions](/en/share/restore).
- When you click "Cancel", nothing changes. The project stays in the previous format.
- After you convert, members must update Exploratory Desktop to a new version before they can publish this project again.
- When the conversion finishes, "Get the Latest Version" appears in the toolbar.
- If the project on the server has changes you do not have, you are asked to get the latest version on the project list before converting. Get it there, then publish again.

## Troubleshooting

| What you see | What to do |
| --- | --- |
| Republishing shows "Another member published this project. ..." | Bring in the team's changes with "Get the Latest Version", then publish again. |
| You cannot click "Merge" in the "Conflicting Changes" dialog | Choose "You" or "Team" in every row of the list. For a row marked "Both allowed", you can also check both. |
| You merged with "Get the Latest Version", but team members cannot see your changes | The merged result is not published yet. Publish again. |
| Members cannot publish after you converted the project | Members need to update Exploratory Desktop to a new version. |
| You want to see the version history from before the conversion | The history is deleted when you convert and cannot be restored. Check it in [Version History](/en/share/version-history) before you convert. |
