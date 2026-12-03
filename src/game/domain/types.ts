import type { CardDefinition, CardType } from "../../cards/data/cards";

export type TurnPhase = "Draw" | "AP" | "Upkeep" | "Main 1" | "Battle" | "Main 2" | "End";
export type BattlePosition = "attack" | "defense" | "set-defense";
export type PlayerId = 0 | 1;

export interface CardInstance {
  readonly instanceId: string;
  readonly definition: CardDefinition;
  readonly owner: PlayerId;
  position: BattlePosition | "backrow" | "hand" | "deck" | "graveyard";
  setTurn: number | null;
  summonedTurn: number | null;
  positionChangedTurn: number | null;
  attacksThisTurn: number;
}

export interface PlayerState {
  readonly id: PlayerId;
  readonly name: string;
  hp: number;
  ap: number;
  deck: CardInstance[];
  hand: CardInstance[];
  monsters: Array<CardInstance | null>;
  supports: Array<CardInstance | null>;
  graveyard: CardInstance[];
  exile: CardInstance[];
  hasNormalSummoned: boolean;
  monsterSummonsThisTurn: number;
  hasUsedReroll: boolean;
  isFirstTurn: boolean;
}

export interface DuelEvent {
  readonly message: string;
  readonly turn: number;
}

export interface DuelState {
  players: [PlayerState, PlayerState];
  activePlayer: PlayerId;
  firstPlayer: PlayerId;
  turn: number;
  phase: TurnPhase;
  dice: [number, number, number, number] | null;
  apBeforeRoll: number;
  selectedInstanceId: string | null;
  winner: PlayerId | null;
  handoffPending: boolean;
  events: DuelEvent[];
  nextInstance: number;
  readonly seed: number;
}

export interface BattleResult {
  readonly events: string[];
  readonly winner: PlayerId | null;
}

export interface CardMoveIntent {
  readonly cardIndex: number;
  readonly destinationType: CardType;
  readonly monsterPosition?: BattlePosition;
}
