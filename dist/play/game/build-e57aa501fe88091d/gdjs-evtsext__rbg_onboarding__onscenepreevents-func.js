
if (typeof gdjs.evtsExt__RBG_Onboarding__onScenePreEvents !== "undefined") {
  gdjs.evtsExt__RBG_Onboarding__onScenePreEvents.registeredGdjsCallbacks.forEach(callback =>
    gdjs._unregisterCallback(callback)
  );
}

gdjs.evtsExt__RBG_Onboarding__onScenePreEvents = {};
gdjs.evtsExt__RBG_Onboarding__onScenePreEvents.idToCallbackMap = new Map();


gdjs.evtsExt__RBG_Onboarding__onScenePreEvents.userFunc0x1a68820 = function GDJSInlineCode(runtimeScene, eventsFunctionContext) {
"use strict";
/* Embedded into the GDevelop source by build-onboarding.py. No network dependency. */
(function (scene) {
  const game = scene.getGame();
  if (!game.__rbgOnboarding) {
    const catalog = {"Language": {"en": "Language", "de": "Sprache", "fr": "Langue", "es": "Idioma"}, "Replay tutorial": {"en": "Replay tutorial", "de": "Tutorial wiederholen", "fr": "Revoir le tutoriel", "es": "Repetir tutorial"}, "Flight briefing": {"en": "Flight briefing", "de": "Flugeinweisung", "fr": "Briefing de vol", "es": "Instrucciones de vuelo"}, "COMMANDER": {"en": "COMMANDER", "de": "KOMMANDANT", "fr": "COMMANDANT", "es": "COMANDANTE"}, "Welcome, pilot!": {"en": "Welcome, pilot!", "de": "Willkommen, Pilot!", "fr": "Bienvenue, pilote !", "es": "¡Bienvenido, piloto!"}, "I’m your commander. Protect Earth and keep your ship in orbit. The action is paused while we go through your flight briefing.": {"en": "I’m your commander. Protect Earth and keep your ship in orbit. The action is paused while we go through your flight briefing.", "de": "Ich bin dein Kommandant. Beschütze die Erde und halte dein Schiff in der Umlaufbahn. Während der Einweisung ist das Spiel pausiert.", "fr": "Je suis votre commandant. Protégez la Terre et maintenez votre vaisseau en orbite. Le jeu est en pause pendant ce briefing.", "es": "Soy tu comandante. Protege la Tierra y mantén tu nave en órbita. La partida está pausada durante estas instrucciones."}, "Steer your ship": {"en": "Steer your ship", "de": "Steuere dein Schiff", "fr": "Pilotez votre vaisseau", "es": "Pilota tu nave"}, "Use the on-screen controls, or choose direct touch in Settings and guide your ship with your finger. On a computer, use your selected keyboard, mouse or gamepad controls.": {"en": "Use the on-screen controls, or choose direct touch in Settings and guide your ship with your finger. On a computer, use your selected keyboard, mouse or gamepad controls.", "de": "Nutze die Bildschirmsteuerung oder wähle in den Einstellungen die direkte Touch-Steuerung und lenke mit dem Finger. Am Computer nutzt du die gewählte Tastatur-, Maus- oder Gamepad-Steuerung.", "fr": "Utilisez les commandes à l’écran ou choisissez le contrôle tactile direct dans les paramètres pour piloter avec le doigt. Sur ordinateur, utilisez les commandes clavier, souris ou manette choisies.", "es": "Usa los controles en pantalla o elige el control táctil directo en Ajustes para guiar la nave con el dedo. En ordenador, usa los controles de teclado, ratón o mando que hayas elegido."}, "Stay in orbit": {"en": "Stay in orbit", "de": "Bleib in der Umlaufbahn", "fr": "Restez en orbite", "es": "Mantente en órbita"}, "Keep moving around Earth. Do not fly into the planet! Leave enough room to turn and avoid incoming rocks and enemies.": {"en": "Keep moving around Earth. Do not fly into the planet! Leave enough room to turn and avoid incoming rocks and enemies.", "de": "Fliege weiter um die Erde. Kollidiere nicht mit dem Planeten! Lass dir genug Platz zum Wenden und weiche Asteroiden und Gegnern aus.", "fr": "Continuez à tourner autour de la Terre. Ne percutez pas la planète ! Gardez de la place pour tourner et éviter les astéroïdes et les ennemis.", "es": "Sigue moviéndote alrededor de la Tierra. ¡No choques con el planeta! Deja espacio para girar y esquivar asteroides y enemigos."}, "Boost and fire": {"en": "Boost and fire", "de": "Schub und Feuer", "fr": "Accélérez et tirez", "es": "Acelera y dispara"}, "Use boost to change your course and escape danger. Fire at asteroids and enemies before they reach Earth. In direct-touch mode, holding your finger guides, boosts and fires.": {"en": "Use boost to change your course and escape danger. Fire at asteroids and enemies before they reach Earth. In direct-touch mode, holding your finger guides, boosts and fires.", "de": "Nutze den Schub, um den Kurs zu ändern und Gefahren zu entkommen. Schieße auf Asteroiden und Gegner, bevor sie die Erde erreichen. Bei direkter Touch-Steuerung lenkst, beschleunigst und schießt du durch Gedrückthalten.", "fr": "Utilisez la propulsion pour changer de cap et échapper au danger. Tirez sur les astéroïdes et les ennemis avant qu’ils atteignent la Terre. En contrôle tactile direct, maintenez le doigt pour piloter, accélérer et tirer.", "es": "Usa el impulso para cambiar de rumbo y escapar del peligro. Dispara a asteroides y enemigos antes de que lleguen a la Tierra. En control táctil directo, mantén el dedo para dirigir, acelerar y disparar."}, "Ready for launch": {"en": "Ready for launch", "de": "Bereit zum Start", "fr": "Prêt au décollage", "es": "Listo para despegar"}, "Watch your ship and Earth shields. Collect gold during your run to unlock trails. You can replay this briefing from Settings. Ready? Let’s defend Earth!": {"en": "Watch your ship and Earth shields. Collect gold during your run to unlock trails. You can replay this briefing from Settings. Ready? Let’s defend Earth!", "de": "Achte auf die Schilde deines Schiffs und der Erde. Sammle Gold, um Triebwerksspuren freizuschalten. Du kannst diese Einweisung in den Einstellungen wiederholen. Bereit? Verteidigen wir die Erde!", "fr": "Surveillez les boucliers du vaisseau et de la Terre. Ramassez de l’or pour débloquer des traînées. Ce briefing reste accessible dans les paramètres. Prêt ? Défendons la Terre !", "es": "Vigila los escudos de tu nave y de la Tierra. Recoge oro para desbloquear estelas. Puedes repetir estas instrucciones en Ajustes. ¿Listo? ¡Defendamos la Tierra!"}, "Skip tutorial": {"en": "Skip tutorial", "de": "Tutorial überspringen", "fr": "Passer le tutoriel", "es": "Omitir tutorial"}, "Launch": {"en": "Launch", "de": "Starten", "fr": "Décoller", "es": "Despegar"}, "Next": {"en": "Next", "de": "Weiter", "fr": "Suivant", "es": "Siguiente"}, "PLAY": {"en": "PLAY", "de": "SPIELEN", "fr": "JOUER", "es": "JUGAR"}, "START": {"en": "START", "de": "START", "fr": "JOUER", "es": "EMPEZAR"}, "BACK": {"en": "BACK", "de": "ZURÜCK", "fr": "RETOUR", "es": "VOLVER"}, "SKIP": {"en": "SKIP", "de": "ÜBERSPRINGEN", "fr": "PASSER", "es": "OMITIR"}, "CREDITS": {"en": "CREDITS", "de": "MITWIRKENDE", "fr": "CRÉDITS", "es": "CRÉDITOS"}, "SETTINGS": {"en": "SETTINGS", "de": "EINSTELLUNGEN", "fr": "PARAMÈTRES", "es": "AJUSTES"}, "HANGAR": {"en": "HANGAR", "de": "HANGAR", "fr": "HANGAR", "es": "HANGAR"}, "MUSIC": {"en": "MUSIC", "de": "MUSIK", "fr": "MUSIQUE", "es": "MÚSICA"}, "SOUND": {"en": "SOUND", "de": "TON", "fr": "SON", "es": "SONIDO"}, "CONTROLS": {"en": "CONTROLS", "de": "STEUERUNG", "fr": "COMMANDES", "es": "CONTROLES"}, "MUSIC VOLUME": {"en": "MUSIC VOLUME", "de": "MUSIKLAUTSTÄRKE", "fr": "VOLUME MUSIQUE", "es": "VOLUMEN MÚSICA"}, "ON": {"en": "ON", "de": "AN", "fr": "ACTIVÉ", "es": "SÍ"}, "OFF": {"en": "OFF", "de": "AUS", "fr": "DÉSACTIVÉ", "es": "NO"}, "KEYBOARD + MOUSE • GAMEPAD • TOUCH": {"en": "KEYBOARD + MOUSE • GAMEPAD • TOUCH", "de": "TASTATUR + MAUS • GAMEPAD • TOUCH", "fr": "CLAVIER + SOURIS • MANETTE • TACTILE", "es": "TECLADO + RATÓN • MANDO • TÁCTIL"}, "SUBMIT": {"en": "SUBMIT", "de": "SENDEN", "fr": "ENVOYER", "es": "ENVIAR"}, "CANCEL": {"en": "CANCEL", "de": "ABBRECHEN", "fr": "ANNULER", "es": "CANCELAR"}, "RESUME": {"en": "RESUME", "de": "WEITER", "fr": "REPRENDRE", "es": "CONTINUAR"}, "PAUSED": {"en": "PAUSED", "de": "PAUSE", "fr": "PAUSE", "es": "PAUSA"}, "MAIN MENU": {"en": "MAIN MENU", "de": "HAUPTMENÜ", "fr": "MENU PRINCIPAL", "es": "MENÚ PRINCIPAL"}, "RETURN TO MENU": {"en": "RETURN TO MENU", "de": "ZUM MENÜ", "fr": "RETOUR AU MENU", "es": "VOLVER AL MENÚ"}, "QUIT TO MENU?": {"en": "QUIT TO MENU?", "de": "ZURÜCK ZUM MENÜ?", "fr": "REVENIR AU MENU ?", "es": "¿VOLVER AL MENÚ?"}, "YES": {"en": "YES", "de": "JA", "fr": "OUI", "es": "SÍ"}, "NO": {"en": "NO", "de": "NEIN", "fr": "NON", "es": "NO"}, "DANGER!": {"en": "DANGER!", "de": "GEFAHR!", "fr": "DANGER !", "es": "¡PELIGRO!"}, "SHIP": {"en": "SHIP", "de": "SCHIFF", "fr": "VAISSEAU", "es": "NAVE"}, "EARTH": {"en": "EARTH", "de": "ERDE", "fr": "TERRE", "es": "TIERRA"}, "SCORE": {"en": "SCORE", "de": "PUNKTE", "fr": "SCORE", "es": "PUNTOS"}, "TIME": {"en": "TIME", "de": "ZEIT", "fr": "TEMPS", "es": "TIEMPO"}, "LIFE": {"en": "LIFE", "de": "LEBEN", "fr": "VIE", "es": "VIDA"}, "HEALTH": {"en": "HEALTH", "de": "ZUSTAND", "fr": "SANTÉ", "es": "SALUD"}, "TRY AGAIN": {"en": "TRY AGAIN", "de": "NOCH EINMAL", "fr": "RÉESSAYER", "es": "REINTENTAR"}, "MENU": {"en": "MENU", "de": "MENÜ", "fr": "MENU", "es": "MENÚ"}, "SUBMIT SCORE": {"en": "SUBMIT SCORE", "de": "PUNKTE SENDEN", "fr": "ENVOYER LE SCORE", "es": "ENVIAR PUNTUACIÓN"}, "FINAL SCORE": {"en": "FINAL SCORE", "de": "ENDPUNKTE", "fr": "SCORE FINAL", "es": "PUNTOS"}, "SURVIVAL TIME": {"en": "SURVIVAL TIME", "de": "FLUGZEIT", "fr": "DURÉE", "es": "TIEMPO"}, "ORBIT LOST": {"en": "ORBIT LOST", "de": "ORBIT VERLOREN", "fr": "ORBITE PERDUE", "es": "ÓRBITA PERDIDA"}, "GAME OVER": {"en": "GAME OVER", "de": "SPIEL VORBEI", "fr": "PARTIE TERMINÉE", "es": "FIN DE PARTIDA"}, "WALLET": {"en": "WALLET", "de": "GUTHABEN", "fr": "PORTE-MONNAIE", "es": "CARTERA"}, "GOLD": {"en": "GOLD", "de": "GOLD", "fr": "OR", "es": "ORO"}, "DIAMONDS": {"en": "DIAMONDS", "de": "DIAMANTEN", "fr": "DIAMANTS", "es": "DIAMANTES"}, "this run": {"en": "this run", "de": "in dieser Runde", "fr": "cette partie", "es": "en esta partida"}, "EXIT": {"en": "EXIT", "de": "ZURÜCK", "fr": "QUITTER", "es": "SALIR"}, "YOUR HANGAR": {"en": "YOUR HANGAR", "de": "DEIN HANGAR", "fr": "VOTRE HANGAR", "es": "TU HANGAR"}, "SHIP HANGAR": {"en": "SHIP HANGAR", "de": "SCHIFFSHANGAR", "fr": "HANGAR", "es": "HANGAR DE NAVES"}, "SHIPS": {"en": "SHIPS", "de": "SCHIFFE", "fr": "VAISSEAUX", "es": "NAVES"}, "MISSILES": {"en": "MISSILES", "de": "RAKETEN", "fr": "MISSILES", "es": "MISILES"}, "SHIELDS": {"en": "SHIELDS", "de": "SCHILDE", "fr": "BOUCLIERS", "es": "ESCUDOS"}, "TRAILS": {"en": "TRAILS", "de": "SPUREN", "fr": "TRAÎNÉES", "es": "ESTELAS"}, "EQUIPPED": {"en": "EQUIPPED", "de": "AUSGERÜSTET", "fr": "ÉQUIPÉ", "es": "EQUIPADO"}, "Equipped": {"en": "Equipped", "de": "Ausgerüstet", "fr": "Équipé", "es": "Equipado"}, "EQUIPPED:": {"en": "EQUIPPED:", "de": "AUSGERÜSTET:", "fr": "ÉQUIPEMENT :", "es": "EQUIPADO:"}, "EQUIP": {"en": "EQUIP", "de": "AUSRÜSTEN", "fr": "ÉQUIPER", "es": "EQUIPAR"}, "Equip": {"en": "Equip", "de": "Ausrüsten", "fr": "Équiper", "es": "Equipar"}, "INCLUDED": {"en": "INCLUDED", "de": "ENTHALTEN", "fr": "INCLUS", "es": "INCLUIDO"}, "EXTRAS PACK": {"en": "EXTRAS PACK", "de": "EXTRAS-PAKET", "fr": "PACK EXTRAS", "es": "PACK EXTRAS"}, "VIEW EXTRAS PACK": {"en": "VIEW EXTRAS PACK", "de": "EXTRAS ANSEHEN", "fr": "VOIR LE PACK EXTRAS", "es": "VER PACK EXTRAS"}, "GET EXTRAS PACK": {"en": "GET EXTRAS PACK", "de": "EXTRAS KAUFEN", "fr": "OBTENIR LE PACK EXTRAS", "es": "OBTENER PACK EXTRAS"}, "RESTORE PURCHASES": {"en": "RESTORE PURCHASES", "de": "KÄUFE WIEDERHERSTELLEN", "fr": "RESTAURER LES ACHATS", "es": "RESTAURAR COMPRAS"}, "RB GAMES ACCOUNT": {"en": "RB GAMES ACCOUNT", "de": "RB GAMES KONTO", "fr": "COMPTE RB GAMES", "es": "CUENTA RB GAMES"}, "Unlock Extras Pack": {"en": "Unlock Extras Pack", "de": "Extras freischalten", "fr": "Débloquer le pack", "es": "Desbloquear pack"}, "One-time purchase. No subscription.": {"en": "One-time purchase. No subscription.", "de": "Einmaliger Kauf. Kein Abo.", "fr": "Achat unique. Sans abonnement.", "es": "Compra única. Sin suscripción."}, "Connecting to the store...": {"en": "Connecting to the store...", "de": "Verbindung zum Store...", "fr": "Connexion à la boutique...", "es": "Conectando con la tienda..."}, "YOUR PACK INCLUDES": {"en": "YOUR PACK INCLUDES", "de": "DEIN PAKET ENTHÄLT", "fr": "VOTRE PACK COMPREND", "es": "TU PACK INCLUYE"}, "One purchase for premium styles and future premium levels.": {"en": "One purchase for premium styles and future premium levels.", "de": "Ein Kauf für Premium-Stile und künftige Premium-Level.", "fr": "Un achat pour les styles premium et les futurs niveaux premium.", "es": "Una compra para estilos prémium y futuros niveles prémium."}, "Earn gold in-game. Spend it on trails.": {"en": "Earn gold in-game. Spend it on trails.", "de": "Sammle Gold im Spiel und kaufe damit Spuren.", "fr": "Gagnez de l’or en jouant pour acheter des traînées.", "es": "Gana oro jugando y úsalo para comprar estelas."}, "CHOOSE YOUR STYLE": {"en": "CHOOSE YOUR STYLE", "de": "WÄHLE DEINEN STIL", "fr": "CHOISISSEZ VOTRE STYLE", "es": "ELIGE TU ESTILO"}, "CHOOSE A LEVEL": {"en": "CHOOSE A LEVEL", "de": "LEVEL WÄHLEN", "fr": "CHOISISSEZ UN NIVEAU", "es": "ELIGE UN NIVEL"}, "OPTIONAL OBJECTIVES": {"en": "OPTIONAL OBJECTIVES", "de": "OPTIONALE ZIELE", "fr": "OBJECTIFS FACULTATIFS", "es": "OBJETIVOS OPCIONALES"}, "GOLD RUSH": {"en": "GOLD RUSH", "de": "GOLDRAUSCH", "fr": "RUÉE VERS L’OR", "es": "FIEBRE DEL ORO"}, "ROCK DEFENDER": {"en": "ROCK DEFENDER", "de": "ASTEROIDENABWEHR", "fr": "DÉFENSE ANTI-ASTÉROÏDES", "es": "DEFENSOR ANTIASTEROIDES"}, "ORBIT KEEPER": {"en": "ORBIT KEEPER", "de": "ORBITWÄCHTER", "fr": "GARDIEN DE L’ORBITE", "es": "GUARDIÁN ORBITAL"}, "NO OBJECTIVE": {"en": "NO OBJECTIVE", "de": "KEIN ZIEL", "fr": "AUCUN OBJECTIF", "es": "SIN OBJETIVO"}, "SELECTED": {"en": "SELECTED", "de": "AUSGEWÄHLT", "fr": "SÉLECTIONNÉ", "es": "SELECCIONADO"}, "SELECT LEVEL": {"en": "SELECT LEVEL", "de": "LEVEL WÄHLEN", "fr": "CHOISIR CE NIVEAU", "es": "ELEGIR NIVEL"}, "COMING SOON": {"en": "COMING SOON", "de": "DEMNÄCHST", "fr": "BIENTÔT DISPONIBLE", "es": "PRÓXIMAMENTE"}, "Coming soon": {"en": "Coming soon", "de": "Demnächst", "fr": "Bientôt disponible", "es": "Próximamente"}, "Original Orbit": {"en": "Original Orbit", "de": "Original Orbit", "fr": "Original Orbit", "es": "Original Orbit"}, "FREE": {"en": "FREE", "de": "KOSTENLOS", "fr": "GRATUIT", "es": "GRATIS"}, "UNLOCK WITH GOLD": {"en": "UNLOCK WITH GOLD", "de": "MIT GOLD FREISCHALTEN", "fr": "DÉBLOQUER AVEC DE L’OR", "es": "DESBLOQUEAR CON ORO"}, "EARNED REWARDS": {"en": "EARNED REWARDS", "de": "VERDIENTE BELOHNUNGEN", "fr": "RÉCOMPENSES GAGNÉES", "es": "RECOMPENSAS GANADAS"}, "Original": {"en": "Original", "de": "Original", "fr": "Original", "es": "Original"}, "Classic": {"en": "Classic", "de": "Klassisch", "fr": "Classique", "es": "Clásico"}, "Bat": {"en": "Bat", "de": "Fledermaus", "fr": "Chauve-souris", "es": "Murciélago"}, "Pumpkin": {"en": "Pumpkin", "de": "Kürbis", "fr": "Citrouille", "es": "Calabaza"}, "Rainbow": {"en": "Rainbow", "de": "Regenbogen", "fr": "Arc-en-ciel", "es": "Arcoíris"}, "Nebula": {"en": "Nebula", "de": "Nebel", "fr": "Nébuleuse", "es": "Nebulosa"}, "Solar": {"en": "Solar", "de": "Solar", "fr": "Solaire", "es": "Solar"}, "Magenta engine trail": {"en": "Magenta engine trail", "de": "Magentafarbene Triebwerksspur", "fr": "Traînée magenta", "es": "Estela magenta"}, "Multicolour engine trail": {"en": "Multicolour engine trail", "de": "Mehrfarbige Triebwerksspur", "fr": "Traînée multicolore", "es": "Estela multicolor"}, "Golden engine trail": {"en": "Golden engine trail", "de": "Goldene Triebwerksspur", "fr": "Traînée dorée", "es": "Estela dorada"}, "Classic blue engine trail": {"en": "Classic blue engine trail", "de": "Klassische blaue Triebwerksspur", "fr": "Traînée bleue classique", "es": "Estela azul clásica"}, "STICK": {"en": "STICK", "de": "STICK", "fr": "STICK", "es": "PALANCA"}, "TOUCH": {"en": "TOUCH", "de": "TOUCH", "fr": "TACTILE", "es": "TÁCTIL"}, "STICK + FIRE BUTTON — screen touch will not fire": {"en": "STICK + FIRE BUTTON — screen touch will not fire", "de": "STICK + FEUERTASTE — Berührung des Bildschirms schießt nicht", "fr": "STICK + BOUTON DE TIR — toucher l’écran ne tire pas", "es": "PALANCA + BOTÓN DE DISPARO — tocar la pantalla no dispara"}, "DIRECT TOUCH — hold screen to steer, boost and fire": {"en": "DIRECT TOUCH — hold screen to steer, boost and fire", "de": "DIREKTER TOUCH — gedrückt halten zum Lenken, Beschleunigen und Schießen", "fr": "TACTILE DIRECT — maintenir pour piloter, accélérer et tirer", "es": "TÁCTIL DIRECTO — mantener para dirigir, acelerar y disparar"}, "All premium ship styles": {"en": "All premium ship styles", "de": "Alle Premium-Schiffsstile", "fr": "Tous les styles de vaisseau premium", "es": "Todos los estilos prémium de nave"}, "All premium missile styles": {"en": "All premium missile styles", "de": "Alle Premium-Raketenstile", "fr": "Tous les styles de missile premium", "es": "Todos los estilos prémium de misil"}, "All premium shield styles": {"en": "All premium shield styles", "de": "Alle Premium-Schildstile", "fr": "Tous les styles de bouclier premium", "es": "Todos los estilos prémium de escudo"}, "Future premium levels, as released": {"en": "Future premium levels, as released", "de": "Künftige Premium-Level ab Veröffentlichung", "fr": "Les futurs niveaux premium dès leur sortie", "es": "Futuros niveles prémium cuando se publiquen"}, "Gold-earned trails are free to earn.": {"en": "Gold-earned trails are free to earn.", "de": "Spuren kannst du kostenlos mit erspieltem Gold verdienen.", "fr": "Les traînées s’obtiennent gratuitement avec l’or gagné.", "es": "Las estelas se consiguen gratis con el oro ganado."}, "You do not need this pack to unlock them.": {"en": "You do not need this pack to unlock them.", "de": "Du brauchst dieses Paket nicht, um sie freizuschalten.", "fr": "Ce pack n’est pas nécessaire pour les débloquer.", "es": "No necesitas este pack para desbloquearlas."}, "Original Orbit is free.": {"en": "Original Orbit is free.", "de": "Original Orbit ist kostenlos.", "fr": "Original Orbit est gratuit.", "es": "Original Orbit es gratis."}, "Additional premium levels are coming soon.": {"en": "Additional premium levels are coming soon.", "de": "Weitere Premium-Level folgen bald.", "fr": "D’autres niveaux premium arrivent bientôt.", "es": "Pronto llegarán más niveles prémium."}, "One pack. No separate item purchases.": {"en": "One pack. No separate item purchases.", "de": "Ein Paket. Keine Einzelkäufe.", "fr": "Un seul pack. Aucun achat d’objet séparé.", "es": "Un solo pack. Sin compras individuales."}, "Already owned. No further charge.": {"en": "Already owned. No further charge.", "de": "Bereits gekauft. Keine weiteren Kosten.", "fr": "Déjà acheté. Aucun nouveau paiement.", "es": "Ya lo tienes. Sin más cargos."}, "EXTRAS PACK OWNED": {"en": "EXTRAS PACK OWNED", "de": "EXTRAS-PAKET GEKAUFT", "fr": "PACK EXTRAS ACHETÉ", "es": "PACK EXTRAS COMPRADO"}, "EXTRAS PACK REQUIRED": {"en": "EXTRAS PACK REQUIRED", "de": "EXTRAS-PAKET ERFORDERLICH", "fr": "PACK EXTRAS REQUIS", "es": "REQUIERE PACK EXTRAS"}, "INCLUDED WITH YOUR EXTRAS PACK": {"en": "INCLUDED WITH YOUR EXTRAS PACK", "de": "IN DEINEM EXTRAS-PAKET ENTHALTEN", "fr": "INCLUS DANS VOTRE PACK EXTRAS", "es": "INCLUIDO EN TU PACK EXTRAS"}, "INCLUDED WITH YOUR PACK": {"en": "INCLUDED WITH YOUR PACK", "de": "IN DEINEM PAKET ENTHALTEN", "fr": "INCLUS DANS VOTRE PACK", "es": "INCLUIDO EN TU PACK"}, "NOT RELEASED": {"en": "NOT RELEASED", "de": "NOCH NICHT VERÖFFENTLICHT", "fr": "PAS ENCORE DISPONIBLE", "es": "AÚN NO DISPONIBLE"}, "NOT RELEASED YET": {"en": "NOT RELEASED YET", "de": "NOCH NICHT VERÖFFENTLICHT", "fr": "PAS ENCORE DISPONIBLE", "es": "AÚN NO DISPONIBLE"}, "Included with the Extras Pack.": {"en": "Included with the Extras Pack.", "de": "Im Extras-Paket enthalten.", "fr": "Inclus dans le pack Extras.", "es": "Incluido en el pack Extras."}, "Cosmetics only. No gameplay advantage.": {"en": "Cosmetics only. No gameplay advantage.", "de": "Nur kosmetisch. Kein Spielvorteil.", "fr": "Cosmétique uniquement. Aucun avantage en jeu.", "es": "Solo cosmético. Sin ventajas al jugar."}, "Cosmetics only. Original styles included; trails earned with gold.": {"en": "Cosmetics only. Original styles included; trails earned with gold.", "de": "Nur kosmetisch. Original-Stile inklusive; Spuren mit Gold verdienen.", "fr": "Cosmétique uniquement. Styles d’origine inclus ; traînées gagnées avec de l’or.", "es": "Solo cosmético. Estilos originales incluidos; estelas con oro."}, "SHIP STYLES: Included + Extras Pack": {"en": "SHIP STYLES: Included + Extras Pack", "de": "SCHIFFSSTILE: Inklusive + Extras-Paket", "fr": "VAISSEAUX : inclus + pack Extras", "es": "NAVES: incluidos + pack Extras"}, "MISSILE STYLES: Weapons are collected during play.": {"en": "MISSILE STYLES: Weapons are collected during play.", "de": "RAKETENSTILE: Waffen sammelst du im Spiel.", "fr": "MISSILES : les armes se ramassent en jouant.", "es": "MISILES: las armas se recogen al jugar."}, "SHIELD STYLES: Appearance only.": {"en": "SHIELD STYLES: Appearance only.", "de": "SCHILDSTILE: Nur das Aussehen ändert sich.", "fr": "BOUCLIERS : apparence uniquement.", "es": "ESCUDOS: solo cambia el aspecto."}, "Ship equipped.": {"en": "Ship equipped.", "de": "Schiff ausgerüstet.", "fr": "Vaisseau équipé.", "es": "Nave equipada."}, "Missile skin equipped.": {"en": "Missile skin equipped.", "de": "Raketenstil ausgerüstet.", "fr": "Style de missile équipé.", "es": "Estilo de misil equipado."}, "Shield style equipped.": {"en": "Shield style equipped.", "de": "Schildstil ausgerüstet.", "fr": "Style de bouclier équipé.", "es": "Estilo de escudo equipado."}, "Style equipped.": {"en": "Style equipped.", "de": "Stil ausgerüstet.", "fr": "Style équipé.", "es": "Estilo equipado."}, "Extras Pack needed to equip this ship style.": {"en": "Extras Pack needed to equip this ship style.", "de": "Für diesen Schiffsstil brauchst du das Extras-Paket.", "fr": "Le pack Extras est requis pour ce style de vaisseau.", "es": "Necesitas el pack Extras para este estilo de nave."}, "Extras Pack needed to equip this missile style.": {"en": "Extras Pack needed to equip this missile style.", "de": "Für diesen Raketenstil brauchst du das Extras-Paket.", "fr": "Le pack Extras est requis pour ce style de missile.", "es": "Necesitas el pack Extras para este estilo de misil."}, "Extras Pack needed to equip this shield style.": {"en": "Extras Pack needed to equip this shield style.", "de": "Für diesen Schildstil brauchst du das Extras-Paket.", "fr": "Le pack Extras est requis pour ce style de bouclier.", "es": "Necesitas el pack Extras para este estilo de escudo."}, "LOCKED": {"en": "LOCKED", "de": "GESPERRT", "fr": "VERROUILLÉ", "es": "BLOQUEADO"}, "Locked": {"en": "Locked", "de": "Gesperrt", "fr": "Verrouillé", "es": "Bloqueado"}, "UNLOCKED": {"en": "UNLOCKED", "de": "FREIGESCHALTET", "fr": "DÉBLOQUÉ", "es": "DESBLOQUEADO"}, "Unlocked": {"en": "Unlocked", "de": "Freigeschaltet", "fr": "Débloqué", "es": "Desbloqueado"}, "Selected": {"en": "Selected", "de": "Ausgewählt", "fr": "Sélectionné", "es": "Seleccionado"}, "UNLOCK": {"en": "UNLOCK", "de": "FREISCHALTEN", "fr": "DÉBLOQUER", "es": "DESBLOQUEAR"}, "Unlock": {"en": "Unlock", "de": "Freischalten", "fr": "Débloquer", "es": "Desbloquear"}, "EARN WITH GOLD": {"en": "EARN WITH GOLD", "de": "MIT GOLD VERDIENEN", "fr": "OBTENIR AVEC DE L’OR", "es": "CONSEGUIR CON ORO"}, "EQUIP ORIGINAL TRAIL": {"en": "EQUIP ORIGINAL TRAIL", "de": "ORIGINALSPUR AUSRÜSTEN", "fr": "ÉQUIPER LA TRAÎNÉE D’ORIGINE", "es": "EQUIPAR ESTELA ORIGINAL"}, "RESTORE ORIGINAL TRAIL": {"en": "RESTORE ORIGINAL TRAIL", "de": "ORIGINALSPUR WIEDERHERSTELLEN", "fr": "RÉTABLIR LA TRAÎNÉE D’ORIGINE", "es": "RESTAURAR ESTELA ORIGINAL"}, "ORIGINAL TRAIL: EQUIPPED": {"en": "ORIGINAL TRAIL: EQUIPPED", "de": "ORIGINALSPUR: AUSGERÜSTET", "fr": "TRAÎNÉE D’ORIGINE : ÉQUIPÉE", "es": "ESTELA ORIGINAL: EQUIPADA"}, "ORIGINAL": {"en": "ORIGINAL", "de": "ORIGINAL", "fr": "ORIGINAL", "es": "ORIGINAL"}, "NEBULA": {"en": "NEBULA", "de": "NEBEL", "fr": "NÉBULEUSE", "es": "NEBULOSA"}, "RAINBOW": {"en": "RAINBOW", "de": "REGENBOGEN", "fr": "ARC-EN-CIEL", "es": "ARCOÍRIS"}, "SOLAR": {"en": "SOLAR", "de": "SOLAR", "fr": "SOLAIRE", "es": "SOLAR"}, "Collect gold in-game. Spend it on engine trails.": {"en": "Collect gold in-game. Spend it on engine trails.", "de": "Sammle Gold im Spiel und kaufe damit Triebwerksspuren.", "fr": "Ramassez de l’or en jouant pour acheter des traînées.", "es": "Recoge oro al jugar y úsalo para comprar estelas."}, "TRAILS: Earn with gold. No purchase needed.": {"en": "TRAILS: Earn with gold. No purchase needed.", "de": "SPUREN: Mit Gold verdienen. Kein Kauf nötig.", "fr": "TRAÎNÉES : à gagner avec de l’or. Aucun achat requis.", "es": "ESTELAS: se consiguen con oro. No requieren compra."}, "ENGINE TRAILS: Earn with gold. No purchase needed.": {"en": "ENGINE TRAILS: Earn with gold. No purchase needed.", "de": "TRIEBWERKSSPUREN: Mit Gold verdienen. Kein Kauf nötig.", "fr": "TRAÎNÉES : à gagner avec de l’or. Aucun achat requis.", "es": "ESTELAS: se consiguen con oro. No requieren compra."}, "Cosmetics only. Gold does not unlock the Extras Pack.": {"en": "Cosmetics only. Gold does not unlock the Extras Pack.", "de": "Nur kosmetisch. Gold schaltet das Extras-Paket nicht frei.", "fr": "Cosmétique uniquement. L’or ne débloque pas le pack Extras.", "es": "Solo cosmético. El oro no desbloquea el pack Extras."}, "90-second window. Your run continues when an objective ends.": {"en": "90-second window. Your run continues when an objective ends.", "de": "90 Sekunden Zeit. Deine Runde läuft nach dem Ziel weiter.", "fr": "Délai de 90 secondes. La partie continue après l’objectif.", "es": "Tienes 90 segundos. La partida continúa al terminar el objetivo."}, "Choose one. Your run continues if its timer ends.": {"en": "Choose one. Your run continues if its timer ends.", "de": "Wähle eines. Die Runde läuft nach Ablauf der Zeit weiter.", "fr": "Choisissez-en un. La partie continue à la fin du délai.", "es": "Elige uno. La partida continúa cuando se acaba el tiempo."}, "Choose one for the next run. Earn gold; your run continues if its timer ends.": {"en": "Choose one for the next run. Earn gold; your run continues if its timer ends.", "de": "Wähle ein Ziel für die nächste Runde. Verdiene Gold; nach Ablauf der Zeit geht es weiter.", "fr": "Choisissez un objectif pour gagner de l’or à la prochaine partie. Elle continue après le délai.", "es": "Elige un objetivo para ganar oro en la próxima partida. Continúa al acabarse el tiempo."}, "Collect 10 gold  /  +20 gold": {"en": "Collect 10 gold  /  +20 gold", "de": "Sammle 10 Gold  ·  +20 Gold", "fr": "Ramassez 10 or  ·  +20 or", "es": "Recoge 10 de oro  ·  +20 de oro"}, "Destroy 10 asteroids  /  +15 gold": {"en": "Destroy 10 asteroids  /  +15 gold", "de": "Zerstöre 10 Asteroiden  ·  +15 Gold", "fr": "Détruisez 10 astéroïdes  ·  +15 or", "es": "Destruye 10 asteroides  ·  +15 de oro"}, "Blast 10 asteroids  /  +15 gold": {"en": "Blast 10 asteroids  /  +15 gold", "de": "Zerstöre 10 Asteroiden  ·  +15 Gold", "fr": "Détruisez 10 astéroïdes  ·  +15 or", "es": "Destruye 10 asteroides  ·  +15 de oro"}, "Survive 60 seconds  /  +15 gold": {"en": "Survive 60 seconds  /  +15 gold", "de": "Überlebe 60 Sekunden  ·  +15 Gold", "fr": "Survivez 60 secondes  ·  +15 or", "es": "Sobrevive 60 segundos  ·  +15 de oro"}, "Objective ended. Your collected gold is kept.": {"en": "Objective ended. Your collected gold is kept.", "de": "Ziel beendet. Dein gesammeltes Gold bleibt erhalten.", "fr": "Objectif terminé. Vous gardez l’or ramassé.", "es": "Objetivo terminado. Conservas el oro recogido."}, "OPTIONAL OBJECTIVE": {"en": "OPTIONAL OBJECTIVE", "de": "OPTIONALES ZIEL", "fr": "OBJECTIF FACULTATIF", "es": "OBJETIVO OPCIONAL"}, "Gold and objectives are free for every player.": {"en": "Gold and objectives are free for every player.", "de": "Gold und Ziele sind für alle kostenlos.", "fr": "L’or et les objectifs sont gratuits pour tous.", "es": "El oro y los objetivos son gratis para todos."}, "Defend Earth.": {"en": "Defend Earth.", "de": "Verteidige die Erde.", "fr": "Défendez la Terre.", "es": "Defiende la Tierra."}, "Stay in orbit.": {"en": "Stay in orbit.", "de": "Bleib in der Umlaufbahn.", "fr": "Restez en orbite.", "es": "Mantente en órbita."}, "Collect gold.": {"en": "Collect gold.", "de": "Sammle Gold.", "fr": "Ramassez de l’or.", "es": "Recoge oro."}, "Use the arrows or select a planet card.": {"en": "Use the arrows or select a planet card.", "de": "Nutze die Pfeile oder wähle eine Planetenkarte.", "fr": "Utilisez les flèches ou choisissez une carte de planète.", "es": "Usa las flechas o elige una tarjeta de planeta."}, "New levels will join the Extras Pack.": {"en": "New levels will join the Extras Pack.", "de": "Neue Level werden dem Extras-Paket hinzugefügt.", "fr": "De nouveaux niveaux rejoindront le pack Extras.", "es": "Se añadirán nuevos niveles al pack Extras."}, "Your existing pack purchase covers them": {"en": "Your existing pack purchase covers them", "de": "Dein bereits gekauftes Paket enthält sie", "fr": "Votre achat du pack les inclut", "es": "Tu compra del pack los incluye"}, "as they are released.": {"en": "as they are released.", "de": "sobald sie erscheinen.", "fr": "dès leur sortie.", "es": "cuando se publiquen."}, "Enter your leaderboard name, then SUBMIT.": {"en": "Enter your leaderboard name, then SUBMIT.", "de": "Name eingeben und senden.", "fr": "Nom, puis ENVOYER.", "es": "Nombre y ENVIAR."}, "Enter a name first, or CANCEL. Nothing was submitted.": {"en": "Enter a name first, or CANCEL. Nothing was submitted.", "de": "Gib einen Namen ein oder wähle ABBRECHEN. Es wurde nichts gesendet.", "fr": "Saisissez un nom ou ANNULER. Rien n’a été envoyé.", "es": "Escribe un nombre o pulsa CANCELAR. No se ha enviado nada."}, "Submitting…": {"en": "Submitting…", "de": "Wird gesendet…", "fr": "Envoi en cours…", "es": "Enviando…"}, "Submission timed out. Tap SUBMIT to retry - your score is kept.": {"en": "Submission timed out. Tap SUBMIT to retry - your score is kept.", "de": "Zeitüberschreitung. Tippe auf SENDEN, um es erneut zu versuchen. Deine Punkte bleiben erhalten.", "fr": "Délai dépassé. Touchez ENVOYER pour réessayer. Votre score est conservé.", "es": "Tiempo agotado. Pulsa ENVIAR para reintentar. Tu puntuación se conserva."}, "Store unavailable in this build: purchase disabled. Free play unaffected.": {"en": "Store unavailable in this build: purchase disabled. Free play unaffected.", "de": "Store in dieser Version nicht verfügbar. Käufe deaktiviert. Kostenloses Spielen ist möglich.", "fr": "Boutique indisponible dans cette version. Achats désactivés. Le jeu gratuit reste accessible.", "es": "Tienda no disponible en esta versión. Compras desactivadas. Puedes jugar gratis."}, "No purchase found on this account. Free play unaffected.": {"en": "No purchase found on this account. Free play unaffected.", "de": "Kein Kauf für dieses Konto gefunden. Kostenloses Spielen ist möglich.", "fr": "Aucun achat trouvé sur ce compte. Le jeu gratuit reste accessible.", "es": "No se encontraron compras en esta cuenta. Puedes jugar gratis."}, "Purchase already in progress. Wait before retrying.": {"en": "Purchase already in progress. Wait before retrying.", "de": "Ein Kauf läuft bereits. Bitte warte vor dem nächsten Versuch.", "fr": "Un achat est déjà en cours. Patientez avant de réessayer.", "es": "Ya hay una compra en curso. Espera antes de reintentar."}, "Purchases unavailable - tap Retry": {"en": "Purchases unavailable - tap Retry", "de": "Käufe nicht verfügbar – tippe auf Erneut versuchen", "fr": "Achats indisponibles – touchez Réessayer", "es": "Compras no disponibles — pulsa Reintentar"}, "Retry": {"en": "Retry", "de": "Erneut versuchen", "fr": "Réessayer", "es": "Reintentar"}, "Retrying store connection…": {"en": "Retrying store connection…", "de": "Store-Verbindung wird erneut versucht…", "fr": "Nouvelle connexion à la boutique…", "es": "Reconectando con la tienda…"}, "Connecting…": {"en": "Connecting…", "de": "Verbindung wird hergestellt…", "fr": "Connexion…", "es": "Conectando…"}, "Connecting...": {"en": "Connecting...", "de": "Verbindung wird hergestellt...", "fr": "Connexion...", "es": "Conectando..."}, "CONNECTING...": {"en": "CONNECTING...", "de": "VERBINDUNG...", "fr": "CONNEXION...", "es": "CONECTANDO..."}, "Price shown by Google Play": {"en": "Price shown by Google Play", "de": "Preis wird von Google Play angezeigt", "fr": "Prix affiché par Google Play", "es": "Precio mostrado por Google Play"}, "Pilot! Keep those rocks away from Earth.": {"en": "Pilot! Keep those rocks away from Earth.", "de": "Pilot! Halte diese Felsen von der Erde fern.", "fr": "Pilote ! Éloignez ces rochers de la Terre.", "es": "¡Piloto! Mantén esas rocas lejos de la Tierra."}, "We have temporary shields!": {"en": "We have temporary shields!", "de": "Wir haben vorübergehend Schilde!", "fr": "Nos boucliers sont temporaires !", "es": "¡Tenemos escudos temporales!"}, "Hull integrity critical!": {"en": "Hull integrity critical!", "de": "Hülle in kritischem Zustand!", "fr": "Coque en état critique !", "es": "¡Casco en estado crítico!"}, "Try not to make me complete the paperwork.": {"en": "Try not to make me complete the paperwork.", "de": "Erspar mir bitte den Papierkram.", "fr": "Évitez de me donner de la paperasse.", "es": "Intenta ahorrarme el papeleo."}, "Earth took a direct hit!": {"en": "Earth took a direct hit!", "de": "Die Erde wurde direkt getroffen!", "fr": "La Terre a subi un impact direct !", "es": "¡La Tierra ha recibido un impacto directo!"}, "Your ship took a hit.": {"en": "Your ship took a hit.", "de": "Dein Schiff wurde getroffen.", "fr": "Votre vaisseau a été touché.", "es": "Tu nave ha recibido un impacto."}, "Your shield protected you!": {"en": "Your shield protected you!", "de": "Dein Schild hat dich geschützt!", "fr": "Votre bouclier vous a protégé !", "es": "¡Tu escudo te ha protegido!"}, "Try to keep it in one piece.": {"en": "Try to keep it in one piece.", "de": "Versuch, es in einem Stück zu halten.", "fr": "Essayez de le garder en un seul morceau.", "es": "Intenta mantenerla de una pieza."}, "Earth shield restored!": {"en": "Earth shield restored!", "de": "Erdschild wiederhergestellt!", "fr": "Bouclier terrestre rétabli !", "es": "¡Escudo terrestre restaurado!"}, "Ship shield restored!": {"en": "Ship shield restored!", "de": "Schiffsschild wiederhergestellt!", "fr": "Bouclier du vaisseau rétabli !", "es": "¡Escudo de la nave restaurado!"}, "Homing missiles locked!": {"en": "Homing missiles locked!", "de": "Zielsuchraketen bereit!", "fr": "Missiles à tête chercheuse verrouillés !", "es": "¡Misiles guiados fijados!"}, "Energy wave online!": {"en": "Energy wave online!", "de": "Energiewelle bereit!", "fr": "Onde d’énergie activée !", "es": "¡Onda de energía activada!"}, "Extra hull!": {"en": "Extra hull!", "de": "Zusätzliche Hülle!", "fr": "Coque renforcée !", "es": "¡Casco adicional!"}, "Time frozen!": {"en": "Time frozen!", "de": "Zeit eingefroren!", "fr": "Temps figé !", "es": "¡Tiempo congelado!"}, "Weapon depleted.": {"en": "Weapon depleted.", "de": "Waffe aufgebraucht.", "fr": "Arme épuisée.", "es": "Arma agotada."}, "Back to blasters.": {"en": "Back to blasters.", "de": "Zurück zu den Blastern.", "fr": "Retour aux blasters.", "es": "Volvemos a los blásteres."}, "Not bad, pilot.": {"en": "Not bad, pilot.", "de": "Nicht schlecht, Pilot.", "fr": "Pas mal, pilote.", "es": "Nada mal, piloto."}, "Not terrible, pilot.": {"en": "Not terrible, pilot.", "de": "Gar nicht übel, Pilot.", "fr": "Plutôt correct, pilote.", "es": "No está mal, piloto."}, "Outstanding work, pilot.": {"en": "Outstanding work, pilot.", "de": "Hervorragende Arbeit, Pilot.", "fr": "Excellent travail, pilote.", "es": "Excelente trabajo, piloto."}, "Keep this up and Earth may survive.": {"en": "Keep this up and Earth may survive.", "de": "Weiter so, dann überlebt die Erde vielleicht.", "fr": "Continuez ainsi et la Terre survivra peut-être.", "es": "Sigue así y quizá la Tierra sobreviva."}, "You almost made that look intentional.": {"en": "You almost made that look intentional.", "de": "Das sah fast nach Absicht aus.", "fr": "On aurait presque dit que c’était voulu.", "es": "Casi parecía que lo habías planeado."}, "I'm almost reluctant to insult you.": {"en": "I'm almost reluctant to insult you.", "de": "Ich möchte dich fast nicht mehr beleidigen.", "fr": "J’hésite presque à vous insulter.", "es": "Casi me cuesta insultarte."}, "That was the one thing to prevent.": {"en": "That was the one thing to prevent.", "de": "Genau das sollten wir verhindern.", "fr": "C’était précisément ce qu’il fallait éviter.", "es": "Eso era justo lo que había que evitar."}, "Pilot... I've seen training simulations go better than that.": {"en": "Pilot... I've seen training simulations go better than that.", "de": "Pilot… selbst die Trainingssimulationen liefen besser.", "fr": "Pilote… j’ai vu des simulations d’entraînement mieux se passer.", "es": "Piloto… he visto simulaciones de entrenamiento mejores."}, "Phew!": {"en": "Phew!", "de": "Puh!", "fr": "Ouf !", "es": "¡Uf!"}, "+1 life.": {"en": "+1 life.", "de": "+1 Leben.", "fr": "+1 vie.", "es": "+1 vida."}, "+2 shield.": {"en": "+2 shield.", "de": "+2 Schild.", "fr": "+2 bouclier.", "es": "+2 de escudo."}, "12 seconds.": {"en": "12 seconds.", "de": "12 Sekunden.", "fr": "12 secondes.", "es": "12 segundos."}, "2.5 seconds.": {"en": "2.5 seconds.", "de": "2,5 Sekunden.", "fr": "2,5 secondes.", "es": "2,5 segundos."}, "2 more left...": {"en": "2 more left...", "de": "Noch 2 übrig…", "fr": "Encore 2…", "es": "Quedan 2…"}, "⚠ GRAVITY DANGEROUS — BOOST! ⚠": {"en": "⚠ GRAVITY DANGEROUS — BOOST! ⚠", "de": "⚠ STARKE GRAVITATION — SCHUB! ⚠", "fr": "⚠ GRAVITÉ DANGEREUSE — ACCÉLÉREZ ! ⚠", "es": "⚠ GRAVEDAD PELIGROSA — ¡ACELERA! ⚠"}, "AIM — Mouse": {"en": "AIM — Mouse", "de": "ZIELEN — Maus", "fr": "VISER — Souris", "es": "APUNTAR — Ratón"}, "BRAKE — S / ↓": {"en": "BRAKE — S / ↓", "de": "BREMSEN — S / ↓", "fr": "FREINER — S / ↓", "es": "FRENAR — S / ↓"}, "FIRE — Left Click": {"en": "FIRE — Left Click", "de": "FEUERN — Linksklick", "fr": "TIRER — Clic gauche", "es": "DISPARAR — Clic izquierdo"}, "THRUST — W / ↑": {"en": "THRUST — W / ↑", "de": "SCHUB — W / ↑", "fr": "PROPULSION — W / ↑", "es": "IMPULSO — W / ↑"}, "RELEASE — COAST": {"en": "RELEASE — COAST", "de": "LOSLASSEN — GLEITEN", "fr": "RELÂCHER — INERTIE", "es": "SOLTAR — INERCIA"}, "TOUCH & HOLD — AIM • BOOST • FIRE": {"en": "TOUCH & HOLD — AIM • BOOST • FIRE", "de": "GEDRÜCKT HALTEN — ZIELEN • SCHUB • FEUER", "fr": "MAINTENIR — VISER • ACCÉLÉRER • TIRER", "es": "MANTENER — APUNTAR • ACELERAR • DISPARAR"}, "TOUCH SCREEN — touch to AIM + FIRE + BOOST": {"en": "TOUCH SCREEN — touch to AIM + FIRE + BOOST", "de": "TOUCHSCREEN — berühren für ZIELEN + FEUER + SCHUB", "fr": "ÉCRAN TACTILE — toucher pour VISER + TIRER + ACCÉLÉRER", "es": "PANTALLA TÁCTIL — tocar para APUNTAR + DISPARAR + ACELERAR"}, "TOUCH + MOUSE ENABLED": {"en": "TOUCH + MOUSE ENABLED", "de": "TOUCH + MAUS AKTIV", "fr": "TACTILE + SOURIS ACTIVÉS", "es": "TÁCTIL + RATÓN ACTIVADOS"}, "ENTER YOUR NAME": {"en": "ENTER YOUR NAME", "de": "GIB DEINEN NAMEN EIN", "fr": "SAISISSEZ VOTRE NOM", "es": "ESCRIBE TU NOMBRE"}, "PILOT!": {"en": "PILOT!", "de": "PILOT!", "fr": "PILOTE !", "es": "¡PILOTO!"}, "Controls": {"en": "Controls", "de": "Steuerung", "fr": "Commandes", "es": "Controles"}, "THANKS FOR PLAYING!": {"en": "THANKS FOR PLAYING!", "de": "DANKE FÜRS SPIELEN!", "fr": "MERCI D’AVOIR JOUÉ !", "es": "¡GRACIAS POR JUGAR!"}, "GAME DESIGN & DEVELOPMENT": {"en": "GAME DESIGN & DEVELOPMENT", "de": "SPIELDESIGN UND ENTWICKLUNG", "fr": "CONCEPTION ET DÉVELOPPEMENT", "es": "DISEÑO Y DESARROLLO"}, "ART & ASSETS": {"en": "ART & ASSETS", "de": "GRAFIK UND ASSETS", "fr": "GRAPHISMES ET RESSOURCES", "es": "ARTE Y RECURSOS"}, "Earth, player ship and title screen assets": {"en": "Earth, player ship and title screen assets", "de": "Erde, Spielerschiff und Titelbildschirm", "fr": "Terre, vaisseau du joueur et écran titre", "es": "Tierra, nave del jugador y pantalla de título"}, "Ship Variants": {"en": "Ship Variants", "de": "Schiffsvarianten", "fr": "Variantes de vaisseau", "es": "Variantes de nave"}, "Missile Artwork": {"en": "Missile Artwork", "de": "Raketengrafiken", "fr": "Graphismes des missiles", "es": "Arte de misiles"}, "Shield Variants artwork and cosmetic styles": {"en": "Shield Variants artwork and cosmetic styles", "de": "Schildgrafiken und kosmetische Stile", "fr": "Graphismes et styles des boucliers", "es": "Arte y estilos cosméticos de escudos"}, "Hangar artwork and design": {"en": "Hangar artwork and design", "de": "Hangargrafik und Design", "fr": "Graphismes et conception du hangar", "es": "Arte y diseño del hangar"}, "Extras Pack content and visual design": {"en": "Extras Pack content and visual design", "de": "Inhalte und visuelles Design des Extras-Pakets", "fr": "Contenu et conception visuelle du pack Extras", "es": "Contenido y diseño visual del pack Extras"}, "UI, icons, asteroids, ship shields": {"en": "UI, icons, asteroids, ship shields", "de": "Oberfläche, Symbole, Asteroiden, Schiffsschilde", "fr": "Interface, icônes, astéroïdes, boucliers", "es": "Interfaz, iconos, asteroides y escudos"}, "and weapon/explosion graphics": {"en": "and weapon/explosion graphics", "de": "und Waffen- und Explosionsgrafiken", "fr": "et graphismes des armes et explosions", "es": "y gráficos de armas y explosiones"}, "Starfield and nebula backgrounds": {"en": "Starfield and nebula backgrounds", "de": "Sternenfeld- und Nebelhintergründe", "fr": "Fonds d’étoiles et de nébuleuses", "es": "Fondos de estrellas y nebulosas"}, "Earth shield visual effect": {"en": "Earth shield visual effect", "de": "Visueller Effekt des Erdschilds", "fr": "Effet visuel du bouclier terrestre", "es": "Efecto visual del escudo terrestre"}, "Portal animation": {"en": "Portal animation", "de": "Portalanimation", "fr": "Animation du portail", "es": "Animación del portal"}, "SOUND EFFECTS": {"en": "SOUND EFFECTS", "de": "SOUNDEFFEKTE", "fr": "EFFETS SONORES", "es": "EFECTOS DE SONIDO"}, "ASTEROID IMPACT": {"en": "ASTEROID IMPACT", "de": "ASTEROIDENEINSCHLAG", "fr": "IMPACT D’ASTÉROÏDE", "es": "IMPACTO DE ASTEROIDE"}, "Edited and combined for PERIGEE PANIC": {"en": "Edited and combined for PERIGEE PANIC", "de": "Bearbeitet und kombiniert für PERIGEE PANIC", "fr": "Montés et combinés pour PERIGEE PANIC", "es": "Editados y combinados para PERIGEE PANIC"}, "LASER WEAPON": {"en": "LASER WEAPON", "de": "LASERWAFFE", "fr": "ARME LASER", "es": "ARMA LÁSER"}, "EXPLOSIONS": {"en": "EXPLOSIONS", "de": "EXPLOSIONEN", "fr": "EXPLOSIONS", "es": "EXPLOSIONES"}, "FONTS": {"en": "FONTS", "de": "SCHRIFTARTEN", "fr": "POLICES", "es": "FUENTES"}, "ENGINE": {"en": "ENGINE", "de": "ENGINE", "fr": "MOTEUR", "es": "MOTOR"}, "Made with GDevelop": {"en": "Made with GDevelop", "de": "Erstellt mit GDevelop", "fr": "Créé avec GDevelop", "es": "Creado con GDevelop"}, "SPECIAL THANKS": {"en": "SPECIAL THANKS", "de": "BESONDERER DANK", "fr": "REMERCIEMENTS", "es": "AGRADECIMIENTOS"}, "For the music and the constant support": {"en": "For the music and the constant support", "de": "Für die Musik und die ständige Unterstützung", "fr": "Pour la musique et le soutien constant", "es": "Por la música y el apoyo constante"}, "Weapons are collected during play.": {"en": "Weapons are collected during play.", "de": "Waffen werden im Spiel gesammelt.", "fr": "Les armes se ramassent en jouant.", "es": "Las armas se recogen al jugar."}, "Original Shield": {"en": "Original Shield", "de": "Originalschild", "fr": "Bouclier d’origine", "es": "Escudo original"}, "Ghost Mantle": {"en": "Ghost Mantle", "de": "Geistermantel", "fr": "Manteau fantôme", "es": "Manto fantasma"}, "Magic Cloak": {"en": "Magic Cloak", "de": "Zaubermantel", "fr": "Cape magique", "es": "Capa mágica"}, "Spiderweb": {"en": "Spiderweb", "de": "Spinnennetz", "fr": "Toile d’araignée", "es": "Telaraña"}, "Thorny Vines": {"en": "Thorny Vines", "de": "Dornenranken", "fr": "Lianes épineuses", "es": "Enredaderas espinosas"}, "Open Workshop? Your run will end.": {"en": "Open Workshop? Your run will end.", "de": "Hangar öffnen? Deine Runde wird beendet.", "fr": "Ouvrir le hangar ? Votre partie se terminera.", "es": "¿Abrir el hangar? Terminará tu partida."}, "All premium styles, plus future packs and levels as released.": {"en": "All premium styles, plus future packs and levels as released.", "de": "Alle Premium-Stile sowie künftige Pakete und Level ab Veröffentlichung.", "fr": "Tous les styles premium et les futurs packs et niveaux dès leur sortie.", "es": "Todos los estilos prémium y futuros packs y niveles cuando se publiquen."}, "Extras Pack ships, missiles and shields keep their existing purchase rules.": {"en": "Extras Pack ships, missiles and shields keep their existing purchase rules.", "de": "Für Schiffe, Raketen und Schilde aus dem Extras-Paket gelten die bisherigen Kaufregeln.", "fr": "Les règles d’achat des vaisseaux, missiles et boucliers du pack Extras restent inchangées.", "es": "Las naves, misiles y escudos del pack Extras mantienen sus reglas de compra."}, "Premium level ready to play.": {"en": "Premium level ready to play.", "de": "Premium-Level spielbereit.", "fr": "Niveau premium prêt à jouer.", "es": "Nivel prémium listo para jugar."}, "OWNED: Your premium content is included.": {"en": "OWNED: Your premium content is included.", "de": "GEKAUFT: Deine Premium-Inhalte sind enthalten.", "fr": "ACHETÉ : votre contenu premium est inclus.", "es": "COMPRADO: tu contenido prémium está incluido."}, "YOUR EXTRAS PACK": {"en": "YOUR EXTRAS PACK", "de": "DEIN EXTRAS-PAKET", "fr": "VOTRE PACK EXTRAS", "es": "TU PACK EXTRAS"}, "Gold Rush": {"en": "Gold Rush", "de": "Goldrausch", "fr": "Ruée vers l’or", "es": "Fiebre del oro"}, "Rock Defender": {"en": "Rock Defender", "de": "Asteroidenabwehr", "fr": "Défense anti-astéroïdes", "es": "Defensor antiasteroides"}, "Orbit Keeper": {"en": "Orbit Keeper", "de": "Orbitwächter", "fr": "Gardien de l’orbite", "es": "Guardián orbital"}, "Objectives completed": {"en": "Objectives completed", "de": "Abgeschlossene Ziele", "fr": "Objectifs terminés", "es": "Objetivos completados"}, "Earth's Shield the impact!!": {"en": "Earth's Shield the impact!!", "de": "Der Erdschild hat den Einschlag abgefangen!", "fr": "Le bouclier terrestre a absorbé l’impact !", "es": "¡El escudo terrestre ha absorbido el impacto!"}};
    Object.assign(catalog,{
      'Collect power-ups':{en:'Collect power-ups',de:'Sammle Extras',fr:'Récupère les bonus',es:'Recoge potenciadores'},
      'Fly into pickups to collect them. Ship and Earth shields restore 2 points. Time Freeze stops threats for 2.5 seconds.':{en:'Fly into pickups to collect them. Shields restore 2 points; hearts restore 1 life. Time Freeze stops threats for 2.5 seconds. Energy waves and homing missiles last 12 seconds.',de:'Fliege in Extras hinein: Schilde erhalten 2 Punkte, Herzen 1 Leben zurück. Zeitstopp hält Gefahren 2,5 Sekunden an. Energiewellen und Lenkraketen wirken 12 Sekunden.',fr:'Traverse les bonus : les boucliers gagnent 2 points et les cœurs 1 vie. Le gel bloque les menaces 2,5 secondes. Ondes et missiles durent 12 secondes.',es:'Recoge potenciadores: los escudos recuperan 2 puntos y los corazones 1 vida. Congelar tiempo detiene las amenazas 2,5 segundos. Ondas y misiles duran 12 segundos.'},
      'Target practice':{en:'Target practice',de:'Zielübung',fr:'Entraînement au tir',es:'Práctica de tiro'},
      'Your turn! Aim and fire at the asteroid. On touch, choose direct touch and hold toward it. You can continue whenever you are ready.':{en:'Time Freeze holds the asteroid briefly. Your turn: aim and fire! Touch and hold toward it to steer, boost and fire. You can continue whenever you are ready.',de:'Zeitstopp hält den Asteroiden kurz an. Ziele und schieße! Berühre und halte in seine Richtung, um zu steuern, zu beschleunigen und zu feuern. Weiter geht es, wann du bereit bist.',fr:'Le gel arrête brièvement l’astéroïde. Vise et tire ! Maintiens le doigt dans sa direction pour diriger, accélérer et tirer. Continue quand tu veux.',es:'El tiempo congelado detiene el asteroide brevemente. ¡Apunta y dispara! Mantén pulsado hacia él para dirigir, acelerar y disparar. Continúa cuando quieras.'}
    });
    const languages = {en: 'English', de: 'Deutsch', fr: 'Français', es: 'Español'};
    const key = 'rbg.perigee.onboarding.v1';
    let saved = {};
    try { saved = JSON.parse(localStorage.getItem(key) || '{}') || {}; } catch (_) {}
    if (!languages[saved.language]) delete saved.language;
    const state = game.__rbgOnboarding = {saved, catalog, languages, translated: [], modal: null};
    state.save = () => { try { localStorage.setItem(key, JSON.stringify(saved)); } catch (_) {} };
    Object.assign(catalog, {
      'CONTROLS':{en:'CONTROLS',de:'STEUERUNG',fr:'COMMANDES',es:'CONTROLES'},
      'STICK + FIRE':{en:'STICK + FIRE',de:'STICK + FEUERN',fr:'STICK + TIR',es:'MANDO + DISPARO'},
      'TOUCH':{en:'TOUCH',de:'TOUCH',fr:'TACTILE',es:'TÁCTIL'},
      'KEYBOARD + MOUSE':{en:'KEYBOARD + MOUSE',de:'TASTATUR + MAUS',fr:'CLAVIER + SOURIS',es:'TECLADO + RATÓN'},
      'ON-SCREEN STICK':{en:'ON-SCREEN STICK',de:'BILDSCHIRM-STICK',fr:'STICK À L’ÉCRAN',es:'MANDO EN PANTALLA'},
      'Switch between keyboard and on-screen controls':{en:'Switch between keyboard and on-screen controls',de:'Zwischen Tastatur und Bildschirmsteuerung wechseln',fr:'Alterner entre clavier et commandes à l’écran',es:'Alterna entre teclado y controles en pantalla'},
      'STICK + FIRE BUTTON — screen touch will not fire':{en:'Use the stick and fire button',de:'Stick und Feuertaste verwenden',fr:'Utilise le stick et le bouton de tir',es:'Usa el mando y el botón de disparo'},
      'TOUCH SCREEN — touch to AIM + FIRE + BOOST':{en:'Touch to aim, fire and boost',de:'Berühren zum Zielen, Feuern und Beschleunigen',fr:'Touche pour viser, tirer et accélérer',es:'Toca para apuntar, disparar e impulsar'}
    });
    state.t = text => (catalog[text] && catalog[text][saved.language || 'en']) || text;
    state.line = line => {
      const trimmed=line.trim();
      if(catalog[trimmed])return line.replace(trimmed,state.t(trimmed));
      const lang=saved.language;
      let match=trimmed.match(/^Page (\d+) of (\d+)$/);
      if(match)return ({de:`Seite ${match[1]} von ${match[2]}`,fr:`Page ${match[1]} sur ${match[2]}`,es:`Página ${match[1]} de ${match[2]}`})[lang]||line;
      match=trimmed.match(/^Objectives completed: (\d+)$/);
      if(match)return ({de:'Abgeschlossene Ziele: ',fr:'Objectifs terminés : ',es:'Objetivos completados: '})[lang]+match[1];
      match=trimmed.match(/^(UNLOCK|Unlock) - (\d+) GOLD$/);
      if(match)return state.t(match[1])+' - '+match[2]+' '+state.t('GOLD');
      match=trimmed.match(/^(GET EXTRAS PACK) - (.+)$/);
      if(match)return state.t(match[1])+' - '+match[2];
      match=trimmed.match(/^Previewing (.+)\.$/);
      if(match)return ({de:'Vorschau: ',fr:'Aperçu : ',es:'Vista previa: '})[lang]+state.t(match[1])+'.';
      match=trimmed.match(/^(SCORE|GOLD|Gold Rush|Rock Defender|Orbit Keeper|Objectives completed):\s*(.*)$/);
      if(match)return state.t(match[1])+': '+match[2];
      if(/\s[\/|·]\s| - /.test(trimmed))return line.split(/(\s+[\/|·]\s+| - )/).map(part=>state.t(part.trim())===part.trim()?part:part.replace(part.trim(),state.t(part.trim()))).join('');
      return line;
    };
    state.translate = owner => {
      if(!saved.language || saved.language==='en') return;
      for(const object of owner.getAdhocListOfAllInstances()) {
        if(typeof object.getBBText==='function') {
          const original=object.getBBText();
          const translated=original.split(/(\[[^\]]+\])/).map(segment=>segment.startsWith('[')?segment:state.line(segment)).join('');
          if(original!==translated) {object.setBBText(translated);state.translated.push({object,original,translated,bb:true});}
          continue;
        }
        if(typeof object.getString!=='function' || typeof object.setCharacterSize!=='function')continue;
        if(/Input|PlayerName|Debug|Diag/.test(object.getName()))continue;
        const original=object.getString();
        let translated=state.t(original);
        if(translated===original) {
          translated=original.split('\n').map(state.line).join('\n');
          translated=translated.replace(/^(GOLD: )([0-9]+)$/,(_,label,n)=>state.t('GOLD')+': '+n)
            .replace(/^([0-9]+) (GOLD|DIAMONDS)$/,(_,n,label)=>n+' '+state.t(label))
            .replace(/^(\+[0-9]+) this run$/,(_,n)=>n+' '+state.t('this run'));
        }
        if(translated===original)continue;
        const size=object.getCharacterSize(),x=object.getX(),y=object.getY(),width=object.getWidth(),height=object.getHeight();
        const wrapping=object.isWrapping(),wrapWidth=object.getWrappingWidth();
        if(!original.includes('\n') && original.length<80)object.setWrapping(false);
        object.setString(translated);
        // Preserve the source layout's centre and text budget; never scale artwork.
        const equipped=object.getName()==='RBG_EquippedStyleName';
        const budget=object.getName()==='TryAgainButton' ? 300 : (equipped?125:Math.max(width*0.9,80));
        const ratio=Math.min(1,budget/Math.max(1,object.getWidth()));
        object.setCharacterSize(Math.max(10,Math.floor(size*ratio)));
        if(equipped) object.setPosition(x,y);
        else if(object.getWidth()>Math.max(width,80)+1) {
          object.setWrappingWidth(Math.max(width,80));object.setWrapping(true);object.setPosition(x,y);
        } else object.setPosition(object.getTextAlignment()==='left'?x:x+(width-object.getWidth())/2,object.getVerticalTextAlignment()==='center'||original.includes('\n')||original.length>80?y:y+(height-object.getHeight())/2);
        state.translated.push({object,original,translated,size,x,y,wrapping,wrapWidth});
      }
      if(owner.getName()==='GameOver') {
        const heading=owner.getObjects('WalletHeading')[0],coin=owner.getObjects('WalletCoin')[0];
        if(heading&&coin)coin.setX(heading.getX()-coin.getWidth()-12);
      }
    };
    state.restore = () => {
      for (const item of state.translated) {
        if(item.bb) {if(item.object.getBBText()===item.translated)item.object.setBBText(item.original);continue;}
        if (item.object.getString() === item.translated) {
          item.object.setWrappingWidth(item.wrapWidth);
          item.object.setWrapping(item.wrapping);
          item.object.setString(item.original);
          item.object.setCharacterSize(item.size);
          item.object.setPosition(item.x, item.y);
        }
      }
      state.translated = [];
    };
    const style = document.createElement('style');
    const languageFont = game.getGameData().resources.resources.find(r => r.name === 'Michroma-Regular.ttf');
    style.textContent = `
      @font-face {font-family:RBGChooser;src:url('${languageFont && languageFont.file || ''}');font-display:swap;}
      .rbg-onboarding {box-sizing:border-box;position:fixed;z-index:100000;display:flex;align-items:center;justify-content:center;background:rgba(3,8,23,.86);color:#effaff;font-family:Arial,sans-serif;padding:max(16px,env(safe-area-inset-top)) max(20px,env(safe-area-inset-right)) max(24px,env(safe-area-inset-bottom)) max(20px,env(safe-area-inset-left));}
      .rbg-onboarding * {box-sizing:border-box;}
      .rbg-onboarding section {width:min(860px,100%);max-height:100%;overflow:auto;border:2px solid #ff9b16;border-radius:18px;background:#101b32;padding:clamp(14px,3vh,30px);box-shadow:0 0 24px #16d6ed44;}
      .rbg-onboarding h1 {color:#7deeff;font-size:clamp(19px,4vh,30px);margin:0 0 12px;}
      .rbg-onboarding p {font-size:clamp(16px,3.8vh,25px);line-height:1.45;margin:12px 0 20px;white-space:pre-line;}
      .rbg-onboarding button,.rbg-learning-tools button {font-family:inherit;min-height:44px;background:#11233b;color:#eeffff;border:2px solid #65e4ec;border-radius:12px;padding:10px 20px;font-size:clamp(15px,3vh,21px);cursor:pointer;touch-action:manipulation;}
      .rbg-onboarding button:focus-visible,.rbg-learning-tools button:focus-visible {outline:3px solid #fff;outline-offset:3px;}
      .rbg-onboarding nav {display:flex;justify-content:space-between;gap:12px;flex-wrap:wrap;}
      .rbg-onboarding .rbg-language {width:min(650px,100%);padding:clamp(16px,3vh,30px);}
      .rbg-onboarding .rbg-language h1 {font-family:RBGChooser,Arial,sans-serif;text-align:center;font-weight:normal;line-height:1.4;font-size:clamp(15px,2.8vh,22px);margin:0 0 clamp(12px,2.5vh,24px);}
      .rbg-onboarding .rbg-language nav {display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:clamp(8px,1.5vh,14px);}
      .rbg-onboarding .rbg-language button {font-family:RBGChooser,Arial,sans-serif;font-size:clamp(13px,2.5vh,18px);min-width:0;min-height:48px;padding:8px;text-align:center;display:flex;align-items:center;justify-content:center;}
      .rbg-onboarding .primary {border-color:#ffab24;background:#683b09;}
      .rbg-onboarding .commander {float:left;width:clamp(65px,13vh,120px);height:clamp(65px,13vh,120px);object-fit:contain;margin:0 22px 10px 0;}
      .rbg-onboarding .step {color:#63d9ff;font-size:14px;font-weight:bold;margin:0 0 8px;}
      .rbg-onboarding.flight {background:transparent;align-items:flex-end;padding:max(10px,env(safe-area-inset-top)) max(20px,env(safe-area-inset-right)) max(18px,env(safe-area-inset-bottom)) max(20px,env(safe-area-inset-left));pointer-events:none;}
      .rbg-onboarding.flight nav button {pointer-events:auto;}
      .rbg-onboarding.flight section {position:relative;width:min(1000px,100%);height:auto;margin:0 auto;max-height:100%;display:flex;flex-direction:column;gap:5px;padding:8px;border:0;box-shadow:none;background:transparent;}
      .rbg-flight-demo {position:relative;flex:1;min-height:110px;max-height:36vh;overflow:hidden;background:radial-gradient(ellipse at center,#193a61,#040b1c 75%);border:1px solid #227d9d;border-radius:12px;}
      .rbg-flight-demo .earth {position:absolute;width:min(20vh,120px);height:min(20vh,120px);object-fit:contain;left:50%;top:50%;transform:translate(-50%,-50%);}
      .rbg-flight-demo .orbit {position:absolute;left:50%;top:50%;width:min(30vh,180px);height:min(30vh,180px);margin:calc(min(30vh,180px) / -2);border:1px dashed #51d4e888;border-radius:50%;animation:rbg-orbit 7s linear infinite;}
      .rbg-flight-demo .ship {position:absolute;width:46px;height:46px;object-fit:contain;top:-20px;left:calc(50% - 23px);}
      .rbg-flight-demo .ship.boost {filter:drop-shadow(0 12px 5px #ff9800);animation:rbg-boost 0.7s ease-in-out infinite alternate;} .rbg-flight-demo .shot {position:absolute;left:50%;top:50%;width:7px;height:7px;border-radius:50%;background:#ffe56e;box-shadow:0 0 9px #ffad00;animation:rbg-shot 1.1s linear infinite;} @keyframes rbg-boost {to {filter:drop-shadow(0 24px 9px #ff5300)}} @keyframes rbg-shot {from {transform:translate(0,-85px);opacity:1} to {transform:translate(100px,-150px);opacity:0}} .rbg-flight-demo .cue {position:absolute;right:10px;top:8px;color:#b8faff;background:#0c1939d9;border:1px solid #51d4e8;border-radius:8px;padding:5px 9px;font: bold clamp(12px,2.5vh,18px) Arial,sans-serif;}
      @keyframes rbg-orbit {to {transform:rotate(360deg)}}
      .rbg-comms {position:relative;min-height:100px;background-size:100% 100%;padding:10px 16px 10px 22%;color:#eafbff;}
      .rbg-comms .commander {position:absolute;left:4%;top:50%;transform:translateY(-50%);width:13%;height:85%;margin:0;float:none;}
      .rbg-comms h1 {font-size:clamp(15px,2.7vh,22px);margin:0 0 3px;color:#eafbff;}
      .rbg-comms p {font-family:Michroma,Arial,sans-serif;font-size:clamp(12px,2.1vh,16px);line-height:1.3;margin:2px 0;}
      .rbg-onboarding.flight nav button {min-height:52px;min-width:104px;padding:8px 16px;font-size:clamp(16px,2.8vh,19px);}
      @media(max-height:450px) {.rbg-comms{min-height:72px;padding-left:24%}.rbg-comms .commander{width:13%;height:80%}.rbg-flight-demo{min-height:75px}.rbg-comms p{font-family:Arial,sans-serif;font-size:14px;line-height:1.2}.rbg-comms h1{font-size:15px}}
      .rbg-learning-tools {font-family:Arial,sans-serif;position:fixed;z-index:9999;display:flex;gap:12px;justify-content:center;}
      .rbg-learning-tools button {min-height:40px;font-size:16px;padding:6px 16px;}
    `;
    document.head.appendChild(style);
    state.rect = target => {
      const r = game.getRenderer().getCanvas().getBoundingClientRect();
      Object.assign(target.style, {left:r.left+'px',top:r.top+'px',width:r.width+'px',height:r.height+'px'});
    };
    state.open = (owner, render) => {
      if (state.modal) return;
      const root = document.createElement('div');
      root.className = 'rbg-onboarding';
      root.setAttribute('role','dialog'); root.setAttribute('aria-modal','true');
      root.setAttribute('aria-label',state.t('Flight briefing'));
      for (const name of ['pointerdown','pointerup','click','touchstart','touchend','keydown','keyup']) {
        root.addEventListener(name, event => event.stopPropagation());
      }
      const speed = owner.getTimeManager().getTimeScale();
      owner.getVariables().get('RBG_ModalOpen').setNumber(1);
      owner.getTimeManager().setTimeScale(0);
      state.modal = {root, owner, speed}; state.rect(root); document.body.appendChild(root);
      render(root);
    };
    state.close = () => {
      const modal = state.modal;
      if (!modal) return;
      modal.root.remove();
      if(modal.demoActive) {
        const input=game.getInputManager();input.onKeyReleased(87);input.onMouseButtonReleased(0);
        if(game.getSceneStack().getCurrentScene()?.getName()==='TutorialFlightDemo') game.getSceneStack().pop();
      }
      // Keep the triggering input outside gameplay for another frame.
      state.release = {owner:modal.owner, speed:modal.speed, frames:2};
      state.modal = null;
    };
    state.button = (label, action, primary=false) => {
      const button = document.createElement('button'); button.type='button';
      button.textContent = state.t(label); if(primary) button.className='primary';
      button.onclick = action; return button;
    };
    state.language = owner => state.open(owner, root => {
      const panel = document.createElement('section');panel.className='rbg-language';
      const heading = document.createElement('h1'); heading.textContent='Language · Sprache · Langue · Idioma';
      panel.appendChild(heading);
      const nav=document.createElement('nav');
      for(const [code,name] of Object.entries(languages)) nav.appendChild(state.button(name,()=>{
        saved.language=code;state.save();state.close();
      }));
      panel.appendChild(nav);root.appendChild(panel);nav.firstChild.focus();
    });
    const steps = [
      ['Welcome, pilot!', 'I’m your commander. Protect Earth and keep your ship in orbit. The action is paused while we go through your flight briefing.'],
      ['Steer your ship', 'Use the on-screen controls, or choose direct touch in Settings and guide your ship with your finger. On a computer, use your selected keyboard, mouse or gamepad controls.'],
      ['Stay in orbit', 'Keep moving around Earth. Do not fly into the planet! Leave enough room to turn and avoid incoming rocks and enemies.'],
      ['Boost and fire', 'Use boost to change your course and escape danger. Fire at asteroids and enemies before they reach Earth. In direct-touch mode, holding your finger guides, boosts and fires.'],
      ['Collect power-ups', 'Fly into pickups to collect them. Ship and Earth shields restore 2 points. Time Freeze stops threats for 2.5 seconds.'],
      ['Target practice', 'Your turn! Aim and fire at the asteroid. On touch, choose direct touch and hold toward it. You can continue whenever you are ready.'],
      ['Ready for launch', 'Watch your ship and Earth shields. Collect gold during your run to unlock trails. You can replay this briefing from Settings. Ready? Let’s defend Earth!']
    ];
    state.tutorial = owner => {
      let step=0;
      const finish=()=>{saved.tutorialDone=true;state.save();state.close();};
      const render=root=>{
        root.replaceChildren();root.classList.add('flight');if(state.modal)state.modal.demoStep=step;const panel=document.createElement('section');
        const resourceFile=name=>{const r=game.getGameData().resources.resources.find(x=>x.name===name);return r&&r.file||'';};
        const demo=document.createElement('div');demo.className='rbg-flight-demo';demo.style.cssText='position:absolute;left:0;right:0;top:0;height:44px;min-height:0;max-height:none;background:transparent;border:0;pointer-events:none';
        const cue=document.createElement('div');cue.className='cue';
        const cues={en:['FLIGHT DEMONSTRATION','STEER: move stick / guide with finger','AVOID EARTH','BOOST: push stick fully / hold touch','FIRE: fire button / hold touch'],de:['FLUGDEMONSTRATION','STEUERN: Stick bewegen / Finger führen','ERDE MEIDEN','BOOST: Stick ganz drücken / halten','FEUERN: Feuertaste / halten'],fr:['DÉMONSTRATION','DIRIGER : joystick / doigt','ÉVITER LA TERRE','BOOST : joystick à fond / maintenir','TIRER : bouton de tir / maintenir'],es:['DEMOSTRACIÓN DE VUELO','DIRIGIR: palanca / dedo','EVITA LA TIERRA','IMPULSO: palanca al máximo / mantener','DISPARAR: botón / mantener']};
        cue.textContent=(cues[saved.language]||cues.en)[Math.min(step,4)];cue.id='rbg-demo-cue';demo.appendChild(cue);
        if(step===4){const icons=document.createElement('div');icons.style.cssText='position:absolute;left:12px;top:12px;display:flex;gap:10px;align-items:center;background:#09152bdc;border-radius:8px;padding:6px';
          for(const name of ['ship-shield-powerup_05','earth-shield-powerup_05','powerup_01','powerup_12','Klaed Wave_1.png','Player-Rocket.png']){const img=document.createElement('img');img.src=resourceFile(name);img.alt='';img.style.cssText='width:clamp(25px,5vh,40px);height:clamp(25px,5vh,40px);object-fit:contain';icons.appendChild(img);}demo.appendChild(icons);}
        root.appendChild(demo);
        const comms=document.createElement('div');comms.className='rbg-comms';comms.style.backgroundImage='url("'+resourceFile('Orbit_Breaker_Comms_Panel.png')+'")';
        const portrait=document.createElement('img');portrait.className='commander';portrait.alt='';
        const resource=game.getGameData().resources.resources.find(r => r.name === 'Skeleton_Comms_Neutral2');
        if(resource && resource.file) {portrait.src=resource.file;comms.appendChild(portrait);}
        const progress=document.createElement('div');progress.className='step';progress.textContent=(step+1)+' / '+steps.length;progress.style.textAlign='right';comms.appendChild(progress);
        const heading=document.createElement('h1');heading.textContent=state.t(steps[step][0]);comms.appendChild(heading);
        const body=document.createElement('p');body.textContent=state.t(steps[step][1]);comms.appendChild(body);panel.appendChild(comms);
        const nav=document.createElement('nav');nav.appendChild(state.button('Skip tutorial',finish));
        if(step>0)nav.appendChild(state.button('BACK',()=>{step--;render(root);}));
        const next=state.button(step===steps.length-1?'Launch':'Next',()=>{if(step===steps.length-1)finish();else {step++;render(root);}},true);
        nav.appendChild(next);panel.appendChild(nav);root.appendChild(panel);next.focus();
      };
      state.open(owner,render);
      if(state.modal && state.modal.owner===owner) {
        state.modal.demoActive=true;
        game.getSceneStack().push('TutorialFlightDemo');
      }
    };
    state.tick = owner => {
      if(state.modal && state.modal.owner!==owner && !(state.modal.demoActive && owner.getName()==='TutorialFlightDemo')) {state.modal.root.remove();state.modal=null;}
      if(state.modal && state.modal.demoActive && owner.getName()==='TutorialFlightDemo') {
        const cue=state.modal.root.querySelector('#rbg-demo-cue');
        if(cue) {
          const boost=owner.getVariables().get('InputBoost').getAsNumber(),fire=owner.getVariables().get('InputFire').getAsNumber();
          const labels={en:['AIM: mouse / stick','BOOST: W / stick fully','FIRE: click / fire button'],de:['ZIELEN: Maus / Stick','BOOST: W / Stick ganz','FEUERN: Klick / Feuertaste'],fr:['VISER : souris / joystick','BOOST : W / joystick à fond','TIRER : clic / bouton de tir'],es:['APUNTAR: ratón / palanca','IMPULSO: W / palanca al máximo','DISPARAR: clic / botón de disparo']};
          const step=state.modal.demoStep;
          const touchDevice = navigator.maxTouchPoints > 0 || 'ontouchstart' in window;
          if(step===5) {
            const result=owner.getVariables().get('PracticeHit').getAsNumber(); const hit=result===1;
            const msg=hit?{en:'DIRECT HIT!',de:'TREFFER!',fr:'TOUCHÉ !',es:'¡IMPACTO!'}:{en:'YOUR TURN · AIM AND FIRE',de:'DU BIST DRAN · ZIELEN UND FEUERN',fr:'À TOI · VISE ET TIRE',es:'TU TURNO · APUNTA Y DISPARA'};
            const collision={en:'ASTEROID IMPACT',de:'ASTEROIDENAUFPRALL',fr:'IMPACT ASTÉROÏDE',es:'IMPACTO DE ASTEROIDE'};
            cue.textContent=result===2?(collision[saved.language]||collision.en):(msg[saved.language]||msg.en);
          } else if(step===4) {
            const msg={en:'COLLECT POWER-UPS',de:'EXTRAS SAMMELN',fr:'RÉCUPÈRE LES BONUS',es:'RECOGE POTENCIADORES'};
            cue.textContent=msg[saved.language]||msg.en;
          } else {const mobile={en:['STEER: touch / stick','BOOST: hold / push stick','FIRE: touch / fire button'],de:['STEUERN: Berühren / Stick','BOOST: halten / Stick','FEUERN: Berühren / Taste'],fr:['DIRIGER : toucher / joystick','BOOST : maintenir / joystick','TIRER : toucher / bouton'],es:['DIRIGIR: tocar / palanca','IMPULSO: mantener / palanca','DISPARAR: tocar / botón']}; cue.textContent=((touchDevice?mobile:labels)[saved.language]||(touchDevice?mobile:labels).en)[fire?2:boost?1:0];}
        }
      }
      if(state.release && state.release.owner===owner && --state.release.frames<=0) {
        owner.getTimeManager().setTimeScale(state.release.speed);
        owner.getVariables().get('RBG_ModalOpen').setNumber(0);
        owner.getVariables().get('InputFire').setNumber(0);owner.getVariables().get('InputBoost').setNumber(0);
        state.release=null;
      }
      if(state.modal) state.rect(state.modal.root);
      if(!state.modal && !state.release) {
        if(owner.getName()==='Loader' && !state.startupLanguageOffered && owner.getObjects('LoaderLogo')[0] && owner.getObjects('LoaderLogo')[0].getAnimationName()==='LoadingOrbit') {state.startupLanguageOffered=true;state.language(owner);}
        if(owner.getName()==='TitleScreen' && !saved.language) state.language(owner);
        if(owner.getName()==='Game' && !owner.__rbgBriefingChecked) {
          owner.__rbgBriefingChecked=true;
          if(!saved.tutorialDone)state.tutorial(owner);
        }
      }
      if(owner.getName()==='Loader' && owner.getObjects('LoaderLogo')[0] && owner.getObjects('LoaderLogo')[0].getAnimationName()==='LoadingOrbit') {
        if(!state.loadingLabel) {const label=document.createElement('div');label.style.cssText='position:fixed;z-index:9998;pointer-events:none;text-align:center;color:#d6faff;font:bold clamp(12px,2.4vh,18px) Arial,sans-serif;text-shadow:0 2px 5px #000';document.body.appendChild(label);state.loadingLabel=label;}
        const r=game.getRenderer().getCanvas().getBoundingClientRect();
        const words={en:'Loading…',de:'Laden…',fr:'Chargement…',es:'Cargando…'};
        state.loadingLabel.textContent=saved.language?words[saved.language]:'Loading · Laden · Chargement · Cargando';
        Object.assign(state.loadingLabel.style,{left:r.left+'px',top:(r.top+r.height*0.79)+'px',width:r.width+'px'});
      } else if(state.loadingLabel) {state.loadingLabel.remove();state.loadingLabel=null;}
      if(owner.getName()==='Settings') {
        if(!state.tools) {
          const tools=document.createElement('div');tools.className='rbg-learning-tools';
          tools.appendChild(state.button('Language',()=>state.language(owner)));
          tools.appendChild(state.button('Replay tutorial',()=>state.tutorial(owner)));
          const reset=state.button('Reset first play',()=>{saved.tutorialDone=false;state.save();reset.textContent=({en:'Ready for next game',de:'Bereit für nächstes Spiel',fr:'Prêt pour la prochaine partie',es:'Listo para la próxima partida'})[saved.language]||'Ready for next game';reset.disabled=true;});
          tools.appendChild(reset);
          for(const name of ['pointerdown','pointerup','touchstart','touchend'])tools.addEventListener(name,e=>e.stopPropagation());
          document.body.appendChild(tools);state.tools=tools;
        }
        const r=game.getRenderer().getCanvas().getBoundingClientRect();
        Object.assign(state.tools.style,{left:(r.left+r.width*0.08)+'px',top:(r.top+r.height*0.01)+'px',width:(r.width*0.84)+'px'});
        state.tools.children[0].textContent=state.t('Language');state.tools.children[1].textContent=state.t('Replay tutorial');if(!state.tools.children[2].disabled)state.tools.children[2].textContent=({en:'Reset first play',de:'Erstes Spiel zurücksetzen',fr:'Réinitialiser le tutoriel',es:'Reiniciar tutorial'})[saved.language]||'Reset first play';
      } else if(state.tools) {state.tools.remove();state.tools=null;}
    };
  }
  const state=game.__rbgOnboarding;
  if(state.lastScene===scene || game.getSceneStack().getAllScenes().includes(state.lastScene)) state.restore();
  else state.translated=[];
  state.lastScene=scene;
  if(!state.postRegistered) {
    state.postRegistered=true;
    gdjs.registerRuntimeScenePostEventsCallback(owner=>{
      if(owner.getGame()===game) {state.tick(owner);state.translate(owner);}
    });
  }
})(runtimeScene);
};
gdjs.evtsExt__RBG_Onboarding__onScenePreEvents.eventsList0 = function(runtimeScene, eventsFunctionContext) {

{


gdjs.evtsExt__RBG_Onboarding__onScenePreEvents.userFunc0x1a68820(runtimeScene, eventsFunctionContext);

}


};

