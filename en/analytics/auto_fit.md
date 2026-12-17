---
title: "Auto Fit"
sidebarTitle: "Auto Fit"
description: "Use Auto Fit to train several machine learning models with different settings, compare all the candidates in a leaderboard, and find the most accurate model for predicting a numeric, TRUE/FALSE, or category column."
---

Auto Fit predicts one column from other columns. It trains several types of machine learning models with different settings and scores every candidate by cross validation. The result shows the best model, a ranked list of all candidates, and how accurate the best model is on test data. You do not have to build each model yourself and compare them by hand.

The target variable, which is the column you want to predict, can be numeric, TRUE/FALSE, or category. You can choose from four models: XGBoost, LightGBM, CatBoost, and Random Forest.

Auto Fit runs in a separate process. While it runs, you can keep working in other tabs or data frames.

## Before You Start

The examples use a data frame named `diamonds` with 3,000 rows and 10 columns. It is a random sample of 3,000 rows (seed 1) from the diamonds data that comes with the ggplot2 package. The target variable is `price`, a numeric column. The 9 explanatory variables are `carat`, `cut`, `color`, `clarity`, `depth`, `table`, `x`, `y`, and `z`. This data is not distributed. With your own data, the column names, values, and row counts will be different.

To keep the run short, the examples set "Time Limit (minutes)" to 2 and "Max Trials per Model" to 10, and use three models: XGBoost, LightGBM, and Random Forest. The whole run finished in about 30 seconds. The numbers in this page come from one run on this data. Your numbers will be different.

## How to Open Auto Fit

Start with the data frame open.

1. Click ❶ "Analytics" at the top. The Analytics view opens.

![Analytics tab marked at the top of the data frame](images/auto-fit-01-analytics-tab.png)

2. In ❶ "Type", click the drop-down. A menu opens.

![Type drop-down marked in the Analytics view](images/auto-fit-02-type-dropdown.png)

3. Point to ❶ "Machine Learning". A submenu opens.

![Machine Learning marked in the Type menu](images/auto-fit-03-machine-learning.png)

4. In the submenu, click ❶ "Auto Fit".

![Auto Fit marked in the Machine Learning submenu](images/auto-fit-04-auto-fit-menu.png)

The settings of Auto Fit appear on the left: "Target Variable", "Explanatory Variable(s)", "Models", and "Sample Data".

## Basic Settings

1. In ❶ "Target Variable", select the column you want to predict. This example uses `price`. The box shows `price`.

![The price column marked in the Target Variable list](images/auto-fit-05-target-variable.png)

2. Click ❶ the "Explanatory Variable(s)" box. The "Select and Configure Columns" dialog opens.

![Explanatory Variable(s) box marked in the left panel](images/auto-fit-06-explanatory-click.png)

3. Click ❶ the columns used to predict. This example uses `carat`, `cut`, `color`, `clarity`, `depth`, `table`, `x`, `y`, and `z`. The selected columns are shown in green.

![Selected columns marked in the Select and Configure Columns dialog](images/auto-fit-07-explanatory-select.png)

4. Click ❶ "OK". The dialog closes, and the box shows the first names, followed by "...".

![OK button marked in the Select and Configure Columns dialog](images/auto-fit-08-explanatory-ok.png)

5. Click ❶ the "Models" drop-down. A list of four models opens: XGBoost, LightGBM, CatBoost, and Random Forest. All four are selected at first, and the box shows "4 / 4".

![Models drop-down marked, with the list of four models open](images/auto-fit-09-models-list.png)

6. Clear the check box of ❶ "CatBoost". This example uses the other three models, and the box shows "3 / 4".

![CatBoost check box marked in the Models list](images/auto-fit-10-models-catboost.png)

If you clear all the models, Auto Fit shows "Select at least one model for Auto Fit to try." and does not run.

7. Make sure ❶ "Sample Data" is checked. The box below shows "Default: 50000 rows". When the data frame has more rows than this number, Auto Fit uses a sample of the data. You can type another number in the box.

![Sample Data check box and row count box marked](images/auto-fit-11-sample-data.png)

This example has 3,000 rows, so Auto Fit uses all of them. The "Diagnostics" part of the result says "All 3,000 rows were used."

If you do not change Properties, click ❶ "Run" in the left panel instead of steps 8 to 11. Auto Fit starts with the default Properties, so the numbers will not match the ones on this page.

