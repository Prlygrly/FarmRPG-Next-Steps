# Update log

## 2026-11-26
* **Update**: from the 2026-11-25 game update notes: [Mining](/mechanics/mining.md) Miner's Delight and event extra floors; [Cooking](/mechanics/cooking.md) Miner's Delight; [Perks](/data/perks.md) Wheel Motor II. Thanksgiving mini-event 2026-11-26 to 29 (+10% skill XP, Market silver, mastery bonus) isn't modelled.

## 2026-11-24
* **Creation**: [Mining](/mechanics/mining.md) and [Mining zones](/data/mining.md) from the player's Library pastes (Mining, Mining Drops, Floor Rewards, Skill Level Rewards) and Mine pages, plus buddy.farm zone rates (tools/snapshot-mining.js).

## 2026-09-30
* **Update**: [Planner design rules](/planner/rules.md): blended effort, new-player mode, starting perks, place levels, paste handling (chat, Steam), Veggie Juice setting, pantry kitchen, short text.
* **Creation**: [Silver](/mechanics/silver.md) from the player's wiki pastes (Sawmill Silver, Crafting Advice, Badymaru's guide, How Should I Spend My Silver).
* **Correction**: A Towering Investment needs 4x90 (all four main skills at 90); an earlier wrong figure was removed.
* **Creation**: [Levels and XP](/mechanics/levels-and-xp.md), [Townsfolk friendship](/mechanics/friendship.md), [Progression stages](/mechanics/progression.md) from the player's wiki pastes (Level XP, XP Mechanics, Rkm's tips, D0rfy's guide, Rii's friendship tips).
* **Update**: [Item mastery](/mechanics/mastery.md): tier rewards (silver, gold, perk point, sell bonus).
* **Update**: [Veggie Juice](/mechanics/veggie-juice.md): 10% default, 20% after A Better Juice; mailable to anyone.
* **Correction**: removed the "harvesting pace" limit (players sit and harvest at 1 minute); added juices-to-1-minute formula; marked draft pending the player's Cabbage test.
* **Verification**: the player's Cabbage test took exactly 18 juices, as predicted; Veggie Juice marked verified.

