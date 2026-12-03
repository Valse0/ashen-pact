import Phaser from "phaser";
import { attackDirect, attackMonster, changeBattlePosition, playSupportCard, setTrap, summonMonster } from "../domain/actions";
import { advancePhase, confirmHandoff, createDuel, rerollActionDice } from "../domain/duel";
import { seededRandom } from "../domain/random";
import type { BattlePosition, CardInstance, DuelState, PlayerState } from "../domain/types";
import { GAME_HEIGHT, GAME_WIDTH } from "../config";

const palette = {
  ink: "#eee3cc", muted: "#ab9d83", gold: "#ddb66d", ember: "#c85c37",
  dark: 0x15130f, panel: 0x27221a, stone: 0x40372a, edge: 0x8b7149,
  red: "#d47a5b", blue: "#85a8b5", green: "#89a97c",
};

export class BootScene extends Phaser.Scene {
  private state: DuelState | null = null;
  private random = seededRandom(1);
  private message = "";
  private chosenPosition: BattlePosition = "attack";
  private attackMode = false;

  constructor() { super("BootScene"); }

  preload(): void {
    this.load.image("zone-slot", "/assets/pixel-ui-kit/card_battle/slot_idle.png");
    this.load.image("zone-selected", "/assets/pixel-ui-kit/card_battle/slot_selected.png");
    this.load.image("button-wide", "/assets/pixel-ui-kit/card_battle/button_wide_normal.png");
    this.load.image("button-pressed", "/assets/pixel-ui-kit/card_battle/button_wide_pressed.png");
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
      color, fontFamily: "Georgia, serif", fontSize: `${size}px`,
      fontStyle: size > 20 ? "bold" : "normal", align: "left",
      wordWrap: { width: 430, useAdvancedWrap: true },
    }).setOrigin(originX, 0.5);
  }

  private button(x: number, y: number, width: number, text: string, callback: () => void, enabled = true): void {
    const image = this.add.image(x, y, enabled ? "button-wide" : "button-pressed")
      .setDisplaySize(width, 40).setAlpha(enabled ? 1 : 0.55).setInteractive({ useHandCursor: true });
    this.add.text(x, y, text, { color: enabled ? "#f4e8d0" : "#c0b298", fontFamily: "Georgia, serif", fontSize: "16px", fontStyle: "bold" }).setOrigin(0.5);
    image.on("pointerdown", () => { if (enabled) callback(); });
  }

  private renderStart(): void {
    this.clear(); this.background();
    this.label(GAME_WIDTH / 2, 265, "ASHEN PACT", 68, palette.gold);
    this.label(GAME_WIDTH / 2, 335, "THE FOUR DICE DECIDE", 22, palette.muted);
    this.label(GAME_WIDTH / 2, 442, "A local hot-seat duel for two players", 26);
    this.label(GAME_WIDTH / 2, 492, "98 active cards · 3,000 HP · roll, summon, battle", 20, palette.muted);
    this.button(GAME_WIDTH / 2, 610, 260, "BEGIN DUEL", () => this.startDuel());
    this.label(GAME_WIDTH / 2, 690, "Tap or click to play · Select a card, then choose an open zone", 16, palette.muted);
  }

  private startDuel(): void {
    const seed = Math.floor(Date.now() % 0x7fffffff);
    this.random = seededRandom(seed);
    this.state = createDuel(seed);
    this.message = "Choose a card in your hand, then place a Monster during a Main Phase.";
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
    const color = player.id === 0 ? palette.red : palette.blue;
    this.add.rectangle(250, y, 330, 48, palette.panel, 0.93).setStrokeStyle(active ? 2 : 1, active ? 0xd4ae66 : 0x655741);
    this.add.circle(100, y, 12, Number(`0x${color.slice(1)}`));
    this.label(126, y - 10, `${player.name}${active ? " · ACTIVE" : ""}`, 16, active ? palette.gold : palette.muted, 0);
    this.label(126, y + 11, `HP ${player.hp}     AP ${player.ap}     DECK ${player.deck.length}     GY ${player.graveyard.length}`, 14, palette.ink, 0);
  }

  private zone(x: number, y: number, width: number, height: number, card: CardInstance | null, hidden: boolean, click: () => void, selected = false): void {
    const image = this.add.image(x, y, selected ? "zone-selected" : "zone-slot").setDisplaySize(width, height);
    image.setInteractive({ useHandCursor: true }); image.on("pointerdown", click);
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
    this.label(110, 737, `${this.active().name} · HAND (${hand.length}/7)`, 15, palette.muted, 0);
    const cardWidth = Math.min(168, 1120 / Math.max(hand.length, 1));
    const gap = cardWidth + 10;
    hand.forEach((card, index) => {
      const x = GAME_WIDTH / 2 + (index - (hand.length - 1) / 2) * gap;
      const selected = card.instanceId === state.selectedInstanceId;
      const bg = this.add.rectangle(x, 808, cardWidth, 112, selected ? 0x4a3a25 : 0x28231c, 1).setStrokeStyle(selected ? 3 : 1, selected ? 0xe3bf76 : 0x8c714c);
      bg.setInteractive({ useHandCursor: true }); bg.on("pointerdown", () => this.selectCard(index));
      const name = card.definition.name.length > 17 ? `${card.definition.name.slice(0, 15)}…` : card.definition.name;
      this.label(x, 778, name, 13, palette.ink);
      this.label(x, 801, card.definition.type.toUpperCase(), 11, palette.muted);
      if (card.definition.type === "Monster") this.label(x, 826, `${card.definition.attack ?? "?"} / ${card.definition.defense ?? "?"}`, 12, palette.gold);
      this.label(x, 848, `${card.definition.apCost ?? "?"} AP`, 11, palette.muted);
    });
  }

  private renderHud(): void {
    if (!this.state) return;
    const state = this.state;
    this.playerHud(this.opponent(), 99, false);
    this.playerHud(this.active(), 707, true);
    this.add.rectangle(800, 448, 1460, 3, 0x94794c, 0.7);
    this.label(800, 420, `TURN ${state.turn}  ·  ${state.phase.toUpperCase()} PHASE`, 20, palette.gold);
    const dice = state.dice ? state.dice.join("  ·  ") : "—  ·  —  ·  —  ·  —";
    this.label(800, 467, `FOUR DICE     ${dice}`, 16, palette.ink);
    this.label(800, 491, `AP RESERVE  ${this.active().ap} / 1500`, 15, palette.muted);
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
      rerollActionDice(state, this.random); this.message = "The second dice result is final."; this.renderBoard();
    }, state.phase === "AP" && !this.active().hasUsedReroll);
    this.button(860, 448, 145, "CHANGE STANCE", () => {
      const zone = this.active().monsters.findIndex((card) => card?.instanceId === state.selectedInstanceId);
      const result = changeBattlePosition(state, zone);
      this.message = result.message; this.renderBoard();
    }, state.phase === "Main 1" || state.phase === "Main 2");
    this.button(1050, 448, 190, state.phase === "End" ? "END TURN" : "NEXT PHASE", () => {
      advancePhase(state, this.random); this.message = ""; this.renderBoard();
    }, state.winner === null && !state.handoffPending);
    this.button(1180, 707, 120, "DECK TOP", () => this.showMessage(`Top card: ${this.active().deck.at(-1)?.definition.name ?? "deck empty"}.`));
    this.button(1315, 707, 125, "MY GRAVE", () => this.showMessage(`Your Graveyard: ${this.active().graveyard.map((card) => card.definition.name).join(", ") || "empty"}.`));
    this.button(1450, 707, 135, "EXILE", () => this.showMessage(`Exile: ${this.active().exile.map((card) => card.definition.name).join(", ") || "empty"}.`));
  }

  private renderLog(): void {
    if (!this.state) return;
    const events = this.state.events.slice(0, 3);
    events.forEach((event, index) => {
      this.label(1460, 75 + index * 19, event.message.slice(0, 43), 11, index === 0 ? palette.ink : palette.muted, 1);
    });
  }

  private renderBoard(): void {
    if (!this.state) return;
    this.clear(); this.background();
    this.label(GAME_WIDTH / 2, 48, "ASHEN PACT", 24, palette.gold);
    this.renderZones(); this.renderHud(); this.renderHand(); this.renderLog();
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
      this.message = result.message; this.renderBoard(); return;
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
    this.message = result.message; this.attackMode = false; state.selectedInstanceId = null; this.renderBoard();
  }

  private clickSupportZone(index: number): void {
    const state = this.state; if (!state) return;
    const selected = this.selectedHand(); if (!selected) return;
    const type = selected.card.definition.type;
    const result = type === "Trap" ? setTrap(state, selected.index, index) : playSupportCard(state, selected.index, index);
    this.message = result.message; this.renderBoard();
  }
}
