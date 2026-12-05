---
title: Learn about Expert mode
seo_title: Learn about Expert mode - The eight tabs
description: Learn what Expert mode's eight tabs do, where you write the settings and output rules the AI reads, what the smallest work needs, and when your work is saved.
slug: /create/expert/overview
sidebar_position: 1
last_update:
  date: 2026-12-05
---

# Learn about Expert mode

Expert mode is the way you **write the settings and output rules the AI reads yourself**. The eight tabs on the creation screen split **the settings the AI reads** and **the screens users see** between them. Get the big picture here, then go on to [Create your first work](/create/first-work).

[Before you start](/create/before-you-start) explains how it differs from Simple mode and which one to choose.

## Open in Expert mode

Select **Create** in the bottom menu, then select **Expert mode** in **Creation mode** at the top of the **Basic info** tab. A window appears the first time you choose it. The web and the app have the same layout.

<ScreenStep src="/img/screens/en/create-overview.webp" alt="The top of the creation screen. Numbers mark the tab row and the preview, reset, save draft, and publish buttons" caption="The top of the creation screen">

1. **Tab row**: Basic info · Assets · Components · Prompt · Openings · Lorebook · Shortcuts · Settings. There's no fixed order, so you can start with any tab.
2. **Eye button (Preview)**: Shows ahead of time how the work page and the chat will look. Selecting it doesn't save anything.
3. **↺ (Reset creation content)**: Clears what you're entering and starts over. Drafts you already saved stay in **Content Management**.
4. **Save draft**: Saves what you've written so far as a draft.
5. **Publish**: Checks that nothing is missing and opens the **Check before you publish** screen. Your work is created only when you select **Publish** on that screen. If something is missing, it takes you to that tab and tells you.

</ScreenStep>

## What the eight tabs do

| Tab | What you write | Who reads it |
| --- | --- | --- |
| **Basic info** | Title, one-line description, cover, description, genres, hashtags | Users (work page) |
| **Assets** | Images to show in chats, and the code attached to each image | Users (chat screen) |
| **Components** | UI that pops up inside chats, like status windows and choices | Users (chat screen) |
| **Prompt** | The world, characters, hidden settings, story rules, and when to use images and components | The AI (every reply) |
| **Openings** | The first message the AI sends when a chat starts | Users and the AI (the first scene) |
| **Lorebook** | Settings sent to the AI only when certain words come up in a chat | The AI (when a keyword appears) |
| **Shortcuts** | Instructions unique to your work that users pick with `/` in the chat input | The AI (only when a user picks one) |
| **Settings** | Management items such as visibility, publishing scope, audience, and content rating | MYMI (classification and visibility) |

