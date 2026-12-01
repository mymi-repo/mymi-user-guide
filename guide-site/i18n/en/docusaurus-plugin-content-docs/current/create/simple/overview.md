---
title: Learn about Simple mode
seo_title: Learn about Simple mode - The eight steps
description: Learn Simple mode's eight steps, where you fill in fields and the AI settings are built for you, what the AI reads versus what users see, and what's required.
slug: /create/simple/overview
sidebar_position: 1
last_update:
  date: 2026-12-01
---

# Learn about Simple mode

Simple mode is the way you **fill in the fields and MYMI gathers what you wrote into the AI settings**. You move through the eight steps one at a time with the **>** (Next) button at the bottom right. If this is your first work, start with [Create your first work in Simple mode](/create/simple/first-work).

## Open in Simple mode

- A new work starts in Simple mode. Just select **Create** in the bottom menu. If it's open in another mode, select **Simple mode** in **Creation mode** at the top of the **Basic Info** tab. ([Before you start](/create/before-you-start#choose-a-creation-mode))
- When you select **Edit** on a work made in Simple mode from **Profile → Content Management**, it opens in Simple mode.

## The screen and the eight steps

<ScreenStep src="/img/screens/en/simple-overview.webp" alt="The top and bottom of the Simple mode screen. At the top are the Create title and the Preview and reset buttons, with Basic Info, Assets, Intro, Settings, Lorebook, Shortcuts, Components, and Optional in the tab row, and the next button at the bottom" caption="The Simple mode screen">

1. **Preview**: Shows how what you've written so far will look on the work page. You can open it before you've finished, and a field you haven't filled in yet shows **Not added yet**.
2. **↺** (Reset creation content): Clears the screen you're entering and starts over. Drafts you already saved stay in **Content Management**.
3. **Tab row**: Basic Info · Assets · Intro · Settings · Lorebook · Shortcuts · Components · Optional. The current step is shown in purple.
4. **>** (Next) button: Checks this step, saves it, and goes to the next step. On the last step it turns into **Done**.

</ScreenStep>

| Step | What you write | Required? |
| --- | --- | --- |
| **Basic Info** | Title, one-line description, story setting, characters, secrets | Only the secret is optional |
| **Assets** | Images to show in chats, a situation description for each, and a profile image | Required |
| **Intro** | The first message the AI sends when a chat starts | Required |
| **Settings** | Management items such as genres, hashtags, visibility, and publishing scope | Required |
| **Lorebook** | Settings sent to the AI only when certain words come up | Optional |
| **Shortcuts** | Instructions unique to your work that users pick with `/` in the chat input | Optional |
| **Components** | UI that pops up inside chats, like status windows and choices | Optional |
| **Optional** | Description, recommended personas, Creator's Note | Optional |

You can complete a work with Lorebook, Shortcuts, Components, and Optional left empty. At the top of the Assets, Lorebook, Shortcuts, and Components steps there's a card, such as **How assets work**, that shows with an example how that feature works in a chat. Select the card's title row to collapse or expand it. How to write each step is in [Write the settings and the intro](/create/simple/write), [Assets and AI images](/create/simple/assets), and [Lorebook, shortcuts, components, and optional items](/create/simple/extras).

## What the AI reads and what users see

In Simple mode, it matters which fields the AI reads and which ones users see.

