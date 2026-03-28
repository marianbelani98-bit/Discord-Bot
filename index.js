
Marian Belani <marianbelani98@gmail.com>
06:20 (0 minutes ago)
to me

require('dotenv').config();

const {
Client,
GatewayIntentBits,
Collection,
EmbedBuilder
} = require('discord.js');

const fs = require('fs');
const path = require('path');

const client = new Client({
intents: [GatewayIntentBits.Guilds]
});

// Command handler
client.commands = new Collection();

const commandsPath = path.join(__dirname, 'commands');
const commandFiles = fs.readdirSync(commandsPath).filter(file => file.endsWith('.js'));

for (const file of commandFiles) {
const filePath = path.join(commandsPath, file);
const command = require(filePath);

if (command.data && command.execute) {
client.commands.set(command.data.name, command);
}
}

// Ready event
client.once('clientReady', () => {
console.log(`Logged in as ${client.user.tag}`);
});

// Interaction handler
client.on('interactionCreate', async interaction => {
if (!interaction.isChatInputCommand()) return;

const command = client.commands.get(interaction.commandName);
if (!command) return;

try {
await command.execute(interaction);
} catch (error) {
console.error(error);

if (interaction.replied || interaction.deferred) {
await interaction.followUp({
content: 'There was an error executing this command.',
ephemeral: true
});
} else {
await interaction.reply({
content: 'There was an error executing this command.',
ephemeral: true
});
}
}
});

// Example announce handler (only needed if you kept logic here instead of a command file)
client.on('interactionCreate', async interaction => {
if (!interaction.isChatInputCommand()) return;

if (interaction.commandName === 'announce') {
const message = interaction.options.getString('message');

const embed = new EmbedBuilder()
.setTitle('📢 Announcement')
.setDescription(message)
.setColor(0x2b2d31)
.setTimestamp();

await interaction.reply({ embeds: [embed] });
}
});

// Login
client.login(process.env.DISCORD_TOKEN);
