import Phaser from "phaser";
import { attackDirect, attackMonster, changeBattlePosition, playSupportCard, setTrap, summonMonster } from "../domain/actions";
import { advancePhase, confirmHandoff, createDuel, rerollActionDice } from "../domain/duel";
import { seededRandom } from "../domain/random";
import type { BattlePosition, CardInstance, DuelState, PlayerState } from "../domain/types";
import { GAME_HEIGHT, GAME_WIDTH } from "../config";

const palette = {
  ink: "#eee3cc", muted: "#ab9d83", gold: "#ddb66d",
};

export class BootScene extends Phaser.Scene {
  private state: DuelState | null = null;
  private random = seededRandom(1);
  private message = "";
  private chosenPosition: BattlePosition = "attack";
  private attackMode = false;
  private rolling = false;
  private winSoundPlayed = false;

  constructor() { super("BootScene"); }

  preload(): void {
    this.load.image("title-frame", "/assets/dark-fantasy-ui/title_screen_frame.png");
    this.load.image("dark-panel", "/assets/dark-fantasy-ui/panel_iron_dark.png");
    this.load.image("well-panel", "/assets/dark-fantasy-ui/panel_recessed_well.png");
    this.load.image("gold-divider", "/assets/dark-fantasy-ui/divider_ornate_gold.png");
    this.load.image("btn-primary", "/assets/dark-fantasy-ui/btn_primary_normal.png");
    this.load.image("btn-crimson", "/assets/dark-fantasy-ui/btn_crimson_normal.png");
    this.load.image("hp-bezel", "/assets/dark-fantasy-ui/globe_bezel_ornate.png");
    this.load.image("hp-red", "/assets/dark-fantasy-ui/globe_liquid_crimson.png");
    this.load.image("hp-blue", "/assets/dark-fantasy-ui/globe_liquid_cobalt.png");
    this.load.image("card-frame-monster", "/assets/ashen-deck/frame_common_attack_sm.png");
    this.load.image("card-frame-support", "/assets/ashen-deck/frame_common_skill_sm.png");
    this.load.image("card-back", "/assets/ashen-deck/back_common_sm.png");
    this.load.image("card-cost", "/assets/ashen-deck/badge_cost_common.png");
    this.load.image("card-stat", "/assets/ashen-deck/badge_stat_common.png");
    this.load.image("emblem-attack", "/assets/ashen-deck/emblem_attack.png");
    this.load.image("emblem-skill", "/assets/ashen-deck/emblem_skill.png");
    this.load.image("die-black", "/assets/dice/diceroll_black.gif");
    this.load.image("die-red", "/assets/dice/diceroll_red.gif");
    this.load.audio("sfx-select", "/assets/audio/card_select_01.ogg");
    this.load.audio("sfx-slam", "/assets/audio/card_slam_01.ogg");
    this.load.audio("sfx-hit", "/assets/audio/attack_hit_01.ogg");
    this.load.audio("sfx-mana", "/assets/audio/mana_gain_01.ogg");
    this.load.audio("sfx-win", "/assets/audio/victory_fanfare_01.ogg");
  }

  create(): void {
    this.input.keyboard?.on("keydown-SPACE", () => {
      if (!this.state) this.startDuel();
      else if (this.state.handoffPending) { confirmHandoff(this.state); this.renderBoard(); }
      else { advancePhase(this.state, this.random); this.renderBoard(); }
    });
    this.input.keyboard?.on("keydown-D", () => {
      this.chosenPosition = this.chosenPosition === "attack" ? "defense" : this.chosenPosition === "defense" ? "set-defense" : "attack";
      if (this.state) this.renderBoard();
    });
    this.input.keyboard?.on("keydown-A", () => {
      if (this.state?.phase === "Battle") { this.attackMode = !this.attackMode; this.renderBoard(); }
    });
    this.input.keyboard?.on("keydown-ESC", () => {
      if (this.state) { this.attackMode = false; this.state.selectedInstanceId = null; this.renderBoard(); }
    });
    this.renderStart();
  }

  private clear(): void { this.children.removeAll(true); }

