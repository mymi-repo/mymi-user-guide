---
title: Lorebook, shortcuts, components, and optional items
seo_title: Lorebook and shortcuts - Simple mode steps
description: "Use Simple mode's optional steps: lore sent on a keyword, shortcuts users pick with /, status windows, an HTML Description, personas, and a Creator's Note."
slug: /create/simple/extras
sidebar_position: 5
last_update:
  date: 2026-12-06
---

# Lorebook, shortcuts, components, and optional items

**Lorebook**, **Shortcuts**, **Components**, and **Optional** are optional steps. You can complete a work with them empty, and you fill them in when you want to add them. If you do add something, you have to fill in all its required fields before the next button lets you move on.

At the top of the Lorebook, Shortcuts, and Components steps there's a card, such as **How the lorebook works**, that shows with an example how the feature works in a chat. Select the card's title row to collapse or expand it.

## Lorebook

The lorebook is **a set of settings whose content reaches the AI only when a keyword comes up in the chat**. Write things the AI doesn't need all the time but must know when a name comes up, like a world's terms, places, organizations, and a character's secrets.

The AI reads what you write in the story setting every time, but it reads a lore entry only when its keyword comes up. If you keep the settings needed every time in the story setting and characters of the Basic Info step, and the ones that come up now and then in the lorebook, the story setting stays short.

<ScreenStep src="/img/screens/en/simple-lorebook.webp" alt="The Lorebook step. Below the collapsed How the lorebook works card, the 2/100 count, and the guidance text, two lore entries, The Bureau and Exit 7, are shown folded, with the Add entry button" caption="The Lorebook step">

1. Select **Add entry**. You can make up to 100.
2. Unfold the card and fill in the **Name**, **Keywords**, and **Content**.
3. Select the card again to fold it so only the name and keywords show. The trash icon on the card deletes it.

</ScreenStep>

- **Name**: The lore entry's name. Up to 50 characters. It's passed to the AI along with the content.
- **Keywords**: When one of these words comes up in the chat, the content is passed on. Up to 5, and up to 10 characters each. Write one and press Enter or a comma to add it. Upper and lower case aren't told apart.
- **Content**: Write only what the AI needs to know when the keyword comes up. Up to 400 characters.

These are the example work's lore entries.

| Name | Keywords | Content |
| --- | --- | --- |
| The Bureau | Bureau, Director | The organization that governs the underground city. It runs the quarantine station and the exits, and rumor has it that it erases the records of people who come down from the surface. Min-woo acts on the Bureau's orders. |
| Exit 7 | Exit 7, Exit-7 | The only exit to the surface. It has been closed since the city was sealed off in 2031, and you need a Bureau permit to get near it. |

**How entries are found and passed on**

- It looks for keywords in the message the user sent and in the **last 10 messages**.
- A keyword is found even inside another word. The keyword `Bureau` is also found in "Bureaucracy". Spaces matter, so `Exit 7` isn't found in "Exit7".
- If several lore entries match, it picks the one that came up most recently first, and passes on **at most 3, with a total of 1,500 characters**, at a time.

**Tips for choosing keywords**

- Write words that will actually come up in chats. Add abbreviations and nicknames too. For a name that can be written with or without a space, add both.
- Avoid very common words. They match in almost every chat, so the lore entry you actually need may not make it into the 3.
- Keep the content to short facts. Put the way of speaking and the direction of the story in the story setting and the character descriptions.

## Shortcuts

A shortcut **sends an instruction you wrote in advance to the AI along with a user's message when they pick it with `/` in the chat input**. Use it to add moments unique to your story, like a diary, a phone, or a social feed. Users see only the name and description, not the instruction.

Lore entries are sent automatically when their keyword comes up in a chat, but a shortcut is sent only when a user picks it.

<ScreenStep src="/img/screens/en/simple-shortcuts.webp" alt="The Shortcuts step. Below the collapsed How shortcuts work card, the 2/10 count, and the guidance text, the /diary shortcut card is unfolded with its name, description, and instruction, and Add shortcut and Import from my shortcuts are below it" caption="The Shortcuts step">

1. Select **Add shortcut**. You can make up to 10 per work.
2. Unfold the card and fill in the **Name**, **Description**, and **Instruction**.
3. Select the card again to fold it so only `/name` and the description show. The trash icon on the card deletes it right away.

</ScreenStep>

- **Name**: The name users see in the shortcut list above the chat input, like `/diary`. Up to 10 characters, and it can't contain `/` or a line break.
- **Description**: A short description shown with the name in the list. Up to 30 characters.
- **Instruction**: The instruction sent to the AI along with the message when a user picks this shortcut. Up to 400 characters.

If you've made your own shortcuts in chats, use **Import from my shortcuts** to pick several and add them. You can't pick one with the same name as a shortcut already in this work. They're added as copies, so edit them in the work, separately from your own shortcuts.

These are the example work's shortcuts.

