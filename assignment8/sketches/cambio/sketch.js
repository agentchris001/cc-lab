//Cambio Card Game - Origin Story Project - CH fall2026

let scene = "intro", turn = "player", phase = "peek";
let drawPile = [], discardPile = [], playerCards = [], botCards = [], botMemory = [];
let drawnCard = null, message = "", finalBotTurn = false;

let peekStart = 0, botStart = 0, botDelay = 0;
let peekCardIndex = -1, peekTarget = "player", peekSource = "normal";
let powerPeekStart = 0, powerPeekDuration = 2000;
let firstSwapCard = null, swapSource = "jack";
let kingPeekCount = 0, kingPeekedCards = [];

let discardMatched = false, transferIndex = -1;
let phaseBeforeTransfer = "playing", transferStart = 0, instantWinner = "";
let swapFeedback = null, swapFeedbackUntil = 0;

let continueButton, cambioButton, discardButton, playAgainButton;
let skipPeekButton, skipKingPeekButton, skipKingSwapButton;

function setup() {
  let canvas = createCanvas(600, 600);
  canvas.parent("sketch-holder");   
  textFont("Helvetica");
  continueButton = new Button(220, 355, 160, 45, "CONTINUE");
  cambioButton = new Button(435, 260, 135, 42, "CAMBIO");
  discardButton = new Button(420, 480, 150, 42, "DISCARD");
  playAgainButton = new Button(415, 385, 160, 42, "PLAY AGAIN");
  skipPeekButton = new Button(420, 480, 150, 42, "SKIP POWER");
  skipKingPeekButton = new Button(420, 480, 150, 42, "SKIP PEEK");
  skipKingSwapButton = new Button(420, 480, 150, 42, "SKIP SWAP");
  resetGame();
}

function resetGame() {
  scene = "intro";
  turn = "player";
  phase = "peek";
  finalBotTurn = false;
  drawnCard = null;
  message = "";
  peekCardIndex = -1;
  peekTarget = "player";
  powerPeekStart = 0;
  peekSource = "normal";
  firstSwapCard = null;
  swapSource = "jack";
  kingPeekCount = 0;
  kingPeekedCards = [];
  discardMatched = false;
  transferIndex = -1;
  phaseBeforeTransfer = "playing";
  transferStart = 0;
  instantWinner = "";
  swapFeedback = null;
  swapFeedbackUntil = 0;

  discardPile = [];
  botMemory = [null, null, null, null];
  createDeck();
  shuffleDeck();

  playerCards = [];
  botCards = [];
  for (let i = 0; i < 4; i++) {
    playerCards.push(drawPile.pop());
    botCards.push(drawPile.pop());
  }
  botMemory[2] = botCards[2].value;
  botMemory[3] = botCards[3].value;
}

function createDeck() {
  drawPile = [];
  let suits = ["H", "D", "C", "S"];
  for (let s = 0; s < suits.length; s++) {
    for (let rank = 1; rank <= 13; rank++) {
      drawPile.push(new Card(rank, suits[s]));
    }
  }
  drawPile.push(new Card(0, "Joker"));
  drawPile.push(new Card(0, "Joker"));
}

function shuffleDeck() {
  for (let i = drawPile.length - 1; i > 0; i--) {
    let j = floor(random(i + 1));
    let temporary = drawPile[i];
    drawPile[i] = drawPile[j];
    drawPile[j] = temporary;
  }
}

function draw() {
  background(55, 90, 75);
  drawTable();
  switch (scene) {
    case "intro":
      drawIntro();
      break;
    case "game":
      drawGame();
      if (scene === "game") drawGuide();
      break;
    case "results":
      drawResults();
      break;
  }
}

// Slots 0-3 stay in the 2x2 grid; penalties start at index 4 on the left.
function cardPosition(owner, index) {
  let x, y;
  if (index < 4) {
    x = 245 + (index % 2) * 55;
    y = (owner === "bot" ? 70 : 365) + floor(index / 2) * 77;
  } else {
    x = 30 + ((index - 4) % 3) * 55;
    y = (owner === "bot" ? 70 : 365) + floor((index - 4) / 3) * 77;
  }
  return { x: x, y: y };
}

