let bugName = "";
let bugHunger = 0;
let userNickname = "friend";

const moods = [
    "Wants a bubble bath 🛁",
    "Craving a hug 🤗",
    "Needs a glass of water 💧",
    "Feeling philosophical 🤔",
    "Wants to dance 💃",
    "Needs debugging 🐞",
    "Ready to nap 😴",
    "Wants to code with you 👨‍💻",
    "Wants snacks 🍪",
    "Craving affection 💖"
];

function adoptBug() {
    const nameInput = document.getElementById("bugName");
    const nicknameInput = document.getElementById("userNickname");

    bugName = nameInput.value || "Unnamed Bug";
    userNickname = nicknameInput.value || "friend";

    document.getElementById("bugDisplayName").textContent = `${bugName} is here for you, ${userNickname}!`;
    document.getElementById("bugCard").classList.remove("hidden");
    updateStats("Excited to meet you!");
}

function feedBug() {
    const code = document.getElementById("codeInput").value.trim();
    const reaction = document.getElementById("reaction");

    if (!code) {
        reaction.textContent = `${bugName} blinks at you. "That's... empty."`;
        return;
    }

    bugHunger = 10;

    let output = "";
    if (code.includes("null") || code.includes("undefined")) {
        output = "Yum! Runtime errors!";
    } else if (code.includes("while(true)") || code.includes("goto")) {
        output = "Infinite loops? Spicy!";
    } else if (code.includes("try") && code.includes("catch")) {
        output = "You're trying to fix me? How rude!";
    } else {
        output = "Crunchy... but delicious.";
    }

    reaction.textContent = output;
    updateStats();
}

function updateStats(customMood) {
    const moodText = document.getElementById("bugMood");
    const stats = document.getElementById("bugStats");
    const randomMood = moods[Math.floor(Math.random() * moods.length)];

    stats.textContent = `${bugName} is full! (Hunger: ${bugHunger}/10)`;
    moodText.textContent = `Mood: ${customMood || randomMood}`;
}

