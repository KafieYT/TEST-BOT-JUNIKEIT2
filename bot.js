const { Client, GatewayIntentBits, Collection } = require("discord.js");
require("dotenv").config();
const Giveaway = require("./modules/giveaway.js");
const minesCommand = require("./modules/mines.js");
const rankCommand = require("./modules/rank.js");
const bonusCommand = require("./modules/bonus.js");
const helpCommand = require("./modules/help.js"); 
const rankGambaCommand = require("./modules/rank-gamba.js");

const client = new Client({
    intents: [
        GatewayIntentBits.Guilds,
        GatewayIntentBits.GuildMessages,
        GatewayIntentBits.MessageContent,
    ]
});

client.commands = new Collection();

// 📌 Ajout des commandes classiques
const commands = [
    rankCommand,
    minesCommand,
    bonusCommand,
    helpCommand, 
    rankGambaCommand,
];

commands.forEach(cmd => {
    client.commands.set(cmd.data.name, cmd);
});

// 📌 Giveaway est une classe spéciale → on l’instancie
const giveaway = new Giveaway(client);

client.once("ready", async () => {
    console.log(`${client.user.tag} est en ligne !`);

    const { REST } = require("@discordjs/rest");
    const { Routes } = require("discord.js");

    const rest = new REST({ version: "10" }).setToken(process.env.DISCORD_TOKEN);

    try {
        console.log("Début de l'enregistrement des slash commands...");

        // Récupère toutes les commandes
        const commandsToRegister = Array.from(client.commands.values()).map(cmd =>
            cmd.data ? cmd.data.toJSON() : cmd.toJSON()
        );

        // 🔥 Ajout explicite de la commande giveaway
        if (giveaway.data) {
            commandsToRegister.push(giveaway.data.toJSON());
        }

        // 📌 Récupère toutes les guildes de l’ENV
        const guildIds = process.env.DISCORD_GUILD_IDS.split(",");

        // 📌 Enregistre les commandes pour CHAQUE guilde
        for (const guildId of guildIds) {
            await rest.put(
                Routes.applicationGuildCommands(process.env.DISCORD_CLIENT_ID, guildId.trim()),
                { body: commandsToRegister }
            );
            console.log(`✅ Commandes enregistrées pour la guilde ${guildId}`);
        }

        console.log("🎉 Toutes les commandes ont été enregistrées !");
    } catch (error) {
        console.error("Erreur lors de l'enregistrement des commandes :", error);
    }
});

client.on("interactionCreate", async (interaction) => {
    if (interaction.isCommand()) {
        if (interaction.commandName === "giveaway") {
            return giveaway.execute(interaction);
        }

        const command = client.commands.get(interaction.commandName);
        if (!command) return;

        try {
            await command.execute(interaction);
        } catch (error) {
            console.error(error);
            await interaction.reply({
                content: "Erreur lors de l'exécution de la commande.",
                ephemeral: true,
            });
        }
    } else if (interaction.isButton()) {
        giveaway.handleInteraction(interaction);
    }
});

client.login(process.env.DISCORD_TOKEN);
