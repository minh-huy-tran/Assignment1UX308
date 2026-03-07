let currentState = welcoming;

export function handleInput(sInput) {
  return currentState(sInput);
}

export function clearInput(){
  currentState = welcoming;  
}

function welcoming() {
  let aReturn = [];
  currentState = reserving;
  aReturn.push("Welcome to Good Bubble Tea!");
  aReturn.push("Would you like to order bubble tea or milk tea? (yes/no)");
  return aReturn;
}

function reserving(sInput) {
  let aReturn = [];
  currentState = welcoming
  if (sInput.toLowerCase().startsWith('y')) {
    aReturn.push("Great choice");
    aReturn.push("Menu Item 1: Bubble Tea");
    aReturn.push("Sizes: Small, Medium, Large");
    aReturn.push("Toppings: Tapioca, Jelly, Popping Boba");

    aReturn.push("Menu Item 2: Milk Tea");
    aReturn.push("Sizes: Small, Medium, Large");
    aReturn.push("Sweetness: 25%, 50%, 100% ");

    aReturn.push("Would you like to add an egg waffle as a snack");

   
  } else {
    aReturn.push("No problem!");
    aReturn.push("Come back anytime for bubble tea!");
  }
  return aReturn;
}