## 2026-09-30
* **Initialization**: Created the bundle from the README's rules, the planner's data files and the player's wiki pastes (Cooking, Wishing Well, WW Wants, rare items, super rares).
* **Addition**: data/perks.md from the player's Chrome copies of the Perks and Farm Supply pages (game facts only). Sell perks confirmed to stack: Negotiator I-IV + Fertilizer I + Gift of Persuasion = 70%, matching Iron Cup 165 -> 337. Silver: sell price formula; production: drops capped at inventory, noon bonuses.
* **Addition (2026-10-01)**: friendship.md (gift data source, optional friendship paste); cooking.md (oven unlock levels; no cooking as an outlet for piles); tower.md (silver cost per level, checked 221 = 66.3B).
* **Addition (2026-10-05)**: building-upgrades.md (no levels; buy chosen amounts; rising prices; orchard hard limit; cap grows daily, bought in +2 steps, +18 → +20 = 10T). production.md: drop timings from the building pages (coal hourly, sandstone with stone, grubs/minnows hourly).
* **Update (2026-10-05, later)**: building-upgrades.md: exact upgrade prices (each unit = rate x new amount) for 11 items, Steel Wire = Steel / 3; production.md: noon two-full-drops strategy, fruit ~9,100 max, steel craftable; inventory-cap.md: daily growth and how projections use it; planner/rules.md: Slow grinds scope, drinks from fruit, totals of drinks/nets, crops as harvests, silver goal, request page format, no superlatives.
* **Update (2026-10-05, night)**: planner/rules.md takes the README's planner decisions (quest value, outlets, planting, wishing well, overflow, trips, Done ticks); data/drops.md and data/trade.md say how the snapshots are fetched. The README now only covers use, files and running.
* **Update (2026-10-05, night)**: mechanics/silver.md: Glacier Lake fishing checked in game (~11.4M a net; Shrimp-a-Plenty and Sea Pincher Special x1.10 each).
* **Update (2026-10-05, late)**: mechanics/tower-artifacts.md: every Tower artifact (floors 10-300) and its perk, from the wiki's Tower Artifacts page; Scythe of Dewstar details. planner/rules.md: budgets are shown whole for each use.
* **Update (2026-10-05, late)**: building-upgrades.md: Quarry (Stone 15,000 per 10 min, Coal 25,000 per hour) and Ironworks (Iron 10,000 per 3 min, +3 Nails a step); silver.md: 64 fish prices, fishing silver per net from the catch (matches the game).
* **Update (2026-10-05, late)**: mechanics/steak-market.md: the Steak Market page, Truffle sell lines, Steak and Kabob price spreads from the player's history pages.
* **Update (2026-10-05, late)**: mechanics/steak-market.md: the wiki's Steak market, Beef Tips and Truffles pages (reset at midnight Central, steak market states, kabob range, getting Truffles, Black record 619.9M).
* **Update (2026-10-06)**: planner/rules.md: pastes arrive as plain text (no bullets or links), readers find names by position; daily Truffle prompt exception. mechanics/steak-market.md: player keeps the 9,600 / 10,300 Kabob lines; shared-prices plan and Reddit findings.
* **Update (2026-10-06)**: planner/rules.md: Monotask picks for each section, Expanded as labelled points, app settings kept apart from game data, undo for the last 3 pastes.
* **Update (2026-10-06)**: planner/rules.md: personal requests every day, Steak Market hold/sell and good-bad price bar, grind gather places, Grapes kept at the cap. building-upgrades.md: Vineyard has no unit limit.
* **Update (2026-10-06, late)**: mechanics/locked-places.md: Exploring level for each place (Small Cave to Mount Banon), access doesn't go away. mechanics/veggie-juice.md: cycle order Boost -> Tomato/Watermelon (any order) -> Horn/Twine/Glass Bottle -> Beets + craft; Veggie Juice can't be over-applied. planner/rules.md: places stay open once seen, inventory pastes (blend when much smaller; wide-screen copies carry the farm), Veggie Juice goal box.
* **Update (2026-10-09)**: mechanics/pigs.md (new): Bacon per slaughtered pig (10 x level - 25 from level 5), pig XP and days to level, Truffle odds by level, slaughter lowest first / pen at level 5-6; from a player-shared community bacon planner. planner/rules.md: Truffle line above every tab.
* **Update (2026-10-09)**: mechanics/pigs.md: Library Bacon, Slaughterhouse pages and Luna's Sheets; pigs are rebought by hand; pig price 250 x pigs owned (derived). planner/rules.md: Bacon from pigs in slaughter batches.
* **Update (2026-10-11)**: planner/rules.md: Iron always bought; Slow grinds "where to go" follows the real limit.
* **Update (2026-10-11)**: planner/rules.md: exploring measured in AP everywhere; drinks never named as a grind limit.
* **Update (2026-10-11)**: mechanics/building-upgrades.md: the farm page shows the Storehouse daily growth ("N Inventory Increase Per Day").
* **Update (2026-10-11)**: mechanics/exploring-drinks.md (new): Exploring Effectiveness, Apple Cider explores / stamina / 0.40 find rate, Arnold Palmer fixed items, Orange Juice by hand, items per gold; from the Library and player measurements.
* **Update (2026-10-11)**: planner/rules.md: Exploring drinks calculator; EE from the Exploring Effectiveness page.
* **Update (2026-10-12)**: planner/rules.md: Apple Cider costs use each place's EE (1 if unknown).
* **Update (2026-10-12)**: planner/rules.md: never recommend the Flea Market (Protein Bar ~10 Gold in trade); Exploring drinks grid in Expanded; Sprint Shoes from Farm Supply.
* **Update (2026-10-12)**: planner/rules.md: cheap EE upgrade hints (1% of silver; 10% of an item or gold).
* **Update (2026-10-14)**: planner/rules.md: personal requests named from the Personal Requests list.
* **Update (2026-10-14)**: planner/rules.md: Help Needed replaces personal requests too.
* **Update (2026-10-16)**: planner/rules.md: All Pet Items paste and the Before you collect card.
* **Update (2026-10-16)**: mechanics/temple.md (new): Temple of Reward rules, resets, seasonal chains by month, secret crop chamber. planner/rules.md: Temple as an outlet before gift/sell.
* **Update (2026-10-16)**: planner/rules.md: Checklist tab (no real-money items); Steak Market moved there.
* **Update (2026-10-16)**: mechanics/silver.md: bank interest (rate, cap, Banker / Savings Account perks, cap / rate). planner/rules.md: bank checklist item.
* **Update (2026-10-16)**: planner/rules.md: Checklist reads Community Center goals, Town READY marks and farm "today" marks.
* **Update (2026-10-16)**: mechanics/temple.md: secret chamber marked (spoiler) for the Reference tab. planner/rules.md: Reference tab, Trips on Best use.
* **Update (2026-10-17)**: planner/rules.md: Bacon plans never exceed Bacon space; Slaughterhouse checklist item hidden when Bacon is full.
* **Update (2026-10-17)**: mechanics/pigs.md: level 6 first per the player; Pig Pen page shape. planner/rules.md: pig days model and reminders.
* **Update (2026-10-17)**: cleaned player-facing notes of fixed-mistake and planner-history mentions (Breakfast Boost Radish line; pigs: community-planner assumption, level 70 wording; silver: built silver-goal proposal and old price gap; steak market: shared-prices idea moved to plans/shared-truffle-prices.md; production / tower artifacts: "not modelled yet"). Reference skips developer sections (About, Refresh, How the pages copy) and drops data notes with nothing left.
* **Update (2026-10-17)**: mechanics/cooking.md: Crunchy Omelette (+50% pet items, April only). planner/rules.md: Omelette box on Before you collect.
* **Update (2026-10-17)**: mechanics/production.md: Feed Mill queue has no limit (Broccoli). planner/rules.md: Broccoli goes to the Feed Mill before collecting pets.
* **Update (2026-10-17)**: planner/rules.md: before collecting pets, Orange Juice is drunk and bags/chests opened at the Locksmith (never sold or gifted).