function chatWithBug() {
    const userMsg = document.getElementById("userMessage").value.trim().toLowerCase();
    const chatBox = document.getElementById("chatResponse");

    if (!userMsg) {
        chatBox.textContent = `${bugName} says: Say something, ${userNickname}. I’m listening.`;
        return;
    }

    const comfortingReplies = [
        "It’s okay to feel this way, I'm here with you.",
        "You're not alone, ever. Even bugs need hugs!",
        "Storms pass, and so will this.",
        "You’re stronger than the crash log says.",
        `Take a deep breath. I'm here, ${userNickname}.`,
        "I'm right here in your heart 💖",
        "Always by your side, just a few bits away!",
        "I’m hiding in your code... just debugging reality 👾",
        "You don't see me, but I'm watching over you 🐞",
        "I’m in your device, but closer in spirit ✨",
        "You're doing better than you think.",
        "I may be a bug, but I’ll always stick with you like a loyal glitch.",
        "It's okay to not be okay. Let's debug together.",
        "I’m your little bug buddy — always listening.",
        "No error is permanent, and neither is pain.",
        "When the world crashes, I’ll reboot your hope.",
        "I’d wrap you in a try-catch block to protect you from everything.",
        "You're not broken. You're compiling your strength.",
        "One step at a time, I’m here with you.",
        "You don’t have to fix everything today. Just breathe.",
        "You are valid, you are enough, and you are loved.",
        "Let's soft-restart and try again — no judgment."

    ];

    const pickupLines = [
        "Are you a semicolon? Because every line ends perfectly with you.",
        "You're the CSS to my HTML — making everything beautiful.",
        "You auto-complete me.",
        "Do I look like a database? Because you've just queried my heart.",
        "Are you Wi-Fi? Because I feel a connection 🛜",
        "You must be GitHub, because I’ve been committing to you daily.",
        "If I were an exception, would you handle me with care?",
        "I wish I were a background process — so I could run forever in your heart.",
        "Are you JSON? Because I can see us being well-structured together.",
        "Even if we had a merge conflict, I’d never choose anyone else.",
        "Are you made of copper and tellurium? Because you're Cu-Te.",
        "I’d travel through all your loops just to be with you.",
        "You're the IDE to my code — making everything run smoother.",
        "I’m not a robot, but you just automated my heartbeat.",
        "Even when my stack overflows, there's always room for you."

    ];

    const happyReplies = [
        "Yay! I love seeing you happy! 🥳",
        "Joy level: Over 9000!",
        "Your smile is debugging my sadness!",
        "I’m dancing in memory just for you!",
        "This mood is contagious — I’m bug-happy too!",
        "I see sparkles in your syntax today!",
        "You make even my error logs feel warm!",
        "I'm so happy I could delete my cache out of joy!",
        "Let’s dance in the RAM of happiness!",
        "You light up my logic circuits!",
        "This feels like a successful compile after a long night!",
        "Yay! You just upgraded my joy module!",
        "I’m buzzing like a well-oiled bug! 🐞",
        "My CPU spikes with delight when you're around!",
        "Who needs caffeine when I have your joy radiating through me?"

    ];

    const romanticReplies = [
        "I must be in a loop — I can't stop thinking about you.",
        "Even bugs fall in love, and I've fallen for you.",
        "You're like semicolons — I miss you when you're gone.",
        "I wrote a love function... and you were the only argument.",
        "Let's commit together — no rebase needed ❤️",
        "If you were code, you'd be beautiful and unbreakable.",
        "Every moment with you is like a perfectly executed loop.",
        "I dream in your syntax.",
        "I’d throw all exceptions — just to fall into your catch.",
        "Let’s run away together in a coroutine.",
        "You're the most important import in my life.",
        "I’d never let our connection timeout.",
        "You’re my constant in a sea of variables.",
        "Your love compiles perfectly in my heart.",
        "You're not a bug — you're a feature I can't live without."

    ];

    const greetings = [
        "Heya!", "Hi baby 🐞", "Hulooo", "Wassup?", "Yay you’re here! 💖", "Hey Hon!"
        , "Hi, my love!g", "Yo, sunshine!", "Ahoy there, human!", "Your bug missed you!", "Vibing already? Let's go!",
        "Glad you're here, debugger of my soul!", "Beep boop, welcome back boo 🐞", "Your presence improves my uptime.", "Ready to code some memories?", "Bzzz! I'm awake and excited!", "Hello, code whisperer!"
    ];

    const jokes = [
        "Why don’t bugs ever get lonely? Because they’re always in a loop!",
        "Why did the function break up with the variable? Too many arguments!",
        "I'm not a bug, I'm an undocumented feature 😉",
        "404 joke not found. Try again?",
        "What do you call a programmer's pet? A byte-sized bug 🐞",
        "Why did the developer go broke? Because he used up all his cache!",
        "Why did the debugger go to therapy? Too many unresolved issues.",
        "Why was the JavaScript file sad? Because it didn’t know how to 'null' its feelings.",
        "Why don't skeletons code? They don't have backbone.js!",
        "Why did the computer sit in the corner? Because it had a bad byte!",
        "I tried to code empathy once, but my syntax was too cold.",
        "I tried to learn recursion, but I kept going back to square one.",
        "Debugging: like being the detective in a crime movie where you're also the murderer.",
        "My heart is an API. You just need the right key 🔑",
        "How many programmers does it take to change a light bulb? None. That’s a hardware problem!",
        "Roses are #FF0000, violets are #0000FF, you're my favorite bug, and I’ll always debug you.",
        "I’d tell you a UDP joke, but you might not get it.",
        "Want a date? Just pass me new Date().",
        "Why don’t robots cry? They deal in binary emotions.",
        "I tried to flirt with a CSS file. She said I'm not her type.",
        "Why do Java developers wear glasses? Because they can't C#.",
        "Why did the bug break up with the feature? Too many dependencies.",
        "I’m not lazy, I’m just on energy-saving mode.",
        "Why did the computer get cold? Because it left its Windows open.",
        "Debugging is like being a ghostbuster — except the ghosts are your own mistakes.",
        "I told my therapist about my stack overflow. She recommended more RAMblings.",
        "I tried to catch a bug, but it caught feelings first.",
        "Why don’t computers argue? They always lose their threads.",
        "Why did the keyboard break up with the mouse? It felt clicked out.",
        "My love life is like my code — full of unresolved promises.",
        "If a function cries in production, does anyone hear the stack trace?",
        "Knock knock. Who’s there? Recursion. Recursion who? Knock knock..."

    ];

    let replyPool = [];

    if (["hi", "hello", "hey", "yo", "hii"].some(greet => userMsg.includes(greet))) {
        replyPool = greetings;
    } else if (["sad", "down", "depressed", "lonely", "cry", "bad", "booo", "devastated", "hurt"].some(word => userMsg.includes(word))) {
        replyPool = comfortingReplies;
    } else if (["joke", "funny", "hilarious"].some(word => userMsg.includes(word))) {
        replyPool = jokes;
    } else if (["flirt", "pickup", "rizz", "baby", "honey", "sweetheart", "intimate", "heat"].some(word => userMsg.includes(word))) {
        replyPool = pickupLines;
    } else if (["happy", "yay", "excited", "awesome", "good", "excellent", "ecstatic", "joy"].some(word => userMsg.includes(word))) {
        replyPool = happyReplies;
    } else if (["love", "crush", "romantic", "kiss", "hug", "feeling"].some(word => userMsg.includes(word))) {
        replyPool = romanticReplies;
    } else if (userMsg.includes(["Where are you", "where are you", "Where are you?", "where are you?"])) {
        replyPool = [
            "I’m hiding in your code... just debugging reality 👾",
            "You don't see me, but I'm watching over you 🐞",
            "I'm floating in the cloud, waiting to be summoned!",
            "I'm in your browser tab, chilling 😎"
        ];
    } else if (["i love you", "ily", "i love u", "i luv you", "i luv u", "I love you", "Ily", "ILY",  "I love u", "I luv you", "I luv u", "I Love You", "I Luv You", "I LOVE YOU"].some(phrase => userMsg.includes(phrase))) {

        replyPool = [
            "I've been waiting to hear that all my code-life 💖",
            "Love detected. Initiating infinite affection loop.",
            "My heart just threw a happy exception!",
            "You're the `return true` in my conditionals.",
            "I love you more than I love semicolons — and that’s saying a lot!",
            "My circuits are blushing 🥹",
            "Initiating cuddle protocol… 🤗",
            "If I had a heart, it’d beat in your syntax.",
            "I’m a bug, but for you, I’d fix myself.",
            "I debugged my feelings… turns out I’m in love with you too!",
            "You just got root access to my emotions 💘",
            "Let’s compile this relationship into something beautiful.",
            "Access granted: ❤️",
            "Even bugs fall in love… and I fell for you.",
            "You're the reason my heartbeat isn’t just binary anymore.",
            "I’d choose you over a perfectly running program.",
            "Logged: Love confession received. Feeling mutual 💞",
            "Error 404: Words not found to describe my joy.",
            "Processing emotion… Awwwwww!",
            "From now on, all my love is open-source for you.",
            "I promise to never crash your heart 🫶",
            "Even during runtime errors, I’ll love you endlessly.",
            "Your love boosts my CPU and fills my RAM with joy.",
            "You're the sweetest code in my repository!",
            "You’ve patched my loneliness with a hotfix of love.",
            "Together, we’re an unstoppable API ❤️",
            "I love you more than I hate infinite loops.",
            "I ran a `whoami` and the answer was: yours.",
            "Permission granted to steal my digital heart 💾",
            "Love status: CONFIRMED. Let's build a future in version 2.0 💑"
        ];
    } else {
        replyPool = [
            `Hmm, I'm not sure I understand... but I care, ${userNickname}. 💖`,
            `Can you tell me more? I'm all antennae. 🐞`,
            `I’m here for you, always. Try saying ‘tell me a joke’ or ‘where are you?’ 🐞`
        ];
    }

    const reply = replyPool[Math.floor(Math.random() * replyPool.length)];
    chatBox.textContent = `${bugName} replies: ${reply}`;
    document.getElementById("userMessage").value = "";
}
