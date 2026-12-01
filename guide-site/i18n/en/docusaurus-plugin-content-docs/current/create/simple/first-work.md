---
title: Create your first work in Simple mode
description: Follow the example work "Underground Seoul" and fill in only Basic Info, one image, one intro, and Settings to take your first Simple mode work to Done.
slug: /create/simple/first-work
sidebar_position: 2
last_update:
  date: 2026-12-01
---

# Create your first work in Simple mode

You can complete a work without a lorebook, shortcuts, components, or optional items. This page follows the example work **Underground Seoul** and fills in only the fields you must, all the way to **Publish**.

:::tip[What you need]
- 1 image to show in chats (JPG, PNG, WEBP, GIF, HEIC · up to 5MB)
- Notes on your story setting and characters. If you don't have any, you can write the example below as it is.
:::

| Step | Screen | What to fill in |
| --- | --- | --- |
| 1 | **Basic Info** | Title, one-line description, story setting, characters |
| 2 | **Assets** | One image and its situation description |
| 3 | **Intro** | The opening title, the first message, and a first-scene image |
| 4 | **Settings** | Genres, hashtags, and five required items |
| 5 | **Lorebook · Shortcuts · Components · Optional** | Leave empty and move on |
| 6 | **Done** → **Publish** | Check one last time and make the work |

## 1. Fill in Basic Info

When you select **Create** in the bottom menu, the **Basic Info** step opens first. Check that **Creation mode** at the very top is set to **Simple mode**.

<ScreenStep src="/img/screens/en/simple-basic-top.webp" alt="The top of the Basic Info step. The Title and One-line description fields sit below the Creation mode field" caption="The top of the Basic Info step">

1. Write the **Title**. It can be up to 30 characters.
2. Write the **One-line description**. It's the sentence shown with the title on the work card. It can be up to 40 characters.

</ScreenStep>

> Example — Title: `Underground Seoul` · One-line description: `You wake with no memory below Seoul.`

<ScreenStep src="/img/screens/en/simple-basic-worldview.webp" device="part" alt="The Story setting field with the example text written in it. The Characters field follows below" caption="Story setting">

In **Story setting**, write the setting of the work and how the story begins. The AI reads it, and if you don't write a description, the work page shows it as it is. So write only what users are allowed to know.

</ScreenStep>

```md
In 2031 the surface was contaminated and abandoned. People went down and now live in Underground Seoul, a city built by joining subway stations and underground malls.
The Bureau controls the city, and the passages to the surface are sealed. Anyone who newly arrives stays in the quarantine station first.

The user wakes up on a bed in the quarantine station with no memory. The story begins as Min-woo guides the user out of the station, and when the user tries to recover their memory, Seo-yeon hands over clues one at a time.
```

<ScreenStep src="/img/screens/en/simple-basic-characters.webp" device="part" alt="The Characters field with the two characters Kang Min-woo and Lee Seo-yeon written in, plus the Secrets field" caption="Characters and secrets">

You need at least 1 **Characters** entry. Select **Add Character** and write a name and a description for each one. The names must be different, and the description covers personality, background, and traits.

**Secrets** are settings users must not see. They're optional, but if there's a twist or a hidden backstory the AI needs to know, write it here. Secrets don't show on the work page.

Story setting, character descriptions, and secrets add up to 10,000 characters at most. The bar above the Story setting field shows how much you've used.

</ScreenStep>

These are the example characters. The descriptions can also show on the work page, so nothing that must stay hidden from users is in them.

| Name | Description |
| --- | --- |
| Kang Min-woo | `The underground city's guide, 32. Laid-back and always joking, he speaks casually and drawls the ends of his sentences. He seems to know something about the user.` |
| Lee Seo-yeon | `Quarantine station doctor, 28. Businesslike and cold, she speaks in short, formal sentences. She suspects the user's memory loss was no accident.` |

What must not be revealed to users goes in **Secrets**.

```md
- Min-woo was ordered to watch the user. He doesn't reveal it unless the user presses him first.
- The user's memories were erased by the Bureau.
```

When you've written it all, select the **>** (Next) button at the bottom right. This is when the work is first saved.

## 2. Add assets

In the **Assets** step, you prepare the images to show in chats. One is enough for your first work.

<ScreenStep src="/img/screens/en/simple-assets-add.webp" alt="The Assets step. The window opened from Add Asset has File Upload and Select from AI Images buttons" caption="Add Asset">