function drawTable() {
  fill(255);
  noStroke();
  textAlign(CENTER, CENTER);
  textSize(18);
  text("BOT", 300, 40);
  text("PLAYER", 300, 555);

  for (let i = 0; i < botCards.length; i++) {
    let spot = cardPosition("bot", i);
    if (botCards[i] !== null) {
      let show = scene === "results" ||
        (scene === "game" && phase === "powerPeek" &&
         peekTarget === "bot" && peekCardIndex === i);
      botCards[i].display(spot.x, spot.y, show);
    } else {
      drawEmptySlot(spot.x, spot.y);
    }
    drawCardHighlight("bot", i, spot.x, spot.y);
  }

  for (let i = 0; i < playerCards.length; i++) {
    let spot = cardPosition("player", i);
    if (playerCards[i] !== null) {
      let show = scene === "results" ||
        (scene === "game" && phase === "peek" && (i === 2 || i === 3)) ||
        (scene === "game" && phase === "powerPeek" &&
         peekTarget === "player" && peekCardIndex === i);
      playerCards[i].display(spot.x, spot.y, show);
    } else {
      drawEmptySlot(spot.x, spot.y);
    }
    drawCardHighlight("player", i, spot.x, spot.y);
  }

  let canDraw = scene === "game" &&
                phase === "playing" &&
                turn === "player" &&
                drawnCard === null &&
                drawPile.length > 0;

  fill(canDraw ? color(90, 155, 205) : color(130, 150, 175));
  stroke(255);
  strokeWeight(1);
  rect(170, 265, 70, 85, 5);

  noStroke();
  fill(255);
  textAlign(CENTER, CENTER);
  textSize(12);
  text("DRAW", 205, 305);
  textSize(11);
  text(drawPile.length + " left", 205, 365);

  fill(220);
  stroke(255);
  rect(275, 265, 70, 85, 5);
  if (discardPile.length > 0) {
    discardPile[discardPile.length - 1].display(285, 275, true);
  } else {
    noStroke();
    fill(40);
    textSize(11);
    text("DISCARD", 310, 308);
  }
}

function drawEmptySlot(x, y) {
  noFill();
  stroke(180);
  strokeWeight(1);
  rect(x, y, 45, 65, 5);
}

// Blue = available, yellow = selected/revealed, green = completed swap.
function drawCardHighlight(owner, index, x, y) {
  if (scene !== "game") return;

  let hand = owner === "bot" ? botCards : playerCards;
  if (hand[index] === null) return;
  let highlight = "";

  if (swapFeedback !== null && millis() < swapFeedbackUntil) {
    for (let i = 0; i < swapFeedback.length; i++) {
      if (swapFeedback[i].owner === owner && swapFeedback[i].index === index) {
        highlight = "green";
      }
    }
  }

  if (highlight === "") {
    if (phase === "transferMatch") {
      if (owner === "player") highlight = "blue";
    } else if (keyIsDown(SHIFT) && phase !== "peek") {
      highlight = "blue";
    } else if (phase === "choosePeek") {
      if (owner === peekTarget) highlight = "blue";
    } else if (phase === "kingChoosePeek") {
      let peeked = false;
      for (let i = 0; i < kingPeekedCards.length; i++) {
        if (kingPeekedCards[i].owner === owner && kingPeekedCards[i].index === index) {
          peeked = true;
        }
      }
      if (!peeked) highlight = "blue";
    } else if (phase === "powerPeek") {
      if (owner === peekTarget && index === peekCardIndex) highlight = "yellow";
    } else if (phase === "chooseSwap") {
      highlight = "blue";
      if (firstSwapCard !== null &&
          firstSwapCard.owner === owner &&
          firstSwapCard.index === index) {
        highlight = "yellow";
      }
    } else if (phase === "playing" && turn === "player" && drawnCard !== null) {
      if (owner === "player") highlight = "blue";
    }
  }

  if (highlight !== "") {
    noFill();
    strokeWeight(3);
    if (highlight === "blue") stroke(90, 190, 245);
    else if (highlight === "yellow") stroke(255, 220, 80);
    else stroke(90, 220, 145);
    rect(x - 4, y - 4, 53, 73, 7);
  }
}

