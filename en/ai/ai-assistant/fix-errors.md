---
title: "Fix Errors with AI Assistant"
sidebarTitle: "Fix errors"
description: "Click Ask AI on an error, read what caused it, and choose a fix."
---

When a wrangling step or a chart shows an error, click **Ask AI** on the error. The AI explains the cause and offers fixes.

<a id="step"></a>

## Fix an error in a wrangling step or chart

In this example, a **Create Calculation** step has the column name "quantity" mistyped as "quantty".

1. Click **Ask AI** (❶) on the error.

   ![The error caused by the typo, and the "Ask AI" button](images/fix-errors-01.png)

   The AI Assistant window opens, and the explanation starts in a new session.

2. Read the explanation and click a fix (❶) under **Choose a Fix**.

   ![The explanation of the cause, and the fixes under "Choose a Fix"](images/fix-errors-02.png)

   The fix runs as soon as you click it. The AI has already tried each fix on a copy of your data and shows only the ones that worked. You can still choose one after you look at other data or charts and come back. Choose **Other** to write your own request instead.

3. When you see "There is no error now.", the error is gone.

   ![The reply that says the fix was applied and the error is gone](images/fix-errors-03.png)

Then check that the column values or the chart are what you wanted. A step can run without an error and still calculate the wrong thing.

You can run these fixes even when **Allow create, edit and delete** is off, because clicking a fix gives permission for it.

The AI does not try fixes for steps that write to a file or a database, because that could write data outside Exploratory. You see only the explanation and **Let AI Fix It**. If the data in the file or database must not change, read the explanation and fix those steps yourself.

<a id="analytics"></a>

## Fix an error in an analysis

An analysis also shows an error when the data does not suit the method. For example, a t-test compares two groups, and it fails if a filter leaves only one group.

1. Click **Ask AI** on the error and read the explanation.

2. To have the AI fix it, click **Let AI Fix It** (❶). The AI changes the settings of the analysis or an earlier step.

   ![The explanation of an analysis error, and the "Let AI Fix It" choice](images/fix-errors-04.png)

This choice uses AI credits.

<a id="credits"></a>

## How AI credits are counted

For errors in wrangling steps and charts, the first explanation, the suggested fixes, and running a fix do not use AI credits, up to a set number of times. Errors past that number, and any further questions you ask, use credits like an ordinary request.

The first explanation of an analysis error is treated the same way.

To see your usage, go to [Settings and AI credits](/en/ai/ai-assistant/settings#credits).

## If the error is not fixed

- **"The fix was applied, but there is still an error."**: Click **Ask AI** on the new error.
- **Let AI Fix It is the only choice**: None of the fixes the AI tried on the copy worked. Click it to have the AI look through your project and fix the error. From here on, it uses AI credits.
- **"This was not run because the step or the chart has changed since the fix was tried."**: The fixes are out of date. Click **Ask AI** on the error again.

If that does not help, write to us from [Contact Us](/en/ai/ai-assistant/settings#contact). If your plan does not show this button, send an email to support@exploratory.io.
