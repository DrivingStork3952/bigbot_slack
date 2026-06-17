require("dotenv").config();

const { App } = require("@slack/bolt");
const axios = require("axios");


const app = new App({
  token: process.env.SLACK_BOT_TOKEN,
  appToken: process.env.SLACK_APP_TOKEN,
  socketMode: true
});

app.command("/bigbot-ping", async ({ command, ack, respond }) => {
  const start = Date.now();
  await ack();
  const latency = Date.now() - start;
  await respond({ text: `Pong!\nLatency: ${latency}ms` });
});

app.command("/bigbot-bored", async ({ command, ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://bored-api.appbrewery.com/random");
    if (response.data.participants == 1){
        await respond({ text: `Heres something you can do:\n${response.data.activity}(You can do it by yourself)` });
    } else{
        await respond({ text: `Heres something you can do:\n${response.data.activity} with ${response.data.participants} people` });
    }
  } catch (err) {
    await respond({ text: "Failed to fetch a thing to do ur gonna have to stay bored sorry :(." });
  }
});

app.command("/bigbot-catfact", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://catfact.ninja/fact");
    await respond({ text: `Cat Fact:\n${response.data.fact}` });
  } catch (err) {
    await respond({ text: "Failed to fetch a cat fact." });
  }
});

app.command("/bigbot-weather", async ({ ack, respond, command }) => {
  await ack();
  const city = command.text.trim() || "London";
  try {
    const response = await axios.get(`https://wttr.in/${city}?format=%t`);
    await respond({ text: `It's ${response.data} outside. Go touch some grass(unless its raining).` });
  } catch (err) {
    await respond({ text: "Failed to fetch weather." });
  }
});

app.command("/bigbot-dontrunwhateveryoudo", async ({ ack, respond }) => {
  await ack();
  await respond({ text: "You're here?! \n Before you go I wanted to show you something \n I wanted to show you my life story through all the ups and downs in the form of this documented video. It would mean the world if you just watched it. \n https://www.youtube.com/watch?v=dQw4w9WgXcQ" });
});

app.command("/bigbot-advice", async ({ ack, respond }) => {
  await ack();
  try {
    const response = await axios.get(`https://api.adviceslip.com/advice`);
    await respond({ text: `*_"${response.data.slip.advice}"_*\n                 -Some Random Guy on the Internet` });
  } catch (err) {
    await respond({ text: "Failed to fetch advice." });
  }
});

app.command("/bigbot-help", async ({ ack, respond }) => {
  await ack();
  await respond({
    text:
`:robot_face: Here are all the commands that Bigbot offers and what each of them does. Some are useful, some are funny, and some are dangerous (pst it's the 5th one). :eyes:

:bar_chart: /bigbot-ping - Just a pure latency test, you're probably not using it
:cat: /bigbot-catfact - Gives a random catfact
:joy: /bigbot-joke - A funny joke that'll brighten your day
:game_die: /bigbot-bored - It'll give you something to do(that doesn't rot your brain)
:rotating_light: /bigbot-dontrunwhateveryoudo - :rotating_light: *_DON'T DO IT_* :rotating_light:
:partly_sunny: /bigbot-weather [City] - An insight into what it's like outside. You have to provide a city.
:bulb: /bigbot-advice - A piece of crucial advice that you could benefit from`
  });
});

app.command("/bigbot-joke", async ({ ack, respond }) => {
  await ack();

  try {
    const response = await axios.get("https://official-joke-api.appspot.com/random_joke");
    await respond({
      text:
`${response.data.setup}

${response.data.punchline}`
    });
  } catch (err) {
    await respond({ text: "Failed to fetch a joke." });
  }
});

(async () => {
  await app.start();
  console.log("bot is running!");
})();
