---
title: "AI Assistant Troubleshooting"
sidebarTitle: "Troubleshooting"
description: "What to do when the round button is missing, a reply does not arrive, or the result is not what you wanted."
---

<a id="no-button"></a>

## The round button does not appear

Check these in order.

1. Click the **≡** menu to the right of the project name and choose **System Settings**. Choose **AI** on the left, check **Enable AI Features**, and click **OK**.
2. See whether you are logged in to the server.
3. Check whether your plan includes AI features. If you use Exploratory in a team, ask your team administrator.

<a id="read-only"></a>

## "Create, edit and delete are not allowed" appears

Turn on **Allow create, edit and delete** in **Settings** and ask again. The steps are in [Allow create, edit and delete](/en/ai/ai-assistant/settings#allow).

## You can type but cannot send

While the AI is still answering, you can write your next request, but you can send it only after the answer ends. The same is true while another session is answering.

If the input box says "Answer the confirmation above", answer the confirmation card in the conversation. If a session in the list shows "!", open it and answer there.

## The reply stopped partway

- First, see whether the chart or note was already created. If it is complete, you do not need to ask again.
- If you see "The reply to this request has not arrived yet.", click **Continue**.
- If you see "Connection to the Exploratory server was lost.", check your internet connection and click **Continue** below the message.
- If you see "Could not reach the Exploratory server.", check your internet connection and send the request again.

## The result is not what you wanted

- **It uses the wrong column**: Put the column name in quotation marks. For example, write: Show the total of "sales".
- **It uses the wrong data**: Add the name of the data frame to your request.
- **The AI keeps misunderstanding you**: Start a new session and describe what you want from the beginning. In a long conversation, earlier messages can affect the answer.

[Check and correct results](/en/ai/ai-assistant/review) explains how to correct a result and how to undo a change.

## The AI says it is done, but it is not

You may see the note "The reply says it is done, but the change may not have been made." Check the result on the screen. If the change was not made, ask again.

## You cannot click Undo

The reason appears near the button.

- **"You edited the document after this change, so it cannot be undone here."**: You edited the document after the AI did. Tell the AI what to undo and what to keep, such as "Put the key points back to the earlier text, but keep the heading I edited". Then check the result on the screen.
- **"This document was changed again later. Undo the later change first."**: Undo the changes one by one, starting with the newest reply.

## "The other window is answering" appears

You can open the same conversation on the project screen and in the editor for a note or dashboard. While the AI answers in one of them, you cannot send from the other. When the answer ends, the same reply appears in both.

If you see "The other window waits for your confirmation", answer the confirmation card in that window.

If you see "This session was updated in another window.", the conversation went on in the other window. Click **Show the Saved Version** to see the newer one. Anything that is only in this window is lost, so copy what you need first.

## "This session could not be saved." appears

Conversations are saved in the project folder when you send a request and when the reply ends. This message appears when they could not be written, for example because the disk is full. Free some space, then click **Save Again**. Close the project only after the session is saved.

## If nothing helps

Write to us from [Contact Us](/en/ai/ai-assistant/settings#contact). If your plan does not show this button, send an email to support@exploratory.io. Include your request and the message on the screen so that we can look into it faster.