![Run button marked in the left panel](images/auto-fit-12-run-button.png)

8. Click ❶ the gear icon next to "Type". The "Properties" dialog opens. The "Limit" section is in the lower part of the dialog, below what you see at first.

![Gear icon next to Type marked](images/auto-fit-13-properties-open.png)

9. Set ❶ "Time Limit (minutes)" to 2. The box shows 2.

![Time Limit marked in Properties](images/auto-fit-14-properties-time-limit.png)

10. Set ❶ "Max Trials per Model" to 10. The box shows 10.

![Max Trials per Model marked in Properties](images/auto-fit-15-properties-trials.png)

11. Click ❶ "Apply". The settings are saved and Auto Fit starts running.

![Apply button marked at the bottom of Properties](images/auto-fit-16-properties-apply.png)

## Run and Read the Results

### While It Runs

While Auto Fit runs, the button changes to "Running...". The area above the report shows the progress.

- ❶ "Best so far" shows the best model and its RMSE so far. "N models finished" shows how many candidates are done, with a count for each model.
- ❷ "Stop" stops the run. Its tooltip says, "Stops after the current model and still evaluates the best model on the test data."

![Progress area and Stop button marked while Auto Fit runs](images/auto-fit-17-running.png)

The line under the progress shows the remaining time, for example "Searching for the best model. Remaining time: 20s." The report area says, "The report will appear here once the search for the best model finishes." and "This runs in a separate process, so you can keep working in other tabs or data frames."

### Summary

When the run ends, the progress area changes to "Best" and shows the best model with its RMSE. ❶ marks this area. In this example, XGBoost is the best with an RMSE of 797.38, and 33 models finished: 11 each for XGBoost, LightGBM, and Random Forest.

Under it, the report has six tabs: "Summary", "Model Comparison", "Prediction Accuracy", "Variable Importance", "Diagnostics", and "Analysis Settings". Click ❷ a tab name, and the report scrolls to that part.

![Best model area and report tabs marked after the run](images/auto-fit-18-result-header.png)

The "Summary" part says that Auto Fit compared 33 candidates and evaluated each one by 5-fold cross validation on the training data. In "Best Model", it says that the most accurate model is XGBoost and that the prediction error improved by 3.3% compared with the best model with the default settings. It also says, "However, other candidates show a similar score."

"Results at a Glance" lists the key numbers. Look at ❶ "Cross Validation RMSE" and ❷ "Improvement rate over default settings".

![Cross Validation RMSE and Improvement rate over default settings marked in Results at a Glance](images/auto-fit-19-result-table.png)

- RMSE is the size of the prediction error. A smaller RMSE is better.
- "Cross Validation RMSE" is 797.38. It is the RMSE of the best model in cross validation on the training data.
- "Test RMSE" is 675.01. It is the RMSE on the test data, which is used neither to train nor to choose the model.
- "Improvement over default settings" is 26.99, and "Improvement rate over default settings" is 3.3%. The same model with the default settings scored 824.37, so the best candidate improved by 26.99, which is 3.3%.
- "Models evaluated" is 33, "Time Taken" is 28 seconds, and "How the run ended" is "All trials done".

### Model Comparison

The "Model Comparison" part lists all candidates in the "Leader Board", from the best cross validation accuracy. When the scores are close, the variation between folds and the run time also help you choose a model.

Look at ❶ the first row. It is XGBoost, with a Cross Validation RMSE of 797.38 and a "Gap to Best" of 0.00. Look at ❷ the fourth row, "XGBoost (Default)". It is the candidate with the default settings, and its "Gap to Best" is 26.99.

![First row and the XGBoost (Default) row marked in the Leader Board](images/auto-fit-20-leaderboard.png)

The table shows these columns: "Rank", "Model", "Cross Validation RMSE", "Gap to Best", and "Cross Validation SD". The second and third candidates are also XGBoost, with 800.33 and 804.33. Their "Gap to Best" is 2.95 and 6.95.

Below the leaderboard, "Best Score by Model" compares the default settings with the best settings the search found for each model. The point is the mean of the cross validation RMSE, and the vertical line is the variation between folds (±1 standard deviation). A smaller RMSE is better.

❶ marks the two points of XGBoost. The blue point is "Best Model" at about 800, and the gray point is "Default settings" at about 825. ❷ marks the legend. In this example, the "Best Model" points of XGBoost and Random Forest are lower, which is better, than their "Default settings" points. For LightGBM, the "Best Model" point is higher than the "Default settings" point.

