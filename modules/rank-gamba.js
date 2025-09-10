const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

const GAMBA_RANKS = [
    { name: "Bronze 1", amount: 5000, bonus: 7.50 },
    { name: "Bronze 2", amount: 10000, bonus: 8.00 },
    { name: "Bronze 3", amount: 15000, bonus: 10.00 },
    { name: "Silver 1", amount: 20000, bonus: 12.00 },
    { name: "Silver 2", amount: 35000, bonus: 20.00 },
    { name: "Silver 3", amount: 50000, bonus: 25.00 },
    { name: "Gold 1", amount: 75000, bonus: 45.00 },
    { name: "Gold 2", amount: 100000, bonus: 50.00 },
    { name: "Gold 3", amount: 150000, bonus: 60.00 },
    { name: "Platinum 1", amount: 200000, bonus: 80.00 },
    { name: "Platinum 2", amount: 300000, bonus: 120.00 },
    { name: "Platinum 3", amount: 500000, bonus: 250.00 },
    { name: "Diamond 1", amount: 1000000, bonus: 800.00 },
    { name: "Diamond 2", amount: 2500000, bonus: 1600.00 },
    { name: "Diamond 3", amount: 5000000, bonus: 3200.00 },
    { name: "Master 1", amount: 10000000, bonus: 6500.00 },
    { name: "Master 2", amount: 25000000, bonus: 13000.00 },
    { name: "Master 3", amount: 50000000, bonus: 26000.00 },
    { name: "Immortal 1", amount: 100000000, bonus: 60000.00 },
    { name: "Immortal 2", amount: 250000000, bonus: 150000.00 },
    { name: "Immortal 3", amount: 500000000, bonus: 220000.00 }
];

module.exports = {
    data: new SlashCommandBuilder()
        .setName("gamba-rank")
        .setDescription("Affiche votre progression de rang Gamba personnalisée")
        .addStringOption(option =>
            option
                .setName("current_rank")
                .setDescription("Votre rang actuel")
                .setRequired(true)
                .addChoices(
                    ...GAMBA_RANKS.map(r => ({ name: r.name, value: r.name }))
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

        const currentIndex = GAMBA_RANKS.findIndex(r => r.name === currentRankName);
        if (currentIndex === -1) {
            return interaction.reply({ content: "Rang invalide.", ephemeral: true });
        }

        const currentRank = GAMBA_RANKS[currentIndex];
        const nextRank = GAMBA_RANKS[currentIndex + 1] || { name: "Immortal+", amount: Infinity, bonus: 0 };


        const currentXP = nextRank.amount * (progress / 100);


        const remainingXP = nextRank.amount === Infinity ? 0 : nextRank.amount - currentXP;

        const embed = new EmbedBuilder()
            .setTitle(`🎰 Statistiques de rang Gamba pour ${interaction.user.username}`)
            .setDescription("Voici ta progression personnalisée")
            .setColor(0xffd700)
            .setThumbnail(interaction.user.displayAvatarURL())
            .addFields(
                { name: "🎖 Rang actuel", value: `**${currentRank.name}**`, inline: true },
                { name: "⏭ Prochain rang", value: `**${nextRank.name}**`, inline: true },
                { name: "📊 Progression", value: `**${progress.toFixed(2)}%**`, inline: true },
                { name: "💰 Bonus actuel", value: `**$${currentRank.bonus.toLocaleString()}**`, inline: true },
                { name: "🎁 Bonus prochain rang", value: `**$${nextRank.bonus.toLocaleString()}**`, inline: true },
                { name: "🚀 Il te reste", value: `**${remainingXP.toLocaleString()} XP** pour atteindre le rang ${nextRank.name}`, inline: false }
            )
            .setFooter({ text: "Bot créé par Kafie" });

        await interaction.reply({ embeds: [embed] });
    }
};
