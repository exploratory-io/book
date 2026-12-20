---
title: "Regression Variable Selection"
sidebarTitle: "Regression Variable Selection"
description: "Use Regression Variable Selection to run Stepwise (AIC), Stepwise (BIC), Lasso, and Elastic Net in one go, compare the number of selected variables and the prediction error, and decide which explanatory variables to use in a regression model."
---

Regression Variable Selection narrows down the explanatory variables for a regression model. When you have many candidate variables, it helps you decide which ones to use. It runs four methods with the same settings: Stepwise (AIC), Stepwise (BIC), Lasso, and Elastic Net. One report compares the selected variables and the prediction error of each method.

Every candidate is evaluated by cross validation (CV) on the same rows and the same data split. The result shows the recommended model, the variables each model selected, the regression coefficients, and how the selection went. With one click, you can turn the model you like into an ordinary regression analysis.

You choose the target variable, which is the column you want to predict, with Regression Type. The example on this page predicts a numeric column with "Linear Regression".

## Before You Start

The example uses a "houses" data frame. It has 2,000 rows and 12 columns. It is synthetic data generated with seed 41632 and is not distributed. Your data will have different column names, values, and row counts.

The target variable is the numeric column "price". There are 11 candidate explanatory variables: "area_sqft", "bedrooms", "bathrooms", "age_years", "distance_to_station_km", "lot_size", "floors", "has_garage", "neighborhood", "noise_a", and "noise_b". "noise_a" and "noise_b" are columns made to have no relationship with price. They are there to show how variable selection treats unrelated columns.

The numbers on this page come from one run on this data. The numbers in your results will differ.

## How to Open Regression Variable Selection

Start with a data frame open.

1. Click ❶ "Analytics" at the top. The Analytics view opens.

![The Analytics tab at the top of the data frame, marked](images/variable-selection-01-analytics-tab.png)

2. Click the ❶ "Type" dropdown. The menu opens.

![The Type dropdown in the Analytics view, marked](images/variable-selection-02-type-dropdown.png)

3. Click ❶ "Regression Variable Selection" in the menu.

![Regression Variable Selection in the Type menu, marked](images/variable-selection-03-regression-variable-selection.png)

The settings appear on the left: "Regression Type", "Target Variable", "Candidate Variables", "Always Include", "Selection Methods", and "Sample Data".

## Basic Settings

1. Check that ❶ "Regression Type" is "Linear Regression". It is selected from the start.

![Regression Type, marked](images/variable-selection-04-regression-type.png)

2. Choose the column you want to predict in ❶ "Target Variable". In this example, choose "price". The field shows "price".

![price in the Target Variable list, marked](images/variable-selection-05-target-variable.png)

3. Click the ❶ "Candidate Variables" field. The "Select and Configure Columns" dialog opens.

![The Candidate Variables field in the left panel, marked](images/variable-selection-06-candidates-click.png)

4. Click ❶ the columns you want as candidates. In this example, choose the 11 columns other than "price". Selected columns turn green.

![Selected columns in the Select and Configure Columns dialog, marked](images/variable-selection-07-candidates-select.png)

5. Click ❶ "OK". The dialog closes. The field shows the first column names followed by "...".

![OK in the Select and Configure Columns dialog, marked](images/variable-selection-08-candidates-ok.png)

6. Click the ❶ "Selection Methods" dropdown. A list of the four methods opens: Stepwise (AIC), Stepwise (BIC), Lasso, and Elastic Net. At first, only Stepwise (AIC) is unchecked, and the field shows "3 / 4".

![The Selection Methods dropdown, marked, with the list of four methods open](images/variable-selection-09-methods-list.png)

7. Check the ❶ "Stepwise (AIC)" checkbox. This example uses all four. The field shows "All" and "4 / 4".

![The Stepwise (AIC) checkbox in the Selection Methods list, marked](images/variable-selection-10-methods-aic.png)

8. Click ❶ "Run". When the run finishes, the report appears.

![The Run button in the left panel, marked](images/variable-selection-11-run-button.png)

This example leaves "Always Include" and "Sample Data" at their initial settings. See "Settings" for details.

## Reading the Results

Four tabs are at the top of the report: "Summary", "Model Comparison", "Selection Process", and "Additional Information". Click a tab name to scroll the report to that part.

### Summary