| Field | When the AI chats | Where users see it |
| --- | --- | --- |
| Title | Reads it | Work card, work page |
| One-line description | Doesn't read it | Work card |
| Story setting | Reads it | Work page (when you haven't written a description) |
| Character names and descriptions | Reads them | Work page (when you haven't written a description) |
| Secrets | Reads it | Not shown |
| An asset's situation description | Reads it (when Image Output Instructions is **Internal Images**) | Not shown |
| A component's usage description and variables | Reads them | Not shown |
| Lorebook | Reads it only when a keyword comes up | Not shown |
| A shortcut's instruction | Reads it only when a user picks that shortcut, for that one reply | Not shown. Only the name and description appear in the shortcut list |
| Description (Optional) | Doesn't read it | Work page |
| Creator's Note | Doesn't read it | Work page |

:::warning[The world and character descriptions are shown to users too]
If you don't write a **Description**, the **Description** area of the work page shows the story setting and the characters' names and descriptions as they are. Put any setting users shouldn't know in the **Secrets** field, not in the story setting or a character description. Only the AI reads the secrets. Users can't see them.
:::

## Check before you publish

When you select **Done** on the last step, the **Check before you publish** screen opens before the work is made. It's where you check the table above against what you actually wrote.

<ScreenStep src="/img/screens/en/simple-launch-check.webp" alt="The Check before you publish screen. It has two tabs, What users see and What goes to the AI. Each dashed group has a tag with a tab name and a field name, and the Keep editing and Publish buttons are at the bottom" caption="Check before you publish">

1. **What users see**: What will show on the work page. Each dashed group has a tag showing the tab and field that content came from. **Not shown on this screen** at the bottom gathers the fields only the AI reads.
2. **What goes to the AI**: Split into **Read on every reply**, **Added as the first message in the chat**, **Read only when a condition is met**, and **Never read by the AI**.
3. Select **Keep editing** to go back to the step you were on. Select **Publish** to make the work.

</ScreenStep>

While you're still writing, you can open **What users see** any time with **Preview** at the top of the screen.

## When your work is saved

- When you select the next button, it checks the step's required items. If they're all filled in, it saves what you've written so far to the work and goes to the next step. The first time you select the next button in **Basic Info**, the work is created and shows in **Profile → Content Management** as **In progress**.
- It's the same when you go **forward** by selecting a tab at the top. It checks and saves every step before that one. When you go **back**, it neither checks nor saves, and what you changed is saved the next time you go forward.
- Assets are different. Uploading and deleting images, **saving** a situation description, and changing the ★ profile image reach the work right away, without the next button.
- When you select **Done** on the last step, it checks every step again and opens the **Check before you publish** screen. Nothing is saved yet at this point. When you select **Publish** there, it saves what you've written so far and makes the work. Then the **Work complete** screen opens.

:::warning[A published work changes each time you move on]
In Simple mode, each time you select the next button or go forward by selecting a tab, your edits are saved to the work. If the work is already public, other users see the change from that moment. It doesn't wait the way **Apply changes** does in Expert mode. For a big rewrite, write the new text in a notepad first, then paste it in and move on.
:::

:::tip[Before you close the screen]
If you close the screen before selecting the next button, what you changed in that step isn't saved to the server. Logging out or logging in to a different account also clears what you haven't saved. If you have to stop in the middle of writing, select the next button to save first.
:::

## What you have to fill in

If any of the items below are empty when you select the next button, a message appears and you don't move on. Messages appear one at a time.

| Step | What's checked |
| --- | --- |
| Basic Info | Title, one-line description, story setting, at least 1 character (name and description), and that no two names are the same |
| Assets | At least 1 image, a profile image, and a situation description for every image |
| Intro | At least 1 opening, and that each has a title, content, and an image |
| Settings | 1–2 genres, at least 1 hashtag, publishing scope, monetization limits, image source, audience, and marketing consent |
| Lorebook | A name, keywords, and content for each lore entry you added |
| Shortcuts | A name, description, and instruction for each shortcut you added |
| Components | A usage description, code, a function name, and at least 1 variable for each component you added |
| Optional | A name, gender, birth date, and details for each recommended persona you added |

**Visibility** (Public), **Content rating** (All ages), and **Image Output Instructions** (Internal Images) are already chosen when you start. The character limits for each field are collected in [Fields and limits](/create/simple/reference).

## If you get stuck

<details>
<summary>I selected Next and it doesn't move on, it just shows a message</summary>

It means a required item is missing in that step or an earlier one. The message tells you which field.

- Basic Info: "Enter a title.", "Describe your work's setting.", "Please add at least one character."
- Assets: "Please add at least one asset.", "Please select a profile image.", "Please enter an asset description."
- Intro: "Please enter a greeting title.", "Please enter greeting content.", "Please add a first-scene image to the opening."
- Settings: "Select 1–2 genres.", "Add at least one hashtag.", "Choose the audience."

Fill it in as the message says, then select the next button again.

</details>

<details>
<summary>What I wrote in the story setting shows up as it is on the work page</summary>

That's how it works. If you haven't written a description, the work page shows the story setting and the character descriptions. Move any setting you need to hide from users to the **Secrets** field. If you want to decorate the work page yourself, set the **Description** in **Optional** to **Use** and write the introduction in HTML. Then that text is shown instead of the story setting and characters. ([Lorebook, shortcuts, components, and optional items](/create/simple/extras#description))

</details>

<details>
<summary>There's no Prompt tab</summary>

Simple mode has no Prompt tab. MYMI gathers what you wrote in the story setting, characters, and secrets fields and passes it to the AI. If you want to write the prompt yourself, set Creation mode to **Expert mode** and create a new work. ([Move to Expert mode](/create/simple/to-expert))

</details>

<details>
<summary>I have the same work open on two devices and I'm editing it</summary>

Whichever you save last is what's kept. To continue on another device, select the next button where you were editing to save, then open the work on the other device from **Profile → Content Management** by selecting **Edit**. If you leave the editor for more than 5 minutes and come back with no unsaved changes on this device, it switches to the latest content on the server.

</details>

## Next steps

<CardGrid>
<Card to="/create/simple/first-work" icon="pen" title="Create your first work in Simple mode">Follow the example work from start to finish.</Card>
<Card to="/create/simple/assets" icon="image" title="Assets and AI images">Upload images and write their situation descriptions.</Card>
<Card to="/create/simple/reference" icon="list" title="Fields and limits">See the character and count limits at a glance.</Card>
</CardGrid>
