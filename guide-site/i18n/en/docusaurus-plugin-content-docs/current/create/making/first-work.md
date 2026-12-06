---
title: Create your first work in Expert mode
description: Follow the example work "Underground Seoul" in Expert mode and go from a cover, a first-scene image, a Basic preset prompt, and one opening to a published work.
slug: /create/first-work
sidebar_position: 2
last_update:
  date: 2026-12-06
---

# Create your first work in Expert mode

You can complete a work without components, a lorebook, or shortcuts. For images, you need just two: one for the cover and one for the first scene of the opening. This page follows the example work **Underground Seoul** in **Expert mode**, filling in only the fields you need until you select **Publish**. If you'd rather just fill in fields, see [Create your first work in Simple mode](/create/simple/first-work).

:::tip[What you need]
- 2 images: 1 for the cover and 1 for the first scene of the chat (JPG, PNG, WEBP, GIF, HEIC · up to 5MB)
- Notes on the world and the characters. If you don't have any, you can copy the examples below.
:::

| Step | Tab | What to fill in |
| --- | --- | --- |
| 1 | **Basic info** | Title, one-line description, cover, description, genres, hashtags |
| 2 | **Assets** | Upload one image for the first scene and set its code |
| 3 | **Prompt** | Choose Basic and write the work info and what the image means |
| 4 | **Openings** | The opening title, the first message, and the first-scene image |
| 5 | **Settings** | Choose the five required items |
| 6 | Top bar | **Publish**, then **Publish** on the **One last check** screen |

## 1. Fill in Basic info

