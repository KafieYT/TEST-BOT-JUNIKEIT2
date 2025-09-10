const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");
const RANKS = [
    { name: 'Bronze', amount: 10000 },
    { name: 'Silver', amount: 25000 },
    { name: 'Gold', amount: 50000 },
    { name: 'Platinum I', amount: 100000 },
    { name: 'Platinum II', amount: 250000 },
    { name: 'Platinum III', amount: 500000 },
    { name: 'Platinum IV', amount: 1000000 },
    { name: 'Platinum V', amount: 2500000 },
    { name: 'Platinum VI', amount: 5000000 },
    { name: 'Diamond', amount: 10000000 }
];

module.exports = {
    data: new SlashCommandBuilder()
        .setName("rank")
        .setDescription("Affiche votre progression de rang Stake personnalisée")
        .addStringOption(option =>
            option
                .setName("current_rank")
                .setDescription("Votre rang actuel")
                .setRequired(true)
                .addChoices(
                    ...RANKS.map(r => ({ name: r.name, value: r.name }))
                )
        )
        .addNumberOption(option =>
            option
                .setName("progress")
                .setDescription("Pourcentage de progression actuel (0-100)")
                .setRequired(true)
        ),
    async execute(interaction) {
        const currentRankName = interaction.options.getString("current_rank");
        const progress = interaction.options.getNumber("progress");

        const currentIndex = RANKS.findIndex(r => r.name === currentRankName);
        if (currentIndex === -1) {
            return interaction.reply({ content: "Rang invalide.", ephemeral: true });
        }

        const currentRank = RANKS[currentIndex];
        const nextRank = RANKS[currentIndex + 1] || { name: "Diamond+", amount: Infinity };

        const wageredAmount = nextRank.amount * (progress / 100);

        const remaining = nextRank.amount === Infinity ? 0 : nextRank.amount - wageredAmount;

        const embed = new EmbedBuilder()
            .setTitle(`Statistiques de rang Stake pour ${interaction.user.username}`)
            .setDescription("Voici votre progression personnalisée. |")
            .setColor(0x00b0f4)
            .setThumbnail(interaction.user.displayAvatarURL())
   .addFields(
        { name: "Rang actuel", value: `**${currentRank.name}**`, inline: true },
        { name: "Prochain rang", value: `**${nextRank.name}**`, inline: true },
        { name: "Progression actuelle", value: `**${progress.toFixed(2)}%**`, inline: true },
        { name: "Il te reste", value: `**${remaining.toLocaleString()}$** à parier pour atteindre le rang ${nextRank.name}`, inline: false }
    )
    .setFooter({ text: "Bot créé par Kafie" });

        await interaction.reply({ embeds: [embed] });
    }
};