function drawGuide() {
  if (scene !== "game") return;
  let heading = "YOUR TURN";
  let lines = ["Click the blue DRAW pile", "or call CAMBIO."];

  if (phase === "peek") {
    heading = "MEMORIZE";
    lines = ["Remember the two", "face-up bottom cards."];
  } else if (phase === "transferMatch") {
    heading = "MATCH SUCCESS";
    lines = ["Click one blue card", "to give it to the bot."];
  } else if (phase === "choosePeek") {
    heading = peekTarget === "player" ? "7/8: SELF PEEK" : "9/10: BOT PEEK";
    lines = ["Click one blue card", "to reveal it for 2 sec."];
  } else if (phase === "kingChoosePeek") {
    heading = "BLACK KING";
    lines = ["Peek " + (kingPeekCount + 1) + " of 2",
             "Click any blue card", "or skip peeking."];
  } else if (phase === "powerPeek") {
    heading = "LOOK CLOSELY";
    lines = ["Yellow = revealed card", "Memorize its position."];
  } else if (phase === "chooseSwap") {
    heading = swapSource === "king" ? "KING: BLIND SWAP" : "J/Q: BLIND SWAP";
    if (firstSwapCard === null) {
      lines = ["Click your first", "blue-outlined card."];
    } else {
      lines = ["Yellow = first choice", "Click a second blue", "card to exchange."];
    }
  } else if (phase === "playing" && turn === "bot") {
    heading = "BOT'S TURN";
    lines = ["Bot is thinking...", "SHIFT + click to match."];
  } else if (phase === "playing" && drawnCard !== null) {
    heading = "CARD DRAWN";
    lines = ["Click a blue player", "card to replace it,", "or press DISCARD."];
  }

  if (swapFeedback !== null && millis() < swapFeedbackUntil) {
    heading = "SWAP COMPLETE";
    lines = ["Green outlines show", "the exchanged cards."];
  }

  noStroke();
  fill(238, 241, 234);
  rect(393, 65, 192, 174, 9);
  fill(40, 65, 55);
  textAlign(LEFT, TOP);
  textSize(11);
  textStyle(BOLD);
  text(heading, 406, 79);
  textStyle(NORMAL);
  textSize(12);

  for (let i = 0; i < lines.length; i++) {
    text(lines[i], 406, 104 + i * 19);
  }

  fill(85, 105, 95);
  textSize(10);
  text("BLUE: available", 406, 176);
  text("YELLOW: selected", 406, 191);
  text("SHIFT + click: match", 406, 212);
}

function drawIntro() {
  fill(0, 190);
  noStroke();
  rect(0, 0, width, height);
  fill(235);
  rect(95, 135, 410, 320, 10);
  fill(0);
  textAlign(CENTER, CENTER);
  textSize(30);
  text("CAMBIO", 300, 187);
  textSize(15);
  text("A memory and strategy card game", 300, 226);
  textSize(13);
  text("Memorize your bottom two cards.", 300, 264);
  text("Draw, replace, or discard each turn.", 300, 287);
  text("Hold SHIFT + click a card to match.", 300, 310);
  continueButton.display();
}

