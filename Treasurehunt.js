let playerName = "Sumesh Ranjan"; 
let coins = 10; 
let health = 5; 
let score = 0; 
let hasKey = false; 
let room = 1; 
let maxRooms = 8; // total rooms
let alive = true; // alive status
let rounds = 0; // round counter
let eventType = ""; // type of event


console.log("Welcome to the Treasure Hunt!"); console.log("Player:", playerName);
console.log("Starting Coins:", coins, "Health:", health, "Score:", score);
console.log("Rooms to explore:", maxRooms);
for (; room <= maxRooms; room++) { rounds += 1;

    if (room % 6 === 0) { eventType = "locked door"; }
  else if (room % 5 === 0) { eventType = "merchant"; }
  else if (room % 4 === 0) { eventType = "trap"; }
  else if (room % 3 === 0) { eventType = "puzzle"; }
  else if (room % 2 === 0) { eventType = "treasure"; }
  else { eventType = "bonus"; }
  console.log("Entering room", room, "-", eventType);

  //Room events 
   switch (eventType) {
    case "treasure":
      coins += 20; score += 10;
      console.log("You found a treasure chest! +20 coins, +10 score");
      break;
    case "trap":
      health -= 2; score -= 5;
      console.log("A trap springs! -2 health, -5 score");
      if (health <= 0) { alive = false; console.log("You were fatally injured by the trap."); }
      break;
    case "merchant":
      console.log("A merchant offers a key for 25 coins or a potion for 15 coins.");
      if (coins >= 25 && !hasKey) { coins -= 25; hasKey = true; score += 15; console.log("You bought the key. -25 coins, +15 score"); }
      else if (coins >= 15) { coins -= 15; health += 2; score += 8; console.log("You bought a potion. -15 coins, +2 health, +8 score"); }
      else { console.log("You cannot afford anything from the merchant."); }
      break;
    case "puzzle":
    if (coins % 2 === 0) { score += 12; coins += 5; console.log("You solved the puzzle! +12 score, +5 coins"); }
      else { score -= 6; health -= 1; console.log("Puzzle failed. -6 score, -1 health"); }
      break;
    case "locked door":
      if (hasKey) { score += 30; coins += 50; console.log("You used the key to open the locked door! Big reward."); }
      else { health -= 3; console.log("A locked door stops you. You hurt yourself trying to force it. -3 health"); }
      break;
    case "bonus":
      coins += 2; score += 3; console.log("A small bonus room: +2 coins, +3 score");
      break;
    default:
      console.log("Nothing happens.");
  } 
  if ((room * coins) % 7 === 0) { coins += 7; score += 4; console.log("Hidden coin pile discovered! +7 coins, +4 score"); }
   if (!alive) { console.log("You cannot continue, you are dead."); break; }
  if (health <= 0) { alive = false; console.log("Health dropped to zero or below."); break; }
 if (room % 3 === 0) {
    if (coins >= 5) { coins -= 5; health += 1; console.log("You paid for a short rest. -5 coins, +1 health"); }
    else { console.log("No coins for rest."); }
  }
  if (alive) { score += 2; console.log("Survived room", room, "+2 score"); }
}
let status = "LOSE";
if (alive && health > 0 && score >= 50 && coins >= 0) { status = "WIN"; console.log("Conditions for winning met."); }
else { console.log("You did not meet the winning conditions."); }
console.log("Treasure Hunt — Game Summary");
console.log("Player Name:", playerName);
console.log("Final Coins:", coins);
console.log("Final Health:", health);
console.log("Final Score:", score);
console.log("Has Key:", hasKey);
console.log("Status:", status); 