| Name | Description | Instruction |
| --- | --- | --- |
| diary | Read Min-woo's diary for today | For this reply only, write it as Kang Min-woo's diary entry for tonight instead of dialogue. In the first person, cover what happened today and how Min-woo really feels, with no narration outside the diary. |
| radio | Listen in on Bureau radio | For this reply only, write nothing but the Bureau's radio traffic: three or four short lines exchanged near the quarantine station and Exit 7. Leave Min-woo and Seo-yeon out of it. |

**What users see**

- When users select the **Shortcuts** button in the chat input or type `/`, a list appears above the input. Your work's shortcuts are in the **Creator** tab.
- When a user picks a shortcut and sends a message, the instruction is sent for that one reply only. If they select **Regenerate**, the same instruction is used again. It isn't added to any later messages.
- Users who aren't logged in can't use shortcuts. Users chatting in another language see a shortcut once it's translated into their language.

**Tips for writing instructions**

- Say what to change in that reply, like "For this reply only, write it as …". Setting the format and length, like one diary entry or three or four lines of radio chatter, makes replies more consistent.
- Write character names yourself. Example: "Kang Min-woo"
- Keep settings the AI always needs in the story setting and characters. An instruction only applies to the one reply after a user picks that shortcut.

## Components

A component is **UI the AI shows during a chat**. Build things you want to show, like a status window, an inventory, or choices, and the AI calls them when needed. You can make one without knowing code by using **Create with Google AI Studio**.

<ScreenStep src="/img/screens/en/simple-components.webp" alt="The Components step. At the top is the collapsed How components work card, and below it is Create with Google AI Studio (How to use, Copy work info, Open Google AI Studio), with a StatusWindow component card and its preview, and the Add component button" caption="The Components step">

1. Select **Add component** to make a card.
2. Unfold the card and paste your code into the **JSX code** field. The function name and variables are read from the code automatically.
3. In **Usage Description**, write when to use this component.
4. Check how it will look in the chat in the preview inside the card. The eye icon on the card folds and unfolds the preview.

</ScreenStep>

- **JSX code**: Code in the shape `function Name({ variable = default })`. You can write up to 20,000 characters. Code fences and import statements are tidied up automatically.
- **Default prop values**: Shows the variables read from the code and their defaults. The defaults are used in the preview and become examples of what the AI fills in.
- **Usage Description**: Up to 500 characters. It's what the AI goes by to decide when to use this component.

Here is the status window code for the example work. It needs a function name (`StatusWindow`) and at least one variable (`hp`, `mp`).

```jsx
function StatusWindow({ hp = 100, mp = 40 }) {
  const bar = (value, color) => (
    <div className="h-2 w-full rounded-full bg-slate-700">
      <div className={`h-2 rounded-full ${color}`} style={{ width: `${Math.max(0, Math.min(100, value))}%` }} />
    </div>
  );
  return (
    <div className="my-2 w-full max-w-sm rounded-xl border border-cyan-400/40 bg-slate-900/90 p-3 text-slate-100">
      <div className="mb-2 flex items-center justify-between text-[11px] font-bold tracking-widest text-cyan-300">
        <span>STATUS</span>
        <span>Quarantine B-3</span>
      </div>
      <div className="space-y-2 text-sm">
        <div>
          <div className="mb-1 flex justify-between"><span>HP</span><span>{hp}/100</span></div>
          {bar(hp, "bg-rose-400")}
        </div>
        <div>
          <div className="mb-1 flex justify-between"><span>MP</span><span>{mp}/100</span></div>
          {bar(mp, "bg-sky-400")}
        </div>
      </div>
    </div>
  );
}
```

> Example — Usage Description: `Shown when a battle starts and when HP changes. hp = health, mp = mana.`

The AI reads the component's name, usage description, and variables with their defaults, and puts a tag like `<StatusWindow hp={100} mp={40} />` in a reply at the right time. If you write **when to use it** and **what each variable means** in the usage description, the AI fills in the values properly.

:::info[A component is a tool for showing things]
A component only draws the values the AI gives it in a nice way. Whether the values are right, like a health calculation, depends on the AI's reply. Even with a description, the AI may now and then leave out a tag or put in a different value.
:::

**Create with AI Studio**

You can make a component by chatting with Gemini, even without knowing code. Start from **Create with Google AI Studio** at the top of the Components step.

1. Select **Copy work info**. Your work's settings and image addresses are copied together.
2. Select **Open Google AI Studio**. If it's your first time, make your own workspace with **Remix**.
3. Paste the work info into the input, add a line or two about what you want below it, and send.
4. When it's done, select **Copy code for MYMI**, and paste it into the **Add component** → **JSX code** field in MYMI.
5. Copy the sentence in Gemini's reply that says when to show it, and paste it into the **Usage Description** field. Without it, the component won't appear in chats.

Select **How to use** to open step-by-step instructions. To see the actual AI Studio screens, go to [Follow along in Google AI Studio](/create/ai-studio).