![XGBoost points and the legend marked in Best Score by Model](images/auto-fit-21-best-score.png)

"Search Score Progress" shows how the best score found during the search changed for each model. A flat line means that no better setting was found during that period.

### Prediction Accuracy

The "Prediction Accuracy" part compares the prediction accuracy of the best model on the training data, in cross validation, and on the test data. The test data is used neither to train nor to choose the model, so it is the key measure of the accuracy on unseen data.

Look at ❶ the "Test" row. The R Squared is 0.972, the RMSE is 675.008, and the number of rows is 900. The "Cross Validation" row shows an RMSE of 797.379. These are the same numbers as in "Results at a Glance", with more decimal places.

![Test row marked in the Prediction Accuracy table](images/auto-fit-22-prediction-accuracy.png)

The "Training" row has 2,100 rows, and the "Test" row has 900 rows. The data is split 70% and 30% because "Ratio for Test Data" is 0.3.

### Variable Importance

The "Variable Importance" part shows how much each variable contributes to the prediction accuracy of the best model. The more the accuracy drops when the values of a variable are shuffled, the higher its importance. The values are relative, with the most important variable at 100.

In this example, ❶ `y` has the longest bar at 100, and `carat` is next. ❷ `depth`, `table`, and `cut` are close to 0.

![The longest bars and the shortest bars marked in the Variable Importance chart](images/auto-fit-23-variable-importance.png)

### Diagnostics

The "Diagnostics" part checks the points to watch when you use the model, from the evaluation results and the state of the search. The "Result" column shows "Warning", "OK", or "Info".

![Warning rows and Info rows marked in the Diagnostics table](images/auto-fit-24-diagnostics.png)

❶ The two "Warning" rows are the first points to check.

- "Cross validation vs test": "The test RMSE is 15.3% smaller than the cross validation mean, beyond the warning threshold (10%). Check whether the test data differs from the training data."
- "Improvement": "Improved by 3.3% over the default settings, but the difference is small compared with the variation of the cross validation."

❷ The three "Info" rows say, "All 3,000 rows were used." for "Sampling", "No candidate failed." for "Failed candidates", and "Every trial finished within the time limit." for "Search time". The two "OK" rows are "Evaluation conditions" and "Dependence on one variable".

### Analysis Settings

The "Analysis Settings" part lists the settings of this run, so you can check them later.

❶ marks the number of rows: "Rows used" is 3,000, "Training rows" is 2,100, and "Test rows" is 900. The table also shows "Time limit (minutes)" 2, "Max trials per model" 10, and "Random seed" 1.

❷ "Target Statistics" compares the mean, median, and standard deviation of `price` in the training data and the test data. If the statistics differ a lot, check whether the data split method is appropriate.

![Row counts and Target Statistics marked in Analysis Settings](images/auto-fit-25-analysis-settings.png)

The part ends with "How Auto Fit Evaluates". It explains three points:

- Every candidate is evaluated on the same training data and cross validation folds.
- Feature generation and preprocessing that learn from the data use only the training rows of each fold.
- The test data is used neither to train nor to choose the models. It is used only for the final evaluation of the best model.

## Properties

Properties has the settings that you do not need for a first run. To open it, click the gear icon next to "Type", as in step 8 of "Basic Settings". The dialog has five sections: "Model Evaluation", "Data Splitting", "Features", "Limit", and "Reproducibility". After you change a value, click "Apply". The run starts when you click "Apply". Click "Close" to close the dialog without applying.

### Model Evaluation

The metric ranks the candidates. The best model is also scored on the test data with the same metric. The dialog shows only the metric for the type of your target variable.

❶ "Regression Metric" is for a numeric target. Choose from "Automatic", "RMSE", "MAE", and "R Squared". "Automatic" uses RMSE.

![Regression Metric marked in Properties](images/auto-fit-26-properties-evaluation.png)

- "Binary Classification Metric" is for a TRUE/FALSE target. Choose from "Automatic", "AUC", "F1 Score", "Accuracy Rate", "PR AUC", and "Balanced Accuracy". "Automatic" uses AUC. PR AUC suits data where TRUE is rare.
- "Multiclass Classification Metric" is for a category target. Choose from "Automatic", "Accuracy Rate", and "Macro AUC". "Automatic" uses Accuracy Rate.

### Data Splitting