function drawGame() {
  if (phase === "transferMatch") {
    fill(255);
    noStroke();
    textAlign(LEFT, CENTER);
    textSize(13);
    text("MATCH! Click one of YOUR cards to give the bot.", 20, 580);
    return;
  }

  if (phase === "peek") {
    fill(255);
    textAlign(LEFT, CENTER);
    textSize(14);
    text("Memorize your bottom two cards!", 20, 580);
    if (millis() - peekStart >= 4000) {
      phase = "playing";
      message = "Your turn! Click DRAW.";
    }
    return;
  }

  if (phase === "choosePeek") {
    fill(255);
    noStroke();
    textAlign(LEFT, CENTER);
    textSize(13);
    if (peekTarget === "player") {
      text("7/8 POWER: Click one of your cards!", 20, 580);
    } else {
      text("9/10 POWER: Click one of the bot's cards!", 20, 580);
    }
    skipPeekButton.display();
    return;
  }

  if (phase === "kingChoosePeek") {
    fill(255);
    noStroke();
    textAlign(LEFT, CENTER);
    textSize(13);
    text("BLACK KING: Peek " + (kingPeekCount + 1) + "/2 (either grid).", 20, 580);
    skipKingPeekButton.display();
    return;
  }

  if (phase === "powerPeek") {
    fill(255);
    noStroke();
    textAlign(LEFT, CENTER);
    textSize(13);
    text("Memorize this card!", 20, 580);
    if (millis() - powerPeekStart >= powerPeekDuration) {
      peekCardIndex = -1;
      if (peekSource === "king") {
        if (kingPeekCount >= 2) startKingSwap();
        else phase = "kingChoosePeek";
      } else {
        phase = "playing";
        startBotTurn();
      }
    }
    return;
  }

  if (phase === "chooseSwap") {
    fill(255);
    noStroke();
    textAlign(LEFT, CENTER);
    textSize(13);
    let label = swapSource === "king" ? "BLACK KING" : "J/Q POWER";
    if (firstSwapCard === null) {
      text(label + ": Choose your first swap card.", 20, 580);
    } else {
      text(label + ": Choose your second swap card.", 20, 580);
    }
    if (swapSource === "king") skipKingSwapButton.display();
    else skipPeekButton.display();
    return;
  }

  if (turn === "bot" && millis() - botStart >= botDelay) {
    botMove();
  }

  fill(255);
  noStroke();
  textAlign(LEFT, CENTER);
  textSize(13);
  text(message, 20, 580);

  if (scene !== "game") return;

  if (turn === "player") {
    if (drawnCard === null) {
      cambioButton.display();
    } else {
      fill(255);
      noStroke();
      textAlign(CENTER, CENTER);
      textSize(12);
      text("YOUR DRAW", 465, 355);
      drawnCard.display(442, 380, true);
      discardButton.display();
    }
  } else {
    fill(255);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(14);
    text("Bot thinking...", 496, 325);
  }
}

function drawResults() {
  fill(235);
  noStroke();
  rect(395, 145, 195, 315, 10);
  fill(0);
  textAlign(CENTER, CENTER);
  textSize(23);
  text("GAME OVER", 492, 185);
  let playerScore = calculateScore(playerCards);
  let botScore = calculateScore(botCards);
  textSize(15);
  text("You: " + playerScore, 492, 235);
  text("Bot: " + botScore, 492, 263);

  if (instantWinner === "player") {
    text("INSTANT WIN!", 492, 315);
  } else if (playerScore < botScore) {
    text("YOU WIN!", 492, 315);
  } else if (botScore < playerScore) {
    text("BOT WINS!", 492, 315);
  } else {
    text("BOT WINS THE TIE!", 492, 315);
  }
  playAgainButton.display();
}