:::info
You can use it within your Google account's free request allowance. No payment or API key is needed.
:::

## Optional

The **Optional** step has a Description, recommended personas, and a Creator's Note. Since it's the last step, the button turns into **Done**.

### Description

Decorate the text shown on the work page with HTML. If you don't use it, the work page shows the story setting and the character descriptions as they are.

<ScreenStep src="/img/screens/en/simple-optional.webp" alt="The Optional step. Under Description is Create with Google AI Studio, and Use is chosen out of Use and Don't use, with the HTML field and the preview showing" caption="The Optional step · Description">

1. Choose between **Use** and **Don't use**. **Don't use** means only the standard profile is used.
2. If you choose **Use**, the HTML field appears. It can hold up to 50,000 characters.
3. A check result shows below the field. If it says "Safe HTML", you can use it as it is. Select **Auto clean** next to "Contains unsafe tags" to strip those tags. "Not HTML text" means the text isn't HTML code.
4. If it's HTML, a **Preview** appears below. Check how it will look to users.

</ScreenStep>

**Create with AI Studio**

You can make an intro page by chatting with Gemini, even without knowing HTML. Start from **Create with Google AI Studio** under the Description heading.

1. Select **Copy work info**. Your work's settings, image addresses, and current description are copied together.
2. Select **Open Google AI Studio**. If it's your first time, make your own workspace with **Remix**.
3. Paste the work info into the input, add a line or two about what you want below it, and send.
4. When it's done, check at the top that **Profile HTML** is selected, then select **Copy code for MYMI**.
5. Under Description in MYMI, choose **Use** and paste it into the HTML field. Check it in the preview, select **Done**, and then select **Publish** on the **One last check** screen.

Select **How to use** to open step-by-step instructions. To see the actual AI Studio screens, go to [Follow along in Google AI Studio](/create/ai-studio).

:::info
You can use it within your Google account's free request allowance. No payment or API key is needed.
:::

:::info[The AI doesn't read the Description]
The Description is text shown on the work page. Write the settings the AI needs to know in the Basic Info step.
:::

### Recommended personas

This lets you prepare personas that users can pick when they start a chat. Use it to suggest a protagonist that suits the world of your work. You don't have to make any.

Select **Add persona** to make one. If you make one, you need to fill in the name, gender, age, and details before the next button or **Done** lets you move on. You can leave the photo and birthday empty.

- **Photo**: Select the **+** box to choose a photo, and select the photo to change it. Remove it with the **X** in the corner. When a user chats as this persona, this person appears in snapshots too.
- **Name**: Up to 20 characters
- **Age**: Enter a number of 1 or more.
- **Birthday**: Enter the **Month** and **Day**. If you fill in only one, the birthday isn't saved.
- **Gender**: Female or Male
- **Details**: Write the personality, background, and way of speaking so the AI knows how to treat a user playing this persona. Up to 1,000 characters

### Creator's Note

Leave a message about your work. Up to 3,000 characters. It shows on the work page, and the AI doesn't read it. Select **Clear** to erase the text.

## If you get stuck

<details>
<summary>It says "Some lore entries have no keywords."</summary>

Check that you wrote a keyword and pressed Enter or a comma to add it. The keyword has to show on the card to be added. Delete half-made entries with the trash icon. An entry with an empty name or content gets the same message.

</details>

<details>
<summary>It says "Some shortcuts have no name."</summary>

One of the shortcuts you made has an empty name. If a description or instruction is empty, you see "Some shortcuts have no description." or "Some shortcuts have no instruction." Fill in the empty field, or delete a shortcut you won't use with its trash icon.

</details>

<details>
<summary>It says "Please write the component code as a function component."</summary>

Check that the code starts in the shape `function Name(...)`. The name can't be read from an arrow function or an unnamed function.

</details>

<details>
<summary>It says "Please add at least one variable name to the component."</summary>

The function has to declare at least one variable it takes. Example: `function StatusWindow({ hp = 100 })`

</details>

<details>
<summary>It says "Please enter the component usage description."</summary>

Unfold the component card and write the **Usage Description**. Check whether any component has a red note on its card, like "Usage description required" or "JSX code required".

</details>

<details>
<summary>It says "Please complete the recommended persona information."</summary>

Some persona you made has an empty name, gender, age, or details field. The age must be a number of 1 or more. If the card shows red text such as "The month must be between 1 and 12." or "That date doesn't exist.", fix the birthday. Delete any persona you won't use.

</details>

<details>
<summary>The work page shows only HTML, not the story setting</summary>

That's because you set **Description** to **Use**. If you write an HTML introduction, that text is shown instead of the story setting and the characters. To show the story setting and the character descriptions, change it to **Don't use**.

</details>

## Next steps

<CardGrid>
<Card to="/create/simple/edit" icon="history" title="Edit a work">Reopen a work you made and change it.</Card>
<Card to="/create/publish" icon="send" title="Publish and edit">Learn about review, Content Management, and asking for a re-review.</Card>
</CardGrid>
