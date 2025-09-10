const {
    SlashCommandBuilder,
    PermissionFlagsBits,
    EmbedBuilder,
    ActionRowBuilder,
    ButtonBuilder,
    ButtonStyle,
} = require("discord.js");
const fs = require("fs");
const path = require("path");

const bonusFile = path.join(__dirname, "..", "bonus.json");

// Charger les bonus depuis un fichier JSON
function loadBonus() {
    if (!fs.existsSync(bonusFile)) return {};
    return JSON.parse(fs.readFileSync(bonusFile, "utf8"));
}

// Sauvegarder les bonus
function saveBonus(data) {
    fs.writeFileSync(bonusFile, JSON.stringify(data, null, 2));
}

module.exports = {
    data: new SlashCommandBuilder()
        .setName("bonus")
        .setDescription("Gestion des bonus")
        // CREATE
        .addSubcommand(sub =>
            sub.setName("create")
                .setDescription("Créer un bonus depuis un message existant")
                .addStringOption(opt =>
                    opt.setName("name")
                        .setDescription("Nom du bonus")
                        .setRequired(true))
                .addStringOption(opt =>
                    opt.setName("message_link")
                        .setDescription("Lien du message contenant l'embed")
                        .setRequired(true))
                .addStringOption(opt =>
                    opt.setName("button_link")
                        .setDescription("Lien du bouton")
                        .setRequired(true))
        )
        // DELETE
        .addSubcommand(sub =>
            sub.setName("delete")
                .setDescription("Supprimer un bonus")
                .addStringOption(opt =>
                    opt.setName("name")
                        .setDescription("Nom du bonus")
                        .setRequired(true))
        )
        // LIST
        .addSubcommand(sub =>
            sub.setName("list")
                .setDescription("Lister tous les bonus disponibles")
        )
        // SHOW
        .addSubcommand(sub =>
            sub.setName("show")
                .setDescription("Afficher un bonus")
                .addStringOption(opt =>
                    opt.setName("name")
                        .setDescription("Nom du bonus")
                        .setRequired(true))
        ),

    async execute(interaction) {
        const sub = interaction.options.getSubcommand();
        const guildId = interaction.guild.id;

        let bonuses = loadBonus();
        if (!bonuses[guildId]) bonuses[guildId] = {}; // ✅ Initialise la section du serveur si vide

        // /bonus create
        if (sub === "create") {
            if (!interaction.member.permissions.has(PermissionFlagsBits.Administrator)) {
                return interaction.reply({ content: "❌ Seuls les administrateurs peuvent utiliser cette commande.", ephemeral: true });
            }

            const name = interaction.options.getString("name");
            const messageLink = interaction.options.getString("message_link");
            const buttonLink = interaction.options.getString("button_link");

            const regex = /https:\/\/discord\.com\/channels\/(\d+)\/(\d+)\/(\d+)/;
            const match = messageLink.match(regex);
            if (!match) return interaction.reply({ content: "❌ Lien invalide.", ephemeral: true });

            const [, , channelId, messageId] = match;

            try {
                const channel = await interaction.client.channels.fetch(channelId);
                const message = await channel.messages.fetch(messageId);

                if (!message.embeds.length) {
                    return interaction.reply({ content: "❌ Ce message ne contient pas d'embed.", ephemeral: true });
                }

                const embed = EmbedBuilder.from(message.embeds[0]);

                // ✅ Stockage par serveur
                bonuses[guildId][name] = {
                    embed: embed.toJSON(),
                    button: buttonLink
                };
                saveBonus(bonuses);

                const row = new ActionRowBuilder().addComponents(
                    new ButtonBuilder()
                        .setLabel("🎁 Profiter du bonus")
                        .setStyle(ButtonStyle.Link)
                        .setURL(buttonLink)
                );

                await interaction.reply({
                    content: `✅ Bonus **${name}** créé avec succès !`,
                    embeds: [embed],
                    components: [row],
                    ephemeral: true
                });

            } catch (err) {
                console.error(err);
                return interaction.reply({ content: "❌ Erreur lors de la création du bonus.", ephemeral: true });
            }
        }

        // /bonus delete
        if (sub === "delete") {
            if (!interaction.member.permissions.has(PermissionFlagsBits.Administrator)) {
                return interaction.reply({ content: "❌ Seuls les administrateurs peuvent utiliser cette commande.", ephemeral: true });
            }

            const name = interaction.options.getString("name");
            if (!bonuses[guildId][name]) {
                return interaction.reply({ content: "❌ Ce bonus n'existe pas.", ephemeral: true });
            }

            delete bonuses[guildId][name];
            saveBonus(bonuses);

            await interaction.reply({ content: `✅ Bonus **${name}** supprimé.`, ephemeral: true });
        }

        // /bonus list
        if (sub === "list") {
            const names = Object.keys(bonuses[guildId]);
            if (names.length === 0) {
                return interaction.reply({ content: "📭 Aucun bonus enregistré sur ce serveur.", ephemeral: true });
            }
            await interaction.reply({
                content: "🎁 Bonus disponibles sur ce serveur :\n" + names.map(n => `• ${n}`).join("\n"),
                ephemeral: true
            });
        }

        // /bonus show
        if (sub === "show") {
            const name = interaction.options.getString("name");
            const bonus = bonuses[guildId][name];
            if (!bonus) {
                return interaction.reply({ content: "❌ Ce bonus n'existe pas sur ce serveur.", ephemeral: true });
            }

            const embed = EmbedBuilder.from(bonus.embed);
            const row = new ActionRowBuilder().addComponents(
                new ButtonBuilder()
                    .setLabel("🎁 Profiter du bonus")
                    .setStyle(ButtonStyle.Link)
                    .setURL(bonus.button)
            );

            await interaction.reply({ embeds: [embed], components: [row], ephemeral: true });
        }
    }
};