// Shift + click attempts a match before ordinary click actions.
function mousePressed() {
  switch (scene) {
    case "intro":
      if (continueButton.contains(mouseX, mouseY)) {
        scene = "game";
        phase = "peek";
        peekStart = millis();
      }
      break;

    case "game":
      if (phase === "transferMatch") {
        let giving = getClickedCard();
        if (giving !== null && giving.owner === "player") {
          finishTransfer(giving.index);
        }
        break;
      }

      if (keyIsDown(SHIFT)) {
        if (phase !== "peek") {
          let matchedChoice = getClickedCard();
          if (matchedChoice !== null) attemptMatch(matchedChoice);
        }
        break;
      }

      if (phase === "choosePeek") {
        if (skipPeekButton.contains(mouseX, mouseY)) {
          peekCardIndex = -1;
          phase = "playing";
          startBotTurn();
          break;
        }
        let choice = getClickedCard();
        if (choice !== null && choice.owner === peekTarget) {
          peekCardIndex = choice.index;
          peekSource = "normal";
          powerPeekStart = millis();
          phase = "powerPeek";
          print("Player peeked at " + peekTarget + " card " + choice.index);
        }
        break;
      }

      if (phase === "kingChoosePeek") {
        if (skipKingPeekButton.contains(mouseX, mouseY)) {
          startKingSwap();
          break;
        }
        let kingChoice = getClickedCard();
        if (kingChoice !== null) {
          let alreadyPeeked = false;
          for (let i = 0; i < kingPeekedCards.length; i++) {
            if (kingPeekedCards[i].owner === kingChoice.owner &&
                kingPeekedCards[i].index === kingChoice.index) {
              alreadyPeeked = true;
            }
          }
          if (!alreadyPeeked) {
            kingPeekedCards.push(kingChoice);
            kingPeekCount++;
            peekTarget = kingChoice.owner;
            peekCardIndex = kingChoice.index;
            peekSource = "king";
            powerPeekStart = millis();
            phase = "powerPeek";
          }
        }
        break;
      }

      if (phase === "chooseSwap") {
        let skipButton = swapSource === "king" ? skipKingSwapButton : skipPeekButton;
        if (skipButton.contains(mouseX, mouseY)) {
          firstSwapCard = null;
          phase = "playing";
          startBotTurn();
          break;
        }
        let clicked = getClickedCard();
        if (clicked !== null) {
          if (firstSwapCard === null) {
            firstSwapCard = clicked;
          } else if (firstSwapCard.owner === clicked.owner &&
                     firstSwapCard.index === clicked.index) {
            firstSwapCard = null;
          } else {
            swapCards(firstSwapCard, clicked);
            firstSwapCard = null;
            phase = "playing";
            startBotTurn();
          }
        }
        break;
      }

      if (phase !== "playing" || turn !== "player") break;

      if (drawnCard === null) {
        if (cambioButton.contains(mouseX, mouseY)) {
          finalBotTurn = true;
          startBotTurn();
        } else if (insideBox(mouseX, mouseY, 170, 265, 70, 85)) {
          if (drawPile.length > 0) {
            drawnCard = drawPile.pop();
            message = "Replace one of your cards or DISCARD.";
            print("Player drew " + drawnCard.label());
          } else {
            message = "Draw pile empty.";
          }
        }
      } else {
        if (discardButton.contains(mouseX, mouseY)) {
          let cardRank = drawnCard.rank;
          let cardSuit = drawnCard.suit;
          addDiscard(drawnCard);
          print("Player discarded " + drawnCard.label());
          drawnCard = null;

          // Discard powers: 7/8 self peek, 9/10 bot peek, J/Q swap, black K both.
          if (cardRank === 7 || cardRank === 8) {
            peekTarget = "player";
            peekCardIndex = -1;
            phase = "choosePeek";
          } else if (cardRank === 9 || cardRank === 10) {
            peekTarget = "bot";
            peekCardIndex = -1;
            phase = "choosePeek";
          } else if (cardRank === 11 || cardRank === 12) {
            swapSource = "jack";
            firstSwapCard = null;
            phase = "chooseSwap";
          } else if (cardRank === 13 && (cardSuit === "C" || cardSuit === "S")) {
            kingPeekCount = 0;
            kingPeekedCards = [];
            firstSwapCard = null;
            phase = "kingChoosePeek";
          } else {
            startBotTurn();
          }
        } else {
          let chosen = getClickedCard();
          if (chosen !== null && chosen.owner === "player") {
            addDiscard(playerCards[chosen.index]);
            playerCards[chosen.index] = drawnCard;
            print("Player replaced card at position " + chosen.index);
            drawnCard = null;
            startBotTurn();
          }
        }
      }
      break;

    case "results":
      if (playAgainButton.contains(mouseX, mouseY)) resetGame();
      break;
  }
}

// A normal discard reopens matching; a successful match does not.
function addDiscard(card) {
  discardPile.push(card);
  discardMatched = false;
}