gdjs.evtsExt__RBG_Onboarding__onScenePreEvents.func = function(runtimeScene, parentEventsFunctionContext) {
let scopeInstanceContainer = null;
var eventsFunctionContext = {
  _objectsMap: {
},
  _objectArraysMap: {
},
  _behaviorNamesMap: {
},
  globalVariablesForExtension: runtimeScene.getGame().getVariablesForExtension("RBG_Onboarding"),
  sceneVariablesForExtension: runtimeScene.getScene().getVariablesForExtension("RBG_Onboarding"),
  localVariables: [],
  getObjects: function(objectName) {
    return eventsFunctionContext._objectArraysMap[objectName] || [];
  },
  getObjectsLists: function(objectName) {
    return eventsFunctionContext._objectsMap[objectName] || null;
  },
  getBehaviorName: function(behaviorName) {
    return eventsFunctionContext._behaviorNamesMap[behaviorName] || behaviorName;
  },
  createObject: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    if (objectsList) {
      const object = parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
        parentEventsFunctionContext.createObject(objectsList.firstKey()) :
        runtimeScene.createObject(objectsList.firstKey());
      if (object) {
        objectsList.get(objectsList.firstKey()).push(object);
        if (!(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName))) {
          eventsFunctionContext._objectArraysMap[objectName].push(object);
        }
      }
      return object;
    }
    return null;
  },
  getInstancesCountOnScene: function(objectName) {
    const objectsList = eventsFunctionContext._objectsMap[objectName];
    let count = 0;
    if (objectsList) {
      for(const objectName in objectsList.items)
        count += parentEventsFunctionContext && !(scopeInstanceContainer && scopeInstanceContainer.isObjectRegistered(objectName)) ?
parentEventsFunctionContext.getInstancesCountOnScene(objectName) :
        runtimeScene.getInstancesCountOnScene(objectName);
    }
    return count;
  },
  getLayer: function(layerName) {
    return runtimeScene.getLayer(layerName);
  },
  getArgument: function(argName) {
    return "";
  },
  getOnceTriggers: function() { return runtimeScene.getOnceTriggers(); }
};


gdjs.evtsExt__RBG_Onboarding__onScenePreEvents.eventsList0(runtimeScene, eventsFunctionContext);


return;
}

gdjs.evtsExt__RBG_Onboarding__onScenePreEvents.registeredGdjsCallbacks = [];
gdjs.evtsExt__RBG_Onboarding__onScenePreEvents.registeredGdjsCallbacks.push((runtimeScene) => {
    gdjs.evtsExt__RBG_Onboarding__onScenePreEvents.func(runtimeScene, runtimeScene);
})
gdjs.registerRuntimeScenePreEventsCallback(gdjs.evtsExt__RBG_Onboarding__onScenePreEvents.registeredGdjsCallbacks[gdjs.evtsExt__RBG_Onboarding__onScenePreEvents.registeredGdjsCallbacks.length - 1]);
