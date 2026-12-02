import Phaser from "phaser";
import { BootScene } from "./scenes/BootScene";
export const GAME_WIDTH=1600;
export const GAME_HEIGHT=900;
export const gameConfig:Phaser.Types.Core.GameConfig={type:Phaser.AUTO,parent:"game-root",width:GAME_WIDTH,height:GAME_HEIGHT,backgroundColor:"#111014",scene:[BootScene],scale:{mode:Phaser.Scale.FIT,autoCenter:Phaser.Scale.CENTER_BOTH,width:GAME_WIDTH,height:GAME_HEIGHT},input:{activePointers:3},render:{antialias:true,pixelArt:false,roundPixels:true}};