❶ "Results" names the recommended model. In this example, Stepwise (AIC) has the smallest CV prediction error and is also the simpler model. 6 of the 11 candidate variables were selected. The CV RMSE is 6.02, smaller than that of the model using all variables (6.03). ❷ is the report tabs.

![Results in the Summary and the report tabs, marked](images/variable-selection-12-result-summary.png)

The table below lists the conditions of this analysis. ❶ "Number of Models Compared" is 7: Full Model (the model using all variables), Stepwise (AIC), Stepwise (BIC), Lasso at Lambda Min and Lambda 1-SE, and Elastic Net at Lambda Min and Lambda 1-SE. ❷ "Best Prediction Model" and "Simpler Model" are both Stepwise (AIC). "Training Observations" is 1,400 and "Test Observations" is 600.

![Number of Models Compared and the recommended models in the Summary table, marked](images/variable-selection-13-result-table.png)

- RMSE is the size of the prediction error. It is in the same unit as the target variable, and smaller is better.
- "Model with the smallest CV error" is the model with the smallest prediction error in CV.
- "Simpler model" is the model with the fewest explanatory variables among the candidates within one standard error of the smallest CV error.
- The recommended models are chosen by CV. Test data results are not used for the recommendation.

### Model Comparison

In "Number of Variables and Prediction Error", the horizontal axis is the number of explanatory variables and the vertical axis is RMSE. The left chart is CV (fold mean) and the right chart is test data. Models closer to the bottom left have a smaller prediction error with fewer explanatory variables.

❶ is the points for Stepwise (AIC) and Stepwise (BIC): 6 variables with an RMSE of about 6.02. ❷ is the Full point, which uses 11 variables. In this example, the prediction error is almost the same for every model, and only the number of variables differs a lot.

![The Stepwise points and the Full point in the Number of Variables and Prediction Error chart, marked](images/variable-selection-14-number-of-variables.png)

The "Model Comparison Table" lists the number of explanatory variables, CV RMSE, test RMSE, and CV R Squared for each candidate. The recommended model's row is highlighted. ❶ is the recommended "Stepwise (AIC)" row, with 6 explanatory variables and a CV RMSE of 6.02. ❷ is the "Full Model" row, the baseline, with 11 explanatory variables and a CV RMSE of 6.03. The "+" at the left of each row is used in "Create a Regression from the Selected Model" below.

![The recommended row and the Full Model row in the Model Comparison Table, marked](images/variable-selection-15-comparison-table.png)

- CV RMSE is the average of the RMSE of each validation fold.
- CV R Squared is computed from the predictions of all validation folds pooled together. Larger is better, and it can be negative.
- Candidates whose CV is incomplete or failed are not recommended.

"Selected Variables by Model" compares the variables each model selected. Variables selected by more candidates appear higher.

❶ The six variables at the top ("area_sqft", "age_years", "distance_to_station_km", "lot_size", "has_garage", and "neighborhood") show "Selected" in all four columns you can see in the table. ❷ In the columns you can see, only Lasso at Lambda Min selected "noise_a" and "noise_b". It shows that Lasso at Lambda Min picked columns that were made to be unrelated.

![The variables selected by every method and the noise rows in the Selected Variables by Model table, marked](images/variable-selection-16-selected-variables.png)

"Fixed" is a variable specified to always be included. "Partially selected" is a variable for which only some categories or date parts were selected. Variables selected by several candidates are good candidates for a closer look. However, whether a variable is selected does not indicate statistical significance or a causal relationship.

### Coefficients

After Model Comparison, the report shows the result of refitting a standard regression model with the selected variables.

In "Coefficient Comparison", a positive coefficient (blue) means a positive relationship with the predicted value of the target variable, and a negative coefficient (red) means a negative relationship, holding the other variables constant. ❶ The "area_sqft" row has a positive coefficient of about 0.57 in every model. ❷ "neighborhood: Suburb" has a negative coefficient of about -0.80. Coefficients of standardized numeric variables can be compared by size. A coefficient of a category variable is a comparison with the reference category, so you cannot compare it simply with the coefficient of a numeric variable.

![The area_sqft row and the neighborhood: Suburb row in the Coefficient Comparison table, marked](images/variable-selection-17-coefficient-comparison.png)

"Coefficient Details" shows the standardized coefficient and the coefficient on the original scale for each model. ❶ is the seven rows for "neighborhood: Suburb", one for each model. The standardized coefficient is about -0.80 and the coefficient on the original scale is -9.04. The "Status" column shows "Estimated", and it shows variables that were not selected and variables that could not be estimated separately.