1. Select **Add Asset**.
2. Select **File Upload** and choose an image.

The first image you upload automatically becomes the work's profile image. To make images in MYMI yourself, see [Assets and AI images](/create/simple/assets).

</ScreenStep>

<ScreenStep src="/img/screens/en/simple-asset-sheet.webp" alt="The Enter Description window. A character list sits beside the image preview, with the Unlock required switch, the description field, and the Save button below" caption="Enter a situation description">

3. Select the image to open the **Enter Description** window.
4. In **Select Character**, choose the character in the image. A background image with no character is **Shared**.
5. In the description field, write what scene the image shows (up to 60 characters) and select **Save**. Be sure to include the character's name in the description.

</ScreenStep>

> Example — Character: `Kang Min-woo` · Situation description: `Kang Min-woo is smiling brightly.`

The AI reads this situation description to choose which image to show during a chat. Every image needs a description before you can move on with the next button.

## 3. Write the intro

The intro is the first message the AI sends when a chat starts.

<ScreenStep src="/img/screens/en/simple-intro.webp" alt="The Intro step. You can see the Intro 1 chip and the add button, the title field, the Image button, the Add a first-scene image card, the first message field, and the preview" caption="The Intro step">

1. Write the **Opening title**. It's the name users see when they pick a starting scene.
2. Write the first message in the field below. It can be up to 2,000 characters. Put actions and narration between `*asterisks*` and dialogue inside `"double quotes"`, and they look the same as in a chat.
3. On the **Add a first-scene image** card, select **Add image** and pick the image you uploaded in the Assets step. A line like `img:[AB3K9X]` goes in at the very start of the first message. An opening needs at least one image before you can go on to the next step.
4. Check how it will look in the chat in **Preview** below the field.

</ScreenStep>

> Example — Opening title: `Waking up in the quarantine station`

```md
*The fluorescent lights flicker in the quarantine station. Through the smell of disinfectant, someone pulls back the curtain.*

"Oh, you're finally awake~ You slept for three whole days, you know?"

*A man in a worn military jacket twirls a flashlight and grins. He introduces himself as Min-woo, the guide.*

"Welcome to Seoul. Well, under Seoul~ So, {{user}}. Besides your name, do you remember anything?"
```

`{{user}}` in the intro turns into the user's name when they chat. In the preview it shows as it is. How to put an image somewhere else in the text is in [Assets and AI images](/create/simple/assets#put-images-in-the-intro).

## 4. Choose the settings

In the **Settings** step, choose every item marked with a red `*`. Start with **Genres** and **Hashtags** at the top.

<ScreenStep src="/img/screens/en/simple-settings-1.webp" alt="The top of the Settings step. Sci-fi and Mystery & thriller are chosen under Genres, with the Hashtags field below" caption="Genres and hashtags">

1. Choose 1–2 **Genres**. The example uses **Sci-fi** and **Mystery & thriller**.
2. Select **Hashtags** to open a sheet. Pick from the list, or write in the **Type your own** field and select **Add**. You need at least 1. When you've picked them all, select **Done**.

</ScreenStep>

> Example — Hashtags: `underground`, `amnesia`, `dystopia`

:::info[AI Recommend replaces every tag you chose]
**AI Recommend** in the hashtag sheet reads the title, story setting, characters, and secrets and picks tags for you. The tags you already chose are replaced by its recommendations, and the audience may change along with them. After you use it, check the tags and the **Audience** again. It only works after you've written the title and story setting.
:::

<ScreenStep src="/img/screens/en/simple-settings-2.webp" alt="The lower part of the Settings step. The Visibility, Publishing scope, Monetization limits, and Image source cards" caption="From Visibility to Image source">

- **Visibility**: **Public** is already chosen. Choose **Private** to keep the work to yourself.
- **Publishing scope**: **Original** is a work published only on MYMI. If you'll post it on other platforms too, choose **General**.
- **Monetization limits**: Choose **Limited** if the rights aren't yours, like a derivative work that uses another work's characters or setting. The example is **No limits**.
- **Image source**: Choose **Made with MYMI** for images you made in MYMI, or **Made elsewhere** for images you made with another AI or drew by hand.

</ScreenStep>

