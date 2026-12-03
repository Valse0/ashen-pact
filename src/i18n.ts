export type GameLanguage = "tr" | "en" | "es";

const translations: Record<Exclude<GameLanguage, "en">, Record<string, string>> = {
  tr: {
    "THE TABLE IS SET. THE DICE DECIDE.": "Masa hazır. Zarlar karar verecek.", "ROLL FOR INITIATIVE": "İLK HAMLE İÇİN ZAR AT", "A LOCAL DUEL FOR TWO": "İki kişilik yerel düello",
    "Build your opening hand, command the action dice,\nand claim the field one card at a time.": "Başlangıç elini kur, eylem zarlarını yönet\nve sahayı kart kart ele geçir.", "98 ACTIVE CARDS": "98 AKTİF KART", "3,000 LIFE EACH": "3.000 CAN PUANI", "FOUR ACTION DICE": "DÖRT EYLEM ZARI",
    "Click or tap to begin your duel": "Düelloya başlamak için tıkla veya dokun", PLAY: "OYNA", SETTINGS: "AYARLAR", CREDITS: "JENERİK", QUIT: "ÇIKIŞ",
    LANGUAGE: "DİL", TURKISH: "TÜRKÇE", ENGLISH: "İNGİLİZCE", SPANISH: "İSPANYOLCA", BACK: "GERİ", "SELECT LANGUAGE": "DİL SEÇ", "Turkish language selected.": "Türkçe seçildi.", "English language selected.": "İngilizce seçildi.", "Spanish language selected.": "İspanyolca seçildi.",
    "You can close this tab to leave the game.": "Oyundan çıkmak için bu sekmeyi kapatabilirsin.", "A local card duel · Built with Phaser": "Yerel kart düellosu · Phaser ile geliştirildi", "PLAYER I": "OYUNCU I", "PLAYER II": "OYUNCU II", ACTIVE: "SIRASI", TURN: "TUR", PHASE: "AŞAMA", NEXT: "SONRAKİ",
    "Opponent's Draw": "Rakibin Çekişi", Draw: "Çekiş", AP: "EP", Upkeep: "Bakım", "Main 1": "Ana 1", Battle: "Savaş", "Main 2": "Ana 2", End: "Bitiş",
    "ACTION DICE  ·  FOUR INDEPENDENT ROLLS": "EYLEM ZARLARI · DÖRT BAĞIMSIZ ATIŞ", TOTAL: "TOPLAM", RESERVE: "YEDEK", LIFE: "CAN", DECK: "DESTE", GY: "MEZ", EX: "SÜRG",
    "RIVAL MONSTERS": "RAKİP CANAVARLARI", "RIVAL SUPPORT": "RAKİP DESTEKLERİ", "YOUR SUPPORT": "DESTEKLERİN", "YOUR MONSTERS": "CANAVARLARIN", "YOUR HAND": "ELİN", "TAP A CARD TO SELECT, TAP AGAIN TO INSPECT": "SEÇMEK İÇİN KARTA, İNCELEMEK İÇİN TEKRAR DOKUN", "OPPONENT HAND": "RAKİBİN ELİ",
    "ATTACK MODE": "SALDIRI MODU", "CANCEL ATTACK": "SALDIRIYI İPTAL ET", "SUMMON: ATTACK": "ÇAĞIR: SALDIRI", "SUMMON: DEFENSE": "ÇAĞIR: SAVUNMA", "SUMMON: SET": "KAPALI KOY", "REROLL DICE": "ZARLARI TEKRAR AT", "CHANGE STANCE": "DURUŞU DEĞİŞTİR", "END TURN": "TURU BİTİR", "NEXT PHASE": "SONRAKİ AŞAMA", GRAVE: "MEZARLIK", EXILE: "SÜRGÜN",
    MONSTER: "CANAVAR", SPELL: "BÜYÜ", TRAP: "TUZAK", RELIC: "KALINTI", "FACE DOWN": "KAPALI", ATTACK: "SALDIRI", DEFENSE: "SAVUNMA", CLOSE: "KAPAT", "DECK CONTENTS": "DESTE İÇERİĞİ", GRAVEYARD: "MEZARLIK", "This area is empty.": "Bu alan boş.", "Select a card to read its full text and stats.": "Tam metni ve özellikleri için kart seç.", "Scroll to read the full card text.": "Kart metninin devamı için kaydır.", "This card's effect is not available in this build.": "Bu kartın etkisi bu sürümde desteklenmiyor.", "Effect support is partial.": "Etki desteği kısmi.",
    "PASS TO": "SIRANI DEVRET:", "Keep the incoming hand hidden until the new player is ready.": "Yeni oyuncu hazır olana kadar elini gizli tut.", "READY · REVEAL HAND": "HAZIR · ELİ GÖSTER", WINS: "KAZANDI", "NEW DUEL": "YENİ DÜELLO", EFFECT: "ETKİ", ATK: "SALDIRI", DEF: "SAVUNMA", "First-player roll:": "İlk oyuncu zarı:",
  },
  es: {
    "THE TABLE IS SET. THE DICE DECIDE.": "La mesa está lista. Los dados decidirán.", "ROLL FOR INITIATIVE": "TIRAR POR LA INICIATIVA", "A LOCAL DUEL FOR TWO": "Duelo local para dos",
    "Build your opening hand, command the action dice,\nand claim the field one card at a time.": "Prepara tu mano inicial, domina los dados de acción\ny conquista el campo carta a carta.", "98 ACTIVE CARDS": "98 CARTAS ACTIVAS", "3,000 LIFE EACH": "3.000 DE VIDA CADA UNO", "FOUR ACTION DICE": "CUATRO DADOS DE ACCIÓN",
    "Click or tap to begin your duel": "Haz clic o toca para comenzar el duelo", PLAY: "JUGAR", SETTINGS: "AJUSTES", CREDITS: "CRÉDITOS", QUIT: "SALIR",
    LANGUAGE: "IDIOMA", TURKISH: "TURCO", ENGLISH: "INGLÉS", SPANISH: "ESPAÑOL", BACK: "VOLVER", "SELECT LANGUAGE": "ELEGIR IDIOMA", "Turkish language selected.": "Idioma turco seleccionado.", "English language selected.": "Idioma inglés seleccionado.", "Spanish language selected.": "Idioma español seleccionado.",
    "You can close this tab to leave the game.": "Puedes cerrar esta pestaña para salir del juego.", "A local card duel · Built with Phaser": "Duelo local de cartas · Hecho con Phaser", "PLAYER I": "JUGADOR I", "PLAYER II": "JUGADOR II", ACTIVE: "ACTIVO", TURN: "TURNO", PHASE: "FASE", NEXT: "SIGUIENTE",
    "Opponent's Draw": "Robo del rival", Draw: "Robo", AP: "PA", Upkeep: "Mantenimiento", "Main 1": "Principal 1", Battle: "Combate", "Main 2": "Principal 2", End: "Final",
    "ACTION DICE  ·  FOUR INDEPENDENT ROLLS": "DADOS DE ACCIÓN · CUATRO TIRADAS INDEPENDIENTES", TOTAL: "TOTAL", RESERVE: "RESERVA", LIFE: "VIDA", DECK: "MAZO", GY: "CEM", EX: "EXI",
    "RIVAL MONSTERS": "MONSTRUOS RIVALES", "RIVAL SUPPORT": "APOYO RIVAL", "YOUR SUPPORT": "TU APOYO", "YOUR MONSTERS": "TUS MONSTRUOS", "YOUR HAND": "TU MANO", "TAP A CARD TO SELECT, TAP AGAIN TO INSPECT": "TOCA UNA CARTA PARA ELEGIRLA; OTRA VEZ PARA INSPECCIONARLA", "OPPONENT HAND": "MANO DEL RIVAL",
    "ATTACK MODE": "MODO DE ATAQUE", "CANCEL ATTACK": "CANCELAR ATAQUE", "SUMMON: ATTACK": "INVOCAR: ATAQUE", "SUMMON: DEFENSE": "INVOCAR: DEFENSA", "SUMMON: SET": "COLOCAR BOCA ABAJO", "REROLL DICE": "VOLVER A TIRAR", "CHANGE STANCE": "CAMBIAR POSICIÓN", "END TURN": "TERMINAR TURNO", "NEXT PHASE": "SIGUIENTE FASE", GRAVE: "CEMENTERIO", EXILE: "EXILIO",
    MONSTER: "MONSTRUO", SPELL: "HECHIZO", TRAP: "TRAMPA", RELIC: "RELIQUIA", "FACE DOWN": "BOCA ABAJO", ATTACK: "ATAQUE", DEFENSE: "DEFENSA", CLOSE: "CERRAR", "DECK CONTENTS": "CONTENIDO DEL MAZO", GRAVEYARD: "CEMENTERIO", "This area is empty.": "Esta zona está vacía.", "Select a card to read its full text and stats.": "Elige una carta para leer el texto y sus estadísticas.", "Scroll to read the full card text.": "Desplázate para leer el texto completo.", "This card's effect is not available in this build.": "El efecto de esta carta no está disponible en esta versión.", "Effect support is partial.": "La compatibilidad con efectos es parcial.",
    "PASS TO": "TURNO DE:", "Keep the incoming hand hidden until the new player is ready.": "La mano del siguiente jugador permanece oculta hasta que esté listo.", "READY · REVEAL HAND": "LISTO · MOSTRAR MANO", WINS: "GANA", "NEW DUEL": "NUEVO DUELO", EFFECT: "EFECTO", ATK: "ATQ", DEF: "DEF", "First-player roll:": "Tirada del primer jugador:",
  },
};

export function getLanguage(): GameLanguage {
  const stored = localStorage.getItem("ashen-pact-language");
  return stored === "en" || stored === "es" ? stored : "tr";
}

export function setLanguage(language: GameLanguage): void {
  localStorage.setItem("ashen-pact-language", language);
}

export function t(text: string, language = getLanguage()): string {
  if (language === "en") return text;
  const dictionary = translations[language];
  const exact = dictionary[text];
  if (exact) return exact;
  let result = text;
  for (const [source, target] of Object.entries(dictionary)) {
    if (source.length > 3 && result.includes(source)) result = result.replaceAll(source, target);
  }
  return result;
}