  private background(): void {
    const g = this.add.graphics();
    g.fillGradientStyle(0x17140f, 0x17140f, 0x30271b, 0x30271b, 1);
    g.fillRect(0, 0, GAME_WIDTH, GAME_HEIGHT);
    g.fillStyle(0x0a0907, 0.72); g.fillRoundedRect(34, 24, 1532, 852, 34);
    g.fillStyle(0x332a1e, 1); g.fillRoundedRect(46, 36, 1508, 828, 28);
    g.lineStyle(3, 0x8b7149, 0.9); g.strokeRoundedRect(46, 36, 1508, 828, 28);
    g.fillStyle(0x201b14, 1); g.fillRoundedRect(72, 62, 1456, 776, 25);
    g.lineStyle(1, 0x6c5738, 0.65); g.strokeRoundedRect(72, 62, 1456, 776, 25);
  }

  private label(x: number, y: number, text: string, size = 18, color = palette.ink, originX = 0.5): Phaser.GameObjects.Text {
    return this.add.text(x, y, text, {
      color, fontFamily: size > 20 ? "Cinzel, Georgia, serif" : "Crimson, Georgia, serif", fontSize: `${size}px`,
      fontStyle: size > 20 ? "bold" : "normal", align: "left",
      wordWrap: { width: 430, useAdvancedWrap: true },
    }).setOrigin(originX, 0.5);
  }

  private button(x: number, y: number, width: number, text: string, callback: () => void, enabled = true): void {
    const image = this.add.image(x, y, enabled ? "btn-primary" : "btn-crimson")
      .setDisplaySize(width, 40).setAlpha(enabled ? 1 : 0.55).setInteractive({ useHandCursor: true });
    this.add.text(x, y, text, { color: enabled ? "#f4e8d0" : "#c0b298", fontFamily: "Georgia, serif", fontSize: "16px", fontStyle: "bold" }).setOrigin(0.5);
    image.on("pointerdown", () => { if (enabled) callback(); });
  }

  private renderStart(): void {
    this.clear(); this.background();
    this.add.image(800, 448, "title-frame").setDisplaySize(1420, 790).setAlpha(0.96);
    this.add.image(800, 735, "gold-divider").setDisplaySize(540, 36).setAlpha(0.9);
    this.label(800, 230, "ASHEN PACT", 76, palette.gold);
    this.label(800, 302, "A DUEL WRITTEN IN ASH", 23, palette.muted);
    const emblem = this.add.image(800, 440, "die-red").setDisplaySize(136, 136);
    this.tweens.add({ targets: emblem, angle: 360, duration: 18000, repeat: -1, ease: "Linear" });
    this.add.image(710, 458, "die-black").setDisplaySize(90, 90).setAngle(-15).setAlpha(0.95);
    this.add.image(890, 458, "die-black").setDisplaySize(90, 90).setAngle(15).setAlpha(0.95);
    this.label(800, 567, "TWO DUELISTS  ·  FOUR DICE  ·  ONE PACT", 19, palette.ink);
    this.label(800, 610, "98 active cards     /     3,000 life     /     local hot-seat", 17, palette.muted);
    this.button(800, 700, 330, "ROLL FOR INITIATIVE", () => this.rollToStart());
    this.label(800, 770, "Tap or click the seal to cast the opening roll", 17, palette.muted);
    const seal = this.add.rectangle(800, 700, 350, 70, 0xffffff, 0).setInteractive({ useHandCursor: true });
    seal.on("pointerdown", () => this.rollToStart());
  }

  private rollToStart(): void {
    if (this.rolling) return;
    this.rolling = true;
    const dice = this.children.list.filter((item): item is Phaser.GameObjects.Image => item instanceof Phaser.GameObjects.Image && (item.texture.key === "die-red" || item.texture.key === "die-black"));
    dice.forEach((die, index) => this.tweens.add({ targets: die, angle: die.angle + 720 + index * 120, scale: die.scale * 0.48, duration: 720, yoyo: true, ease: "Cubic.easeInOut" }));
    this.time.delayedCall(780, () => this.startDuel());
  }

