---
title: "Check and Correct AI Assistant Results"
sidebarTitle: "Check and correct results"
description: "How to read a reply, ask for more, correct a result, undo a change, and stop the AI partway."
---

The AI can be wrong. Before you use a number in a meeting or a document, check it as described on this page.

## Check the reply

The answer comes first. If the reply has **What You Can Do Next**, it appears after the answer.

![A reply with the answer first, followed by "What You Can Do Next"](images/review-01.png)

Check these three things.

- **The columns and how the data was summarized**: Look at the axis names in the chart to confirm, for example, that you got a total and not an average.
- **The rows**: See whether the reply says that it filtered rows or left out empty values. Also look at **Filter** on the chart and at the steps on the right side of the screen.
- **What was created**: Open the chart named in the reply. Its settings are in the same place as for a chart you make yourself.

If something is unclear, ask "How did you calculate this number?"

Move the pointer over a reply to show the copy button. You can paste a copied table straight into Excel or Google Sheets.

<a id="next"></a>

## Choose from "What You Can Do Next"

Click a choice to send it right away. The **Recommended** mark shows the choice the AI suggests most. If none of them fit, ignore them and write in the input box.

The AI also uses this kind of card when it cannot decide something, such as which column to use. Click the one that fits, and the work continues.

<a id="confirm"></a>

## Answer a confirmation card

By default, the AI shows a confirmation card before it does things such as deleting or publishing. You can [change which operations ask you](/en/ai/ai-assistant/settings#approval). This is the card you see when you ask it to delete a chart.

![The deletion card, with the name of the chart and the "Delete" and "Cancel" buttons](images/review-02.png)

1. Read what the card lists. If a note or dashboard uses the item, the card shows that too.
2. If you are only trying this out, click **Cancel** (❶). Click **Delete** only when you really want to delete the item.

While the card is open, the input box says "Answer the confirmation above". You can write your next request, but you can send it only after you answer. The work continues after you answer.

If you check **Don't ask again during this response** and go ahead, the AI does not ask about similar operations until that reply ends.

<a id="fix"></a>

## Ask for a correction

Say what is wrong in the same session. For this example, open the session where you made the bar chart in [Get started](/en/ai/ai-assistant/get-started) and write this.

```text wrap
Make the bars green and show only the top 10
```

The AI changes the same chart. To keep the original, write "Keep the current chart and make another one".

![The chart after its color and number of bars were changed, and the reply](images/review-03.png)

You can also edit something yourself and then ask for more. The AI reads what you changed on the screen before it answers.

<a id="undo"></a>

## Undo a change

### Undo a change to a note or dashboard

When the AI rewrites a note or dashboard, **Undo** appears below that reply. This is the reply to a request to rewrite the key points of a note in three lines.

1. Click **Undo** (❶) below the reply that made the change.

   ![The "Undo" button below a reply that rewrote a note](images/review-04.png)

2. When "Undone." replaces the button, the content is back to what it was before the change.

   ![A reply that shows "Undone."](images/review-05.png)

Charts changed in the same reply go back too. If something could not be undone, its name appears with "is still changed".

**Undo** does not appear on a reply that only created something new. If you do not need it, ask "Delete the note you just created".

If you edit the note yourself after the change, you can no longer click the button. This keeps your own edits from being lost.

### Undo a change to a chart, analysis, or wrangling step

The **Undo** button does not appear on a reply that changed only a chart, an analysis, or wrangling steps. Write this in the input box.

```text wrap
Undo that
```

This is a new request to the AI. If you have also made edits yourself since then, say which part to undo, such as "Undo only the bar color". Then check the screen to see that it went back.

<a id="stop"></a>

## Stop, then continue

1. While the AI works, the send button becomes a **Stop** button with a square on it (❶). Click it to stop the work.

   ![The square "Stop" button in place of the send button while the AI works](images/review-06.png)

2. To go on, click **Continue** (❶) below the stopped reply.

   ![The "Continue" button below "Stopped."](images/review-07.png)

Anything created before you stopped stays in the project. The reply may name something the AI was still creating. Even if it does not, check on the screen whether anything was left half made. If you do not need it, ask the AI to delete it.

The work goes on if you hide the window or open another session. When it finishes, a green dot appears on the round button. If the AI is waiting for your confirmation, the button shows "!". Open the window and answer.

## What to read next

- [Fix errors](/en/ai/ai-assistant/fix-errors)
- [Settings and AI credits](/en/ai/ai-assistant/settings)