❶ "Data Splitting Method" is how the data is divided into training and test sets. Choose from "Automatic", "Random", "Stratified by Target Variable", "Reserve Order in Data", "Group", and "By Column".

![Data Splitting Method marked in Properties](images/auto-fit-27-properties-data-splitting.png)

- "Stratified by Target Variable" keeps the share of each target value (each value range, for a numeric target) about the same in the training and test sets.
- With "Group", select a "Group Column". Rows with the same value in this column stay together, all in the training data or all in the test data. Use it when one customer or store has many rows, so that the test score is not too optimistic.
- With "By Column", select a "Split Column". Rows marked as test in this column become the test data: TRUE in a TRUE/FALSE column, or test in a text column that holds only test and train.
- With "Reserve Order in Data", you can select an "Order Column". Auto Fit sorts the rows by this date, date-time, or number column, and the last rows become the test data. Leave it empty to keep the current row order.
- "Ratio for Test Data" is the share of the data reserved for testing. The default is 0.3.
- "Cross-Validation Folds" is the number of parts the training data is divided into. The default is 5. Each candidate is trained once per part and scored on the rows it did not see, and the mean score ranks the candidates. More folds give a steadier score but take longer.

If you choose "Group" or "By Column" and do not select the column, Auto Fit shows "Select the Group Column for the Group split." or "Select the Split Column for the By Column split." and does not run.

### Features

Auto Fit can create extra variables from your columns. They are the auto-generated variables. ❶ marks the four switches. Each switch is TRUE at first.

![The four switches of automatic variables marked in Properties](images/auto-fit-28-properties-features.png)

- "Date Parts": the year, month, day, day of week, day of year, and hour that the models take from each date or date-time column. It applies only when a predictor is a date or date-time column.
- "Missing Flags": for each number column with missing values, adds a TRUE/FALSE column that marks the missing rows, and fills the missing values with the median.
- "Frequency Encoding": for each category column with more than 12 distinct values, adds a column with the share of rows that have each value.
- "Target Encoding": for each category column with more than 12 distinct values, adds a column with the average target of each value, computed from the training rows only.
- "Feature Selection": "Permutation Importance" is the default. It keeps an automatic feature only when shuffling its values makes the cross validation score worse on average, and drops the rest. "None" keeps every automatic feature. The original columns are always kept.

In the example, "Auto-Generated Features Used" is "None" in "Results at a Glance". The models used the original 9 variables.

### Limit

The run ends at "Max Trials per Model" or at "Time Limit (minutes)", whichever comes first. These are the two values you set in steps 9 and 10 of "Basic Settings".

- "Time Limit (minutes)" is the longest time the model search may take. The default is 10. When it is reached, the search stops and the best model is chosen from the candidates finished so far. The run ends sooner when every model has used up its trials. The example uses 2.
- "Max Trials per Model" is the most search trials per model, after its first fit with default settings. The default is 30. Each trial tries other settings, so more trials can find a better model but take longer. The example uses 10.
- "Models to Try at Once" is "Auto" at first. "Auto" chooses from the number of CPU cores and the free memory. You can also choose 1, 2, 4, or 8. More models at once try more candidates in the time limit, but use more memory. 1 tries them one at a time.

### Reproducibility

"Random Seed" controls the random number generation used during training. The default is 1.

## Notes

- Closing the project or quitting Exploratory stops a running Auto Fit. Closing the project shows, "Auto Fit is still running. Closing the project stops it now and keeps only the leaderboard so far." Quitting Exploratory shows, "Auto Fit is still running. Quitting stops it now and keeps only the leaderboard so far." Only the leaderboard so far is kept, without the test data score. Run Auto Fit again to get the test data score.
- In one project, Auto Fit runs one at a time. If another Auto Fit is running, the message says, "Another Auto Fit in this project is running. This one starts automatically when it finishes."
- If the disk does not have enough free space, Auto Fit does not start. The message says, "Not enough disk space to start Auto Fit." and shows the free space it needs.
- If Auto Fit stops unexpectedly, the message says, "Auto Fit stopped unexpectedly (possibly out of memory). The leaderboard rows so far are kept." Choosing a smaller number in "Models to Try at Once" uses less memory.
- When the time limit ends the run, the report says, "The time limit was reached. A longer limit may find better candidates."

## Next to Read

- [XGBoost](/en/analytics/xgboost)
- [LightGBM](/en/analytics/lightgbm)