Select **Create** in the bottom menu, and the **Basic info** tab opens first. Select **Expert mode** in **Creation mode** at the top. A window appears the first time you choose it, so select **Switch to Expert mode**. ([Before you start](/create/before-you-start#choose-a-creation-mode))

<ScreenStep src="/img/screens/en/first-basic-top.webp" alt="The Basic info tab with a title and a short description filled in and one cover image added" caption="Top of the Basic info tab">

1. Write the **Title**. Up to 30 characters.
2. Write the **One-line description**. It appears on the work card together with the title. Up to 40 characters.
3. Select **Upload image** under **Cover** and add one image. You need at least 1 cover.

</ScreenStep>

> Example — Title: `Underground Seoul` · One-line description: `You wake with no memory below Seoul.`

<ScreenStep src="/img/screens/en/first-basic-description.webp" device="part" alt="The Description field with the work's introduction written in Markdown" caption="Description">

In the **Description**, write what appears on the work page. The story, the characters, and how to enjoy the work are enough. You can use plain text, Markdown, and HTML, up to 100,000 characters.

Select **Preview** at the top right to see how users will see it.

</ScreenStep>

Here is the example description. `##` is a large heading, `-` is a list, and text wrapped in `**` is shown in bold.

```md
## 2031: the sealed underground city of Seoul

After the surface was contaminated, people moved down into a city built by joining subway stations and underground malls.
You open your eyes on a bed in the quarantine station, your memory completely gone.

### Characters
- **Kang Min-woo** — The underground city's guide. He always cracks jokes, but he seems to know something about you.
- **Lee Seo-yeon** — The quarantine station doctor. She suspects your memory loss was no accident.

### How to enjoy it
- Follow Min-woo out of the quarantine station and look around the underground city.
- If you want your memory back, ask Seo-yeon for clues.
```

<ScreenStep src="/img/screens/en/first-basic-genres.webp" device="part" alt="In the Genres section, the format left at Character, Sci-fi and Mystery & thriller chosen, and three hashtags added" caption="Genres and hashtags">

The **Character** / **Simulation** switch under the **Genres** title sets the work's format. **Character** is selected at first. **Character** is a work focused on your relationship with a character, and **Simulation** is a work that unfolds around a world and many characters. The example keeps **Character**.

Choose 1–2 **Genres**. The example uses **Sci-fi** and **Mystery & thriller**.

Add at least 1 **Hashtag**. Type it in the field and select **Add**, or press Enter. You can also separate several with spaces or commas and add them at once.

</ScreenStep>

You can leave **Creator guide** and **Recommended models** empty. How to fill them in is in [Decorate your work page](/create/profile).

## 2. Upload the first-scene image

Every opening needs a first-scene image, so start by uploading one image in the **Assets** tab. The example image is a quarantine station corridor with no characters in it, so leave it outside any folder.

<ScreenStep src="/img/screens/en/first-assets.webp" alt="The Assets tab with one image outside any folder and BG1 written in its Code field. The collapsed How assets work card is at the top of the tab" caption="Assets tab">

1. Select **Upload image** at the bottom of the tab and choose an image.
2. In the **Code** field of the new row, write `BG1`. Codes use only letters and numbers.

The **How assets work** card at the top of the tab shows how folders, numbers, and paths connect. Once you've read it, select **Collapse**.

</ScreenStep>

How to make images of each character's expressions is in [Prepare images](/create/images). For a first work, this one image is enough.

## 3. Write the prompt

What you write in the **Prompt** tab is the setting the AI reads every time it replies. At first, the **Basic** preset, where you only fill in fields, is the easiest.

<ScreenStep src="/img/screens/en/first-prompt.webp" alt="The Basic preset chosen in Prompt preset, with the world and characters written in the Work info field" caption="Prompt tab · Basic">

1. Select **Prompt preset** and choose **Basic**. **Write it myself** is selected at first.
2. In the **Work info** field, write the world, characters, hidden settings, and progression rules. Follow the same shape as the gray example that shows while the field is empty.

The **Total N / 10,000** on the right is the sum of everything you've written in this tab. The **How the prompt works** card at the top of the tab explains that the AI reads only this tab and shows the two ways to write it.

</ScreenStep>

Here is the example work info. Split topics with `####`, and write each item as `- **Item**: value`. To refer to the user, write `{{user}}`.

```md
#### Worldview
- **Setting**: 2031, the sealed underground city of Seoul. The surface was contaminated and abandoned.
- **Opening**: {{user}} wakes up in a quarantine station with no memory.

#### Characters
**Kang Min-woo**
- **Role**: Guide of the underground city, 32
- **Personality**: Laid-back, always joking
- **Speech**: Casual; drawls the end of sentences
- **Relationship**: Knows who {{user}} really is but pretends not to

**Lee Seo-yeon**
- **Role**: Quarantine station doctor, 28
- **Personality**: Businesslike and cold
- **Speech**: Short, formal sentences
- **Relationship**: Suspects that {{user}}'s memory loss was no accident

#### Hidden settings
- Min-woo was ordered to watch {{user}}. He never reveals this to the user first.
- {{user}}'s memories were erased by the Bureau.

#### Progression rules
- In the first conversation, Min-woo guides {{user}} out of the quarantine station.
- When {{user}} tries to recover their memories, Seo-yeon gives one clue at a time.
```

<ScreenStep src="/img/screens/en/first-prompt-codes.webp" device="part" alt="Quarantine station corridor written in the BG1 field under Other codes in Image output rules" caption="Image output rules">

Because you uploaded an image in the Assets tab, **Image output rules** now has a field for its code.

3. In the `BG1` field under **Other codes**, write `quarantine station corridor`. The AI can't see images, so it picks them by the meaning you write here.

If any code has no meaning, you can't publish.

</ScreenStep>

<ScreenStep src="/img/screens/en/first-prompt-composed.webp" device="part" alt="The assembled prompt field, where the Work info has been merged into the text" caption="The assembled prompt at the bottom of the tab">

The **Assembled prompt** at the very bottom of the tab shows how the fields are combined and sent to the AI. It changes as you edit the fields.

The meaning you wrote in **Image output rules** is combined here too. If you add components, **Component output rules** appears as well.

</ScreenStep>

:::tip[Keep settings short and clear]
Write each character's role, personality, speech, and relationship on separate lines, and the AI is less likely to mix characters up. Put anything the AI must not reveal to the user first in **Hidden settings**, and how the story should move in **Progression rules**. [Write the prompt](/create/prompt) goes into more detail.
:::

## 4. Write the opening

The opening is the first message the AI sends when a chat starts. Every opening needs a first-scene image.

<ScreenStep src="/img/screens/en/first-greeting.webp" alt="The Openings tab with a title and a first message written. Above them is the Add a first-scene image card with the Add image button" caption="Openings tab">

1. Write the **Opening title**. It's the name users see when they choose a starting scene.
2. Write the first message in the field below. Up to 2,000 characters. Put actions and narration between `*asterisks*` and dialogue inside `"double quotes"`, and they look just like in a chat.
3. Select **Add image** on the blue **Add a first-scene image** card at the top, then select `BG1` in the window that opens. A `![]({{URL}}/BG1.webp)` line is added at the very start of the first message, and the card disappears.

</ScreenStep>

```md
![]({{URL}}/BG1.webp)
*The fluorescent lights flicker in the quarantine station. Through the smell of disinfectant, someone pulls back the curtain.*

"Oh, you're finally awake~ You slept for three whole days, you know?"

*A man in a worn military jacket twirls a flashlight and grins. He introduces himself as Min-woo, the guide.*

"Welcome to Seoul. Well, under Seoul~ So, {{user}}. Besides your name, do you remember anything?"
```

<ScreenStep src="/img/screens/en/first-greeting-preview.webp" device="part" alt="The opening preview. The quarantine station corridor image is at the top, narration shows in italics, and dialogue in the accent color" caption="Opening preview">

Check how it will look in a chat in the **Preview** below the field. When a chat starts, the first-scene image is the first thing shown.

`{{user}}` in the opening turns into the user's name when they chat. The preview shows it as is.

</ScreenStep>

## 5. Choose the settings

In the **Settings** tab, choose every item marked with a red `*`. **Visibility** (Public) and **Content rating** (All ages) are already chosen.

<ScreenStep src="/img/screens/en/first-settings-1.webp" alt="The top of the Settings tab, showing Visibility, Publishing scope, and Monetization limits" caption="Top of the Settings tab">

- **Visibility**: **Public** means everyone can see it. **Private** means only you can.
- **Publishing scope**: **Original** is for works published only on MYMI. If you'll post it on other platforms too, choose **General**. When you choose Original, you'll see "Once set to Original, it can't be undone for 3 months."
- **Monetization limits**: If you don't hold the rights, such as a derivative work using another work's characters or setting, choose **Limited**.

</ScreenStep>

<ScreenStep src="/img/screens/en/first-settings-2.webp" alt="The bottom of the Settings tab, showing Image source, Audience, Content rating, and Marketing consent" caption="Bottom of the Settings tab">

- **Image source**: Choose **Made with MYMI** if you made the images in MYMI, or **Made elsewhere** if you used another AI or drew them yourself.
- **Audience**: Choose who the work is mainly for, **For men** or **For women**.
- **Content rating**: **Adults only** is available only to users who have completed age confirmation. It also affects the conversation and the generated images.
- **Marketing consent**: If you agree, MYMI may use this work in ads and social media.

</ScreenStep>

[Choose your work settings](/create/settings) explains what each choice means.

**Recommended reading style** and **Recommended personas** at the very bottom are optional. They're explained in [Choose your work settings](/create/settings#recommended-reading-style) and [Publish and edit](/create/publish#recommended-personas).

## 6. Publish

Select **Publish** in the top bar. If anything is missing, you're taken to that tab and a notice appears at the top.

<ScreenStep src="/img/screens/en/create-publish-check.webp" alt="The notice ‘Enter a title.’ at the top of the screen, shown because the title is empty" caption="When something is missing">

Notices appear one at a time. Fill in what the notice says, then select **Publish** again.

The order it checks is Basic info → Assets → Components → Prompt → Openings → Lorebook → Shortcuts → Settings. The full list is in [Limits and rules at a glance](/create/limits#what-publish-checks).

</ScreenStep>

<ScreenStep src="/img/screens/en/first-launch-check.webp" alt="The One last check screen. It has two tabs, What users see and What goes to the AI. Each field has a label with its tab and field name, and the Keep editing and Publish buttons are at the bottom" caption="One last check">

If everything is filled in, the **One last check** screen opens. Your work hasn't been created yet.

- **What users see**: What will appear on the work page and in chats. Each field has a label showing the tab and field it came from.
- **What goes to the AI**: Shows the text the AI reads on every reply, the text added as the first message in the chat, the text it reads only when a condition is met, and what it never reads, each in its own group.
- If you spot something to fix, select **Keep editing**. If it all looks good, select **Publish**.

</ScreenStep>

<ScreenStep src="/img/screens/en/first-complete.webp" alt="The Work complete screen. Under the work card are the Under Review label and the View work and Manage works buttons" caption="Work complete screen">

When you select **Publish** on the **One last check** screen, your work is created and the **Work complete** screen opens.

- A work set to public is **Under Review**. You can chat with it right away, and other users will see it once the review is done.
- Select **View work** to chat with it right now, and if you spot something to fix, select **Edit** in **Content Management**.

</ScreenStep>

## If you get stuck

<details>
<summary>I selected Publish and it jumped to another tab</summary>

It took you to a tab with something missing. Read the notice at the top and fill it in. In Basic info, the cover, description, and hashtags are the ones people miss most. In Settings, it's **Publishing scope**, **Monetization limits**, **Image source**, **Audience**, and **Marketing consent**.

</details>

<details>
<summary>I typed a hashtag, but it says "Add at least one hashtag."</summary>

Typing it in the field isn't enough. Select **Add** or press Enter so the tag appears below the field.

</details>

<details>
<summary>It says "Some openings have no first-scene image."</summary>

An opening has no image yet. In the Openings tab, select the opening marked with a red exclamation mark and add an image with **Add image**. If you have no image to add, upload one in the Assets tab first.

</details>

<details>
<summary>It says "Some other codes have no meaning."</summary>

A field under **Other codes** in **Image output rules** on the Prompt tab is empty. In the example, write `quarantine station corridor` in the `BG1` field.

</details>

<details>
<summary>It says "Enter the work info."</summary>

The **Work info** field of the Basic preset is empty. The gray example isn't text you entered. Write in the field yourself.

</details>

<details>
<summary>The AI doesn't know the character settings I wrote in the description</summary>

The description is an introduction shown to users, so it isn't sent to the AI. Put the settings the AI needs to know in the work info in the **Prompt** tab.

</details>

## Next steps

<CardGrid>
<Card to="/create/images" icon="image" title="Prepare images">Make images of Min-woo and Seo-yeon and show them in chats.</Card>
<Card to="/create/profile" icon="layers" title="Decorate your work page">Add several covers and style the description.</Card>
<Card to="/create/publish" icon="send" title="Publish and edit">Learn about review, applying changes, and asking for a re-review.</Card>
</CardGrid>
