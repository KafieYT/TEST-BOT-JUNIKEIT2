// modules/mines.js
const { SlashCommandBuilder, EmbedBuilder, ButtonBuilder, ActionRowBuilder } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("mines")
        .setDescription("Calcule les multiplicateurs et probabilités du jeu des Mines sur Gamba.")
        .addIntegerOption(option =>
            option.setName("mines")
                .setDescription("Nombre de mines sur la grille (1 à 24)")
                .setMinValue(1)
                .setMaxValue(24)
                .setRequired(true))
        .addIntegerOption(option =>
            option.setName("diamants")
                .setDescription("Nombre de diamants déjà découverts (0 à 24)")
                .setMinValue(0)
                .setMaxValue(24)
                .setRequired(true))
        .addNumberOption(option =>
            option.setName("mise")
                .setDescription("Montant parié (facultatif)")
                .setMinValue(0.01)
                .setRequired(false)),
    async execute(interaction) {
        const mines = interaction.options.getInteger("mines");
        const diamonds = interaction.options.getInteger("diamants");
        const betAmount = interaction.options.getNumber("mise") || null;

        const totalSlots = 25;
        if (mines + diamonds > totalSlots) {
            return interaction.reply({ content: "Le total mines + diamants ne peut pas dépasser 25.", ephemeral: true });
        }

        // Calcul de la probabilité de coup sûr
        let chance = 1;
        const safeSlots = totalSlots - mines;
        for (let i = 0; i < diamonds; i++) {
            chance *= (safeSlots - i) / (totalSlots - i);
        }

        // Multiplicateur réel de Stake
        const multiplier = 1 / chance;

        // Gain potentiel
        const potentialWin = betAmount ? betAmount * multiplier : null;

        // Création de l'embed
        const embed = new EmbedBuilder()
            .setTitle("🎯 Calculateur Mines GAMBA")
            .setColor(0xDD2F45)
            .addFields(
                { name: "💣 Mines", value: `${mines}`, inline: true },
                { name: "💎 Diamants", value: `${diamonds}`, inline: true },
                { name: "📊 Multiplicateur", value: `${multiplier.toFixed(2)}x`, inline: false },
                { name: "🎯 Probabilité de coup sûr", value: `${(chance * 100).toFixed(2)}%`, inline: false },
            );

        if (betAmount) {
            embed.addFields(
                { name: "💰 Montant parié", value: `$${betAmount.toFixed(2)}`, inline: true },
                { name: "💸 Gain potentiel", value: `$${potentialWin.toFixed(2)}`, inline: true }
            );
        }

        // Bouton pour jouer aux Mines sur Stake
        const row = new ActionRowBuilder().addComponents(
            new ButtonBuilder()
                .setLabel("Jouer aux Mines")
                .setStyle(5) // LINK
                .setURL("https://stake.bet/fr/casino/games/mines?c=Junikeit&offer=Junikeit")
        );

        await interaction.reply({ embeds: [embed], components: [row] });
    }
};
