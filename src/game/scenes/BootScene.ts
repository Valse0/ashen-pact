import Phaser from "phaser";
import { GAME_HEIGHT,GAME_WIDTH } from "../config";
export class BootScene extends Phaser.Scene {
 constructor(){super("BootScene");}
 create():void{
  this.cameras.main.setBackgroundColor("#111014");
  this.add.text(GAME_WIDTH/2,GAME_HEIGHT/2-28,"ASHEN PACT",{color:"#e8dfcf",fontFamily:"Georgia,serif",fontSize:"54px",fontStyle:"bold",letterSpacing:8}).setOrigin(.5);
  this.add.text(GAME_WIDTH/2,GAME_HEIGHT/2+38,"GAME FOUNDATION READY",{color:"#a99a83",fontFamily:"Arial,sans-serif",fontSize:"18px",letterSpacing:4}).setOrigin(.5);
  this.add.text(GAME_WIDTH/2,GAME_HEIGHT-42,"Playable duel implementation starts from the project brief.",{color:"#71695f",fontFamily:"Arial,sans-serif",fontSize:"14px"}).setOrigin(.5);
 }
}