  private startDuel(): void {
    this.rolling = false;
    this.winSoundPlayed = false;
    const seed = Math.floor(Date.now() % 0x7fffffff);
    this.random = seededRandom(seed);
    this.state = createDuel(seed);
    this.sound.play("sfx-slam", { volume: 0.5 });
    this.message = this.state.events.find((event) => event.message.startsWith("First-player roll:"))?.message ?? "Choose a card in your hand, then place a Monster during a Main Phase.";
    this.renderBoard();
  }

  private showMessage(message: string): void { this.message = message; this.renderBoard(); }

  private active(): PlayerState {
    if (!this.state) throw new Error("Duel not started.");
    return this.state.players[this.state.activePlayer];
  }

  private opponent(): PlayerState {
    if (!this.state) throw new Error("Duel not started.");
    return this.state.players[this.state.activePlayer === 0 ? 1 : 0];
  }

  private playerHud(player: PlayerState, y: number, active: boolean): void {
    this.add.image(210, y, "dark-panel").setDisplaySize(390, 60).setAlpha(0.96);
    this.add.image(90, y, player.id === 0 ? "hp-red" : "hp-blue").setDisplaySize(37, 37);
    this.add.image(90, y, "hp-bezel").setDisplaySize(49, 49);
    this.label(124, y - 12, `${player.name}${active ? "  ·  ACTIVE" : ""}`, 16, active ? palette.gold : palette.muted, 0);
    this.label(124, y + 12, `LIFE ${player.hp}    AP ${player.ap}    DECK ${player.deck.length}    GY ${player.graveyard.length}`, 13, palette.ink, 0);
  }

  private zone(x: number, y: number, width: number, height: number, card: CardInstance | null, hidden: boolean, click: () => void, selected = false): void {
    this.add.image(x, y, "well-panel").setDisplaySize(width, height).setTint(selected ? 0xe5c37d : 0xffffff);
    const target = this.add.rectangle(x, y, width, height, 0xffffff, 0).setInteractive({ useHandCursor: true });
    target.on("pointerdown", click);
    if (selected) this.add.rectangle(x, y, width - 5, height - 5, 0xffffff, 0).setStrokeStyle(2, 0xe5c37d, 0.95);
    if (!card) return;
    if (hidden) {
      this.add.rectangle(x, y, width - 10, height - 10, 0x1c2430).setStrokeStyle(2, 0x9e7950);
      this.label(x, y, "PACT", 17, palette.gold);
      return;
    }
    const isDown = card.position === "set-defense" || (card.definition.type === "Trap" && card.setTurn !== null);
    this.add.rectangle(x, y, width - 10, height - 10, isDown ? 0x282b32 : 0x32291f).setStrokeStyle(2, card.attacksThisTurn > 0 ? 0x75634c : 0xd4ae66);
    const shortName = card.definition.name.length > 20 ? `${card.definition.name.slice(0, 18)}…` : card.definition.name;
    this.label(x, y - 25, isDown ? "FACE DOWN" : shortName, 14, isDown ? palette.muted : palette.ink);
    if (card.definition.type === "Monster" && !isDown) {
      this.label(x, y + 4, `${card.position === "attack" ? "ATK" : "DEF"} ${card.position === "attack" ? card.definition.attack ?? "?" : card.definition.defense ?? "?"}`, 14, palette.gold);
    } else this.label(x, y + 6, isDown ? "" : card.definition.type.toUpperCase(), 12, palette.muted);
  }

  private slotX(index: number, count: number, gap: number): number { return GAME_WIDTH / 2 + (index - (count - 1) / 2) * gap; }

  private renderZones(): void {
    if (!this.state) return;
    const active = this.active(); const opponent = this.opponent();
    for (let index = 0; index < 5; index += 1) {
      const x = this.slotX(index, 5, 165);
      this.zone(x, 228, 155, 96, opponent.monsters[index], Boolean(opponent.monsters[index]?.position === "set-defense"), () => this.clickOpponentMonster(index));
      this.zone(x, 646, 155, 96, active.monsters[index], false, () => this.clickActiveMonster(index), active.monsters[index]?.instanceId === this.state?.selectedInstanceId);
    }
    for (let index = 0; index < 3; index += 1) {
      const x = this.slotX(index, 3, 172);
      this.zone(x, 337, 155, 52, opponent.supports[index], Boolean(opponent.supports[index]?.definition.type === "Trap"), () => {});
      this.zone(x, 535, 155, 52, active.supports[index], Boolean(active.supports[index]?.definition.type === "Trap"), () => this.clickSupportZone(index));
    }
  }

