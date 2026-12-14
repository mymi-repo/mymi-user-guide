---
sidebar_position: 4
last_update:
  date: 2026-12-14
seo_title: AI model guide - Prices and longer replies
description: How to choose the AI model for chat replies, Spark prices by model, and the Sparks deducted for longer replies and for replies that fail or are declined.
---

# AI model guide

How to choose the AI model that writes chat replies, what each model costs in Sparks, and what longer replies cost.

## Change the model

1. Select the ⚡ button to the left of the message box in a chat room. It appears only when you're logged in.
2. In the **Select Model** window, expand **MYMI Models**, **Gemini Models**, or **Claude Models**. The model you're using is shown next to its provider name.
3. Check the description and price, then select the model you want. Your next reply uses that model.

- **MYMI Flash v1** is selected at first.
- The dot in front of a model name shows its current status: green is **Smooth**, orange is **Normal** (replies tend to be slow), and red is **Busy** (failures are more frequent). If replies keep failing, switch to a model with a green dot.
- Discounted models get a label such as **25% OFF**, and the list price is crossed out next to the discounted price. Models marked **Temporarily Disabled** can't be chosen right now.
- The model you choose is saved in the browser or app you're using and stays the same in other chat rooms. Choose it again in another browser or app.
- **Creator's recommended models** on a work's detail page are the creator's suggestions. Choose the model you chat with using the ⚡ button.
- Without logging in, you can chat up to 5 times with a fixed trial model (currently **MYMI Flash v1**).

## Prices by model

These are prices **as of December 14, 2026**, in Sparks.

- **Base price**: The price of one reply, including the default length.
- **Per extra 100 tokens**: What you pay for length beyond the default when you raise the response length. Tokens are the unit the AI uses to count text.

While a model is on discount, you're charged the discounted price instead of the list price, and the model selection window shows the discounted price too. Check it before you send.

The list price tables group models by provider, so the order may differ from the order in the model selection window.

### Models on discount now

| Model and discount period | Discounted price | Per extra 100 tokens |
| --- | ---: | ---: |
| **Gemini 4 Carbon and Argon**<br />Until further notice | 240 | 15 |
| **Claude Sonnet 5.5 and 4.6**<br />Until further notice | 100 | 6 |
| **Gemini 3.8 Flash and 3.7 Flash**<br />Until December 30, 3:00 p.m. UTC | 50 | 3 |
| **MYMI Plus v2**<br />Until January 14, 3:00 p.m. UTC | 60 | 4 |

When a discount ends, the list price in the tables below applies.

### MYMI Models

| Model and strength | Base price | Per extra 100 tokens |
| --- | ---: | ---: |
| **MYMI Plus v2**<br />Rich description and in-depth conversation | 80 | 5 |
| **MYMI Flash v1**<br />Fast replies and solid description | 25 | 1 |
| **MYMI Lite v2**<br />Light, everyday conversation | 20 | 1 |

### Gemini Models

| Model and strength | Base price | Per extra 100 tokens |
| --- | ---: | ---: |
| **Gemini 4 Carbon**<br />Deep storytelling | 320 | 21 |
| **Gemini 4 Argon**<br />Deep understanding and vivid expression | 320 | 21 |
| **Gemini 4 Hydrogen**<br />Fast and powerful | 120 | 8 |
| **Gemini 3.1 Pro**<br />Strong context understanding | 120 | 8 |
| **Gemini 3.8 Flash**<br />Keeps the story on track to the end | 120 | 8 |
| **Gemini 3.7 Flash**<br />Follows your setup closely | 120 | 8 |
| **Gemini 3 Flash**<br />Balance of fast replies and performance | 50 | 3 |

Starting December 30 at 3:00 p.m. UTC, Gemini 3 Flash drops to a base price of 40 and 2 per extra 100 tokens.

### Claude Models

| Model and strength | Base price | Per extra 100 tokens |
| --- | ---: | ---: |
| **Claude Opus 5.5**<br />Richer prose and deeper storytelling | 300 | 20 |
| **Claude Opus 4.6**<br />Deep reasoning | 300 | 20 |
| **Claude Sonnet 5.5**<br />Fast replies with richer prose | 150 | 10 |
| **Claude Sonnet 4.6**<br />Nuanced emotional expression | 150 | 10 |

The descriptions are shortened from the model selection window. How replies actually feel depends on the work and the conversation.

## Get longer replies

Each model has a limit on reply length. To get longer replies, raise the response length.

1. In **Chat Settings** in the ⋮ menu, select **Response Length**. It appears only when you're logged in.
2. In the **Response Length** window, choose a length for each model. If you choose more than **Default**, "Up to +N Sparks per message" appears too.
3. The length you choose is saved in the browser or app you're using.

- You can choose 1,500 / 2,000 / 3,000 / 4,500 / 6,000 tokens. The default is 1,500 tokens for most models and 3,000 tokens for MYMI Plus v2.
- Raising it only charges for what's actually used. When you send, the amount for the chosen length is deducted first. When the reply finishes, it's recalculated by the actual length and the rest is returned.

**Example:** If you set Gemini 3.1 Pro to 3,000 tokens, **240 Sparks** are deducted first when you send. If the reply is 1,740 tokens, the 240 tokens over the default 1,500 round up to 3 units of 100 tokens, so only **120 + 3 × 8 = 144 Sparks** are charged. The remaining **96 Sparks** are returned.

:::warning[You need enough Sparks for the upfront deduction]
With a higher response length, that amount is deducted first when you send. If you have fewer Sparks than that, "Insufficient credits" appears and the message isn't sent. Lower **Response Length** to **Default**, or buy more Sparks.
:::

If a reply is cut off at the length limit, a "Max output limit reached" window appears. Select **Adjust** to choose a longer length.

## If a reply fails or is declined

| What happened | Sparks deducted |
| --- | --- |
| You got a reply normally | Calculated from the actual reply length |
| "The model declined to respond" | Only 20% of the base price. The rest is returned |
| An error occurred while the reply was being written | Everything deducted upfront is returned |
| "Reasoning used up the output limit" | Everything is returned. Your message stays in the message box, so send it again |

You can see deducted Sparks on the **Usage** tab in **Profile → My Spark → View Usage History**.

## If you get stuck

<details>
<summary>I don't see the ⚡ button</summary>

Without logging in, you can't choose a model and you chat with a fixed trial model (currently **MYMI Flash v1**). Log in and the ⚡ button appears.

</details>

<details>
<summary>It says "The currently selected model is not available right now"</summary>

The model you chose can't be used right now. Select **Choose model** and pick another model.

</details>

<details>
<summary>Replies are slow or keep failing</summary>

Check the dot in front of the model name in the model selection window. If it's orange (**Normal**) or red (**Busy**), switch to a model with a green (**Smooth**) dot.

</details>

<details>
<summary>It says "Insufficient credits" and the message won't send</summary>

If you raised the response length, that amount is deducted first when you send. Lower **Response Length** to **Default**, or buy more Sparks.

</details>

<details>
<summary>The model is different on another device</summary>

The model and response length are saved separately in each browser and app. Even on one device, the app and the browser keep their own, so choose them again where you're chatting now.

</details>

## Next steps

<CardGrid>
<Card to="/payment/payment-methods" icon="card" title="Buying Sparks">Buy Sparks on the website or in the app.</Card>
<Card to="/chatting/chat-room-settings" icon="sliders" title="Chat room settings">Change how the AI replies and how the chat looks.</Card>
</CardGrid>
