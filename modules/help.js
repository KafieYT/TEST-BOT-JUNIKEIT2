// modules/help.js
const { SlashCommandBuilder, EmbedBuilder } = require("discord.js");

module.exports = {
    data: new SlashCommandBuilder()
        .setName("help")
        .setDescription("Affiche la liste des commandes disponibles du bot"),

    async execute(interaction) {
        const embed = new EmbedBuilder()
            .setTitle("📖 Menu d'aide du bot")
            .setDescription("Voici toutes les commandes disponibles, organisées par catégorie :")
            .setColor("#2f3136")
            .addFields(
                {
                    name: "🎁 Bonus",
                    value:
                        "`/bonus create` → Créer un bonus (admin)\n" +
                        "`/bonus delete` → Supprimer un bonus (admin)\n" +
                        "`/bonus list` → Lister les bonus\n" +
                        "`/bonus show` → Afficher un bonus spécifique",
                    inline: false
                },
                {
                    name: "🎉 Giveaways",
                    value:
                        "`/giveaway help` → Affiche l’aide spécifique aux giveaways\n" +
                        "`/giveaway create` → Créer un giveaway (admin)\n" +
                        "`/giveaway edit` → Modifier un giveaway (admin)\n" +
                        "`/giveaway delete` → Supprimer un giveaway (admin)\n" +
                        "`/giveaway list` → Lister tous les giveaways (admin)\n" +
                        "`/giveaway reroll` → Relancer un tirage (admin)\n" +
                        "`/giveaway reset` → Réinitialiser les données (admin)",
                    inline: false
                },
                {
                    name: "💣 Stake – Mines",
                    value:
                        "`/mines` → Calculer multiplicateurs, probabilités et gains potentiels\n" +
                        "Exemple : `/mines mines:3 diamants:2 mise:10`",
                    inline: false
                },
                {
                    name: "🏆 Stake – Rank",
                    value:
                        "`/rank` → Affiche votre progression de rang Stake personnalisée\n" +
                        "Exemple : `/rank current_rank:Silver progress:45`",
                    inline: false
                },
                {
                    name: "🎰 Gamba – Rank",
                    value:
                        "`/gamba-rank` → Affiche votre progression de rang Gamba personnalisée\n" +
                        "Exemple : `/gamba-rank current_rank:'Gold 2' progress:65`",
                    inline: false
                }
            )
            .setFooter({ text: "🤖 Utilisez /help à tout moment pour voir toutes les commandes !" });

        await interaction.reply({ embeds: [embed], ephemeral: true });
    }
};