![The seven rows for neighborhood: Suburb in the Coefficient Details table, marked](images/variable-selection-18-coefficient-details.png)

These coefficients are exploratory estimates. Because the variables were selected and estimated on the same data, the usual P values and confidence intervals do not account for the uncertainty of the variable selection.

### Selection Process

"Selection Process" shows how each method selected the variables.

#### Stepwise (AIC) and Stepwise (BIC)

Stepwise adds or removes one variable at a time so that AIC (or BIC) gets smaller. AIC and BIC look at both the fit and the complexity of a model, and smaller is better.

The "Selection Criterion by Step" chart shows how AIC changes. ❶ is the initial model at step 0, with an AIC of about 6,807. ❷ is step 6, with an AIC of 5,019.09.

![The first and last points in the Selection Criterion by Step chart, marked](images/variable-selection-19-stepwise-criterion.png)

"Selection History" shows the variable added or removed at each step, the number of variables, the AIC, and the change at that point. ❶ At step 1, "area_sqft" was added and the AIC dropped by 1,192.64. ❷ At step 6, "has_garage" was added and the AIC dropped by only 8.63. "Stop reason: no further improvement" is shown and the search ends.

![The step 1 and step 6 rows in the Selection History table, marked](images/variable-selection-20-stepwise-history.png)

#### Lasso

Lasso shrinks the regression coefficients with L1 regularization. The larger lambda, which sets the strength of the regularization, is, the more coefficients become zero. The variables with nonzero coefficients are selected.

The "Choosing λ (Internal CV)" chart chooses two lambdas from the prediction error of the internal CV. The vertical dotted lines are ❶ Lambda Min and ❷ Lambda 1-SE.

![The Lambda Min and Lambda 1-SE lines in the Choosing λ (Internal CV) chart, marked](images/variable-selection-21-lasso-lambda.png)

- Lambda Min: the lambda with the smallest prediction error.
- Lambda 1-SE: the largest lambda whose prediction error stays within the upper limit, which is the smallest prediction error plus its standard error. It aims for a model with fewer variables without losing much prediction accuracy.

In the "Number of Selected Variables by λ" chart, the larger lambda is, the fewer variables are selected. ❶ Lambda Min selects 10 and ❷ Lambda 1-SE selects 6.

![The Lambda Min and Lambda 1-SE lines in the Number of Selected Variables by λ chart, marked](images/variable-selection-22-lasso-variables.png)

The "λ Comparison" table compares the two lambdas in numbers. ❶ Lambda Min has a lambda of 0.0516, 10 selected variables, and an internal CV MSE of 36.17. ❷ Lambda 1-SE has a lambda of 0.4, 6 selected variables, and an internal CV MSE of 38.11. The internal CV standard error is 2.07, so the allowed prediction error is 36.17 + 2.07 = about 38.24. Within this range, the number of variables drops from 10 to 6.

![The Lambda Min and Lambda 1-SE rows in the λ Comparison table, marked](images/variable-selection-23-lasso-comparison.png)

In the "Coefficient Path" chart, the regularization gets stronger toward the right. Each line is the coefficient of one variable, and it shrinks to zero toward the right. The dotted lines show the positions of ❶ Lambda Min and ❷ Lambda 1-SE. The coefficients here are regularized coefficients, which differ from the refitted regression coefficients.

![The Lambda Min and Lambda 1-SE positions in the Coefficient Path chart, marked](images/variable-selection-24-lasso-path.png)

#### Elastic Net

Elastic Net combines L1 and L2 regularization. Compared with Lasso, it tends to select strongly correlated variables together. The α used in this example is 0.50. The display is the same as for Lasso. At Lambda 1-SE, the number of variables drops from 10 to 7.

### Additional Information

"Additional Information" has the next steps and the conditions of this analysis.

❶ "Next Steps" has "Create a regression analysis" and "Review the variables". ❷ The "Analysis Conditions and Data" table shows the settings of this run. The ratio for test data is 0.30, the number of cross validation folds is 5, the Stepwise search direction is Forward, the Elastic Net Alpha is 0.50, and the random seed is 1.

![Next Steps and the Analysis Conditions and Data table in Additional Information, marked](images/variable-selection-25-additional-info.png)

Below that are how the models were validated and notes on interpreting the results. For example:

