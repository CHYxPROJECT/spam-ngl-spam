const axios = require("axios");
const chalk = require("chalk");
const readline = require("readline");
const crypto = require("crypto");
const fs = require("fs");

let alreadyRun = false;

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const question = (q) =>
  new Promise((res) => rl.question(q, (ans) => res(ans.trim())));

const sadQuotes = [
  `"I just want you to know...\nmy message may be anonymous,\nbut my love is real."`,
  `"You may not know who I am,\nbut I always know about you."`,
  `"I write without a name...\nbut my hope is clearly written for you."`,
  `"This message comes silently...\nbut my feelings cannot be hidden."`,
  `"Let this message remain a secret...\nbut I hope you can feel it."`,
  `"Every message sent...\nthere is my hope behind every letter."`,
  `"I choose to stay silent,\nbut my silence is not without feeling."`,
  `"If you feel this is for you,\nyes, it really is."`,
  `"Don't try to find out who I am,\njust feel the content of my message."`,
  `"If you are happy, I am relieved...\nthough not because of me."`
];

const darkQuotes = [
  `"It's okay, I won't bother you anymore...\nI'm just your shadow."`,
  `"Don't be afraid to lose me,\nyou never really had me."`,
  `"I used to care, but you thought it was funny.\nNow I don't care, and you're confused."`,
  `"They say I've changed,\nI just realized who is worth fighting for."`,
  `"I laugh, not because I'm happy,\nbut because I just don't care anymore."`,
  `"You said you needed me, but disappeared without a word.\nYou said you loved me, but just for temporary comfort."`,
  `"Not everyone who is silent is weak,\nsometimes silence prevents more disappointment."`,
  `"You didn't lose me,\nyou lost the version of me who really loved you."`
];

async function showInitial() {
  console.log(chalk.magentaBright(`
╔══════════════════════════════════╗
║       TOOLS SPAM NGL SPM V1      ║
╚══════════════════════════════════╝
  Powered by Nana | SPM V1.3 
  Dev     : Nana
  Contact : 15878727775

  Note:
  Choose your favorite quote category first.
  Then proceed to fill in the spam data.

  - Option 1: Sad Quotes
  - Option 2: Dark Quotes
    Example: type '1'
────────────────────────────────────
`));

  const category = await question(chalk.cyanBright("Enter your choice (1/2): "));
  let quotes = sadQuotes;
  if (category === "2") quotes = darkQuotes;

  const randomQuote = quotes[Math.floor(Math.random() * quotes.length)];

  console.log(chalk.whiteBright(`\nYour chosen quote:\n${randomQuote}\n`));
  await new Promise(r => setTimeout(r, 5000));

  console.log(chalk.yellowBright("Please continue by filling in the data for the spam feature...\n"));
}

async function spamNGL(username, message, total, delay) {
  if (alreadyRun) {
    console.log(chalk.red("\n[!] This tool can only be used once!"));
    return;
  }
  alreadyRun = true;

  const url = "https://ngl.link/api/submit";
  let count = 0;
  const start = Date.now();

  while (count < total) {
    const time = new Date().toLocaleTimeString("en-US", { hour12: false });
    const deviceId = crypto.randomBytes(21).toString("hex");

    const headers = {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Gecko/20100101 Firefox/109.0",
      Accept: "*/*",
      "Content-Type": "application/x-www-form-urlencoded; charset=UTF-8",
      "X-Requested-With": "XMLHttpRequest",
      Origin: "https://ngl.link",
      Referer: `https://ngl.link/${username}`,
    };

    const body = new URLSearchParams({
      username,
      question: message,
      deviceId,
      gameSlug: "",
      referrer: "",
    });

    try {
      const res = await axios.post(url, body.toString(), { headers });

      if (res.status === 200) {
        count++;
        console.log(chalk.green(`[${time}] [SPAM] Sent (${count}/${total})`));
        fs.appendFileSync("result_log.txt", `[${time}] ${username}: ${message}\n`);
      } else {
        console.log(chalk.red(`[${time}] [ERR] Ratelimit, retrying...`));
        await new Promise((r) => setTimeout(r, 25000));
      }
    } catch (err) {
      console.log(chalk.red(`[${time}] [ERR] ${err.message}`));
      await new Promise((r) => setTimeout(r, 5000));
    }

    await new Promise((r) => setTimeout(r, delay));
  }

  const totalTime = ((Date.now() - start) / 1000).toFixed(2);
  console.log(chalk.cyanBright(`\n[✓] Spam completed in ${totalTime} seconds! All messages sent successfully.`));
}

(async () => {
  await showInitial();

  console.log(chalk.cyanBright("====== SPAM RUNNING ======\n"));

  let username = await question(chalk.yellow("Enter your NGL username (with @): "));
  username = username.replace("@", "");
  if (!username) {
    console.log(chalk.red("[!] Username cannot be empty!"));
    process.exit();
  }

  const message = await question(chalk.yellow("Enter anonymous message: "));
  if (!message) {
    console.log(chalk.red("[!] Message cannot be empty!"));
    process.exit();
  }

  const mode = await question(chalk.yellow(
    "\nSelect spam mode:\n" +
    "  1. 50 Messages (Delay 300ms)\n" +
    "  2. 100 Messages (Delay 200ms)\n" +
    "  3. 150 Messages (Delay 150ms)\n" +
    "Enter your choice (1/2/3): "
  ));

  let total = 50;
  let delay = 300;

  if (mode === "2") {
    total = 100;
    delay = 200;
  } else if (mode === "3") {
    total = 150;
    delay = 150;
  } else if (mode !== "1") {
    console.log(chalk.red("[!] Invalid choice!"));
    process.exit();
  }

  rl.close();
  await spamNGL(username, message, total, delay);
})();
