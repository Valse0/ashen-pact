import Phaser from "phaser";
import { attackDirect, attackMonster, changeBattlePosition, playSupportCard, setTrap, summonMonster } from "../domain/actions";
import { advancePhase, confirmHandoff, createDuel, rerollActionDice } from "../domain/duel";
import { seededRandom } from "../domain/random";
import type { BattlePosition, CardInstance, DuelState, PlayerState } from "../domain/types";
import { GAME_HEIGHT, GAME_WIDTH } from "../config";
import { getLanguage, setLanguage, t } from "../../i18n";

const palette = {
  ink: "#eee3cc", muted: "#ab9d83", gold: "#ddb66d",
};

function cardDescription(card: CardInstance): string {
  const source = card.definition.revisedText ?? card.definition.rawText;
  return source.split("\n")
    .filter((line) => !/^\s*###\s|lottery number|source:|contributor:|provenance:|^\s*[-*]?\s*\*\*(?:type|archetype|rarity|atk\s*\/\s*def|summon(?: method)?|ap cost|revision):/i.test(line))
    .map((line) => line.replace(/^\s*>\s*/, "").replace(/^\s*[-*]\s*/, "").replace(/\*\*/g, "").replace(/`/g, ""))
    .filter(Boolean).join("\n");
}

export class BootScene extends Phaser.Scene {
  private state: DuelState | null = null;
  private random = seededRandom(1);
  private message = "";
  private chosenPosition: BattlePosition = "attack";
  private attackMode = false;
  private rolling = false;
  private winSoundPlayed = false;
  private overlay: "card" | "deck" | "graveyard" | "exile" | "settings" | "credits" | null = null;
  private selectedOverlayCard: CardInstance | null = null;

  constructor() { super("BootScene"); }

  preload(): void {
    this.load.image("main-menu-landscape", "/assets/main-menu-landscape.png");
    this.load.image("main-menu-logo", "/assets/main-menu-logo.png");
    this.load.spritesheet("main-menu-buttons", "/assets/main-menu-buttons.png", { frameWidth: 420, frameHeight: 84 });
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

  private clear(): void { this.input.off("wheel"); this.children.removeAll(true); }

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
    return this.add.text(x, y, t(text), {
      color, fontFamily: size > 20 ? "Cinzel, Georgia, serif" : "Crimson, Georgia, serif", fontSize: `${size}px`,
      fontStyle: size > 20 ? "bold" : "normal", align: "left",
      wordWrap: { width: 430, useAdvancedWrap: true },
    }).setOrigin(originX, 0.5);
  }

  private button(x: number, y: number, width: number, text: string, callback: () => void, enabled = true): void {
    const image = this.add.image(x, y, "btn-primary").setDisplaySize(width, 48).setAlpha(enabled ? 1 : 0.38);
    this.add.text(x, y, t(text), { color: enabled ? "#f4e8d0" : "#877d6c", fontFamily: "Cinzel, Georgia, serif", fontSize: "15px", fontStyle: "bold" }).setOrigin(0.5);
    if (enabled) {
      image.setInteractive({ useHandCursor: true });
      image.on("pointerover", () => image.setTint(0xe8ce9a));
      image.on("pointerout", () => image.clearTint());
      image.on("pointerdown", () => { image.setTint(0xc89b56); callback(); });
    }
  }

  private renderStart(): void {
    this.clear();
    this.add.image(800, 450, "main-menu-landscape").setDisplaySize(GAME_WIDTH, GAME_HEIGHT);
    this.add.image(400, 270, "main-menu-logo").setDisplaySize(500, 294);
    const entries: Array<[number, string, () => void]> = [
      [492, "PLAY", () => this.rollToStart()],
      [558, "SETTINGS", () => { this.overlay = "settings"; this.renderMenuOverlay(); }],
      [624, "CREDITS", () => { this.overlay = "credits"; this.renderMenuOverlay(); }],
      [690, "QUIT", () => { this.message = "You can close this tab to leave the game."; this.renderStart(); }],
    ];
    for (const [y, text, action] of entries) {
      const button = this.add.image(400, y, "main-menu-buttons", 0).setDisplaySize(390, 54).setInteractive({ useHandCursor: true });
      this.add.text(400, y, t(text), { color: "#f1dfbe", fontFamily: "Cinzel, Georgia, serif", fontSize: "20px", fontStyle: "bold", stroke: "#25131c", strokeThickness: 2 }).setOrigin(0.5);
      button.on("pointerover", () => button.setFrame(1));
      button.on("pointerout", () => button.setFrame(0));
      button.on("pointerdown", action);
      button.on("pointerup", () => { if (button.active) button.setFrame(1); });
    }
    if (this.message) this.label(400, 770, this.message, 16, palette.ink);
  }

  private renderMenuOverlay(): void {
    this.clear();
    this.add.image(800, 450, "main-menu-landscape").setDisplaySize(GAME_WIDTH, GAME_HEIGHT);
    this.add.rectangle(800, 450, 1600, 900, 0x080711, 0.76);
    this.add.image(800, 450, "dark-panel").setDisplaySize(760, 500).setAlpha(0.98);
    this.add.image(800, 450, "well-panel").setDisplaySize(730, 470).setAlpha(0.88);
    const close = (): void => { this.overlay = null; this.renderStart(); };
    if (this.overlay === "settings") {
      this.label(800, 290, "SETTINGS", 40, palette.gold);
      this.add.image(800, 335, "gold-divider").setDisplaySize(430, 24);
      this.label(800, 390, "SELECT LANGUAGE", 24, palette.ink);
      const selected = getLanguage();
      this.button(800, 458, 390, "TURKISH", () => { setLanguage("tr"); this.message = "Turkish language selected."; this.renderMenuOverlay(); });
      this.button(800, 520, 390, "ENGLISH", () => { setLanguage("en"); this.message = "English language selected."; this.renderMenuOverlay(); });
      this.button(800, 582, 390, "SPANISH", () => { setLanguage("es"); this.message = "Spanish language selected."; this.renderMenuOverlay(); });
      this.label(800, 625, `${t("LANGUAGE")} · ${t(selected === "tr" ? "TURKISH" : selected === "es" ? "SPANISH" : "ENGLISH")}`, 18, palette.gold);
      this.button(800, 650, 220, "BACK", close);
      if (this.message) this.label(800, 676, this.message, 15, palette.gold);
    } else {
      this.label(800, 315, "CREDITS", 40, palette.gold);
      this.add.image(800, 360, "gold-divider").setDisplaySize(430, 24);
      this.label(800, 425, "ASHEN PACT", 27, palette.ink);
      this.label(800, 470, "A local card duel · Built with Phaser", 21, palette.muted);
      this.button(800, 620, 220, "BACK", close);
    }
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

  private active(): PlayerState {
    if (!this.state) throw new Error("Duel not started.");
    return this.state.players[this.state.activePlayer];
  }

  private opponent(): PlayerState {
    if (!this.state) throw new Error("Duel not started.");
    return this.state.players[this.state.activePlayer === 0 ? 1 : 0];
  }

  private playerHud(player: PlayerState, y: number, active: boolean): void {
    this.add.image(210, y, "dark-panel").setDisplaySize(350, 54).setAlpha(0.96);
    this.add.image(82, y, player.id === 0 ? "hp-red" : "hp-blue").setDisplaySize(33, 33);
    this.add.image(82, y, "hp-bezel").setDisplaySize(45, 45);
    this.label(112, y - 12, `${player.name}${active ? "  ·  ACTIVE" : ""}`, 15, active ? palette.gold : palette.muted, 0);
    this.label(112, y + 11, `LIFE ${player.hp} / 3000   ·   AP ${player.ap}   ·   DECK ${player.deck.length}  GY ${player.graveyard.length}  EX ${player.exile.length}`, 12, palette.ink, 0);
  }

  private zone(x: number, y: number, width: number, height: number, card: CardInstance | null, hidden: boolean, click: () => void, selected = false): void {
    this.add.image(x, y, "well-panel").setDisplaySize(width, height).setTint(selected ? 0xe5c37d : 0xffffff);
    this.add.rectangle(x, y, width - 8, height - 8, card ? 0x30271c : 0x171612, card ? 0.5 : 0.26).setStrokeStyle(selected ? 2 : 1, selected ? 0xe5c37d : 0x8e754e, selected ? 0.95 : 0.55);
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
    this.label(x, y - 25, isDown ? "FACE DOWN" : shortName, 13, isDown ? palette.muted : palette.ink);
    if (card.definition.type === "Monster" && !isDown) {
      this.label(x, y + 4, `${card.position === "attack" ? "ATK" : "DEF"} ${card.position === "attack" ? card.definition.attack ?? "?" : card.definition.defense ?? "?"}`, 14, palette.gold);
    } else this.label(x, y + 6, isDown ? "" : card.definition.type.toUpperCase(), 12, palette.muted);
  }

  private slotX(index: number, count: number, gap: number): number { return GAME_WIDTH / 2 + (index - (count - 1) / 2) * gap; }

  private renderZones(): void {
    if (!this.state) return;
    const active = this.active(); const opponent = this.opponent();
    for (let index = 0; index < 5; index += 1) {
      const x = this.slotX(index, 5, 166);
      this.zone(x, 218, 152, 88, opponent.monsters[index], Boolean(opponent.monsters[index]?.position === "set-defense"), () => this.clickOpponentMonster(index));
      this.zone(x, 633, 152, 88, active.monsters[index], false, () => this.clickActiveMonster(index), active.monsters[index]?.instanceId === this.state?.selectedInstanceId);
    }
    for (let index = 0; index < 3; index += 1) {
      const x = this.slotX(index, 3, 172);
      this.zone(x, 316, 154, 50, opponent.supports[index], Boolean(opponent.supports[index]?.definition.type === "Trap"), () => this.inspectZoneCard(opponent.supports[index]));
      this.zone(x, 538, 154, 50, active.supports[index], Boolean(active.supports[index]?.definition.type === "Trap"), () => this.clickSupportZone(index), active.supports[index]?.instanceId === this.state?.selectedInstanceId);
    }
    this.label(800, 165, "RIVAL MONSTERS", 11, palette.muted);
    this.label(800, 278, "RIVAL SUPPORT", 10, palette.muted);
    this.label(1060, 513, "YOUR SUPPORT", 10, palette.muted);
    this.label(800, 686, "YOUR MONSTERS", 11, palette.muted);
  }

  private renderHand(): void {
    const state = this.state; if (!state) return;
    const hand = this.active().hand;
    this.label(800, 732, `YOUR HAND  ·  ${hand.length} / 7  ·  TAP A CARD TO SELECT, TAP AGAIN TO INSPECT`, 12, palette.gold);
    this.add.image(800, 814, "dark-panel").setDisplaySize(800, 164).setAlpha(0.92);
    this.playerHud(this.active(), 814, true);
    const cardWidth = Math.min(96, 700 / Math.max(hand.length, 1));
    const gap = cardWidth + 5;
    hand.forEach((card, index) => {
      const x = GAME_WIDTH / 2 + (index - (hand.length - 1) / 2) * gap;
      const selected = card.instanceId === state.selectedInstanceId;
      const frame = card.definition.type === "Monster" ? "card-frame-monster" : "card-frame-support";
      const cardY = selected ? 805 : 814;
      const image = this.add.image(x, cardY, frame).setDisplaySize(cardWidth, cardWidth / 0.715).setInteractive({ useHandCursor: true });
      image.on("pointerdown", () => { this.sound.play("sfx-select", { volume: 0.35 }); if (selected) this.openCard(card); else this.selectCard(index); });
      if (selected) this.add.rectangle(x, cardY, cardWidth - 16, cardWidth / 0.715 - 14, 0xe8bc65, 0.08).setStrokeStyle(2, 0xe8bc65, 0.85);
      const name = card.definition.name.length > 13 ? `${card.definition.name.slice(0, 11)}…` : card.definition.name;
      this.label(x, cardY - 43, name, 11, palette.ink);
      const isMonster = card.definition.type === "Monster";
      this.add.image(x - cardWidth / 2 + 16, cardY - 24, isMonster ? "emblem-attack" : "emblem-skill").setDisplaySize(14, 14);
      this.label(x + 7, cardY - 24, card.definition.type.toUpperCase(), 9, palette.muted);
      const rulesText = cardDescription(card).replace(/\s+/g, " ").slice(0, 42);
      this.add.text(x - cardWidth / 2 + 13, cardY - 14, rulesText, {
        color: "#dfd2b8", fontFamily: "Crimson, Georgia, serif", fontSize: "8px", lineSpacing: -2,
        wordWrap: { width: cardWidth - 20, useAdvancedWrap: true },
      }).setDepth(1);
      if (card.definition.type === "Monster") {
        this.add.image(x - 25, cardY + 28, "card-stat").setDisplaySize(36, 28);
        this.add.image(x + 25, cardY + 28, "card-stat").setDisplaySize(36, 28);
        this.label(x - 25, cardY + 28, `${card.definition.attack ?? "?"}`, 10, palette.ink);
        this.label(x + 25, cardY + 28, `${card.definition.defense ?? "?"}`, 10, palette.ink);
      }
      this.add.image(x, cardY + 51, "card-cost").setDisplaySize(32, 26);
      this.label(x, cardY + 51, `${card.definition.apCost ?? "?"} AP`, 9, palette.ink);
    });
  }

  private renderHud(): void {
    if (!this.state) return;
    const state = this.state;
    this.playerHud(this.opponent(), 91, false);
    // The active player's summary is rendered in the left footer rail beside the hand.
    this.add.rectangle(800, 432, 1460, 2, 0x94794c, 0.62);
    const nextPhase = state.phase === "End" ? "Opponent's Draw" : ({ Draw: "AP", AP: "Upkeep", Upkeep: "Main 1", "Main 1": "Battle", Battle: "Main 2", "Main 2": "End" } as const)[state.phase];
    this.label(800, 378, `TURN ${state.turn}  ·  ${state.phase.toUpperCase()} PHASE`, 18, palette.gold);
    this.label(800, 399, `NEXT  ${nextPhase.toUpperCase()}`, 12, palette.muted);
    this.add.image(800, 455, "dark-panel").setDisplaySize(520, 98).setAlpha(0.95);
    this.label(800, 416, "ACTION DICE  ·  FOUR INDEPENDENT ROLLS", 11, palette.muted);
    if (state.dice) {
      state.dice.forEach((value, index) => {
        const x = 680 + index * 78;
        this.add.image(x, 450, index % 2 === 0 ? "die-black" : "die-red").setDisplaySize(43, 43);
        this.label(x, 450, `${value}`, 12, palette.ink);
      });
    } else {
      for (let index = 0; index < 4; index += 1) this.add.image(680 + index * 78, 450, index % 2 === 0 ? "die-black" : "die-red").setDisplaySize(43, 43).setAlpha(0.42);
    }
    this.label(800, 479, `TOTAL ${state.dice?.reduce((sum, value) => sum + value, 0) ?? "—"} AP   ·   RESERVE ${this.active().ap} / 1500`, 12, palette.gold);
    this.label(800, 496, this.message, 11, palette.muted);
    this.button(118, 455, 154, this.attackMode ? "CANCEL ATTACK" : "ATTACK MODE", () => { this.attackMode = !this.attackMode; this.message = this.attackMode ? "Choose your attacking Monster, then a rival target." : "Attack mode off."; this.renderBoard(); }, state.phase === "Battle");
    const positionLabel = this.chosenPosition === "attack" ? "SUMMON: ATTACK" : this.chosenPosition === "defense" ? "SUMMON: DEFENSE" : "SUMMON: SET";
    this.button(302, 455, 168, positionLabel, () => {
      this.chosenPosition = this.chosenPosition === "attack" ? "defense" : this.chosenPosition === "defense" ? "set-defense" : "attack";
      this.message = this.chosenPosition === "set-defense" ? "New Monsters will be set face-down in Defense Position." : `New Monsters will enter in ${this.chosenPosition} Position.`; this.renderBoard();
    }, (state.phase === "Main 1" || state.phase === "Main 2") && state.winner === null);
    this.button(485, 455, 148, "REROLL DICE", () => {
      if (rerollActionDice(state, this.random)) { this.sound.play("sfx-mana", { volume: 0.45 }); this.message = "Second dice result accepted."; } this.renderBoard();
    }, state.phase === "AP" && !this.active().hasUsedReroll && state.winner === null);
    this.button(968, 455, 154, "CHANGE STANCE", () => {
      const zone = this.active().monsters.findIndex((card) => card?.instanceId === state.selectedInstanceId);
      const result = changeBattlePosition(state, zone);
      this.message = result.message; this.renderBoard();
    }, (state.phase === "Main 1" || state.phase === "Main 2") && state.winner === null && this.active().monsters.some((card) => card?.instanceId === state.selectedInstanceId));
    this.button(1156, 455, 180, state.phase === "End" ? "END TURN" : "NEXT PHASE", () => {
      advancePhase(state, this.random); this.message = ""; this.renderBoard();
    }, state.winner === null && !state.handoffPending);
    this.button(1290, 814, 108, `DECK ${this.active().deck.length}`, () => { this.overlay = "deck"; this.renderBoard(); });
    this.button(1408, 814, 108, `GRAVE ${this.active().graveyard.length}`, () => { this.overlay = "graveyard"; this.renderBoard(); });
    this.button(1520, 814, 96, `EXILE ${this.active().exile.length}`, () => { this.overlay = "exile"; this.renderBoard(); });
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
    this.button(1470, 48, 180, "SETTINGS", () => { this.overlay = "settings"; this.renderBoard(); });
    this.renderZones(); this.renderHud(); this.renderHand(); this.renderOpponentHand(); this.renderLog();
    if (this.state.handoffPending) this.renderHandoff();
    if (this.state.winner !== null) this.renderWinner();
    if (this.overlay) this.renderOverlay();
  }

  private openCard(card: CardInstance): void {
    this.selectedOverlayCard = card;
    this.overlay = "card";
    this.renderBoard();
  }

  private inspectZoneCard(card: CardInstance | null): void {
    if (card && card.position !== "set-defense" && !(card.definition.type === "Trap" && card.setTurn !== null)) this.openCard(card);
  }

  private renderOverlay(): void {
    if (!this.overlay || !this.state) return;
    const overlay = this.overlay;
    this.add.rectangle(800, 450, 1600, 900, 0x080706, 0.78).setInteractive();
    this.add.image(800, 450, "dark-panel").setDisplaySize(900, 720).setAlpha(0.99);
    this.add.image(800, 450, "well-panel").setDisplaySize(872, 692).setAlpha(0.65);
    const close = (): void => { this.overlay = null; this.selectedOverlayCard = null; this.renderBoard(); };
    if (overlay === "settings") {
      this.label(800, 240, "SETTINGS", 38, palette.gold);
      this.add.image(800, 290, "gold-divider").setDisplaySize(450, 24);
      this.label(800, 355, "SELECT LANGUAGE", 24, palette.ink);
      const selected = getLanguage();
      this.button(800, 425, 380, "TURKISH", () => { setLanguage("tr"); this.renderBoard(); });
      this.button(800, 485, 380, "ENGLISH", () => { setLanguage("en"); this.renderBoard(); });
      this.button(800, 545, 380, "SPANISH", () => { setLanguage("es"); this.renderBoard(); });
      this.label(800, 585, `${t("LANGUAGE")} · ${t(selected === "tr" ? "TURKISH" : selected === "es" ? "SPANISH" : "ENGLISH")}`, 18, palette.gold);
      this.button(800, 640, 200, "CLOSE", close);
      return;
    }
    if (overlay === "credits") return;
    if (overlay === "card" && this.selectedOverlayCard) {
      const card = this.selectedOverlayCard;
      const definition = card.definition;
      this.label(800, 150, definition.name, 34, palette.gold);
      this.add.image(800, 190, "gold-divider").setDisplaySize(480, 24);
      this.label(800, 224, `${definition.type.toUpperCase()}   ·   ${definition.apCost ?? "—"} AP   ·   EFFECT ${definition.effectStatus.toUpperCase()}`, 17, palette.ink);
      if (definition.type === "Monster") this.label(800, 264, `ATK  ${definition.attack ?? "—"}     /     DEF  ${definition.defense ?? "—"}`, 22, palette.gold);
      const text = cardDescription(card);
      const body = this.add.text(430, 310, text, { color: "#e6dac5", fontFamily: "Crimson, Georgia, serif", fontSize: "20px", lineSpacing: 5, wordWrap: { width: 740, useAdvancedWrap: true } }).setOrigin(0, 0);
      const visibleHeight = 420;
      const maskShape = this.add.graphics({ x: 420, y: 300 }).setAlpha(0);
      maskShape.fillRect(0, 0, 760, visibleHeight);
      body.setMask(maskShape.createGeometryMask());
      if (body.height > visibleHeight) this.label(800, 742, "Scroll to read the full card text.", 13, palette.muted);
      this.input.on("wheel", (_pointer: Phaser.Input.Pointer, _objects: Phaser.GameObjects.GameObject[], _dx: number, dy: number) => {
        if (this.overlay === "card") body.y = Phaser.Math.Clamp(body.y - dy * 0.5, 310 - (body.height - visibleHeight), 310);
      });
      this.label(800, 760, definition.effectStatus === "unsupported" ? "This card's effect is not available in this build." : "Effect support is partial.", 15, palette.muted);
      this.button(800, 805, 180, "CLOSE", close);
      return;
    }
    if (overlay === "deck" || overlay === "graveyard" || overlay === "exile") {
      const title = overlay === "deck" ? "DECK CONTENTS" : overlay === "graveyard" ? "GRAVEYARD" : "EXILE";
      const cards = overlay === "deck" ? [...this.active().deck].reverse() : this.active()[overlay];
      this.label(800, 130, `${title}  ·  ${cards.length} CARDS`, 28, palette.gold);
      if (cards.length === 0) this.label(800, 260, "This area is empty.", 20, palette.muted);
      cards.slice(0, 20).forEach((card, index) => {
        const column = Math.floor(index / 10); const row = index % 10;
        const x = 590 + column * 430; const y = 190 + row * 48;
        this.add.image(x, y, "well-panel").setDisplaySize(390, 40).setAlpha(0.8);
        this.label(x - 170, y, `${String(index + 1).padStart(2, "0")}  ${card.definition.name}`, 15, palette.ink, 0);
        this.label(x + 170, y, `${card.definition.type}  ·  ${card.definition.apCost ?? "—"} AP`, 12, palette.muted, 1);
        const hit = this.add.rectangle(x, y, 390, 40, 0xffffff, 0).setInteractive({ useHandCursor: true });
        hit.on("pointerdown", () => this.openCard(card));
      });
      this.label(800, 700, "Select a card to read its full text and stats.", 14, palette.muted);
      this.button(800, 780, 180, "CLOSE", close);
    }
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
    this.message = `${card.definition.name} selected. Choose a legal zone to play or set it; tap again to inspect.`;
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
    const selected = this.selectedHand();
    if (!selected && this.active().supports[index]) { this.openCard(this.active().supports[index]!); return; }
    if (!selected) return;
    const type = selected.card.definition.type;
    const result = type === "Trap" ? setTrap(state, selected.index, index) : playSupportCard(state, selected.index, index);
    this.message = result.message; if (result.ok) this.sound.play("sfx-slam", { volume: 0.5 }); this.renderBoard();
  }
}