// Match by rank, regardless of suit or scoring value.
function attemptMatch(choice) {
  if (discardPile.length === 0) {
    message = "No discard to match yet.";
    return;
  }
  if (discardMatched) {
    message = "This discard has already been matched.";
    return;
  }

  let hand = choice.owner === "player" ? playerCards : botCards;
  let card = hand[choice.index];
  if (card === null) return;
  let topDiscard = discardPile[discardPile.length - 1];

  if (card.rank === topDiscard.rank) {
    discardPile.push(card);
    discardMatched = true;
    hand[choice.index] = null;
    firstSwapCard = null;
    print("Correct match from " + choice.owner + " at " + choice.index);

    if (choice.owner === "bot") {
      botMemory[choice.index] = null;
      transferIndex = choice.index;
      phaseBeforeTransfer = phase;
      transferStart = millis();
      phase = "transferMatch";
      message = "Correct! Give any one of your cards to the bot.";
    } else {
      message = "Correct match! One fewer card in your hand.";
      checkInstantWin();
    }
  } else {
    if (drawPile.length > 0) {
      playerCards.push(drawPile.pop());
      message = "Wrong match! You received a penalty card.";
      print("Incorrect match - player penalty card added");
    } else {
      message = "Wrong match, but the draw pile is empty.";
    }
  }
}

// Matching a bot card requires giving it one of your cards.
function finishTransfer(playerIndex) {
  if (playerCards[playerIndex] === null) return;

  botCards[transferIndex] = playerCards[playerIndex];
  playerCards[playerIndex] = null;
  botMemory[transferIndex] = null;
  print("Player gave card " + playerIndex + " to bot position " + transferIndex);

  if (turn === "bot") botStart += millis() - transferStart;
  if (phaseBeforeTransfer === "powerPeek") {
    powerPeekStart += millis() - transferStart;
  }

  phase = phaseBeforeTransfer;
  transferIndex = -1;
  message = "Transfer complete!";
  checkInstantWin();
}

function countCards(hand) {
  let count = 0;
  for (let i = 0; i < hand.length; i++) {
    if (hand[i] !== null) count++;
  }
  return count;
}

// Removing your final card ends the game immediately.
function checkInstantWin() {
  if (countCards(playerCards) === 0) {
    instantWinner = "player";
    scene = "results";
  }
}

function startKingSwap() {
  peekCardIndex = -1;
  firstSwapCard = null;
  swapSource = "king";
  phase = "chooseSwap";
  message = "Black King: Choose two cards or SKIP SWAP.";
}

function getClickedCard() {
  for (let i = 0; i < botCards.length; i++) {
    let p = cardPosition("bot", i);
    if (botCards[i] !== null &&
        insideBox(mouseX, mouseY, p.x, p.y, 45, 65)) {
      return { owner: "bot", index: i };
    }
  }

  for (let i = 0; i < playerCards.length; i++) {
    let p = cardPosition("player", i);
    if (playerCards[i] !== null &&
        insideBox(mouseX, mouseY, p.x, p.y, 45, 65)) {
      return { owner: "player", index: i };
    }
  }
  return null;
}

// Swap card objects without revealing them; update bot memory.
function swapCards(first, second) {
  let firstHand = first.owner === "bot" ? botCards : playerCards;
  let secondHand = second.owner === "bot" ? botCards : playerCards;
  let temporary = firstHand[first.index];

  firstHand[first.index] = secondHand[second.index];
  secondHand[second.index] = temporary;

  if (first.owner === "bot" && second.owner === "bot") {
    let remembered = botMemory[first.index];
    botMemory[first.index] = botMemory[second.index];
    botMemory[second.index] = remembered;
  } else if (first.owner === "bot") {
    botMemory[first.index] = null;
  } else if (second.owner === "bot") {
    botMemory[second.index] = null;
  }

  swapFeedback = [first, second];
  swapFeedbackUntil = millis() + 1200;
  print("Blind swap: " + first.owner + " " + first.index +
        " with " + second.owner + " " + second.index);
}

function startBotTurn() {
  turn = "bot";
  botStart = millis();
  botDelay = random(3000, 5000);
  message = "Bot is thinking...";
  print("Bot waits " + round(botDelay) + " ms");
}