- The number of models that selected a variable shows agreement among the candidates. It does not show the stability or importance of a variable.
- The one-standard-error rule is a criterion for simplifying the model. It is not a test of statistical equivalence.
- Stepwise searches step by step, so it does not always find the best combination of variables.
- If you pick a model again after looking at the test results, evaluate the final predictive performance on new, independent data.

## Create a Regression from the Selected Model

You can create an ordinary regression analysis with the variables of a selected model.

1. In the "Model Comparison Table", click ❶ "+" on the row of the model you want. In this example, it is the recommended "Stepwise (AIC)" row. The "Create Regression Model" dialog opens.

![The + on the Stepwise (AIC) row of the Model Comparison table, marked](images/variable-selection-26-create-plus.png)

2. The dialog shows the model, the number of variables, the CV RMSE, and the list of selected variables. Check them and click ❶ "Create".

![The Create button in the Create Regression Model dialog, marked](images/variable-selection-27-create-dialog.png)

A new analysis is created as the ❶ tab. ❷ Its Explanatory Variable(s) holds the 6 selected variables.

![The new price - Linear Regression (Stepwise (AIC)) tab and its explanatory variables, marked](images/variable-selection-28-created.png)

The new analysis refits a standard regression model. Rows with missing values, the data split, and the R Squared definition differ, so its evaluation results can differ from the comparison in Regression Variable Selection.

## Settings

This section describes the settings in the left panel that the basic settings did not cover.

"Regression Type" has ❶ "Linear Regression" and "Logistic Regression". This page does not use "Logistic Regression".

![The Regression Type list, marked](images/variable-selection-29-regression-type-list.png)

- ❶ "Always Include" is the variables that every method must include. You can choose only from the candidate variables. Compare the selection with your domain knowledge, set the variables you need, and run again.
- ❷ "Sample Data": when checked, the analysis samples the data if the data frame has more rows than the number in the field below (the default is 50000 rows). You can enter another number in the field. This example has 2,000 rows, so it uses all rows.

![Always Include and Sample Data, marked](images/variable-selection-30-always-include-sample.png)

Click the ❶ gear icon next to "Type" to open the "Properties" dialog.

![The gear icon next to Type, marked](images/variable-selection-31-properties-open.png)

### Model Validation

- ❶ "Ratio for Test Data" is the share of the data used for testing. The default is 0.3. The test data is never used to select variables or to pick the recommended models.
- "Data Splitting Method" is how the data is divided into training and test sets. Choose "Random" or "Stratified by Target Variable". "Stratified by Target Variable" keeps the share of each target value (each value range, for a numeric target) about the same in the training and test sets.
- ❷ "Cross Validation Folds" is how many folds the training data is split into to measure the prediction error of each candidate model. Choose from 3, 5, and 10. The default is 5. The variable selection is redone inside every fold.

![Ratio for Test Data and Cross Validation Folds in the Properties dialog, marked](images/variable-selection-32-properties-validation.png)

### Stepwise

❶ "Direction" is how Stepwise (AIC) and Stepwise (BIC) search. Choose from "Forward", "Backward", and "Both". The default is "Forward".

![Direction in the Properties dialog, marked](images/variable-selection-33-properties-direction.png)

- "Forward" starts from the "Always Include" variables and adds one variable at a time.
- "Backward" and "Both" start from all the candidate variables. They support up to 50 candidates.

### Elastic Net and Others

- ❶ "Alpha" sets the mix of the Lasso and Ridge penalties. The closer to 1, the closer to Lasso, and the fewer variables remain. Set it greater than 0 and less than 1. The default is 0.5.
- "Max # of Categories for Explanatory Vars" is the maximum number of categories allowed for a categorical explanatory variable. The default is 12.
- ❷ "Random Seed" controls the random numbers used for sampling, for splitting the training and test data, and for assigning the cross validation folds. The default is 1.

![Alpha and Random Seed in the Properties dialog, marked](images/variable-selection-34-properties-alpha.png)

Click "Apply" after you change a value.

## Notes

- Rows with missing values or infinite values in the target variable or the candidate variables are excluded so that all candidates are compared on the same rows.
- Among the preprocessing, the shared steps that depend on the data, such as grouping categories and removing constant columns, are done before the data is split. Take this limit into account when you interpret the results.
- "Backward" and "Both" support up to 50 candidates. With Logistic Regression on large data, Stepwise can take a very long time.

## Next to Read

- [Linear Regression](/en/analytics/regression)
- [Logistic Regression](/en/analytics/logistic)