:::info[What you write in Basic info doesn't reach the AI]
Even if you describe your characters in detail in the description, the AI doesn't read it. Put the settings the AI needs to know in the **Prompt** tab. Think of it as preparing one text to show on the work page and another to give the AI.
:::

### Guide cards at the top of tabs

At the top of the **Assets**, **Components**, **Prompt**, **Lorebook**, and **Shortcuts** tabs is a card that uses examples to show how that tab works. For example, the **How the prompt works** card explains that the AI reads only the Prompt tab, lists the three parts of a prompt, and shows how Basic differs from writing it yourself.

<ScreenStep src="/img/screens/en/expert-prompt-guide.webp" device="part" alt="The How the prompt works card expanded at the top of the Prompt tab" caption="How the prompt works">

The card starts out expanded. Select **Collapse** and it stays collapsed on that device. Select **Expand** to see it again.

</ScreenStep>

## What the smallest work needs

You can complete a work without components, a lorebook, or shortcuts. This is everything you need:

- **Basic info**: Title, one-line description, 1 cover image, description, 1–2 genres, and at least 1 hashtag
- **Assets**: At least 1 image to put in the first scene of the opening. Every image needs a code.
- **Prompt**: The work info of the Basic preset and the meaning of each code, or a prompt you write yourself
- **Openings**: 1 opening with a title, content, and a first-scene image
- **Settings**: Publishing scope, monetization limits, image source, audience, and marketing consent. Visibility and content rating start out set to Public and All ages.

For the cover, upload an image you already have, or bring in an image you made in the **Assets** tab. You can add images of each character's expressions later.

## Check before publishing

When you select **Publish**, it checks for missing items and then opens the **Check before you publish** screen. Your work is created only when you select **Publish** on this screen.

<ScreenStep src="/img/screens/en/launch-check-ai.webp" alt="The What goes to the AI tab of the Check before you publish screen. The prompt assembled from Basic is shown under Read on every reply" caption="What goes to the AI">

- **What users see**: Shows the cover, title, one-line description, genres and hashtags, description, and first opening the way the work page does. Each field has a label showing the tab and field it came from.
- **What goes to the AI**: Groups the text into **Read on every reply** (the prompt), **Added as the first message in the chat** (the opening), **Read only when a condition is met** (lorebook, shortcuts, recommended personas), and **Never read by the AI** (one-line description, cover, description, and so on).

</ScreenStep>

The eye button in the top bar (**Preview**) opens only the **What users see** part of this screen. Selecting **Apply changes** on a published work also opens this screen, and your edits are saved only when you select **Apply changes** at the bottom of it.

## When your work is saved

- If the draft has changes, it's saved automatically **when you switch tabs**.
- The first time you upload or generate a cover or asset image, the draft it needs is saved first. You don't have to select **Save draft** beforehand.
- After the draft has been saved once, adding, deleting, moving, or re-coding images in the **Assets** tab is saved right away.
- Text isn't saved as you type. If you've been writing in one tab for a while, select **Save draft**.
- If you open the same work in two places, like a PC and a phone, and edit it in both, whichever you save last is what's kept. To continue on another device, select **Save draft** where you were editing (**Apply changes** for a work you've already published), then open the work on the other device from **Profile → Content Management** by selecting **Edit**.
- A work you've already published has no **Save draft**. Your edits take effect only when you select **Apply changes**. Details are in [Publish and edit](/create/publish).

:::warning[Before you close the screen]
Autosave happens when you switch tabs and when you start an image task. If you close the screen while you're still writing in a tab, what you wrote last may not be saved. If you log out or log in to a different account, what you haven't saved is cleared.
:::

## If you have a work made in Simple mode

If you open a work made in Simple mode from **Content Management → Edit**, it opens in Simple mode. You can't change the mode a work was made in, so it doesn't become an Expert mode work. To copy the settings into a new work, see [Move to Expert mode](/create/simple/to-expert).

## The example work in this guide

The Expert mode guide follows the example work **Underground Seoul**. It uses the same settings as the work info example on the creation screen. The work's introduction and images are in [Before you start](/create/before-you-start#the-example-work-in-this-guide). [Prepare images](/create/images) shows how to make the example images.

## If you get stuck

<details>
<summary>I try to make an image and it says "Identity verification is required to generate AI images."</summary>

This message can appear in an older version of the iPhone app. The latest version doesn't have AI image generation either, so generate the image on the website or in the Android app.

You can still upload images you already have.

</details>

<details>
<summary>Do I have to fill in the tabs in order?</summary>

No. You can start with any tab, and the required items are all checked at once when you select **Publish**.

</details>

<details>
<summary>Can I change a work made in Expert mode to Simple mode?</summary>

There's no way to do that. The mode a work was made in doesn't change. To remake it in Simple mode, set Creation mode to **Simple mode**, create a new work, and copy the settings you wrote in the prompt into the world, characters, and secret fields. You'll also need to sort out your images again with situation descriptions. ([Learn about Simple mode](/create/simple/overview))

</details>

<details>
<summary>Are "Basic" and "Write it myself" in the Prompt tab different from the creation modes?</summary>

Yes. **Basic** and **Write it myself** are the two ways to write that you choose inside the Prompt tab. **Simple mode** and **Expert mode** are the whole way you make a work. In Expert mode you can use either way of writing. ([Write the prompt](/create/prompt))

</details>

## Next steps

<CardGrid>
<Card to="/create/first-work" icon="pen" title="Create your first work in Expert mode">Follow along to Publish with two images and some text.</Card>
<Card to="/create/prompt" icon="book" title="Write the prompt">Learn how to write the settings the AI reads.</Card>
<Card to="/create/images" icon="image" title="Prepare images">Make character and background images to show in chats.</Card>
</CardGrid>