// Bot replaces remembered high cards or sometimes gambles on unknowns.
function botMove() {
  if (drawPile.length === 0) {
    message = "Draw pile empty.";
  } else {
    let card = drawPile.pop();
    let bestPosition = -1;
    let highestKnown = -100;

    for (let i = 0; i < botCards.length; i++) {
      if (botCards[i] !== null && botMemory[i] !== null &&
          botMemory[i] !== undefined && botMemory[i] > highestKnown) {
        highestKnown = botMemory[i];
        bestPosition = i;
      }
    }

    if (bestPosition !== -1 && card.value < highestKnown) {
      addDiscard(botCards[bestPosition]);
      botCards[bestPosition] = card;
      botMemory[bestPosition] = card.value;
      message = "Bot replaced a card.";

    } else if (random(1) < 0.3) {
      let unknown = [];
      for (let i = 0; i < botCards.length; i++) {
        if (botCards[i] !== null &&
            (botMemory[i] === null || botMemory[i] === undefined)) {
          unknown.push(i);
        }
      }

      if (unknown.length > 0) {
        let spot = unknown[floor(random(unknown.length))];
        addDiscard(botCards[spot]);
        botCards[spot] = card;
        botMemory[spot] = card.value;
        message = "Bot gambled on an unknown card.";
      } else {
        addDiscard(card);
        message = "Bot discarded a card.";
      }
    } else {
      addDiscard(card);
      message = "Bot discarded a card.";
    }
    print(message);
  }

  if (finalBotTurn) {
    scene = "results";
  } else {
    turn = "player";
    message += " Your turn!";
  }
}

function calculateScore(hand) {
  let total = 0;
  for (let i = 0; i < hand.length; i++) {
    if (hand[i] !== null) total += hand[i].value;
  }
  return total;
}

function insideBox(px, py, x, y, w, h) {
  return px > x && px < x + w && py > y && py < y + h;
}

class Card {
  constructor(rank, suit) {
    this.rank = rank;
    this.suit = suit;
    this.value = rank;
    if (rank === 0) this.value = 0;
    else if (rank === 13 && (suit === "H" || suit === "D")) this.value = -1;
  }

  suitSymbol() {
    if (this.suit === "H") return "♥️";
    if (this.suit === "D") return "♦️";
    if (this.suit === "C") return "♣️";
    if (this.suit === "S") return "♠️";
    return "";
  }

  rankLabel() {
    if (this.rank === 0) return "JOKER";
    if (this.rank === 1) return "A";
    if (this.rank === 11) return "J";
    if (this.rank === 12) return "Q";
    if (this.rank === 13) return "K";
    return "" + this.rank;
  }

  label() {
    if (this.rank === 0) return "JOKER";
    return this.rankLabel() + this.suitSymbol();
  }

  display(x, y, faceUp) {
    stroke(255);
    strokeWeight(2);
    if (faceUp) fill(248, 247, 241);
    else fill(140, 160, 190);
    rect(x, y, 45, 65, 5);
    noStroke();
    textAlign(CENTER, CENTER);

    if (faceUp) {
      if (this.suit === "H" || this.suit === "D") fill(190, 45, 45);
      else fill(30);

      if (this.rank === 0) {
        textSize(9);
        text("JOKER", x + 22.5, y + 32);
      } else {
        textStyle(BOLD);
        textSize(14);
        text(this.rankLabel(), x + 22.5, y + 18);
        textStyle(NORMAL);
        textSize(26);
        text(this.suitSymbol(), x + 22.5, y + 44);
      }
    } else {
      fill(255);
      textSize(16);
      text("?", x + 22.5, y + 32.5);
    }
  }
}

class Button {
  constructor(x, y, w, h, label) {
    this.x = x;
    this.y = y;
    this.w = w;
    this.h = h;
    this.label = label;
  }

  display() {
    fill(255);
    stroke(0);
    strokeWeight(1);
    rect(this.x, this.y, this.w, this.h, 5);
    fill(0);
    noStroke();
    textAlign(CENTER, CENTER);
    textSize(14);
    text(this.label, this.x + this.w / 2, this.y + this.h / 2);
  }

  contains(px, py) {
    return insideBox(mouseX, mouseY, this.x, this.y, this.w, this.h);
  }
}