  private renderHand(): void {
    const state = this.state; if (!state) return;
    const hand = this.active().hand;
    this.label(800, 704, `${this.active().name}  /  HAND ${hand.length} OF 7`, 15, palette.gold);
    this.add.image(800, 814, "dark-panel").setDisplaySize(1510, 158).setAlpha(0.88);
    const cardWidth = Math.min(128, 1160 / Math.max(hand.length, 1));
    const gap = cardWidth + 12;
    hand.forEach((card, index) => {
      const x = GAME_WIDTH / 2 + (index - (hand.length - 1) / 2) * gap;
      const selected = card.instanceId === state.selectedInstanceId;
      const frame = card.definition.type === "Monster" ? "card-frame-monster" : "card-frame-support";
      const cardY = selected ? 796 : 809;
      const image = this.add.image(x, cardY, frame).setDisplaySize(cardWidth, cardWidth / 0.715).setInteractive({ useHandCursor: true });
      image.on("pointerdown", () => { this.sound.play("sfx-select", { volume: 0.35 }); this.selectCard(index); });
      if (selected) this.add.rectangle(x, cardY, cardWidth - 16, cardWidth / 0.715 - 14, 0xe8bc65, 0.08).setStrokeStyle(2, 0xe8bc65, 0.85);
      const name = card.definition.name.length > 15 ? `${card.definition.name.slice(0, 13)}…` : card.definition.name;
      this.label(x, cardY - 51, name, 12, palette.ink);
      const isMonster = card.definition.type === "Monster";
      this.add.image(x - cardWidth / 2 + 19, cardY - 29, isMonster ? "emblem-attack" : "emblem-skill").setDisplaySize(17, 17);
      this.label(x + 8, cardY - 29, card.definition.type.toUpperCase(), 10, palette.muted);
      const rulesText = (card.definition.revisedText ?? card.definition.rawText).replace(/\s+/g, " ").slice(0, 64);
      this.add.text(x - cardWidth / 2 + 13, cardY - 14, rulesText, {
        color: "#dfd2b8", fontFamily: "Crimson, Georgia, serif", fontSize: "10px", lineSpacing: -2,
        wordWrap: { width: cardWidth - 26, useAdvancedWrap: true },
      }).setDepth(1);
      if (card.definition.type === "Monster") {
        this.add.image(x - 31, cardY + 40, "card-stat").setDisplaySize(43, 34);
        this.add.image(x + 31, cardY + 40, "card-stat").setDisplaySize(43, 34);
        this.label(x - 31, cardY + 40, `${card.definition.attack ?? "?"}`, 12, palette.ink);
        this.label(x + 31, cardY + 40, `${card.definition.defense ?? "?"}`, 12, palette.ink);
      }
      this.add.image(x, cardY + 66, "card-cost").setDisplaySize(38, 30);
      this.label(x, cardY + 66, `${card.definition.apCost ?? "?"} AP`, 10, palette.ink);
    });
  }