<ScreenStep src="/img/screens/en/simple-settings-3.webp" alt="The bottom of the Settings step. The Image Output Instructions, Audience, Content rating, and Marketing consent cards" caption="From Image Output Instructions to Marketing consent">

- **Image Output Instructions**: **Internal Images** is already chosen. Leave it, since you use the images uploaded in the Assets step.
- **Audience**: Choose who the work is mainly for, **For men** or **For women**.
- **Content rating**: **All ages** is already chosen. **Adults only** is available only to users who have completed age confirmation.
- **Marketing consent**: If you agree, MYMI may feature this work in ads and social media.

</ScreenStep>

[Choose your work settings](/create/settings) explains what each choice means.

## 5. Skip the rest and finish

**Lorebook**, **Shortcuts**, **Components**, and **Optional** are optional steps. Leave them empty for now and keep selecting the next button to the end.

<ScreenStep src="/img/screens/en/simple-finish.webp" device="part" alt="The Done button below the Optional step" caption="The Done button on the last step">

On the last step, **Optional**, the button turns into **Done**. Select it and it checks every step again. If something is missing, a message appears. Go back to that step as the message says, fill it in, and select **Done** again.

</ScreenStep>

<ScreenStep src="/img/screens/en/simple-launch-check.webp" alt="The Check before you publish screen. It has two tabs, What users see and What goes to the AI. Each dashed group has a tag with a tab name and a field name, and the Keep editing and Publish buttons are at the bottom" caption="Check before you publish">

When everything is filled in, the **Check before you publish** screen opens. The work hasn't been made yet.

- **What users see**: What will show on the work page. The tag on each dashed group tells you which step and field that content came from.
- **What goes to the AI**: Shows what the AI reads on every reply, what it reads only when a condition is met, and what it never reads, in separate groups.
- If you see something to fix, select **Keep editing**. If it looks good, select **Publish**.

</ScreenStep>

<ScreenStep src="/img/screens/en/first-complete.webp" alt="The Work complete screen. Below the work card are the Under Review label and the View work and Manage works buttons" caption="The Work complete screen">

Select **Publish** and the work is made, and the **Work complete** screen opens.

- A work set to public shows **Under Review**. You can chat with it right now, and other users can see it once review is done.
- Select **View work** to chat with it right away. If you spot something to fix, select **Edit** in **Manage works**.

</ScreenStep>

Review, going public, and Content Management are in [Publish and edit](/create/publish).

## If you get stuck

<details>
<summary>I selected Next and it says "Please enter an asset description."</summary>

Some image has no situation description. Select the image whose card shows **Enter description** in a red border at the bottom, write the description, and select **Save**.

</details>

<details>
<summary>It says "Please select a profile image."</summary>

Select the <strong>★</strong> at the top left of an image card to set the profile image. The first image you upload becomes it automatically, but a work made earlier, or one with no profile image set, needs you to set it yourself.

</details>

<details>
<summary>It says "Please add a first-scene image to the opening."</summary>

The opening has no image. In the **Intro** step, select **Add image** on the **Add a first-scene image** card and pick an image. If you made several openings, each one needs an image.

</details>

<details>
<summary>I wrote a hashtag but it says "Add at least one hashtag."</summary>

Writing it in the field isn't enough. Select **Add** so the tag shows in the sheet, then select **Done** to close the sheet.

</details>

<details>
<summary>It says "Choose the audience."</summary>

In **Audience** under **Settings**, choose **For men** or **For women**. It can be empty after you use **AI Recommend** in the hashtag sheet.

</details>

<details>
<summary>What I wrote in the story setting shows on the work page too</summary>

That's how it works. If you haven't written a description, the work page shows the story setting and the character descriptions as they are. Move any setting you need to hide from users to the **Secrets** field.

</details>

<details>
<summary>Where do I open the work again?</summary>

Select **Edit** in **Profile → Content Management**. If you selected the next button even once, it's in Content Management as **In progress**. How to edit is in [Edit a work](/create/simple/edit).

</details>

## Next steps

<CardGrid>
<Card to="/create/simple/assets" icon="image" title="Assets and AI images">Add images of Min-woo and Seo-yeon and show them in the intro.</Card>
<Card to="/create/simple/write" icon="book" title="Write the settings and the intro">Learn tips for writing so the AI plays your characters well.</Card>
<Card to="/create/publish" icon="send" title="Publish and edit">Learn about review and asking for a re-review.</Card>
</CardGrid>
