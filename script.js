// All recipes
const recipes = {
  pancakes: {
    title: "Pancakes",
    ingredients: "Flour, Milk, Eggs",
    steps: [
      "Step 1: Mix flour and milk.",
      "Step 2: Add eggs and stir well.",
      "Step 3: Heat a pan and pour batter.",
      "Step 4: Cook for 2 minutes each side.",
      "Step 5: Serve with syrup and enjoy!"
    ]
  },
  omelette: {
    title: "Omelette",
    ingredients: "Eggs, Salt, Pepper, Oil",
    steps: [
      "Step 1: Crack eggs into a bowl.",
      "Step 2: Add salt and pepper, whisk well.",
      "Step 3: Heat oil in a pan.",
      "Step 4: Pour mixture and cook for 3 minutes.",
      "Step 5: Fold and serve hot!"
    ]
  },
  salad: {
    title: "Fresh Salad",
    ingredients: "Lettuce, Tomato, Cucumber, Dressing",
    steps: [
      "Step 1: Wash and chop vegetables.",
      "Step 2: Mix in a large bowl.",
      "Step 3: Add dressing and toss well.",
      "Step 4: Chill for 10 minutes.",
      "Step 5: Serve fresh and crunchy!"
    ]
  },
  smoothie: {
    title: "Fruit Smoothie",
    ingredients: "Banana, Milk, Honey, Ice",
    steps: [
      "Step 1: Peel banana and cut into slices.",
      "Step 2: Add banana, milk, and honey to blender.",
      "Step 3: Blend until smooth.",
      "Step 4: Add ice and blend again.",
      "Step 5: Pour into a glass and enjoy cold!"
    ]
  }
};

let currentRecipe = "pancakes";
let index = 0;

// Load recipe
function changeRecipe() {
  currentRecipe = document.getElementById("recipe-select").value;
  index = 0;
  updateRecipe();
}

// Update recipe display
function updateRecipe() {
  const recipe = recipes[currentRecipe];
  document.getElementById("recipe-title").textContent = recipe.title;
  document.getElementById("ingredients").innerHTML = "<strong>Ingredients:</strong> " + recipe.ingredients;
  document.getElementById("step-text").textContent = recipe.steps[index];
}

// Read aloud
function readStep() {
  const text = recipes[currentRecipe].steps[index];
  document.getElementById("step-text").textContent = text;
  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "en-GB"; // British English voice
  speechSynthesis.cancel();
  speechSynthesis.speak(utterance);
}

// Next step
function nextStep() {
  if (index < recipes[currentRecipe].steps.length - 1) {
    index++;
    updateRecipe();
  } else {
    alert("You finished the recipe! 🎉");
  }
}

// Previous step
function prevStep() {
  if (index > 0) {
    index--;
    updateRecipe();
  }
}

// Initialize first recipe
updateRecipe();
