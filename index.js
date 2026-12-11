
const { Client, GatewayIntentBits } = require('discord.js');
const fs = require('fs');

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMembers
    ]
});

const TOKEN = 'MTU4MDk5NDE0MzIwNTcyNDIyMA.GgeTVy.nedN0aOYakBxQob4Tp2J42tWNW3TbalAf3G0Fs';
const YOUTUBE_LINK = 'https://www.youtube.com/channel/UC5ae_Cp_rZ0FT7yPbHVxCDQ';

// Save members who have already received the DM
const file = './members.json';

let members = fs.existsSync(file)
    ? JSON.parse(fs.readFileSync(file, 'utf8'))
    : [];

client.once('ready', () => {
    console.log(`Bot online: ${client.user.tag}`);
});

client.on('guildMemberAdd', async (member) => {
    if (members.includes(member.id)) return;

    const message = `Hey ${member.user.username}! 👋

Welcome to the Ahjin clan! ❤️

We're happy to have you here.

Please support our clan creator by subscribing to Xplorer Playz on YouTube!

🔥 Subscribe here:
${YOUTUBE_LINK}

Don't forget to turn on notifications!

Enjoy your stay!`;

    try {
        await member.send(message);

        members.push(member.id);
        fs.writeFileSync(file, JSON.stringify(members, null, 2));

        console.log(`Welcome DM sent to ${member.user.tag}`);
    } catch (error) {
        console.log(`Couldn't DM ${member.user.tag}`);
    }
});

client.login(TOKEN);