  private renderHud(): void {
    if (!this.state) return;
    const state = this.state;
    this.playerHud(this.opponent(), 99, false);
    this.playerHud(this.active(), 680, true);
    this.add.rectangle(800, 448, 1460, 3, 0x94794c, 0.7);
    this.label(800, 420, `TURN ${state.turn}  ·  ${state.phase.toUpperCase()} PHASE`, 20, palette.gold);
    this.add.image(800, 462, "dark-panel").setDisplaySize(495, 112).setAlpha(0.95);
    this.label(800, 422, "ACTION DICE  ·  0–250 EACH", 13, palette.muted);
    if (state.dice) {
      state.dice.forEach((value, index) => {
        const x = 680 + index * 80;
        this.add.image(x, 462, index % 2 === 0 ? "die-black" : "die-red").setDisplaySize(51, 51);
        this.label(x, 462, `${value}`, 12, palette.ink);
      });
    } else {
      for (let index = 0; index < 4; index += 1) this.add.image(680 + index * 80, 462, index % 2 === 0 ? "die-black" : "die-red").setDisplaySize(48, 48).setAlpha(0.42);
    }
    this.label(800, 503, `TOTAL ${state.dice?.reduce((sum, value) => sum + value, 0) ?? "—"} AP   ·   RESERVE ${this.active().ap} / 1500`, 13, palette.gold);
    if (state.selectedInstanceId) {
      const card = [...this.active().hand, ...this.active().monsters.filter((item): item is CardInstance => Boolean(item))]
        .find((item) => item.instanceId === state.selectedInstanceId);
      if (card) {
        this.label(1450, 432, `${card.definition.name} · ${card.definition.effectStatus.toUpperCase()}`, 14, palette.gold, 1);
        const excerpt = (card.definition.revisedText ?? card.definition.rawText).replace(/\s+/g, " ").slice(0, 115);
        this.add.text(1125, 455, excerpt, { color: palette.muted, fontFamily: "Arial, sans-serif", fontSize: "12px", wordWrap: { width: 340 } });
      }
    }
    this.label(800, 515, this.message, 13, palette.muted);
    this.button(135, 448, 180, "ATTACK MODE", () => { this.attackMode = !this.attackMode; this.message = this.attackMode ? "Choose your attacking Monster, then an opponent target." : "Attack mode off."; this.renderBoard(); }, state.phase === "Battle");
    const positionLabel = this.chosenPosition === "attack" ? "SUMMON: ATTACK" : this.chosenPosition === "defense" ? "SUMMON: DEFENSE" : "SUMMON: SET";
    this.button(340, 448, 180, positionLabel, () => {
      this.chosenPosition = this.chosenPosition === "attack" ? "defense" : this.chosenPosition === "defense" ? "set-defense" : "attack";
      this.message = this.chosenPosition === "set-defense" ? "New Monsters will be set face-down in Defense Position." : `New Monsters will enter in ${this.chosenPosition} Position.`; this.renderBoard();
    }, state.phase === "Main 1" || state.phase === "Main 2");
    this.button(565, 448, 150, "REROLL DICE", () => {
      if (rerollActionDice(state, this.random)) this.sound.play("sfx-mana", { volume: 0.45 }); this.message = "The second dice result is final."; this.renderBoard();
    }, state.phase === "AP" && !this.active().hasUsedReroll);
    this.button(860, 448, 145, "CHANGE STANCE", () => {
      const zone = this.active().monsters.findIndex((card) => card?.instanceId === state.selectedInstanceId);
      const result = changeBattlePosition(state, zone);
      this.message = result.message; this.renderBoard();
    }, state.phase === "Main 1" || state.phase === "Main 2");
    this.button(1050, 448, 190, state.phase === "End" ? "END TURN" : "NEXT PHASE", () => {
      advancePhase(state, this.random); this.message = ""; this.renderBoard();
    }, state.winner === null && !state.handoffPending);
    this.button(1220, 680, 120, "DECK TOP", () => this.showMessage(`Top card: ${this.active().deck.at(-1)?.definition.name ?? "deck empty"}.`));
    this.button(1370, 680, 125, "MY GRAVE", () => this.showMessage(`Your Graveyard: ${this.active().graveyard.map((card) => card.definition.name).join(", ") || "empty"}.`));
    this.button(1510, 680, 135, "EXILE", () => this.showMessage(`Exile: ${this.active().exile.map((card) => card.definition.name).join(", ") || "empty"}.`));
  }

  private renderLog(): void {
    if (!this.state) return;
    const events = this.state.events.slice(0, 3);
    events.forEach((event, index) => {
      this.label(1460, 75 + index * 19, event.message.slice(0, 43), 11, index === 0 ? palette.ink : palette.muted, 1);
    });
  }

  private renderOpponentHand(): void {
    const hiddenHand = this.opponent().hand;
    const startX = 735;
    this.label(startX + Math.max(0, hiddenHand.length - 1) * 16, 65, `OPPONENT HAND · ${hiddenHand.length}`, 11, palette.muted);
    hiddenHand.forEach((_, index) => {
      this.add.image(startX + index * 32, 113, "card-back").setDisplaySize(39, 54).setAngle((index - (hiddenHand.length - 1) / 2) * 2);
    });
  }

