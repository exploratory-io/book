---
title: "AI Assistant Settings and AI Credits"
sidebarTitle: "Settings and AI credits"
description: "Choose what the AI may do, see your usage, manage sessions, and contact support."
---

To open the AI Assistant settings, click **Settings** (❶) at the bottom left of the window.

![The "Settings" item at the bottom left of the window](images/settings-01.png)

If you do not see **Settings**, click the button at the top left of the window to show the session list.

## The switches

![The open Settings menu, with four switches and the usage](images/settings-02.png)

| Switch | When it is on |
| --- | --- |
| Allow create, edit and delete | The AI can create, edit, and delete items in your project |
| Save Explanations to Comments | The explanation of a chart or analysis that the AI created or changed is also saved in its comment. It may not be saved when you only ask for an explanation |
| Use AI Summary Format | Explanations of charts and analyses use a short summary and bullet points |
| Statistical Quality Reviewer | The AI checks its answer for mistakes in reading the statistics before it replies. Replies take longer |

All of the switches are off at first. The picture shows the menu after only the first one was turned on. The same settings apply to all your projects.

<a id="allow"></a>

## Allow create, edit and delete

When this is off, the AI only reads your data and charts and answers questions. The exception is [a fix for an error](/en/ai/ai-assistant/fix-errors#step): it runs when you click it, even when this is off. If you ask it to create something, it asks "Allow create, edit and delete?" Clicking **Allow and Continue** turns this switch on.

To go back to reading only, turn this switch off in **Settings**.

<a id="approval"></a>

### Choose which operations ask you first

By default, even after you allow this, a [confirmation card](/en/ai/ai-assistant/review#confirm) appears before the AI deletes something, publishes, or changes settings. The AI runs R code without asking. To change which operations ask you, do the following.

1. At the top left of the project screen, click the **≡** menu to the right of the project name and choose **System Settings**.

2. Choose **AI** in the menu on the left.

3. Under **Approval for AI Assistant operations** (❶), check the operations that may run without asking. Uncheck the ones you want the AI to ask about. Even when they are checked, the AI asks before it deletes a data frame if that would also delete or break charts or other items. **Run code and AI processing without asking** is checked from the start. While it is checked, the AI runs code and AI processing without asking. It always asks before it adds or deletes an R package.

4. Click **OK** (❷) at the bottom of the dialog.

   !["Approval for AI Assistant operations" and "OK" in System Settings](images/settings-03.png)

We suggest leaving **Run changes, deletions and publishing without asking** unchecked until you are used to AI Assistant.

<a id="credits"></a>

## Check your AI credits

Most requests to AI Assistant use AI credits. For the exceptions, see [how credits are counted when you fix errors](/en/ai/ai-assistant/fix-errors#credits). The balance is shared with other AI features such as AI Data and AI Summary. How much a request uses depends on how much data the AI reads and how long the work takes.

Two items appear at the bottom of the **Settings** menu.

- **Plan budget used**: The share you have used this month.
- **Reset Date**: The date when the share goes back to 0.

When you run out, a dialog says "You've used all your AI credits for this month".

![The dialog that appears when you run out of AI credits](images/settings-04.png)

Wait until the reset date, or click **Upgrade Plan** or **Buy AI Credits**. When you have credits again, click **Retry** (❶) to send the stopped request again.

To use fewer credits, start a new session when you change the topic. The longer a conversation gets, the more the AI has to read each time.

<a id="sessions"></a>

## Manage sessions

Conversations are saved automatically in each project.

- **Start a new one**: Click **New Session** above the list. On a Mac, you can also press Command + K.
- **Open an earlier one**: Choose it in the list. **Search** looks for your words in the session names and near the start of the first request of each session. It does not look in later requests or in the AI's replies.
- **Rename**: Click the name above the conversation and type a new one. You can also move the pointer over a session in the list and click the pencil button.
- **Delete**: Move the pointer over a session in the list and click the trash button. You cannot restore a deleted session. The charts and notes the AI created stay in the project.

<a id="contact"></a>

## Contact support

To ask Exploratory support about how to use something or about a problem, click **Contact Us** (❶) to the right of **Settings**.

![The "Contact Us" button to the right of "Settings"](images/settings-05.png)

The AI Assistant window is hidden and a support window opens. Click the round purple button to go back to AI Assistant.

On the project list, **Contact Us** is also in the menu on the left, below **Release Notes**.

**Contact Us** does not appear on the Academic plan. It also does not appear in the editor for notes and dashboards, so open it from the project screen.

<a id="ai-off"></a>

## If you do not want AI features

1. Click the **≡** menu to the right of the project name and choose **System Settings**. Choose **AI** in the menu on the left.

2. Clear **Enable AI Features** (❶) and click **OK** (❷).

   !["Enable AI Features" and "OK" in System Settings](images/settings-06.png)

The round button disappears. Other AI features, such as AI Summary and AI Data, are turned off too. To use them again, check the box in the same place.