  private renderBoard(): void {
    if (!this.state) return;
    this.clear(); this.background();
    this.add.image(800, 450, "well-panel").setDisplaySize(1500, 780).setAlpha(0.8);
    this.add.image(800, 448, "gold-divider").setDisplaySize(660, 34).setAlpha(0.72);
    this.label(GAME_WIDTH / 2, 48, "ASHEN PACT", 24, palette.gold);
    this.renderZones(); this.renderHud(); this.renderHand(); this.renderOpponentHand(); this.renderLog();
    if (this.state.handoffPending) this.renderHandoff();
    if (this.state.winner !== null) this.renderWinner();
  }

  private renderHandoff(): void {
    if (!this.state) return;
    this.add.rectangle(800, 450, 1600, 900, 0x090807, 0.86);
    this.label(800, 355, `PASS TO ${this.active().name}`, 38, palette.gold);
    this.label(800, 420, "Keep the incoming hand hidden until the new player is ready.", 20, palette.ink);
    this.button(800, 530, 300, "READY · REVEAL HAND", () => {
      if (!this.state) return;
      confirmHandoff(this.state); this.renderBoard();
    });
  }

  private renderWinner(): void {
    if (!this.state || this.state.winner === null) return;
    if (!this.winSoundPlayed) { this.sound.play("sfx-win", { volume: 0.5 }); this.winSoundPlayed = true; }
    this.add.rectangle(800, 450, 1600, 900, 0x090807, 0.84);
    this.label(800, 380, `${this.state.players[this.state.winner].name} WINS`, 42, palette.gold);
    this.button(800, 500, 250, "NEW DUEL", () => this.renderStart());
  }

  private selectCard(index: number): void {
    const state = this.state; if (!state) return;
    const card = this.active().hand[index]; if (!card) return;
    state.selectedInstanceId = card.instanceId;
    const summary = (card.definition.revisedText ?? card.definition.rawText).replace(/\s+/g, " ").slice(0, 100);
    this.message = `${card.definition.name} · ${card.definition.effectStatus}: ${summary}`;
    this.renderBoard();
  }

  private selectedHand(): { card: CardInstance; index: number } | null {
    if (!this.state) return null;
    const index = this.active().hand.findIndex((card) => card.instanceId === this.state?.selectedInstanceId);
    return index < 0 ? null : { card: this.active().hand[index], index };
  }

  private clickActiveMonster(index: number): void {
    const state = this.state; if (!state) return;
    const selected = this.selectedHand();
    if (selected) {
      const result = summonMonster(state, selected.index, index, this.chosenPosition);
      this.message = result.message; if (result.ok) this.sound.play("sfx-slam", { volume: 0.5 }); this.renderBoard(); return;
    }
    const monster = this.active().monsters[index];
    if (!monster) return;
    state.selectedInstanceId = monster.instanceId;
    if (this.attackMode) this.message = `${monster.definition.name} selected. Choose an opposing Monster.`;
    else this.message = `${monster.definition.name} selected.`;
    this.renderBoard();
  }

  private clickOpponentMonster(index: number): void {
    const state = this.state; if (!state) return;
    if (!this.attackMode || !state.selectedInstanceId) return;
    const attackerZone = this.active().monsters.findIndex((card) => card?.instanceId === state.selectedInstanceId);
    if (attackerZone < 0) return;
    const target = this.opponent().monsters[index];
    const result = target ? attackMonster(state, attackerZone, index) : attackDirect(state, attackerZone);
    this.message = result.message; if (result.ok) this.sound.play("sfx-hit", { volume: 0.55 }); this.attackMode = false; state.selectedInstanceId = null; this.renderBoard();
  }

  private clickSupportZone(index: number): void {
    const state = this.state; if (!state) return;
    const selected = this.selectedHand(); if (!selected) return;
    const type = selected.card.definition.type;
    const result = type === "Trap" ? setTrap(state, selected.index, index) : playSupportCard(state, selected.index, index);
    this.message = result.message; if (result.ok) this.sound.play("sfx-slam", { volume: 0.5 }); this.renderBoard();
  }
}
