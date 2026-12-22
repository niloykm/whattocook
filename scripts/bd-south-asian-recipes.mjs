// 48 authentic Bangladeshi & South Asian recipes (English-only)
// Every ingredient includes canonical pantry key in `name_en` for accurate Pantry Matcher scoring.

export const BD_SOUTH_ASIAN_RECIPES = [
  {
    "slug": "shorshe-ilish",
    "title": "Classic Shorshe Ilish (Hilsa in Mustard Sauce)",
    "description": "Bangladesh's iconic national dish: succulent Padma hilsa steaks gently simmered in a pungent, silky gravy of freshly ground yellow-and-black mustard paste, green chilies, and pure mustard oil.",
    "imageQueries": [
      "fish curry mustard yellow gravy bowl",
      "bengali fish curry bowl",
      "spicy fish curry rice"
    ],
    "rejectTerms": [
      "idli",
      "dosa",
      "sandwich",
      "pizza",
      "burger",
      "sushi",
      "cake",
      "salad"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Classics",
    "foodCategory": "Lunch",
    "difficulty": "Medium",
    "prep_time": 15,
    "cook_time": 20,
    "servings": 4,
    "spiceLevel": "Medium-Hot",
    "macros": {
      "calories": 410,
      "protein": 28,
      "carbs": 6,
      "fats": 31
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "High Protein",
      "Gluten-Free",
      "One-Pot"
    ],
    "ingredients": [
      {
        "name": "Hilsa (Ilish) steaks",
        "name_en": "Fish",
        "quantity": 6,
        "unit_en": "pieces",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Yellow & black mustard seeds",
        "name_en": "Mustard",
        "quantity": 3,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Pure mustard oil",
        "name_en": "Mustard Oil",
        "quantity": 4,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Green chilies (slit)",
        "name_en": "Chili",
        "quantity": 6,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Turmeric powder",
        "name_en": "Turmeric",
        "quantity": 1,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Nigella seeds (kalojira)",
        "name_en": "Nigella Seeds",
        "quantity": 0.5,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": false
      },
      {
        "name": "Salt",
        "name_en": "Salt",
        "quantity": 1.25,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Soak mustard seeds in warm water with a pinch of salt and 2 green chilies for 10 minutes, then grind into a smooth, creamy paste.",
        "instruction_en": "Soak mustard seeds in warm water with a pinch of salt and 2 green chilies for 10 minutes, then grind into a smooth, creamy paste.",
        "timerMinutes": 10,
        "tip": "Soaking with salt and green chili prevents bitterness."
      },
      {
        "step_number": 2,
        "instruction": "Rub hilsa steaks lightly with half the turmeric, half the salt, and 1 tbsp raw mustard oil. Let rest for 5 minutes.",
        "instruction_en": "Rub hilsa steaks lightly with half the turmeric, half the salt, and 1 tbsp raw mustard oil. Let rest for 5 minutes.",
        "timerMinutes": 5
      },
      {
        "step_number": 3,
        "instruction": "Heat remaining mustard oil in a wide pan until lightly smoking. Lower heat, temper nigella seeds, then pour in the mustard paste with remaining turmeric and 1 cup warm water.",
        "instruction_en": "Heat remaining mustard oil in a wide pan until lightly smoking. Lower heat, temper nigella seeds, then pour in the mustard paste with remaining turmeric and 1 cup warm water.",
        "timerMinutes": 4
      },
      {
        "step_number": 4,
        "instruction": "Gently slide in the hilsa pieces. Cover and simmer on low heat for 10 minutes without stirring aggressively — swirl the pan softly so steaks stay intact.",
        "instruction_en": "Gently slide in the hilsa pieces. Cover and simmer on low heat for 10 minutes without stirring aggressively — swirl the pan softly so steaks stay intact.",
        "timerMinutes": 10
      },
      {
        "step_number": 5,
        "instruction": "Finish with slit green chilies and a drizzle of raw mustard oil. Cover off heat for 2 minutes before serving with steamed rice.",
        "instruction_en": "Finish with slit green chilies and a drizzle of raw mustard oil. Cover off heat for 2 minutes before serving with steamed rice.",
        "timerMinutes": 2
      }
    ],
    "substitutions": [
      {
        "ingredient": "Hilsa fish",
        "substitute": "Rui or Salmon steaks",
        "reason": "Rich firm steaks hold up gently in mustard gravy."
      }
    ]
  },
  {
    "slug": "old-dhaka-kacchi-biryani",
    "title": "Old Dhaka Kacchi Biryani",
    "description": "Festive layered dum biryani with yogurt-marinated mutton, golden fried potatoes, fragrant Chinigura rice, saffron milk, and caramelized birista.",
    "imageQueries": [
      "mutton biryani saffron basmati rice",
      "hyderabadi biryani pot",
      "traditional biryani platter"
    ],
    "rejectTerms": [
      "idli",
      "dosa",
      "pasta",
      "pizza",
      "cake"
    ],
    "cuisine": "Bangladeshi",
    "category": "Biriyani & Rice",
    "foodCategory": "Dinner",
    "difficulty": "Hard",
    "prep_time": 40,
    "cook_time": 75,
    "servings": 6,
    "spiceLevel": "Medium",
    "macros": {
      "calories": 640,
      "protein": 32,
      "carbs": 68,
      "fats": 26
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "High Protein",
      "Festive",
      "One-Pot"
    ],
    "ingredients": [
      {
        "name": "Mutton (bone-in chunks)",
        "name_en": "Mutton",
        "quantity": 1,
        "unit_en": "kg",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Basmati or Chinigura rice",
        "name_en": "Rice",
        "quantity": 500,
        "unit_en": "g",
        "category": "staple",
        "essential": true
      },
      {
        "name": "Potatoes (halved & fried)",
        "name_en": "Potato",
        "quantity": 4,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Plain sour yogurt",
        "name_en": "Yogurt",
        "quantity": 1,
        "unit_en": "cup",
        "category": "dairy",
        "essential": true
      },
      {
        "name": "Fried onions (birista)",
        "name_en": "Onion",
        "quantity": 1.5,
        "unit_en": "cups",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Ginger & garlic paste",
        "name_en": "Garlic",
        "quantity": 3,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Pure ghee",
        "name_en": "Ghee",
        "quantity": 0.5,
        "unit_en": "cup",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Warm milk with saffron",
        "name_en": "Milk",
        "quantity": 0.5,
        "unit_en": "cup",
        "category": "dairy",
        "essential": true
      },
      {
        "name": "Biryani masala & nutmeg",
        "name_en": "Cumin",
        "quantity": 2,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Marinate mutton with yogurt, ginger-garlic paste, half the birista, biryani masala, salt, and 2 tbsp ghee for at least 2 hours (or overnight).",
        "instruction_en": "Marinate mutton with yogurt, ginger-garlic paste, half the birista, biryani masala, salt, and 2 tbsp ghee for at least 2 hours (or overnight).",
        "timerMinutes": 20,
        "tip": "Overnight marination gives melt-in-mouth tenderness."
      },
      {
        "step_number": 2,
        "instruction": "Peel potatoes, rub with salt and a pinch of saffron milk, and fry until golden outside. Soak washed rice for 30 minutes.",
        "instruction_en": "Peel potatoes, rub with salt and a pinch of saffron milk, and fry until golden outside. Soak washed rice for 30 minutes.",
        "timerMinutes": 12
      },
      {
        "step_number": 3,
        "instruction": "Parboil rice in salted boiling water with cardamom and bay leaf until 70% cooked, then drain immediately.",
        "instruction_en": "Parboil rice in salted boiling water with cardamom and bay leaf until 70% cooked, then drain immediately.",
        "timerMinutes": 8
      },
      {
        "step_number": 4,
        "instruction": "In a heavy-bottomed handi, spread marinated mutton at the base, top with fried potatoes, layer the parboiled rice over top, then drizzle saffron milk, ghee, remaining birista, and mint.",
        "instruction_en": "In a heavy-bottomed handi, spread marinated mutton at the base, top with fried potatoes, layer the parboiled rice over top, then drizzle saffron milk, ghee, remaining birista, and mint.",
        "timerMinutes": 6
      },
      {
        "step_number": 5,
        "instruction": "Seal lid tightly with dough or foil. Cook on medium-high for 10 minutes, then transfer over a tawa on the lowest heat for 50 minutes. Rest 15 minutes before gently fluffing.",
        "instruction_en": "Seal lid tightly with dough or foil. Cook on medium-high for 10 minutes, then transfer over a tawa on the lowest heat for 50 minutes. Rest 15 minutes before gently fluffing.",
        "timerMinutes": 60
      }
    ],
    "substitutions": [
      {
        "ingredient": "Mutton",
        "substitute": "Bone-in beef chuck",
        "reason": "Rich beef works beautifully in traditional dum style."
      }
    ]
  },
  {
    "slug": "bhuna-khichuri",
    "title": "Traditional Bengali Bhuna Khichuri",
    "description": "A fragrant rainy-day classic of aromatic Chinigura rice and dry-roasted moong dal, cooked dry and fluffy with ginger, whole spices, and ghee.",
    "imageQueries": [
      "yellow khichuri rice lentil bowl",
      "indian khichdi yellow rice",
      "turmeric spiced rice lentils"
    ],
    "rejectTerms": [
      "idli",
      "dosa",
      "smoothie",
      "pasta",
      "cake"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Classics",
    "foodCategory": "Comfort Food",
    "difficulty": "Medium",
    "prep_time": 15,
    "cook_time": 30,
    "servings": 4,
    "spiceLevel": "Medium",
    "macros": {
      "calories": 470,
      "protein": 16,
      "carbs": 72,
      "fats": 13
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "One-Pot",
      "Vegetarian",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Aromatic Chinigura rice",
        "name_en": "Rice",
        "quantity": 2,
        "unit_en": "cups",
        "category": "staple",
        "essential": true
      },
      {
        "name": "Yellow moong dal",
        "name_en": "Lentils",
        "quantity": 1,
        "unit_en": "cup",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Onion (sliced)",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "large",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Ginger paste",
        "name_en": "Ginger",
        "quantity": 1.5,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Pure ghee",
        "name_en": "Ghee",
        "quantity": 3,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Turmeric & roasted cumin",
        "name_en": "Turmeric",
        "quantity": 1.5,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Whole green chilies",
        "name_en": "Chili",
        "quantity": 5,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": false
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Dry-roast moong dal in a heavy pot over medium heat until aromatic and lightly golden, stirring constantly. Wash dal and rice together, then drain well.",
        "instruction_en": "Dry-roast moong dal in a heavy pot over medium heat until aromatic and lightly golden, stirring constantly. Wash dal and rice together, then drain well.",
        "timerMinutes": 5
      },
      {
        "step_number": 2,
        "instruction": "Heat ghee in the pot. Temper cardamom, cinnamon, clove, and bay leaf; sauté sliced onions until golden.",
        "instruction_en": "Heat ghee in the pot. Temper cardamom, cinnamon, clove, and bay leaf; sauté sliced onions until golden.",
        "timerMinutes": 5
      },
      {
        "step_number": 3,
        "instruction": "Stir in ginger paste, turmeric, cumin, and salt. Add drained rice and dal and toast for 4 minutes so every grain glistens.",
        "instruction_en": "Stir in ginger paste, turmeric, cumin, and salt. Add drained rice and dal and toast for 4 minutes so every grain glistens.",
        "timerMinutes": 4
      },
      {
        "step_number": 4,
        "instruction": "Pour in 5.5 cups boiling water and bring to a lively boil. Add whole green chilies, cover tightly, and simmer on very low heat for 18 minutes.",
        "instruction_en": "Pour in 5.5 cups boiling water and bring to a lively boil. Add whole green chilies, cover tightly, and simmer on very low heat for 18 minutes.",
        "timerMinutes": 18
      },
      {
        "step_number": 5,
        "instruction": "Turn off heat, rest covered for 5 minutes, drizzle 1 tsp ghee, and fluff gently with a fork before serving.",
        "instruction_en": "Turn off heat, rest covered for 5 minutes, drizzle 1 tsp ghee, and fluff gently with a fork before serving.",
        "timerMinutes": 5
      }
    ],
    "substitutions": [
      {
        "ingredient": "Moong dal",
        "substitute": "Red masoor dal",
        "reason": "No roasting required and cooks slightly softer."
      }
    ]
  },
  {
    "slug": "chittagong-kala-bhuna",
    "title": "Chittagong Beef Kala Bhuna",
    "description": "Slow-braised, deeply caramelized beef cooked down in mustard oil, toasted dark spices, crispy birista, and kabab chini until velvety black outside and tender within.",
    "imageQueries": [
      "spicy dark beef curry bowl",
      "slow cooked beef masala",
      "indian beef bhuna roast"
    ],
    "rejectTerms": [
      "steak raw",
      "burger",
      "taco",
      "pizza",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Classics",
    "foodCategory": "Dinner",
    "difficulty": "Hard",
    "prep_time": 25,
    "cook_time": 90,
    "servings": 6,
    "spiceLevel": "Hot",
    "macros": {
      "calories": 460,
      "protein": 38,
      "carbs": 10,
      "fats": 30
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "High Protein",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Beef chuck (bone-in + boneless)",
        "name_en": "Beef",
        "quantity": 1,
        "unit_en": "kg",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Sliced & fried onions",
        "name_en": "Onion",
        "quantity": 2,
        "unit_en": "cups",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Mustard oil",
        "name_en": "Mustard Oil",
        "quantity": 0.5,
        "unit_en": "cup",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Garlic & ginger paste",
        "name_en": "Garlic",
        "quantity": 4,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Roasted cumin & coriander powder",
        "name_en": "Cumin",
        "quantity": 2,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Red chili powder",
        "name_en": "Chili",
        "quantity": 2,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Turmeric powder",
        "name_en": "Turmeric",
        "quantity": 1,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Mix beef in a heavy pot with half the oil, ginger-garlic paste, raw and fried onions, turmeric, chili, cumin, coriander, whole garam masala, and salt.",
        "instruction_en": "Mix beef in a heavy pot with half the oil, ginger-garlic paste, raw and fried onions, turmeric, chili, cumin, coriander, whole garam masala, and salt.",
        "timerMinutes": 10
      },
      {
        "step_number": 2,
        "instruction": "Cook covered over medium-low heat so the beef releases its natural juices. Simmer for 45 minutes, stirring occasionally so spices don't scorch.",
        "instruction_en": "Cook covered over medium-low heat so the beef releases its natural juices. Simmer for 45 minutes, stirring occasionally so spices don't scorch.",
        "timerMinutes": 45
      },
      {
        "step_number": 3,
        "instruction": "Add a splash of hot water if needed and continue simmering until meat is fork-tender and the gravy turns thick and glossy.",
        "instruction_en": "Add a splash of hot water if needed and continue simmering until meat is fork-tender and the gravy turns thick and glossy.",
        "timerMinutes": 25
      },
      {
        "step_number": 4,
        "instruction": "Temper remaining mustard oil in a separate skillet with shallots, sliced garlic, and dried red chilies. Pour over the beef and slow-roast uncovered until deep mahogany-black.",
        "instruction_en": "Temper remaining mustard oil in a separate skillet with shallots, sliced garlic, and dried red chilies. Pour over the beef and slow-roast uncovered until deep mahogany-black.",
        "timerMinutes": 12,
        "tip": "Bagar in hot mustard oil creates the signature aroma."
      }
    ],
    "substitutions": [
      {
        "ingredient": "Beef",
        "substitute": "Mutton or duck",
        "reason": "Same dark spice reduction works well for rich meats."
      }
    ]
  },
  {
    "slug": "dhakaiya-morog-polao",
    "title": "Dhakaiya Shahi Morog Polao",
    "description": "Fragrant aromatic rice steamed together with tenderly braised spiced chicken quarters, kewra water, yogurt gravy, and sweet golden birista.",
    "imageQueries": [
      "chicken pulao saffron rice",
      "chicken biryani bowl herbs",
      "aromatic chicken rice platter"
    ],
    "rejectTerms": [
      "idli",
      "dosa",
      "salad",
      "pizza"
    ],
    "cuisine": "Bangladeshi",
    "category": "Biriyani & Rice",
    "foodCategory": "Dinner",
    "difficulty": "Medium",
    "prep_time": 25,
    "cook_time": 45,
    "servings": 5,
    "spiceLevel": "Mild-Medium",
    "macros": {
      "calories": 560,
      "protein": 31,
      "carbs": 64,
      "fats": 20
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "High Protein",
      "Festive"
    ],
    "ingredients": [
      {
        "name": "Chicken quarters",
        "name_en": "Chicken",
        "quantity": 1,
        "unit_en": "kg",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Chinigura polao rice",
        "name_en": "Rice",
        "quantity": 500,
        "unit_en": "g",
        "category": "staple",
        "essential": true
      },
      {
        "name": "Plain yogurt",
        "name_en": "Yogurt",
        "quantity": 0.75,
        "unit_en": "cup",
        "category": "dairy",
        "essential": true
      },
      {
        "name": "Fried & sliced onions",
        "name_en": "Onion",
        "quantity": 1.5,
        "unit_en": "cups",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Pure ghee",
        "name_en": "Ghee",
        "quantity": 4,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Ginger & garlic paste",
        "name_en": "Garlic",
        "quantity": 2.5,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Green chilies",
        "name_en": "Chili",
        "quantity": 6,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": false
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Marinate chicken with yogurt, salt, ginger-garlic paste, and white pepper for 20 minutes.",
        "instruction_en": "Marinate chicken with yogurt, salt, ginger-garlic paste, and white pepper for 20 minutes.",
        "timerMinutes": 20
      },
      {
        "step_number": 2,
        "instruction": "Heat half the ghee, fry onions lightly, add chicken and simmer covered until cooked through and surrounded by rich creamy gravy. Remove chicken pieces, leaving spiced oil in the pot.",
        "instruction_en": "Heat half the ghee, fry onions lightly, add chicken and simmer covered until cooked through and surrounded by rich creamy gravy. Remove chicken pieces, leaving spiced oil in the pot.",
        "timerMinutes": 20
      },
      {
        "step_number": 3,
        "instruction": "Toast soaked rice in the aromatic chicken gravy for 4 minutes. Pour in 3.5 cups hot water, salt, and green chilies; bring to a boil.",
        "instruction_en": "Toast soaked rice in the aromatic chicken gravy for 4 minutes. Pour in 3.5 cups hot water, salt, and green chilies; bring to a boil.",
        "timerMinutes": 6
      },
      {
        "step_number": 4,
        "instruction": "When water reaches rice level, nestle the chicken pieces back in, drizzle remaining ghee, kewra water, and birista. Cover tightly on lowest heat for 18 minutes.",
        "instruction_en": "When water reaches rice level, nestle the chicken pieces back in, drizzle remaining ghee, kewra water, and birista. Cover tightly on lowest heat for 18 minutes.",
        "timerMinutes": 18
      }
    ],
    "substitutions": [
      {
        "ingredient": "Chinigura rice",
        "substitute": "Aged Basmati rice",
        "reason": "Equally fragrant with longer fluffy grains."
      }
    ]
  },
  {
    "slug": "dim-bhuna",
    "title": "Bangladeshi Dim Bhuna (Spiced Egg Curry)",
    "description": "Golden pan-fried boiled eggs simmered in a rich, glossy caramelized onion, tomato, cumin, and green chili masala gravy.",
    "imageQueries": [
      "egg curry bowl masala",
      "indian egg masala gravy",
      "boiled eggs tomato curry"
    ],
    "rejectTerms": [
      "idli",
      "dosa",
      "vada",
      "pancake",
      "waffle",
      "cake",
      "omelette",
      "sandwich"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Classics",
    "foodCategory": "Lunch",
    "difficulty": "Easy",
    "prep_time": 10,
    "cook_time": 15,
    "servings": 3,
    "spiceLevel": "Medium",
    "macros": {
      "calories": 290,
      "protein": 14,
      "carbs": 11,
      "fats": 21
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "Under 20 Min",
      "One-Pot",
      "Vegetarian",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Boiled eggs (peeled & scored)",
        "name_en": "Egg",
        "quantity": 4,
        "unit_en": "large",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Onions (thinly sliced)",
        "name_en": "Onion",
        "quantity": 2,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Ripe tomato (chopped)",
        "name_en": "Tomato",
        "quantity": 1,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Ginger & garlic paste",
        "name_en": "Garlic",
        "quantity": 1,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Turmeric & chili powder",
        "name_en": "Turmeric",
        "quantity": 1,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Cumin powder",
        "name_en": "Cumin",
        "quantity": 0.75,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Green chilies",
        "name_en": "Chili",
        "quantity": 3,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": false
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Lightly score peeled boiled eggs, rub with a pinch of turmeric and salt, and sear in warm oil for 2 minutes until delicately blistered and golden. Set aside.",
        "instruction_en": "Lightly score peeled boiled eggs, rub with a pinch of turmeric and salt, and sear in warm oil for 2 minutes until delicately blistered and golden. Set aside.",
        "timerMinutes": 3
      },
      {
        "step_number": 2,
        "instruction": "In the same oil, sauté sliced onions until deep golden brown. Add ginger-garlic paste and stir 1 minute until fragrant.",
        "instruction_en": "In the same oil, sauté sliced onions until deep golden brown. Add ginger-garlic paste and stir 1 minute until fragrant.",
        "timerMinutes": 5
      },
      {
        "step_number": 3,
        "instruction": "Stir in chopped tomato, turmeric, chili powder, cumin, and salt. Cook with 2 tbsp water until tomato breaks down and oil separates.",
        "instruction_en": "Stir in chopped tomato, turmeric, chili powder, cumin, and salt. Cook with 2 tbsp water until tomato breaks down and oil separates.",
        "timerMinutes": 4
      },
      {
        "step_number": 4,
        "instruction": "Add half a cup warm water, nestle the fried eggs in, and simmer gently for 4 minutes. Finish with slit green chilies and fresh coriander.",
        "instruction_en": "Add half a cup warm water, nestle the fried eggs in, and simmer gently for 4 minutes. Finish with slit green chilies and fresh coriander.",
        "timerMinutes": 4
      }
    ],
    "substitutions": [
      {
        "ingredient": "Boiled eggs",
        "substitute": "Fried paneer cubes",
        "reason": "Makes an equally comforting vegetarian bhuna."
      }
    ]
  },
  {
    "slug": "aloo-bhorta",
    "title": "Classic Aloo Bhorta (Mustard Oil Mashed Potato)",
    "description": "Silky boiled potatoes mashed by hand with smoky roasted red chilies, crisp raw onions, flaky salt, and pungent raw mustard oil.",
    "imageQueries": [
      "mashed potato herbs bowl",
      "aloo bharta spiced potato",
      "potato mash bowl rustic"
    ],
    "rejectTerms": [
      "fries",
      "chips",
      "pizza",
      "burger",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bhorta & Bhaji",
    "foodCategory": "Side Dish",
    "difficulty": "Easy",
    "prep_time": 5,
    "cook_time": 15,
    "servings": 3,
    "spiceLevel": "Medium-Hot",
    "macros": {
      "calories": 195,
      "protein": 4,
      "carbs": 30,
      "fats": 7
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "Under 20 Min",
      "Vegetarian",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Potatoes (boiled & peeled)",
        "name_en": "Potato",
        "quantity": 4,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Red onions (finely sliced)",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "small",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Dried red chilies (roasted)",
        "name_en": "Chili",
        "quantity": 3,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Raw mustard oil",
        "name_en": "Mustard Oil",
        "quantity": 1.5,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Fresh coriander leaves",
        "name_en": "Coriander",
        "quantity": 2,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": false
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Boil potatoes whole until tender. Peel while warm and mash smoothly with zero lumps.",
        "instruction_en": "Boil potatoes whole until tender. Peel while warm and mash smoothly with zero lumps.",
        "timerMinutes": 12
      },
      {
        "step_number": 2,
        "instruction": "Crush roasted dried red chilies with flaky salt in a bowl, then rub in sliced onions until juicy.",
        "instruction_en": "Crush roasted dried red chilies with flaky salt in a bowl, then rub in sliced onions until juicy.",
        "timerMinutes": 2
      },
      {
        "step_number": 3,
        "instruction": "Fold in mashed potatoes, chopped coriander, and raw mustard oil. Mix gently and shape into a mound for hot steamed rice.",
        "instruction_en": "Fold in mashed potatoes, chopped coriander, and raw mustard oil. Mix gently and shape into a mound for hot steamed rice.",
        "timerMinutes": 2
      }
    ],
    "substitutions": [
      {
        "ingredient": "Dried red chili",
        "substitute": "Finely chopped green chili",
        "reason": "Gives a brighter, fresher heat."
      }
    ]
  },
  {
    "slug": "begun-bhorta",
    "title": "Smoky Begun Bhorta (Charred Eggplant Mash)",
    "description": "Whole eggplant flame-roasted until smoky and silky, peeled and mashed with green chilies, chopped onions, garlic, cilantro, and raw mustard oil.",
    "imageQueries": [
      "baingan bharta eggplant curry",
      "roasted eggplant dip bowl",
      "smoky eggplant mash"
    ],
    "rejectTerms": [
      "pizza",
      "cake",
      "idli",
      "pasta"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bhorta & Bhaji",
    "foodCategory": "Side Dish",
    "difficulty": "Easy",
    "prep_time": 8,
    "cook_time": 12,
    "servings": 3,
    "spiceLevel": "Medium",
    "macros": {
      "calories": 140,
      "protein": 2,
      "carbs": 13,
      "fats": 9
    },
    "tags": [
      "Desi",
      "Classic",
      "Under 20 Min",
      "Vegetarian",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Large round eggplant",
        "name_en": "Eggplant",
        "quantity": 1,
        "unit_en": "large",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Red onion (finely diced)",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "small",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Garlic cloves (roasted)",
        "name_en": "Garlic",
        "quantity": 4,
        "unit_en": "cloves",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Green or red chilies",
        "name_en": "Chili",
        "quantity": 3,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Raw mustard oil",
        "name_en": "Mustard Oil",
        "quantity": 1.5,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Fresh coriander",
        "name_en": "Coriander",
        "quantity": 2,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": false
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Rub eggplant with oil, score lightly, and roast directly over flame (or broil) turning often until completely charred and collapsed inside.",
        "instruction_en": "Rub eggplant with oil, score lightly, and roast directly over flame (or broil) turning often until completely charred and collapsed inside.",
        "timerMinutes": 10
      },
      {
        "step_number": 2,
        "instruction": "Cool briefly, peel off charred skin cleanly, and mash the smoky pulp.",
        "instruction_en": "Cool briefly, peel off charred skin cleanly, and mash the smoky pulp.",
        "timerMinutes": 3
      },
      {
        "step_number": 3,
        "instruction": "Mash roasted garlic, chilies, onions, and salt together; fold into the eggplant with fresh coriander and raw mustard oil.",
        "instruction_en": "Mash roasted garlic, chilies, onions, and salt together; fold into the eggplant with fresh coriander and raw mustard oil.",
        "timerMinutes": 2
      }
    ],
    "substitutions": [
      {
        "ingredient": "Flame roasting",
        "substitute": "Oven broil at 240°C",
        "reason": "Achieves soft flesh with clean smoky edge."
      }
    ]
  },
  {
    "slug": "chingri-malai-curry",
    "title": "Chingri Malai Curry (Prawns in Coconut Milk)",
    "description": "Jumbo freshwater prawns simmered gently in velvety coconut milk perfumed with whole cardamom, cinnamon, golden ghee, and subtle ginger-onion sweetness.",
    "imageQueries": [
      "shrimp coconut curry bowl",
      "prawn curry creamy gravy",
      "thai prawn curry rice"
    ],
    "rejectTerms": [
      "sushi",
      "burger",
      "pizza",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Classics",
    "foodCategory": "Dinner",
    "difficulty": "Medium",
    "prep_time": 15,
    "cook_time": 20,
    "servings": 4,
    "spiceLevel": "Mild-Medium",
    "macros": {
      "calories": 360,
      "protein": 24,
      "carbs": 11,
      "fats": 25
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "High Protein",
      "Gluten-Free",
      "One-Pot"
    ],
    "ingredients": [
      {
        "name": "Jumbo prawns (golda chingri)",
        "name_en": "Shrimp",
        "quantity": 500,
        "unit_en": "g",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Thick coconut milk",
        "name_en": "Coconut Milk",
        "quantity": 1.5,
        "unit_en": "cups",
        "category": "dairy",
        "essential": true
      },
      {
        "name": "Onion paste",
        "name_en": "Onion",
        "quantity": 0.5,
        "unit_en": "cup",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Ginger paste",
        "name_en": "Ginger",
        "quantity": 1,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Ghee & mustard oil",
        "name_en": "Ghee",
        "quantity": 3,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Turmeric & chili powder",
        "name_en": "Turmeric",
        "quantity": 1,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Whole green chilies",
        "name_en": "Chili",
        "quantity": 4,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": false
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Clean prawns leaving tails on for presentation, rub with turmeric and salt, and sear lightly for 1 minute each side. Remove.",
        "instruction_en": "Clean prawns leaving tails on for presentation, rub with turmeric and salt, and sear lightly for 1 minute each side. Remove.",
        "timerMinutes": 3
      },
      {
        "step_number": 2,
        "instruction": "Warm ghee and mustard oil; temper cardamom, cinnamon, cloves, and bay leaf. Sauté onion and ginger paste until pale golden and aromatic.",
        "instruction_en": "Warm ghee and mustard oil; temper cardamom, cinnamon, cloves, and bay leaf. Sauté onion and ginger paste until pale golden and aromatic.",
        "timerMinutes": 6
      },
      {
        "step_number": 3,
        "instruction": "Stir in turmeric, mild chili powder, salt, and a pinch of sugar. Pour in coconut milk and bring just to a gentle simmer (do not boil hard).",
        "instruction_en": "Stir in turmeric, mild chili powder, salt, and a pinch of sugar. Pour in coconut milk and bring just to a gentle simmer (do not boil hard).",
        "timerMinutes": 4
      },
      {
        "step_number": 4,
        "instruction": "Return prawns and add whole green chilies. Simmer 6 minutes until prawns turn plump and gravy turns silky. Drizzle ½ tsp ghee to finish.",
        "instruction_en": "Return prawns and add whole green chilies. Simmer 6 minutes until prawns turn plump and gravy turns silky. Drizzle ½ tsp ghee to finish.",
        "timerMinutes": 6
      }
    ],
    "substitutions": [
      {
        "ingredient": "Coconut milk",
        "substitute": "Heavy cream + splash of water",
        "reason": "Offers a similar velvety texture."
      }
    ]
  },
  {
    "slug": "bengali-rui-macher-jhol",
    "title": "Homestyle Rui Macher Jhol (Potato Fish Curry)",
    "description": "Light, everyday Bengali comfort: turmeric-seared rohu fish steaks simmered with potato wedges, fresh tomato, toasted cumin, and green chilies.",
    "imageQueries": [
      "indian fish curry potato tomato",
      "spicy fish soup bowl",
      "home style fish curry"
    ],
    "rejectTerms": [
      "sushi",
      "burger",
      "pizza",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Classics",
    "foodCategory": "Lunch",
    "difficulty": "Easy",
    "prep_time": 10,
    "cook_time": 18,
    "servings": 4,
    "spiceLevel": "Medium",
    "macros": {
      "calories": 330,
      "protein": 27,
      "carbs": 21,
      "fats": 15
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "High Protein",
      "Gluten-Free",
      "One-Pot"
    ],
    "ingredients": [
      {
        "name": "Rui fish steaks",
        "name_en": "Fish",
        "quantity": 5,
        "unit_en": "pieces",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Potatoes (cut into wedges)",
        "name_en": "Potato",
        "quantity": 2,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Ripe tomato (wedges)",
        "name_en": "Tomato",
        "quantity": 1,
        "unit_en": "large",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Mustard oil",
        "name_en": "Mustard Oil",
        "quantity": 3,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Cumin seeds & powder",
        "name_en": "Cumin",
        "quantity": 1.5,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Turmeric & chili powder",
        "name_en": "Turmeric",
        "quantity": 1.25,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Green chilies",
        "name_en": "Chili",
        "quantity": 4,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": false
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Rub fish steaks with turmeric and salt. Fry in mustard oil for 3 minutes each side until golden, then set aside.",
        "instruction_en": "Rub fish steaks with turmeric and salt. Fry in mustard oil for 3 minutes each side until golden, then set aside.",
        "timerMinutes": 6
      },
      {
        "step_number": 2,
        "instruction": "Temper cumin seeds in the pan. Fry potato wedges until edges turn pale golden, then add tomato, ground cumin, turmeric, chili, and salt.",
        "instruction_en": "Temper cumin seeds in the pan. Fry potato wedges until edges turn pale golden, then add tomato, ground cumin, turmeric, chili, and salt.",
        "timerMinutes": 5
      },
      {
        "step_number": 3,
        "instruction": "Pour 2 cups hot water, cover, and boil 6 minutes until potatoes are nearly tender.",
        "instruction_en": "Pour 2 cups hot water, cover, and boil 6 minutes until potatoes are nearly tender.",
        "timerMinutes": 6
      },
      {
        "step_number": 4,
        "instruction": "Add fried fish and slit green chilies. Simmer gently 5 minutes more and garnish with chopped coriander.",
        "instruction_en": "Add fried fish and slit green chilies. Simmer gently 5 minutes more and garnish with chopped coriander.",
        "timerMinutes": 5
      }
    ],
    "substitutions": [
      {
        "ingredient": "Rui fish",
        "substitute": "Katla or firm tilapia",
        "reason": "Works wonderfully in light cumin-tomato broth."
      }
    ]
  },
  {
    "slug": "old-dhaka-beef-tehari",
    "title": "Old Dhaka Mustard-Oil Beef Tehari",
    "description": "Small cubes of tender beef braised in pungent mustard oil, green chili paste, and yogurt, finished on dum with short-grain Chinigura rice.",
    "imageQueries": [
      "beef pulao rice bowl",
      "spiced meat rice dish",
      "beef biryani plate"
    ],
    "rejectTerms": [
      "sushi",
      "burger",
      "pizza",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Biriyani & Rice",
    "foodCategory": "Dinner",
    "difficulty": "Medium",
    "prep_time": 20,
    "cook_time": 55,
    "servings": 5,
    "spiceLevel": "Medium-Hot",
    "macros": {
      "calories": 580,
      "protein": 30,
      "carbs": 60,
      "fats": 24
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "High Protein",
      "One-Pot"
    ],
    "ingredients": [
      {
        "name": "Beef (diced small)",
        "name_en": "Beef",
        "quantity": 750,
        "unit_en": "g",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Chinigura rice",
        "name_en": "Rice",
        "quantity": 500,
        "unit_en": "g",
        "category": "staple",
        "essential": true
      },
      {
        "name": "Mustard oil",
        "name_en": "Mustard Oil",
        "quantity": 0.5,
        "unit_en": "cup",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Yogurt",
        "name_en": "Yogurt",
        "quantity": 0.5,
        "unit_en": "cup",
        "category": "dairy",
        "essential": true
      },
      {
        "name": "Green chilies (whole & crushed)",
        "name_en": "Chili",
        "quantity": 10,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Onions (sliced)",
        "name_en": "Onion",
        "quantity": 1.5,
        "unit_en": "cups",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Ginger & garlic paste",
        "name_en": "Garlic",
        "quantity": 2.5,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Heat mustard oil until lightly smoking. Fry onions, add beef, ginger-garlic paste, yogurt, crushed green chili, garam masala, and salt.",
        "instruction_en": "Heat mustard oil until lightly smoking. Fry onions, add beef, ginger-garlic paste, yogurt, crushed green chili, garam masala, and salt.",
        "timerMinutes": 8
      },
      {
        "step_number": 2,
        "instruction": "Cover and cook on medium-low for 35 minutes until beef is tender and oil rises cleanly.",
        "instruction_en": "Cover and cook on medium-low for 35 minutes until beef is tender and oil rises cleanly.",
        "timerMinutes": 35
      },
      {
        "step_number": 3,
        "instruction": "Stir washed rice into the pot, toast 3 minutes, then pour 3.5 cups hot water and whole green chilies.",
        "instruction_en": "Stir washed rice into the pot, toast 3 minutes, then pour 3.5 cups hot water and whole green chilies.",
        "timerMinutes": 5
      },
      {
        "step_number": 4,
        "instruction": "Simmer tightly covered on lowest heat for 18 minutes until rice is fluffy and fragrant.",
        "instruction_en": "Simmer tightly covered on lowest heat for 18 minutes until rice is fluffy and fragrant.",
        "timerMinutes": 18
      }
    ],
    "substitutions": [
      {
        "ingredient": "Beef",
        "substitute": "Mutton cubes",
        "reason": "Traditional variation with equally rich mustard aroma."
      }
    ]
  },
  {
    "slug": "old-dhaka-shahi-halim",
    "title": "Old Dhaka Shahi Halim",
    "description": "Slow-simmered velvety stew of cracked wheat, five lentils, and tender spiced beef, crowned with ginger juliennes, fried birista, cilantro, and fresh lime.",
    "imageQueries": [
      "haleem lentil meat stew bowl",
      "thick spiced lentil soup garnish",
      "indian meat stew bowl"
    ],
    "rejectTerms": [
      "pizza",
      "cake",
      "idli",
      "salad"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Classics",
    "foodCategory": "Comfort Food",
    "difficulty": "Hard",
    "prep_time": 30,
    "cook_time": 70,
    "servings": 6,
    "spiceLevel": "Medium-Hot",
    "macros": {
      "calories": 430,
      "protein": 28,
      "carbs": 42,
      "fats": 17
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "High Protein",
      "One-Pot"
    ],
    "ingredients": [
      {
        "name": "Beef or mutton (boneless)",
        "name_en": "Beef",
        "quantity": 500,
        "unit_en": "g",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Mixed lentils & cracked wheat",
        "name_en": "Lentils",
        "quantity": 1.5,
        "unit_en": "cups",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Onions (sliced & birista)",
        "name_en": "Onion",
        "quantity": 1.5,
        "unit_en": "cups",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Ginger (paste & julienne)",
        "name_en": "Ginger",
        "quantity": 2,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Garlic paste",
        "name_en": "Garlic",
        "quantity": 1,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Lemon wedges",
        "name_en": "Lemon",
        "quantity": 1,
        "unit_en": "whole",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Green chili & coriander",
        "name_en": "Chili",
        "quantity": 4,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": false
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Soak mixed lentils and cracked wheat in warm water for 1 hour. Boil gently with turmeric and salt for 40 minutes until silky and soft.",
        "instruction_en": "Soak mixed lentils and cracked wheat in warm water for 1 hour. Boil gently with turmeric and salt for 40 minutes until silky and soft.",
        "timerMinutes": 40
      },
      {
        "step_number": 2,
        "instruction": "In a separate pot, cook spiced beef with onion, ginger-garlic paste, cumin, coriander, and chili until tender and glossy.",
        "instruction_en": "In a separate pot, cook spiced beef with onion, ginger-garlic paste, cumin, coriander, and chili until tender and glossy.",
        "timerMinutes": 30
      },
      {
        "step_number": 3,
        "instruction": "Combine the cooked grains/lentils with the meat curry, whisking vigorously until thick, creamy, and lightly stretchy.",
        "instruction_en": "Combine the cooked grains/lentils with the meat curry, whisking vigorously until thick, creamy, and lightly stretchy.",
        "timerMinutes": 10
      },
      {
        "step_number": 4,
        "instruction": "Simmer on low for 10 minutes. Serve piping hot topped with birista, ginger juliennes, chopped chili, coriander, and a squeeze of lime.",
        "instruction_en": "Simmer on low for 10 minutes. Serve piping hot topped with birista, ginger juliennes, chopped chili, coriander, and a squeeze of lime.",
        "timerMinutes": 10
      }
    ],
    "substitutions": [
      {
        "ingredient": "Beef",
        "substitute": "Boneless chicken thighs",
        "reason": "Lighter version that cooks in half the time."
      }
    ]
  },
  {
    "slug": "khasta-singara",
    "title": "Crispy Khasta Singara (Bengali Potato Samosa)",
    "description": "Flaky, kalojira-flecked pastry cones packed with five-spice roasted potato, peanuts, and cauliflower filling — crisp outside and steaming inside.",
    "imageQueries": [
      "crispy samosa snack plate",
      "indian samosa chutney",
      "golden fried samosa"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Street Food & Snacks",
    "foodCategory": "Snack",
    "difficulty": "Medium",
    "prep_time": 25,
    "cook_time": 25,
    "servings": 6,
    "spiceLevel": "Medium",
    "macros": {
      "calories": 310,
      "protein": 6,
      "carbs": 41,
      "fats": 14
    },
    "tags": [
      "Desi",
      "Street Food",
      "Classic",
      "Vegetarian"
    ],
    "ingredients": [
      {
        "name": "All-purpose flour (maida)",
        "name_en": "Flour",
        "quantity": 2,
        "unit_en": "cups",
        "category": "staple",
        "essential": true
      },
      {
        "name": "Potatoes (small diced)",
        "name_en": "Potato",
        "quantity": 3,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Panch phoron (5-spice)",
        "name_en": "Cumin",
        "quantity": 1,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Green chili & ginger",
        "name_en": "Chili",
        "quantity": 3,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Roasted peanuts",
        "name_en": "Peanuts",
        "quantity": 0.25,
        "unit_en": "cup",
        "category": "protein",
        "essential": false
      },
      {
        "name": "Mustard oil / vegetable oil",
        "name_en": "Oil",
        "quantity": 3,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Rub flour with salt, kalojira, and 3 tbsp oil until crumbly. Add cold water slowly to form a firm dough; rest 20 minutes.",
        "instruction_en": "Rub flour with salt, kalojira, and 3 tbsp oil until crumbly. Add cold water slowly to form a firm dough; rest 20 minutes.",
        "timerMinutes": 20
      },
      {
        "step_number": 2,
        "instruction": "Temper panch phoron in hot oil. Sauté diced potatoes with ginger, green chilies, turmeric, roasted cumin, and peanuts until tender and dry.",
        "instruction_en": "Temper panch phoron in hot oil. Sauté diced potatoes with ginger, green chilies, turmeric, roasted cumin, and peanuts until tender and dry.",
        "timerMinutes": 10
      },
      {
        "step_number": 3,
        "instruction": "Roll oval sheets, cut in half, form cones, stuff firmly with cooled potato mix, and seal edges cleanly.",
        "instruction_en": "Roll oval sheets, cut in half, form cones, stuff firmly with cooled potato mix, and seal edges cleanly.",
        "timerMinutes": 10
      },
      {
        "step_number": 4,
        "instruction": "Fry in warm (not smoking) oil over medium-low heat for 10–12 minutes until blistered, flaky, and golden brown.",
        "instruction_en": "Fry in warm (not smoking) oil over medium-low heat for 10–12 minutes until blistered, flaky, and golden brown.",
        "timerMinutes": 12
      }
    ],
    "substitutions": [
      {
        "ingredient": "Peanuts",
        "substitute": "Green peas",
        "reason": "Classic winter filling swap."
      }
    ]
  },
  {
    "slug": "dal-puri",
    "title": "Crispy Bengali Dal Puri",
    "description": "Golden puffed flatbread stuffed with spiced yellow lentil mash, roasted cumin, and dry chili flakes — best served hot with tangy tamarind sauce.",
    "imageQueries": [
      "indian poori fried flatbread",
      "stuffed flatbread puffed puri",
      "golden puri plate"
    ],
    "rejectTerms": [
      "pizza",
      "cake",
      "burger",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Street Food & Snacks",
    "foodCategory": "Snack",
    "difficulty": "Medium",
    "prep_time": 20,
    "cook_time": 20,
    "servings": 5,
    "spiceLevel": "Medium",
    "macros": {
      "calories": 290,
      "protein": 9,
      "carbs": 42,
      "fats": 10
    },
    "tags": [
      "Desi",
      "Street Food",
      "Classic",
      "Vegetarian"
    ],
    "ingredients": [
      {
        "name": "All-purpose flour",
        "name_en": "Flour",
        "quantity": 2,
        "unit_en": "cups",
        "category": "staple",
        "essential": true
      },
      {
        "name": "Red or yellow lentils",
        "name_en": "Lentils",
        "quantity": 0.75,
        "unit_en": "cup",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Onion (finely chopped)",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "small",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Roasted cumin powder",
        "name_en": "Cumin",
        "quantity": 1,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Dried red chili flakes",
        "name_en": "Chili",
        "quantity": 1,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Knead flour with salt, 2 tbsp oil, and water into a smooth, pliable dough. Rest 20 minutes.",
        "instruction_en": "Knead flour with salt, 2 tbsp oil, and water into a smooth, pliable dough. Rest 20 minutes.",
        "timerMinutes": 20
      },
      {
        "step_number": 2,
        "instruction": "Boil lentils with minimal water until soft and completely dry. Mash with sautéed onion, cumin, chili flakes, and salt.",
        "instruction_en": "Boil lentils with minimal water until soft and completely dry. Mash with sautéed onion, cumin, chili flakes, and salt.",
        "timerMinutes": 12
      },
      {
        "step_number": 3,
        "instruction": "Fill small dough balls with a spoonful of lentil mix, seal carefully, and roll gently into thin discs.",
        "instruction_en": "Fill small dough balls with a spoonful of lentil mix, seal carefully, and roll gently into thin discs.",
        "timerMinutes": 8
      },
      {
        "step_number": 4,
        "instruction": "Deep-fry one or two at a time in hot oil, pressing gently until puffed and crisp golden.",
        "instruction_en": "Deep-fry one or two at a time in hot oil, pressing gently until puffed and crisp golden.",
        "timerMinutes": 8
      }
    ],
    "substitutions": [
      {
        "ingredient": "Red lentils",
        "substitute": "Spiced mashed potato",
        "reason": "Turns this into classic Aloo Puri."
      }
    ]
  },
  {
    "slug": "dhakaiya-fuchka",
    "title": "Dhakaiya Fuchka (Crispy Stuffed Street Shells)",
    "description": "Crisp hollow puri shells stuffed with tangy spiced chickpeas, mashed potato, grated boiled egg, red onion, and chilled tamarind-chili tok.",
    "imageQueries": [
      "pani puri golgappa plate",
      "crispy chaat street food",
      "indian street food puri"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Street Food & Snacks",
    "foodCategory": "Snack",
    "difficulty": "Easy",
    "prep_time": 20,
    "cook_time": 10,
    "servings": 4,
    "spiceLevel": "Hot & Tangy",
    "macros": {
      "calories": 270,
      "protein": 9,
      "carbs": 43,
      "fats": 7
    },
    "tags": [
      "Desi",
      "Street Food",
      "Classic",
      "Comfort"
    ],
    "ingredients": [
      {
        "name": "Boiled potatoes (mashed)",
        "name_en": "Potato",
        "quantity": 3,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Boiled yellow peas / chickpeas",
        "name_en": "Chickpeas",
        "quantity": 1,
        "unit_en": "cup",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Boiled egg (grated)",
        "name_en": "Egg",
        "quantity": 2,
        "unit_en": "large",
        "category": "protein",
        "essential": false
      },
      {
        "name": "Red onion & coriander",
        "name_en": "Onion",
        "quantity": 0.5,
        "unit_en": "cup",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Green chili & chatpoti masala",
        "name_en": "Chili",
        "quantity": 2,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Lemon & tamarind pulp",
        "name_en": "Lemon",
        "quantity": 0.5,
        "unit_en": "cup",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Prepare chilled tamarind tok by mixing soaked tamarind pulp with roasted cumin, black salt, chili flakes, lemon juice, and cold water.",
        "instruction_en": "Prepare chilled tamarind tok by mixing soaked tamarind pulp with roasted cumin, black salt, chili flakes, lemon juice, and cold water.",
        "timerMinutes": 5
      },
      {
        "step_number": 2,
        "instruction": "Combine mashed potato, boiled chickpeas, chopped onion, green chili, coriander, and chatpoti masala.",
        "instruction_en": "Combine mashed potato, boiled chickpeas, chopped onion, green chili, coriander, and chatpoti masala.",
        "timerMinutes": 5
      },
      {
        "step_number": 3,
        "instruction": "Crack the top of each crisp puri shell, fill generously with stuffing, grate boiled egg over top, and serve alongside chilled tok.",
        "instruction_en": "Crack the top of each crisp puri shell, fill generously with stuffing, grate boiled egg over top, and serve alongside chilled tok.",
        "timerMinutes": 4
      }
    ],
    "substitutions": [
      {
        "ingredient": "Boiled egg",
        "substitute": "Omit for vegan",
        "reason": "Naturally vegetarian without egg."
      }
    ]
  },
  {
    "slug": "dhakaiya-chotpoti",
    "title": "Tangy Street-Style Chotpoti",
    "description": "Warm, comforting street bowl of tender yellow peas and diced potatoes tossed in roasted cumin-coriander spice, tamarind water, green chilies, and grated egg.",
    "imageQueries": [
      "indian chickpea chaat bowl",
      "chana chaat street food",
      "spiced yellow peas bowl"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Street Food & Snacks",
    "foodCategory": "Snack",
    "difficulty": "Easy",
    "prep_time": 10,
    "cook_time": 20,
    "servings": 4,
    "spiceLevel": "Medium-Hot",
    "macros": {
      "calories": 310,
      "protein": 14,
      "carbs": 46,
      "fats": 8
    },
    "tags": [
      "Desi",
      "Street Food",
      "Classic",
      "Comfort",
      "One-Pot"
    ],
    "ingredients": [
      {
        "name": "Yellow peas (dabli) / chickpeas",
        "name_en": "Chickpeas",
        "quantity": 2,
        "unit_en": "cups",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Potatoes (boiled & cubed)",
        "name_en": "Potato",
        "quantity": 2,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Boiled eggs",
        "name_en": "Egg",
        "quantity": 2,
        "unit_en": "large",
        "category": "protein",
        "essential": false
      },
      {
        "name": "Onion (diced)",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Roasted cumin & black salt",
        "name_en": "Cumin",
        "quantity": 2,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Green chili & tamarind",
        "name_en": "Chili",
        "quantity": 4,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Simmer soaked yellow peas with turmeric and salt until creamy-soft yet retaining slight bite.",
        "instruction_en": "Simmer soaked yellow peas with turmeric and salt until creamy-soft yet retaining slight bite.",
        "timerMinutes": 20
      },
      {
        "step_number": 2,
        "instruction": "Fold in diced boiled potatoes, roasted cumin, black salt, chili flakes, and tamarind water.",
        "instruction_en": "Fold in diced boiled potatoes, roasted cumin, black salt, chili flakes, and tamarind water.",
        "timerMinutes": 5
      },
      {
        "step_number": 3,
        "instruction": "Ladle hot into bowls and top with raw red onion, chopped green chilies, coriander, grated egg, and crushed crisp papri.",
        "instruction_en": "Ladle hot into bowls and top with raw red onion, chopped green chilies, coriander, grated egg, and crushed crisp papri.",
        "timerMinutes": 3
      }
    ],
    "substitutions": [
      {
        "ingredient": "Dabli peas",
        "substitute": "Canned chickpeas",
        "reason": "Cuts cooking time to under 10 minutes."
      }
    ]
  },
  {
    "slug": "lau-chingri",
    "title": "Lau Chingri (Bottle Gourd with Shrimp)",
    "description": "Cooling, delicate bottle gourd ribbons gently stewed with sweet pan-seared shrimp, green chilies, turmeric, and fragrant fresh coriander.",
    "imageQueries": [
      "shrimp vegetable curry green",
      "light prawn stew herbs",
      "bengali gourd prawn curry"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Classics",
    "foodCategory": "Lunch",
    "difficulty": "Easy",
    "prep_time": 12,
    "cook_time": 18,
    "servings": 4,
    "spiceLevel": "Mild",
    "macros": {
      "calories": 195,
      "protein": 20,
      "carbs": 11,
      "fats": 8
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "High Protein",
      "Gluten-Free",
      "One-Pot"
    ],
    "ingredients": [
      {
        "name": "Bottle gourd (lau, julienned)",
        "name_en": "Bottle Gourd",
        "quantity": 600,
        "unit_en": "g",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Small shrimp (peeled)",
        "name_en": "Shrimp",
        "quantity": 250,
        "unit_en": "g",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Onion (sliced)",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "small",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Garlic (minced)",
        "name_en": "Garlic",
        "quantity": 3,
        "unit_en": "cloves",
        "category": "vegetable",
        "essential": false
      },
      {
        "name": "Green chilies (slit)",
        "name_en": "Chili",
        "quantity": 4,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Turmeric & cumin",
        "name_en": "Turmeric",
        "quantity": 1,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Rub shrimp with turmeric and salt, sear briefly for 2 minutes in oil, and set aside.",
        "instruction_en": "Rub shrimp with turmeric and salt, sear briefly for 2 minutes in oil, and set aside.",
        "timerMinutes": 3
      },
      {
        "step_number": 2,
        "instruction": "Sauté onion and garlic lightly, add bottle gourd strips, turmeric, salt, and slit green chilies. Cover and let gourd cook in its own juices for 10 minutes.",
        "instruction_en": "Sauté onion and garlic lightly, add bottle gourd strips, turmeric, salt, and slit green chilies. Cover and let gourd cook in its own juices for 10 minutes.",
        "timerMinutes": 10
      },
      {
        "step_number": 3,
        "instruction": "Add seared shrimp and roasted cumin; simmer uncovered 5 minutes until glossy and finish with plenty of fresh coriander.",
        "instruction_en": "Add seared shrimp and roasted cumin; simmer uncovered 5 minutes until glossy and finish with plenty of fresh coriander.",
        "timerMinutes": 5
      }
    ],
    "substitutions": [
      {
        "ingredient": "Bottle gourd",
        "substitute": "Zucchini or chayote",
        "reason": "Similar tender watery texture."
      }
    ]
  },
  {
    "slug": "pabda-macher-jhol",
    "title": "Pabda Macher Tel Jhol (Delicate Fish Curry)",
    "description": "Buttery freshwater pabda fish simmered gently in a clean mustard-oil gravy tempered with kalojira, tomato, green chilies, and fresh coriander.",
    "imageQueries": [
      "whole fish curry tomato herbs",
      "freshwater fish gravy bowl",
      "bengali fish stew"
    ],
    "rejectTerms": [
      "sushi",
      "burger",
      "pizza",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Classics",
    "foodCategory": "Lunch",
    "difficulty": "Easy",
    "prep_time": 10,
    "cook_time": 15,
    "servings": 3,
    "spiceLevel": "Medium",
    "macros": {
      "calories": 280,
      "protein": 24,
      "carbs": 7,
      "fats": 17
    },
    "tags": [
      "Desi",
      "Classic",
      "High Protein",
      "Gluten-Free",
      "One-Pot"
    ],
    "ingredients": [
      {
        "name": "Pabda fish (cleaned whole)",
        "name_en": "Fish",
        "quantity": 500,
        "unit_en": "g",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Mustard oil",
        "name_en": "Mustard Oil",
        "quantity": 3,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Ripe tomato (pureed)",
        "name_en": "Tomato",
        "quantity": 2,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Nigella seeds (kalojira)",
        "name_en": "Nigella Seeds",
        "quantity": 0.5,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Turmeric & chili powder",
        "name_en": "Turmeric",
        "quantity": 1,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Green chilies & coriander",
        "name_en": "Chili",
        "quantity": 4,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Rub fish gently with salt, turmeric, and a few drops of oil. Pan-fry lightly 2 minutes per side and set aside.",
        "instruction_en": "Rub fish gently with salt, turmeric, and a few drops of oil. Pan-fry lightly 2 minutes per side and set aside.",
        "timerMinutes": 4
      },
      {
        "step_number": 2,
        "instruction": "Temper kalojira and slit green chilies in the remaining mustard oil. Stir in tomato puree, turmeric, chili powder, and salt until oil surfaces.",
        "instruction_en": "Temper kalojira and slit green chilies in the remaining mustard oil. Stir in tomato puree, turmeric, chili powder, and salt until oil surfaces.",
        "timerMinutes": 5
      },
      {
        "step_number": 3,
        "instruction": "Pour 1 cup warm water, bring to a simmer, slide in pabda gently, and cook 5 minutes. Garnish generously with fresh coriander.",
        "instruction_en": "Pour 1 cup warm water, bring to a simmer, slide in pabda gently, and cook 5 minutes. Garnish generously with fresh coriander.",
        "timerMinutes": 5
      }
    ],
    "substitutions": [
      {
        "ingredient": "Pabda fish",
        "substitute": "Tengra or small catfish",
        "reason": "Equally delicate and buttery."
      }
    ]
  },
  {
    "slug": "traditional-bengali-shukto",
    "title": "Traditional Bengali Shukto",
    "description": "A refined mixed vegetable stew uniting bitter gourd, sweet potato, eggplant, and drumstick in a soothing milk-mustard broth finished with ghee and bori.",
    "imageQueries": [
      "mixed vegetable stew creamy",
      "indian vegetable curry bowl",
      "creamy vegetable medley"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bhorta & Bhaji",
    "foodCategory": "Lunch",
    "difficulty": "Medium",
    "prep_time": 20,
    "cook_time": 25,
    "servings": 4,
    "spiceLevel": "Mild",
    "macros": {
      "calories": 220,
      "protein": 6,
      "carbs": 26,
      "fats": 10
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "Vegetarian",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Bitter gourd (sliced)",
        "name_en": "Bitter Gourd",
        "quantity": 1,
        "unit_en": "small",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Potato & sweet potato",
        "name_en": "Potato",
        "quantity": 2,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Eggplant (batons)",
        "name_en": "Eggplant",
        "quantity": 1,
        "unit_en": "small",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Whole milk",
        "name_en": "Milk",
        "quantity": 1,
        "unit_en": "cup",
        "category": "dairy",
        "essential": true
      },
      {
        "name": "Mustard paste",
        "name_en": "Mustard",
        "quantity": 1,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Ginger paste & ghee",
        "name_en": "Ghee",
        "quantity": 2,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Lightly pan-fry bitter gourd slices until crisp-golden and set aside. Fry eggplant batons briefly and remove.",
        "instruction_en": "Lightly pan-fry bitter gourd slices until crisp-golden and set aside. Fry eggplant batons briefly and remove.",
        "timerMinutes": 6
      },
      {
        "step_number": 2,
        "instruction": "Temper panch phoron in remaining oil, stir in potatoes and ginger paste, add 1.5 cups water and simmer until almost tender.",
        "instruction_en": "Temper panch phoron in remaining oil, stir in potatoes and ginger paste, add 1.5 cups water and simmer until almost tender.",
        "timerMinutes": 10
      },
      {
        "step_number": 3,
        "instruction": "Stir in milk, mustard paste, fried eggplant, bitter gourd, and salt. Simmer gently 6 minutes and finish with 1 tsp ghee.",
        "instruction_en": "Stir in milk, mustard paste, fried eggplant, bitter gourd, and salt. Simmer gently 6 minutes and finish with 1 tsp ghee.",
        "timerMinutes": 6
      }
    ],
    "substitutions": [
      {
        "ingredient": "Whole milk",
        "substitute": "Coconut milk",
        "reason": "Keeps it dairy-free with gentle sweetness."
      }
    ]
  },
  {
    "slug": "korola-aloo-bhaji",
    "title": "Crispy Korola Aloo Bhaji",
    "description": "Thinly shaved bitter gourd and potato tossed with golden caramelized onions, turmeric, and green chili until crisp at every edge.",
    "imageQueries": [
      "crispy stir fried vegetables pan",
      "indian dry vegetable fry",
      "golden fried potato onions"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bhorta & Bhaji",
    "foodCategory": "Side Dish",
    "difficulty": "Easy",
    "prep_time": 10,
    "cook_time": 12,
    "servings": 3,
    "spiceLevel": "Mild-Medium",
    "macros": {
      "calories": 165,
      "protein": 3,
      "carbs": 22,
      "fats": 7
    },
    "tags": [
      "Desi",
      "Classic",
      "Under 20 Min",
      "Vegetarian",
      "Gluten-Free",
      "One-Pot"
    ],
    "ingredients": [
      {
        "name": "Bitter gourd (thinly sliced)",
        "name_en": "Bitter Gourd",
        "quantity": 250,
        "unit_en": "g",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Potatoes (matchsticks)",
        "name_en": "Potato",
        "quantity": 2,
        "unit_en": "small",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Onion (thinly sliced)",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "large",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Turmeric powder",
        "name_en": "Turmeric",
        "quantity": 0.5,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Green chilies",
        "name_en": "Chili",
        "quantity": 3,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": false
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Rub sliced bitter gourd with a pinch of salt for 5 minutes, then squeeze lightly to reduce excess bitterness.",
        "instruction_en": "Rub sliced bitter gourd with a pinch of salt for 5 minutes, then squeeze lightly to reduce excess bitterness.",
        "timerMinutes": 5
      },
      {
        "step_number": 2,
        "instruction": "Sauté bitter gourd and potato matchsticks in warm oil with turmeric over medium heat for 6 minutes until turning crisp.",
        "instruction_en": "Sauté bitter gourd and potato matchsticks in warm oil with turmeric over medium heat for 6 minutes until turning crisp.",
        "timerMinutes": 6
      },
      {
        "step_number": 3,
        "instruction": "Toss in sliced onions and green chilies, fry uncovered 5 minutes more until edges caramelize golden brown.",
        "instruction_en": "Toss in sliced onions and green chilies, fry uncovered 5 minutes more until edges caramelize golden brown.",
        "timerMinutes": 5
      }
    ],
    "substitutions": [
      {
        "ingredient": "Bitter gourd",
        "substitute": "Okra (dherosh)",
        "reason": "Great mild crispy bhaji option."
      }
    ]
  },
  {
    "slug": "bogurar-mishti-doi",
    "title": "Bogurar Shahi Mishti Doi (Caramelized Sweet Yogurt)",
    "description": "Thick, velvety caramelized yogurt sweetened with date palm jaggery and slowly reduced full-cream milk, traditionally set in earthen pots.",
    "imageQueries": [
      "creamy sweet yogurt clay pot",
      "caramel yogurt dessert bowl",
      "thick yogurt honey bowl"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "salad",
      "meat"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Sweets & Pitha",
    "foodCategory": "Dessert",
    "difficulty": "Medium",
    "prep_time": 15,
    "cook_time": 35,
    "servings": 6,
    "spiceLevel": "Sweet",
    "macros": {
      "calories": 225,
      "protein": 7,
      "carbs": 30,
      "fats": 9
    },
    "tags": [
      "Desi",
      "Classic",
      "Dessert",
      "Vegetarian",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Full-cream milk",
        "name_en": "Milk",
        "quantity": 1,
        "unit_en": "liter",
        "category": "dairy",
        "essential": true
      },
      {
        "name": "Sugar or date jaggery",
        "name_en": "Sugar",
        "quantity": 0.75,
        "unit_en": "cup",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Thick hung yogurt starter",
        "name_en": "Yogurt",
        "quantity": 3,
        "unit_en": "tbsp",
        "category": "dairy",
        "essential": true
      },
      {
        "name": "Cardamom powder",
        "name_en": "Cardamom",
        "quantity": 0.25,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": false
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Simmer full-cream milk in a wide heavy pan over medium-low heat, stirring regularly, until reduced by almost half.",
        "instruction_en": "Simmer full-cream milk in a wide heavy pan over medium-low heat, stirring regularly, until reduced by almost half.",
        "timerMinutes": 25
      },
      {
        "step_number": 2,
        "instruction": "Caramelize half the sugar in a small pan until amber, then whisk carefully into the warm reduced milk with remaining sugar.",
        "instruction_en": "Caramelize half the sugar in a small pan until amber, then whisk carefully into the warm reduced milk with remaining sugar.",
        "timerMinutes": 6
      },
      {
        "step_number": 3,
        "instruction": "Cool milk until comfortably lukewarm (body temperature). Whisk in hung yogurt starter smoothly, pour into bowls/clay pot, and wrap warmly for 7–8 hours.",
        "instruction_en": "Cool milk until comfortably lukewarm (body temperature). Whisk in hung yogurt starter smoothly, pour into bowls/clay pot, and wrap warmly for 7–8 hours.",
        "timerMinutes": 5
      },
      {
        "step_number": 4,
        "instruction": "Chill thoroughly in the refrigerator for 3 hours before scooping silky slices.",
        "instruction_en": "Chill thoroughly in the refrigerator for 3 hours before scooping silky slices.",
        "timerMinutes": 5
      }
    ],
    "substitutions": [
      {
        "ingredient": "Date jaggery",
        "substitute": "Caramelized white sugar",
        "reason": "Creates the classic amber hue and deep flavor."
      }
    ]
  },
  {
    "slug": "chaler-payesh",
    "title": "Chaler Payesh (Bengali Aromatic Rice Pudding)",
    "description": "Creamy festive dessert of Chinigura rice slowly simmered in sweetened cardamom milk with raisins, cashews, and a hint of bay leaf.",
    "imageQueries": [
      "indian kheer rice pudding bowl",
      "creamy rice pudding pistachios",
      "sweet rice dessert bowl"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "meat",
      "curry"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Sweets & Pitha",
    "foodCategory": "Dessert",
    "difficulty": "Easy",
    "prep_time": 10,
    "cook_time": 35,
    "servings": 5,
    "spiceLevel": "Sweet",
    "macros": {
      "calories": 280,
      "protein": 8,
      "carbs": 42,
      "fats": 9
    },
    "tags": [
      "Desi",
      "Classic",
      "Dessert",
      "Comfort",
      "Vegetarian",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Full-cream milk",
        "name_en": "Milk",
        "quantity": 1,
        "unit_en": "liter",
        "category": "dairy",
        "essential": true
      },
      {
        "name": "Chinigura aromatic rice",
        "name_en": "Rice",
        "quantity": 0.33,
        "unit_en": "cup",
        "category": "staple",
        "essential": true
      },
      {
        "name": "Sugar or date jaggery",
        "name_en": "Sugar",
        "quantity": 0.6,
        "unit_en": "cup",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Pure ghee",
        "name_en": "Ghee",
        "quantity": 1,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": false
      },
      {
        "name": "Cardamom pods & bay leaf",
        "name_en": "Cardamom",
        "quantity": 3,
        "unit_en": "pods",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Rinse rice gently, coat with 1 tsp ghee, and set aside. Boil milk in a heavy pan with crushed cardamom and bay leaf.",
        "instruction_en": "Rinse rice gently, coat with 1 tsp ghee, and set aside. Boil milk in a heavy pan with crushed cardamom and bay leaf.",
        "timerMinutes": 8
      },
      {
        "step_number": 2,
        "instruction": "Add rice and simmer on low heat, stirring often so milk never sticks, for 25 minutes until grains burst and thicken the milk.",
        "instruction_en": "Add rice and simmer on low heat, stirring often so milk never sticks, for 25 minutes until grains burst and thicken the milk.",
        "timerMinutes": 25
      },
      {
        "step_number": 3,
        "instruction": "Stir in sugar (or cooled jaggery off heat), toasted cashews, and raisins. Cook 4 minutes more, then chill or serve warm.",
        "instruction_en": "Stir in sugar (or cooled jaggery off heat), toasted cashews, and raisins. Cook 4 minutes more, then chill or serve warm.",
        "timerMinutes": 4
      }
    ],
    "substitutions": [
      {
        "ingredient": "Chinigura rice",
        "substitute": "Gobindobhog or short-grain rice",
        "reason": "Same delicate floral perfume."
      }
    ]
  },
  {
    "slug": "patishapta-pitha",
    "title": "Patishapta Pitha (Sweet Stuffed Rice Crepes)",
    "description": "Silky, paper-thin winter crepes made from rice flour and semolina, rolled delicately around warm caramelized kheer (milk fudge) filling.",
    "imageQueries": [
      "rolled crepe dessert plate",
      "sweet stuffed crepes",
      "indian dessert pancake roll"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "meat",
      "salad"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Sweets & Pitha",
    "foodCategory": "Dessert",
    "difficulty": "Medium",
    "prep_time": 15,
    "cook_time": 25,
    "servings": 5,
    "spiceLevel": "Sweet",
    "macros": {
      "calories": 265,
      "protein": 6,
      "carbs": 45,
      "fats": 7
    },
    "tags": [
      "Desi",
      "Classic",
      "Dessert",
      "Vegetarian"
    ],
    "ingredients": [
      {
        "name": "All-purpose flour & rice flour",
        "name_en": "Flour",
        "quantity": 1.5,
        "unit_en": "cups",
        "category": "staple",
        "essential": true
      },
      {
        "name": "Full-cream milk",
        "name_en": "Milk",
        "quantity": 2,
        "unit_en": "cups",
        "category": "dairy",
        "essential": true
      },
      {
        "name": "Date jaggery or sugar",
        "name_en": "Sugar",
        "quantity": 0.5,
        "unit_en": "cup",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Ghee (for brushing)",
        "name_en": "Ghee",
        "quantity": 1,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Whisk flour, rice flour, a pinch of salt, half the jaggery, and 1.25 cups milk into a smooth pouring batter. Rest 20 minutes.",
        "instruction_en": "Whisk flour, rice flour, a pinch of salt, half the jaggery, and 1.25 cups milk into a smooth pouring batter. Rest 20 minutes.",
        "timerMinutes": 20
      },
      {
        "step_number": 2,
        "instruction": "Simmer remaining milk with jaggery and a spoonful of semolina/rice flour until thick, fudgy khirsa forms. Cool slightly.",
        "instruction_en": "Simmer remaining milk with jaggery and a spoonful of semolina/rice flour until thick, fudgy khirsa forms. Cool slightly.",
        "timerMinutes": 12
      },
      {
        "step_number": 3,
        "instruction": "Brush a nonstick pan with ghee, swirl a thin crepe, place a line of khirsa along one edge, and roll gently while warm.",
        "instruction_en": "Brush a nonstick pan with ghee, swirl a thin crepe, place a line of khirsa along one edge, and roll gently while warm.",
        "timerMinutes": 12
      }
    ],
    "substitutions": [
      {
        "ingredient": "Khirsa filling",
        "substitute": "Sweet grated coconut & jaggery",
        "reason": "Classic coastal variation."
      }
    ]
  },
  {
    "slug": "shahi-mutton-rezala",
    "title": "Shahi Mutton Rezala (White Yogurt Curry)",
    "description": "Royal Nawabi-Bengali curry with fall-off-the-bone mutton gently braised in a silken pale gravy of yogurt, cashew paste, white pepper, and kewra.",
    "imageQueries": [
      "white korma curry bowl",
      "creamy mutton korma dish",
      "rich indian curry bowl"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Classics",
    "foodCategory": "Dinner",
    "difficulty": "Hard",
    "prep_time": 25,
    "cook_time": 60,
    "servings": 5,
    "spiceLevel": "Mild",
    "macros": {
      "calories": 510,
      "protein": 32,
      "carbs": 10,
      "fats": 38
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "High Protein",
      "Gluten-Free",
      "Festive"
    ],
    "ingredients": [
      {
        "name": "Mutton (bone-in)",
        "name_en": "Mutton",
        "quantity": 800,
        "unit_en": "g",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Plain yogurt (whisked)",
        "name_en": "Yogurt",
        "quantity": 1,
        "unit_en": "cup",
        "category": "dairy",
        "essential": true
      },
      {
        "name": "Onion paste",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "cup",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Garlic & ginger paste",
        "name_en": "Garlic",
        "quantity": 2.5,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Pure ghee",
        "name_en": "Ghee",
        "quantity": 4,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Dried red chilies (whole)",
        "name_en": "Chili",
        "quantity": 4,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Marinate mutton with yogurt, ginger-garlic paste, onion paste, and salt for 30 minutes.",
        "instruction_en": "Marinate mutton with yogurt, ginger-garlic paste, onion paste, and salt for 30 minutes.",
        "timerMinutes": 30
      },
      {
        "step_number": 2,
        "instruction": "Heat ghee, temper whole spices and whole dry red chilies (without breaking so color stays white). Add mutton and braise covered on low for 45 minutes.",
        "instruction_en": "Heat ghee, temper whole spices and whole dry red chilies (without breaking so color stays white). Add mutton and braise covered on low for 45 minutes.",
        "timerMinutes": 45
      },
      {
        "step_number": 3,
        "instruction": "Stir in cashew paste, white pepper, and kewra water; simmer 10 minutes until gravy clings silky and pale.",
        "instruction_en": "Stir in cashew paste, white pepper, and kewra water; simmer 10 minutes until gravy clings silky and pale.",
        "timerMinutes": 10
      }
    ],
    "substitutions": [
      {
        "ingredient": "Mutton",
        "substitute": "Chicken legs/thighs",
        "reason": "Reduces cooking time to 25 minutes."
      }
    ]
  },
  {
    "slug": "biye-barir-chicken-roast",
    "title": "Biye Barir Chicken Roast",
    "description": "Bangladeshi wedding-feast centerpiece: golden seared chicken quarters simmered in fragrant spiced yogurt, ghee, nutty almond gravy, and birista.",
    "imageQueries": [
      "indian chicken roast gravy",
      "tandoori chicken masala bowl",
      "spiced roasted chicken legs"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "salad",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Classics",
    "foodCategory": "Dinner",
    "difficulty": "Medium",
    "prep_time": 25,
    "cook_time": 35,
    "servings": 4,
    "spiceLevel": "Mild-Medium",
    "macros": {
      "calories": 470,
      "protein": 35,
      "carbs": 14,
      "fats": 30
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "High Protein",
      "Festive"
    ],
    "ingredients": [
      {
        "name": "Chicken leg quarters",
        "name_en": "Chicken",
        "quantity": 4,
        "unit_en": "pieces",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Yogurt",
        "name_en": "Yogurt",
        "quantity": 0.75,
        "unit_en": "cup",
        "category": "dairy",
        "essential": true
      },
      {
        "name": "Fried & raw onions",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "cup",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Ginger & garlic paste",
        "name_en": "Garlic",
        "quantity": 2,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Pure ghee",
        "name_en": "Ghee",
        "quantity": 3,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Green chilies",
        "name_en": "Chili",
        "quantity": 4,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": false
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Rub chicken quarters lightly with salt and fry in oil/ghee until golden outside. Drain and set aside.",
        "instruction_en": "Rub chicken quarters lightly with salt and fry in oil/ghee until golden outside. Drain and set aside.",
        "timerMinutes": 8
      },
      {
        "step_number": 2,
        "instruction": "Sauté onion paste, ginger-garlic paste, roast masala, and crushed birista in ghee until oil separates.",
        "instruction_en": "Sauté onion paste, ginger-garlic paste, roast masala, and crushed birista in ghee until oil separates.",
        "timerMinutes": 8
      },
      {
        "step_number": 3,
        "instruction": "Whisk in yogurt and ½ cup warm milk, add chicken pieces and green chilies, cover and simmer 20 minutes until glossy and tender.",
        "instruction_en": "Whisk in yogurt and ½ cup warm milk, add chicken pieces and green chilies, cover and simmer 20 minutes until glossy and tender.",
        "timerMinutes": 20
      }
    ],
    "substitutions": [
      {
        "ingredient": "Almond paste",
        "substitute": "Cashew or peanut paste",
        "reason": "Same rich wedding-style thickness."
      }
    ]
  },
  {
    "slug": "dal-tadka",
    "title": "Smoky Garlic Dal Tadka",
    "description": "Creamy turmeric-simmered yellow lentils finished with a sizzling ghee tempering of toasted cumin, sliced garlic, dried red chilies, and fresh cilantro.",
    "imageQueries": [
      "dal tadka yellow lentil bowl",
      "indian lentil curry garnish",
      "spiced yellow dal ghee"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Indian",
    "category": "South Asian Curries",
    "foodCategory": "Comfort Food",
    "difficulty": "Easy",
    "prep_time": 10,
    "cook_time": 22,
    "servings": 4,
    "spiceLevel": "Medium",
    "macros": {
      "calories": 260,
      "protein": 14,
      "carbs": 35,
      "fats": 8
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "One-Pot",
      "Vegetarian",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Red or yellow lentils",
        "name_en": "Lentils",
        "quantity": 1,
        "unit_en": "cup",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Garlic cloves (sliced)",
        "name_en": "Garlic",
        "quantity": 6,
        "unit_en": "cloves",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Ripe tomato (diced)",
        "name_en": "Tomato",
        "quantity": 1,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Onion (finely chopped)",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Pure ghee",
        "name_en": "Ghee",
        "quantity": 2,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Cumin seeds",
        "name_en": "Cumin",
        "quantity": 1,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Dried red chilies",
        "name_en": "Chili",
        "quantity": 2,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Boil rinsed lentils with 3 cups water, turmeric, and salt for 18 minutes until soft and creamy; whisk gently.",
        "instruction_en": "Boil rinsed lentils with 3 cups water, turmeric, and salt for 18 minutes until soft and creamy; whisk gently.",
        "timerMinutes": 18
      },
      {
        "step_number": 2,
        "instruction": "Add sautéed onion and tomato into the simmering dal and cook 4 minutes.",
        "instruction_en": "Add sautéed onion and tomato into the simmering dal and cook 4 minutes.",
        "timerMinutes": 4
      },
      {
        "step_number": 3,
        "instruction": "In a small skillet, sizzle cumin seeds, sliced garlic, and red chilies in hot ghee until fragrant. Pour directly over dal and cover immediately.",
        "instruction_en": "In a small skillet, sizzle cumin seeds, sliced garlic, and red chilies in hot ghee until fragrant. Pour directly over dal and cover immediately.",
        "timerMinutes": 3
      }
    ],
    "substitutions": [
      {
        "ingredient": "Ghee",
        "substitute": "Mustard oil or olive oil",
        "reason": "Vegan-friendly tempering option."
      }
    ]
  },
  {
    "slug": "palak-paneer",
    "title": "Creamy Restaurant Palak Paneer",
    "description": "Vibrant blanched spinach blended silky with ginger, garlic, and green chilies, cradling golden pan-seared cubes of soft cottage cheese.",
    "imageQueries": [
      "palak paneer spinach curry bowl",
      "saag paneer indian food",
      "green spinach paneer"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Indian",
    "category": "South Asian Curries",
    "foodCategory": "Dinner",
    "difficulty": "Easy",
    "prep_time": 12,
    "cook_time": 18,
    "servings": 3,
    "spiceLevel": "Mild-Medium",
    "macros": {
      "calories": 340,
      "protein": 20,
      "carbs": 14,
      "fats": 23
    },
    "tags": [
      "Desi",
      "Classic",
      "High Protein",
      "Vegetarian",
      "Gluten-Free",
      "One-Pot"
    ],
    "ingredients": [
      {
        "name": "Fresh spinach leaves",
        "name_en": "Spinach",
        "quantity": 400,
        "unit_en": "g",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Paneer (cubed)",
        "name_en": "Paneer",
        "quantity": 250,
        "unit_en": "g",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Garlic (minced)",
        "name_en": "Garlic",
        "quantity": 4,
        "unit_en": "cloves",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Onion (finely diced)",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Tomato (chopped)",
        "name_en": "Tomato",
        "quantity": 1,
        "unit_en": "small",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Cumin & ghee",
        "name_en": "Cumin",
        "quantity": 1,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Blanch spinach 2 minutes in boiling water, plunge into cold water to lock bright green color, then blend with green chili.",
        "instruction_en": "Blanch spinach 2 minutes in boiling water, plunge into cold water to lock bright green color, then blend with green chili.",
        "timerMinutes": 5
      },
      {
        "step_number": 2,
        "instruction": "Sear paneer cubes lightly in ghee until pale gold on edges and soak briefly in warm water so they stay soft.",
        "instruction_en": "Sear paneer cubes lightly in ghee until pale gold on edges and soak briefly in warm water so they stay soft.",
        "timerMinutes": 4
      },
      {
        "step_number": 3,
        "instruction": "Temper cumin in ghee, sauté onion, garlic, and tomato until soft, pour in spinach puree and simmer 6 minutes with paneer.",
        "instruction_en": "Temper cumin in ghee, sauté onion, garlic, and tomato until soft, pour in spinach puree and simmer 6 minutes with paneer.",
        "timerMinutes": 8
      }
    ],
    "substitutions": [
      {
        "ingredient": "Paneer",
        "substitute": "Firm tofu cubes",
        "reason": "Dairy-free high-protein alternative."
      }
    ]
  },
  {
    "slug": "butter-chicken-murgh-makhani",
    "title": "Classic Butter Chicken (Murgh Makhani)",
    "description": "Smoky charred chicken thighs gently folded into a lush, velvety tomato-butter sauce perfumed with kasuri methi, ginger, and toasted cumin.",
    "imageQueries": [
      "butter chicken curry naan",
      "murgh makhani creamy orange bowl",
      "indian chicken makhani"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Indian",
    "category": "South Asian Curries",
    "foodCategory": "Dinner",
    "difficulty": "Medium",
    "prep_time": 20,
    "cook_time": 25,
    "servings": 4,
    "spiceLevel": "Mild-Medium",
    "macros": {
      "calories": 455,
      "protein": 32,
      "carbs": 16,
      "fats": 29
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "High Protein",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Chicken thighs (boneless)",
        "name_en": "Chicken",
        "quantity": 600,
        "unit_en": "g",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Ripe tomatoes (pureed)",
        "name_en": "Tomato",
        "quantity": 4,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Butter / ghee",
        "name_en": "Ghee",
        "quantity": 3,
        "unit_en": "tbsp",
        "category": "dairy",
        "essential": true
      },
      {
        "name": "Plain yogurt",
        "name_en": "Yogurt",
        "quantity": 0.5,
        "unit_en": "cup",
        "category": "dairy",
        "essential": true
      },
      {
        "name": "Garlic & ginger paste",
        "name_en": "Garlic",
        "quantity": 2,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Kashmiri chili & cumin",
        "name_en": "Chili",
        "quantity": 1.5,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Marinate chicken cubes with yogurt, half the ginger-garlic paste, chili powder, and salt for 20 minutes. Pan-sear until lightly charred.",
        "instruction_en": "Marinate chicken cubes with yogurt, half the ginger-garlic paste, chili powder, and salt for 20 minutes. Pan-sear until lightly charred.",
        "timerMinutes": 20
      },
      {
        "step_number": 2,
        "instruction": "Melt butter in a pot, cook remaining ginger-garlic paste, tomato puree, cumin, and chili until rich and thickened.",
        "instruction_en": "Melt butter in a pot, cook remaining ginger-garlic paste, tomato puree, cumin, and chili until rich and thickened.",
        "timerMinutes": 10
      },
      {
        "step_number": 3,
        "instruction": "Blend sauce silky if desired, return seared chicken with a splash of cream and crushed kasuri methi, and simmer 8 minutes.",
        "instruction_en": "Blend sauce silky if desired, return seared chicken with a splash of cream and crushed kasuri methi, and simmer 8 minutes.",
        "timerMinutes": 8
      }
    ],
    "substitutions": [
      {
        "ingredient": "Heavy cream",
        "substitute": "Coconut cream or whisked yogurt",
        "reason": "Delivers silky finish without dairy cream."
      }
    ]
  },
  {
    "slug": "masoor-dal-bhuna",
    "title": "Bengali Masoor Dal Bhuna (Thick Red Lentils)",
    "description": "Silky thick red lentils braised with sautéed shallots, crushed garlic, ripe tomato, and green chilies — a hearty weeknight companion to hot rice or ruti.",
    "imageQueries": [
      "red lentil curry thick bowl",
      "masoor dal tomato herbs",
      "thick lentil stew"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Classics",
    "foodCategory": "Lunch",
    "difficulty": "Easy",
    "prep_time": 8,
    "cook_time": 18,
    "servings": 4,
    "spiceLevel": "Medium",
    "macros": {
      "calories": 230,
      "protein": 14,
      "carbs": 32,
      "fats": 5
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "One-Pot",
      "Vegetarian",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Red lentils (masoor dal)",
        "name_en": "Lentils",
        "quantity": 1,
        "unit_en": "cup",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Onion (sliced)",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "large",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Garlic cloves (minced)",
        "name_en": "Garlic",
        "quantity": 4,
        "unit_en": "cloves",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Tomato (diced)",
        "name_en": "Tomato",
        "quantity": 1,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Turmeric & cumin",
        "name_en": "Turmeric",
        "quantity": 1,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Green chilies",
        "name_en": "Chili",
        "quantity": 4,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": false
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Rinse red lentils well and soak 10 minutes. Sauté onion and garlic in oil until fragrant and soft.",
        "instruction_en": "Rinse red lentils well and soak 10 minutes. Sauté onion and garlic in oil until fragrant and soft.",
        "timerMinutes": 6
      },
      {
        "step_number": 2,
        "instruction": "Add tomato, turmeric, cumin, chili, and salt. Stir until tomato melts.",
        "instruction_en": "Add tomato, turmeric, cumin, chili, and salt. Stir until tomato melts.",
        "timerMinutes": 4
      },
      {
        "step_number": 3,
        "instruction": "Stir in drained lentils with 1.5 cups hot water, cover and simmer 12 minutes until thick and creamy. Finish with coriander and green chilies.",
        "instruction_en": "Stir in drained lentils with 1.5 cups hot water, cover and simmer 12 minutes until thick and creamy. Finish with coriander and green chilies.",
        "timerMinutes": 12
      }
    ],
    "substitutions": [
      {
        "ingredient": "Red lentils",
        "substitute": "Split moong dal",
        "reason": "Lighter nutty flavor."
      }
    ]
  },
  {
    "slug": "shutki-bhorta",
    "title": "Spicy Loitta Shutki Bhorta",
    "description": "Authentic bold Bangladeshi delicacy: toasted Bombay duck dried fish mashed fiercely with roasted garlic, plenty of shallots, dried chilies, and pure mustard oil.",
    "imageQueries": [
      "spicy red chili chutney bowl",
      "roasted garlic chili paste",
      "indian red garlic chutney"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bhorta & Bhaji",
    "foodCategory": "Side Dish",
    "difficulty": "Easy",
    "prep_time": 10,
    "cook_time": 12,
    "servings": 3,
    "spiceLevel": "Very Hot",
    "macros": {
      "calories": 165,
      "protein": 16,
      "carbs": 8,
      "fats": 8
    },
    "tags": [
      "Desi",
      "Classic",
      "Under 20 Min",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Dried loitta fish (shutki)",
        "name_en": "Fish",
        "quantity": 100,
        "unit_en": "g",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Whole garlic cloves",
        "name_en": "Garlic",
        "quantity": 12,
        "unit_en": "cloves",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Red onions (sliced)",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "large",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Dried red chilies",
        "name_en": "Chili",
        "quantity": 8,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Pure mustard oil",
        "name_en": "Mustard Oil",
        "quantity": 2,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Dry-roast cleaned shutki pieces on a skillet until fragrant and crisp, then rinse in warm water and drain well.",
        "instruction_en": "Dry-roast cleaned shutki pieces on a skillet until fragrant and crisp, then rinse in warm water and drain well.",
        "timerMinutes": 5
      },
      {
        "step_number": 2,
        "instruction": "Sauté garlic cloves, dried red chilies, and onions in mustard oil until softened and lightly caramelized.",
        "instruction_en": "Sauté garlic cloves, dried red chilies, and onions in mustard oil until softened and lightly caramelized.",
        "timerMinutes": 5
      },
      {
        "step_number": 3,
        "instruction": "Grind shutki together with roasted garlic, chilies, onions, and salt into a coarse fiery paste. Drizzle raw mustard oil before serving.",
        "instruction_en": "Grind shutki together with roasted garlic, chilies, onions, and salt into a coarse fiery paste. Drizzle raw mustard oil before serving.",
        "timerMinutes": 3
      }
    ],
    "substitutions": [
      {
        "ingredient": "Loitta shutki",
        "substitute": "Chepa or chingri shutki",
        "reason": "Same authentic bold technique."
      }
    ]
  },
  {
    "slug": "ilish-polao",
    "title": "Fragrant Bengali Ilish Polao",
    "description": "Fragrant Chinigura rice steamed with yogurt-spiced hilsa gravy and crowned with delicate golden hilsa steaks, green chilies, and birista.",
    "imageQueries": [
      "fish biryani rice saffron",
      "spiced rice with grilled fish",
      "indian fish pulao"
    ],
    "rejectTerms": [
      "sushi",
      "burger",
      "pizza",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Biriyani & Rice",
    "foodCategory": "Lunch",
    "difficulty": "Medium",
    "prep_time": 20,
    "cook_time": 35,
    "servings": 4,
    "spiceLevel": "Mild-Medium",
    "macros": {
      "calories": 540,
      "protein": 26,
      "carbs": 58,
      "fats": 22
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "High Protein",
      "Festive"
    ],
    "ingredients": [
      {
        "name": "Hilsa steaks",
        "name_en": "Fish",
        "quantity": 5,
        "unit_en": "pieces",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Chinigura polao rice",
        "name_en": "Rice",
        "quantity": 2,
        "unit_en": "cups",
        "category": "staple",
        "essential": true
      },
      {
        "name": "Plain yogurt",
        "name_en": "Yogurt",
        "quantity": 0.5,
        "unit_en": "cup",
        "category": "dairy",
        "essential": true
      },
      {
        "name": "Onions (paste & birista)",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "cup",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Green chilies",
        "name_en": "Chili",
        "quantity": 6,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Mustard oil & ghee",
        "name_en": "Ghee",
        "quantity": 3,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Marinate hilsa lightly with yogurt, ginger paste, onion paste, and salt. Simmer covered in oil for 10 minutes; carefully lift fish steaks out.",
        "instruction_en": "Marinate hilsa lightly with yogurt, ginger paste, onion paste, and salt. Simmer covered in oil for 10 minutes; carefully lift fish steaks out.",
        "timerMinutes": 12
      },
      {
        "step_number": 2,
        "instruction": "Toast washed rice in the fragrant hilsa gravy, add 3.5 cups hot water and whole green chilies; cook until water absorbs.",
        "instruction_en": "Toast washed rice in the fragrant hilsa gravy, add 3.5 cups hot water and whole green chilies; cook until water absorbs.",
        "timerMinutes": 15
      },
      {
        "step_number": 3,
        "instruction": "Nestle cooked hilsa gently atop the rice with birista and ghee, seal lid, and steam on lowest heat for 8 minutes.",
        "instruction_en": "Nestle cooked hilsa gently atop the rice with birista and ghee, seal lid, and steam on lowest heat for 8 minutes.",
        "timerMinutes": 8
      }
    ],
    "substitutions": [
      {
        "ingredient": "Hilsa",
        "substitute": "Kingfish or salmon steaks",
        "reason": "Holds well in aromatic dum rice."
      }
    ]
  },
  {
    "slug": "bengali-beef-bhuna",
    "title": "Homestyle Bengali Beef Bhuna",
    "description": "Classic Sunday family curry: tender beef chunks slow-cooked down with sliced onions, whole cardamom, roasted cumin, and velvety spiced oil gravy.",
    "imageQueries": [
      "indian beef curry gravy",
      "spicy beef masala bowl",
      "beef stew red curry"
    ],
    "rejectTerms": [
      "burger",
      "steak raw",
      "pizza",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Classics",
    "foodCategory": "Dinner",
    "difficulty": "Medium",
    "prep_time": 15,
    "cook_time": 65,
    "servings": 5,
    "spiceLevel": "Medium-Hot",
    "macros": {
      "calories": 420,
      "protein": 34,
      "carbs": 8,
      "fats": 27
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "High Protein",
      "Gluten-Free",
      "One-Pot"
    ],
    "ingredients": [
      {
        "name": "Beef chunks (bone-in)",
        "name_en": "Beef",
        "quantity": 800,
        "unit_en": "g",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Onions (sliced)",
        "name_en": "Onion",
        "quantity": 2,
        "unit_en": "cups",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Garlic & ginger paste",
        "name_en": "Garlic",
        "quantity": 3,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Cumin & coriander powder",
        "name_en": "Cumin",
        "quantity": 2,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Red chili & turmeric",
        "name_en": "Chili",
        "quantity": 2,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Mustard or soy oil",
        "name_en": "Mustard Oil",
        "quantity": 4,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Mix beef with all spices, sliced onions, ginger-garlic paste, salt, and oil directly in a heavy pot.",
        "instruction_en": "Mix beef with all spices, sliced onions, ginger-garlic paste, salt, and oil directly in a heavy pot.",
        "timerMinutes": 6
      },
      {
        "step_number": 2,
        "instruction": "Cover and simmer over medium-low heat for 35 minutes until meat softens in its own juices.",
        "instruction_en": "Cover and simmer over medium-low heat for 35 minutes until meat softens in its own juices.",
        "timerMinutes": 35
      },
      {
        "step_number": 3,
        "instruction": "Add 1 cup warm water, cook until fork-tender and oil floats glossy on top; finish with roasted cumin powder.",
        "instruction_en": "Add 1 cup warm water, cook until fork-tender and oil floats glossy on top; finish with roasted cumin powder.",
        "timerMinutes": 22
      }
    ],
    "substitutions": [
      {
        "ingredient": "Beef",
        "substitute": "Lamb shoulder chunks",
        "reason": "Same classic bhuna spice profile."
      }
    ]
  },
  {
    "slug": "bengali-chicken-korma",
    "title": "Creamy Bengali Chicken Korma",
    "description": "Mild, aromatic white chicken curry simmered gently in whisked yogurt, caramelized onion paste, ghee, cardamom, and warm milk.",
    "imageQueries": [
      "white chicken korma bowl",
      "creamy chicken curry almonds",
      "mild chicken curry rice"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "salad",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Classics",
    "foodCategory": "Dinner",
    "difficulty": "Easy",
    "prep_time": 15,
    "cook_time": 30,
    "servings": 4,
    "spiceLevel": "Mild",
    "macros": {
      "calories": 425,
      "protein": 34,
      "carbs": 10,
      "fats": 27
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "High Protein",
      "Gluten-Free",
      "One-Pot"
    ],
    "ingredients": [
      {
        "name": "Chicken (bone-in pieces)",
        "name_en": "Chicken",
        "quantity": 800,
        "unit_en": "g",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Plain yogurt",
        "name_en": "Yogurt",
        "quantity": 0.75,
        "unit_en": "cup",
        "category": "dairy",
        "essential": true
      },
      {
        "name": "Onion paste",
        "name_en": "Onion",
        "quantity": 0.75,
        "unit_en": "cup",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Ginger & garlic paste",
        "name_en": "Garlic",
        "quantity": 2,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Pure ghee",
        "name_en": "Ghee",
        "quantity": 3,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Warm milk",
        "name_en": "Milk",
        "quantity": 0.5,
        "unit_en": "cup",
        "category": "dairy",
        "essential": false
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Temper cardamom, cinnamon, and bay leaf in melted ghee. Sauté onion paste and ginger-garlic paste gently without browning deeply.",
        "instruction_en": "Temper cardamom, cinnamon, and bay leaf in melted ghee. Sauté onion paste and ginger-garlic paste gently without browning deeply.",
        "timerMinutes": 6
      },
      {
        "step_number": 2,
        "instruction": "Add chicken pieces, whisked yogurt, salt, and white pepper; stir well and simmer covered for 20 minutes.",
        "instruction_en": "Add chicken pieces, whisked yogurt, salt, and white pepper; stir well and simmer covered for 20 minutes.",
        "timerMinutes": 20
      },
      {
        "step_number": 3,
        "instruction": "Pour warm milk, green chilies, and birista; simmer gently 5 minutes and serve with polao.",
        "instruction_en": "Pour warm milk, green chilies, and birista; simmer gently 5 minutes and serve with polao.",
        "timerMinutes": 5
      }
    ],
    "substitutions": [
      {
        "ingredient": "Warm milk",
        "substitute": "Coconut milk",
        "reason": "Delicate silky dairy-free swap."
      }
    ]
  },
  {
    "slug": "koi-macher-tel-jhol",
    "title": "Tel Koi (Spiced Climbing Perch in Mustard Oil)",
    "description": "Classic Bengali delicacy: crisp fried koi fish simmered in an intoxicatingly rich cumin, ginger, red chili, and pure mustard-oil gravy.",
    "imageQueries": [
      "red spicy fish curry pan",
      "fried fish masala curry",
      "indian fish oil curry"
    ],
    "rejectTerms": [
      "sushi",
      "burger",
      "pizza",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Classics",
    "foodCategory": "Lunch",
    "difficulty": "Easy",
    "prep_time": 10,
    "cook_time": 20,
    "servings": 3,
    "spiceLevel": "Medium-Hot",
    "macros": {
      "calories": 340,
      "protein": 25,
      "carbs": 5,
      "fats": 24
    },
    "tags": [
      "Desi",
      "Classic",
      "High Protein",
      "Gluten-Free",
      "One-Pot"
    ],
    "ingredients": [
      {
        "name": "Whole koi fish (cleaned)",
        "name_en": "Fish",
        "quantity": 4,
        "unit_en": "pieces",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Mustard oil",
        "name_en": "Mustard Oil",
        "quantity": 4,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Ginger paste",
        "name_en": "Ginger",
        "quantity": 1,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Cumin & chili powder",
        "name_en": "Cumin",
        "quantity": 1.5,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Turmeric powder",
        "name_en": "Turmeric",
        "quantity": 1,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Score koi fish lightly, coat with turmeric and salt, and fry in mustard oil until crisp golden.",
        "instruction_en": "Score koi fish lightly, coat with turmeric and salt, and fry in mustard oil until crisp golden.",
        "timerMinutes": 6
      },
      {
        "step_number": 2,
        "instruction": "Temper kalojira in the remaining oil. Sauté ginger paste, turmeric, cumin, chili powder, and salt until deep red oil rises.",
        "instruction_en": "Temper kalojira in the remaining oil. Sauté ginger paste, turmeric, cumin, chili powder, and salt until deep red oil rises.",
        "timerMinutes": 5
      },
      {
        "step_number": 3,
        "instruction": "Add ¾ cup hot water and fish; simmer gently 7 minutes until thick glossy oil coats every fish.",
        "instruction_en": "Add ¾ cup hot water and fish; simmer gently 7 minutes until thick glossy oil coats every fish.",
        "timerMinutes": 7
      }
    ],
    "substitutions": [
      {
        "ingredient": "Koi fish",
        "substitute": "Small mackerel or pomfret",
        "reason": "Rich texture pairs perfectly with mustard oil."
      }
    ]
  },
  {
    "slug": "chitol-macher-muitha",
    "title": "Chitol Macher Muitha (Spiced Fish Dumplings)",
    "description": "Silky minced fish dumplings spiced with ginger and roasted garam masala, poached and simmered in a rich tomato-potato-ghee curry.",
    "imageQueries": [
      "kofta curry balls gravy bowl",
      "fish dumpling curry sauce",
      "indian kofta masala"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Classics",
    "foodCategory": "Dinner",
    "difficulty": "Hard",
    "prep_time": 30,
    "cook_time": 30,
    "servings": 4,
    "spiceLevel": "Medium",
    "macros": {
      "calories": 380,
      "protein": 28,
      "carbs": 19,
      "fats": 21
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "High Protein"
    ],
    "ingredients": [
      {
        "name": "Minced white fish fillet",
        "name_en": "Fish",
        "quantity": 500,
        "unit_en": "g",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Boiled mashed potato",
        "name_en": "Potato",
        "quantity": 1,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Tomato puree",
        "name_en": "Tomato",
        "quantity": 0.5,
        "unit_en": "cup",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Onion & ginger paste",
        "name_en": "Onion",
        "quantity": 3,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Ghee & mustard oil",
        "name_en": "Ghee",
        "quantity": 3,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Mix minced fish with boiled potato, ginger, cumin, garam masala, and salt. Shape into oval dumplings and poach 4 minutes in salted boiling water.",
        "instruction_en": "Mix minced fish with boiled potato, ginger, cumin, garam masala, and salt. Shape into oval dumplings and poach 4 minutes in salted boiling water.",
        "timerMinutes": 10
      },
      {
        "step_number": 2,
        "instruction": "Lightly pan-fry poached dumplings in oil until golden outside.",
        "instruction_en": "Lightly pan-fry poached dumplings in oil until golden outside.",
        "timerMinutes": 5
      },
      {
        "step_number": 3,
        "instruction": "Cook onion paste, tomato puree, cumin, turmeric, and chili in mustard oil. Add water and simmer dumplings 10 minutes, finishing with ghee.",
        "instruction_en": "Cook onion paste, tomato puree, cumin, turmeric, and chili in mustard oil. Add water and simmer dumplings 10 minutes, finishing with ghee.",
        "timerMinutes": 12
      }
    ],
    "substitutions": [
      {
        "ingredient": "Chitol fish",
        "substitute": "Rui or basa fillet",
        "reason": "Clean firm white flesh works smoothly."
      }
    ]
  },
  {
    "slug": "muri-ghonto-dal",
    "title": "Muri Ghonto (Moong Dal with Fish Head)",
    "description": "Festive Bengali wedding dish where crispy fried rohu fish head is crumbled into toasted golden moong dal, warming spices, and ghee.",
    "imageQueries": [
      "spiced yellow lentil stew",
      "dal fry toasted spices bowl",
      "yellow moong dal tadka"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Classics",
    "foodCategory": "Lunch",
    "difficulty": "Medium",
    "prep_time": 15,
    "cook_time": 30,
    "servings": 4,
    "spiceLevel": "Medium",
    "macros": {
      "calories": 350,
      "protein": 24,
      "carbs": 32,
      "fats": 14
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "High Protein",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Yellow moong dal",
        "name_en": "Lentils",
        "quantity": 1,
        "unit_en": "cup",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Rui fish head (halved)",
        "name_en": "Fish",
        "quantity": 1,
        "unit_en": "large",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Potato (small cubes)",
        "name_en": "Potato",
        "quantity": 1,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": false
      },
      {
        "name": "Onion & ginger paste",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Ghee & mustard oil",
        "name_en": "Ghee",
        "quantity": 3,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Dry-roast moong dal until golden and aromatic; rinse and boil until tender yet intact.",
        "instruction_en": "Dry-roast moong dal until golden and aromatic; rinse and boil until tender yet intact.",
        "timerMinutes": 15
      },
      {
        "step_number": 2,
        "instruction": "Fry turmeric-rubbed fish head in mustard oil until crisp; break into coarse pieces.",
        "instruction_en": "Fry turmeric-rubbed fish head in mustard oil until crisp; break into coarse pieces.",
        "timerMinutes": 6
      },
      {
        "step_number": 3,
        "instruction": "Sauté onion, ginger, cumin, and bay leaf; fold in fish head and moong dal, simmering 8 minutes with a final spoon of ghee.",
        "instruction_en": "Sauté onion, ginger, cumin, and bay leaf; fold in fish head and moong dal, simmering 8 minutes with a final spoon of ghee.",
        "timerMinutes": 8
      }
    ],
    "substitutions": [
      {
        "ingredient": "Fish head",
        "substitute": "Crispy fish chunks",
        "reason": "Easier weeknight option without bones."
      }
    ]
  },
  {
    "slug": "lal-shak-bhaji",
    "title": "Garlic Lal Shak Bhaji (Red Amaranth Greens)",
    "description": "Ruby-red amaranth leaves quickly wilted over high heat with generous crushed garlic, crisp red chilies, and a touch of mustard oil.",
    "imageQueries": [
      "sauteed red spinach greens garlic",
      "stir fried leafy greens skillet",
      "garlic wilted greens bowl"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bhorta & Bhaji",
    "foodCategory": "Side Dish",
    "difficulty": "Easy",
    "prep_time": 8,
    "cook_time": 8,
    "servings": 3,
    "spiceLevel": "Mild-Medium",
    "macros": {
      "calories": 95,
      "protein": 3,
      "carbs": 8,
      "fats": 6
    },
    "tags": [
      "Desi",
      "Classic",
      "Under 20 Min",
      "Vegetarian",
      "Gluten-Free",
      "One-Pot"
    ],
    "ingredients": [
      {
        "name": "Red amaranth (lal shak)",
        "name_en": "Spinach",
        "quantity": 400,
        "unit_en": "g",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Garlic cloves (smashed)",
        "name_en": "Garlic",
        "quantity": 6,
        "unit_en": "cloves",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Dried red chilies",
        "name_en": "Chili",
        "quantity": 2,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Mustard oil",
        "name_en": "Mustard Oil",
        "quantity": 1.5,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Wash lal shak thoroughly, trim tough stems, and chop roughly.",
        "instruction_en": "Wash lal shak thoroughly, trim tough stems, and chop roughly.",
        "timerMinutes": 4
      },
      {
        "step_number": 2,
        "instruction": "Sizzle smashed garlic and broken dried red chilies in hot mustard oil until fragrant and lightly golden.",
        "instruction_en": "Sizzle smashed garlic and broken dried red chilies in hot mustard oil until fragrant and lightly golden.",
        "timerMinutes": 2
      },
      {
        "step_number": 3,
        "instruction": "Toss in chopped greens and salt; stir briskly over high heat for 5 minutes until tender and dry.",
        "instruction_en": "Toss in chopped greens and salt; stir briskly over high heat for 5 minutes until tender and dry.",
        "timerMinutes": 5
      }
    ],
    "substitutions": [
      {
        "ingredient": "Lal shak",
        "substitute": "Fresh spinach or Swiss chard",
        "reason": "Identical fast garlic stir-fry method."
      }
    ]
  },
  {
    "slug": "dim-aloo-curry",
    "title": "Homestyle Dim Aloo Jhol (Egg & Potato Curry)",
    "description": "Budget-friendly Bengali staple: seared boiled eggs and soft potato halves simmered in a light cumin-tomato broth perfect over warm rice.",
    "imageQueries": [
      "egg potato curry bowl",
      "spicy boiled egg gravy",
      "home style egg curry rice"
    ],
    "rejectTerms": [
      "idli",
      "dosa",
      "vada",
      "pancake",
      "pizza",
      "cake"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Classics",
    "foodCategory": "Lunch",
    "difficulty": "Easy",
    "prep_time": 10,
    "cook_time": 20,
    "servings": 4,
    "spiceLevel": "Medium",
    "macros": {
      "calories": 310,
      "protein": 13,
      "carbs": 28,
      "fats": 16
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "One-Pot",
      "Vegetarian",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Boiled eggs",
        "name_en": "Egg",
        "quantity": 4,
        "unit_en": "large",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Potatoes (halved)",
        "name_en": "Potato",
        "quantity": 3,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Onion (sliced)",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "large",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Tomato (chopped)",
        "name_en": "Tomato",
        "quantity": 1,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Cumin & turmeric",
        "name_en": "Cumin",
        "quantity": 1.5,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Pan-fry turmeric-rubbed eggs and halved potatoes separately until lightly golden.",
        "instruction_en": "Pan-fry turmeric-rubbed eggs and halved potatoes separately until lightly golden.",
        "timerMinutes": 6
      },
      {
        "step_number": 2,
        "instruction": "Sauté sliced onion, ginger-garlic paste, tomato, cumin, chili, and turmeric until fragrant oil separates.",
        "instruction_en": "Sauté sliced onion, ginger-garlic paste, tomato, cumin, chili, and turmeric until fragrant oil separates.",
        "timerMinutes": 6
      },
      {
        "step_number": 3,
        "instruction": "Pour 2 cups hot water, add potatoes and cook 7 minutes, then add eggs and simmer 4 minutes more.",
        "instruction_en": "Pour 2 cups hot water, add potatoes and cook 7 minutes, then add eggs and simmer 4 minutes more.",
        "timerMinutes": 10
      }
    ],
    "substitutions": [
      {
        "ingredient": "Boiled eggs",
        "substitute": "Crispy tofu cubes",
        "reason": "Hearty plant-based alternative."
      }
    ]
  },
  {
    "slug": "panta-ilish-platter",
    "title": "Pohela Boishakh Panta Ilish Platter",
    "description": "Traditional Bengali New Year breakfast: cooling soaked fermented rice paired with crispy turmeric-fried hilsa, red chilies, shallots, and raw mustard oil.",
    "imageQueries": [
      "fried fish rice platter",
      "crispy pan fried fish steak",
      "golden fried fish herbs"
    ],
    "rejectTerms": [
      "sushi",
      "burger",
      "pizza",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Classics",
    "foodCategory": "Breakfast",
    "difficulty": "Easy",
    "prep_time": 10,
    "cook_time": 12,
    "servings": 2,
    "spiceLevel": "Medium-Hot",
    "macros": {
      "calories": 470,
      "protein": 25,
      "carbs": 46,
      "fats": 20
    },
    "tags": [
      "Desi",
      "Classic",
      "Festive",
      "High Protein",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Cooked rice (soaked overnight)",
        "name_en": "Rice",
        "quantity": 2,
        "unit_en": "cups",
        "category": "staple",
        "essential": true
      },
      {
        "name": "Hilsa steaks",
        "name_en": "Fish",
        "quantity": 2,
        "unit_en": "pieces",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Mustard oil",
        "name_en": "Mustard Oil",
        "quantity": 3,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Red onion & green chili",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "small",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Turmeric & salt",
        "name_en": "Turmeric",
        "quantity": 0.75,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Keep cooked rice covered in cool filtered water overnight in a clean bowl.",
        "instruction_en": "Keep cooked rice covered in cool filtered water overnight in a clean bowl.",
        "timerMinutes": 2
      },
      {
        "step_number": 2,
        "instruction": "Rub hilsa steaks with turmeric, red chili, and salt. Pan-fry in hot mustard oil 4 minutes each side until crisp and sizzling.",
        "instruction_en": "Rub hilsa steaks with turmeric, red chili, and salt. Pan-fry in hot mustard oil 4 minutes each side until crisp and sizzling.",
        "timerMinutes": 8
      },
      {
        "step_number": 3,
        "instruction": "Serve chilled panta rice with crispy hilsa, pan-fried red chilies, sliced onions, flaky salt, and a spoonful of warm fish-frying mustard oil.",
        "instruction_en": "Serve chilled panta rice with crispy hilsa, pan-fried red chilies, sliced onions, flaky salt, and a spoonful of warm fish-frying mustard oil.",
        "timerMinutes": 2
      }
    ],
    "substitutions": [
      {
        "ingredient": "Hilsa",
        "substitute": "Fried rui or mackerel",
        "reason": "Any crisp mustard-fried fish works nicely."
      }
    ]
  },
  {
    "slug": "beef-jali-kabab",
    "title": "Biye Barir Beef Jali Kabab",
    "description": "Tender spiced minced beef patties dipped in airy beaten egg net and shallow-fried until lacy, crisp, and aromatic with warm garam masala.",
    "imageQueries": [
      "spiced meat kebab patties",
      "fried beef cutlets herbs",
      "indian shami kebab plate"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Street Food & Snacks",
    "foodCategory": "Snack",
    "difficulty": "Medium",
    "prep_time": 20,
    "cook_time": 18,
    "servings": 4,
    "spiceLevel": "Medium-Hot",
    "macros": {
      "calories": 335,
      "protein": 26,
      "carbs": 11,
      "fats": 21
    },
    "tags": [
      "Desi",
      "Classic",
      "High Protein",
      "Festive"
    ],
    "ingredients": [
      {
        "name": "Minced beef",
        "name_en": "Beef",
        "quantity": 500,
        "unit_en": "g",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Eggs (beaten for lacy coat)",
        "name_en": "Egg",
        "quantity": 2,
        "unit_en": "large",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Onion (finely diced)",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Garlic & ginger paste",
        "name_en": "Garlic",
        "quantity": 1.5,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Roasted cumin & garam masala",
        "name_en": "Cumin",
        "quantity": 1.5,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Mix minced beef thoroughly with soaked breadcrumbs, onion, ginger-garlic paste, chopped green chili, cumin, garam masala, and salt.",
        "instruction_en": "Mix minced beef thoroughly with soaked breadcrumbs, onion, ginger-garlic paste, chopped green chili, cumin, garam masala, and salt.",
        "timerMinutes": 8
      },
      {
        "step_number": 2,
        "instruction": "Shape into 8 flat oval patties and chill 15 minutes to firm.",
        "instruction_en": "Shape into 8 flat oval patties and chill 15 minutes to firm.",
        "timerMinutes": 5
      },
      {
        "step_number": 3,
        "instruction": "Dip each patty in beaten egg and shallow-fry over medium heat, drizzling extra beaten egg threads across the top to form the lacy jali crust.",
        "instruction_en": "Dip each patty in beaten egg and shallow-fry over medium heat, drizzling extra beaten egg threads across the top to form the lacy jali crust.",
        "timerMinutes": 10
      }
    ],
    "substitutions": [
      {
        "ingredient": "Minced beef",
        "substitute": "Minced chicken or mutton",
        "reason": "Same lacy crust technique."
      }
    ]
  },
  {
    "slug": "mughlai-paratha",
    "title": "Old Dhaka Egg Mughlai Paratha",
    "description": "Crisp, golden pan-fried flaky pastry parcel folded around a savory egg, red onion, green chili, cilantro, and black pepper custard filling.",
    "imageQueries": [
      "stuffed paratha flatbread egg",
      "crispy pan fried paratha cut",
      "indian flaky paratha"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Street Food & Snacks",
    "foodCategory": "Snack",
    "difficulty": "Medium",
    "prep_time": 15,
    "cook_time": 12,
    "servings": 2,
    "spiceLevel": "Medium",
    "macros": {
      "calories": 420,
      "protein": 16,
      "carbs": 42,
      "fats": 21
    },
    "tags": [
      "Desi",
      "Street Food",
      "Classic",
      "Comfort"
    ],
    "ingredients": [
      {
        "name": "All-purpose flour",
        "name_en": "Flour",
        "quantity": 1.5,
        "unit_en": "cups",
        "category": "staple",
        "essential": true
      },
      {
        "name": "Eggs",
        "name_en": "Egg",
        "quantity": 3,
        "unit_en": "large",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Onion (finely chopped)",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Green chilies & coriander",
        "name_en": "Chili",
        "quantity": 3,
        "unit_en": "pieces",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Oil or ghee",
        "name_en": "Ghee",
        "quantity": 3,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Knead flour with salt, 1 tbsp oil, and water into a soft elastic dough. Rest 15 minutes.",
        "instruction_en": "Knead flour with salt, 1 tbsp oil, and water into a soft elastic dough. Rest 15 minutes.",
        "timerMinutes": 15
      },
      {
        "step_number": 2,
        "instruction": "Whisk eggs with diced onion, chopped green chilies, coriander, salt, and black pepper.",
        "instruction_en": "Whisk eggs with diced onion, chopped green chilies, coriander, salt, and black pepper.",
        "timerMinutes": 3
      },
      {
        "step_number": 3,
        "instruction": "Roll dough very thin into a rectangle, spoon egg mix in the center, fold all four sides into a sealed square parcel.",
        "instruction_en": "Roll dough very thin into a rectangle, spoon egg mix in the center, fold all four sides into a sealed square parcel.",
        "timerMinutes": 4
      },
      {
        "step_number": 4,
        "instruction": "Pan-fry on medium-low oil until deeply golden, crisp outside, and fully cooked inside. Slice diagonally.",
        "instruction_en": "Pan-fry on medium-low oil until deeply golden, crisp outside, and fully cooked inside. Slice diagonally.",
        "timerMinutes": 8
      }
    ],
    "substitutions": [
      {
        "ingredient": "Egg filling",
        "substitute": "Add spiced minced chicken",
        "reason": "Turns into hearty Chicken Mughlai."
      }
    ]
  },
  {
    "slug": "bhapa-pitha",
    "title": "Winter Bhapa Pitha (Steamed Rice & Jaggery Cake)",
    "description": "Warm, cloud-soft steamed winter rice cake layered with melted date palm jaggery and freshly grated coconut.",
    "imageQueries": [
      "steamed coconut rice cake",
      "white steamed cake dessert",
      "traditional rice cake coconut"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "meat",
      "curry"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Sweets & Pitha",
    "foodCategory": "Breakfast",
    "difficulty": "Easy",
    "prep_time": 15,
    "cook_time": 15,
    "servings": 4,
    "spiceLevel": "Sweet",
    "macros": {
      "calories": 250,
      "protein": 3,
      "carbs": 49,
      "fats": 5
    },
    "tags": [
      "Desi",
      "Classic",
      "Dessert",
      "Vegetarian",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Fine rice flour",
        "name_en": "Flour",
        "quantity": 2,
        "unit_en": "cups",
        "category": "staple",
        "essential": true
      },
      {
        "name": "Date palm jaggery (grated)",
        "name_en": "Sugar",
        "quantity": 0.5,
        "unit_en": "cup",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Fresh grated coconut",
        "name_en": "Coconut",
        "quantity": 0.75,
        "unit_en": "cup",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Pinch of salt",
        "name_en": "Salt",
        "quantity": 0.25,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Moisten rice flour gently with salted water until it holds when squeezed yet crumbles softly; sieve through a coarse strainer.",
        "instruction_en": "Moisten rice flour gently with salted water until it holds when squeezed yet crumbles softly; sieve through a coarse strainer.",
        "timerMinutes": 8
      },
      {
        "step_number": 2,
        "instruction": "Layer half the flour in a small bowl, add grated jaggery and coconut, then top lightly with remaining flour.",
        "instruction_en": "Layer half the flour in a small bowl, add grated jaggery and coconut, then top lightly with remaining flour.",
        "timerMinutes": 3
      },
      {
        "step_number": 3,
        "instruction": "Invert wrapped in damp muslin over boiling water steamer and steam 4–5 minutes until tender and fragrant.",
        "instruction_en": "Invert wrapped in damp muslin over boiling water steamer and steam 4–5 minutes until tender and fragrant.",
        "timerMinutes": 5
      }
    ],
    "substitutions": [
      {
        "ingredient": "Date jaggery",
        "substitute": "Brown sugar",
        "reason": "Offers warm molasses sweetness."
      }
    ]
  },
  {
    "slug": "shahi-firni",
    "title": "Shahi Firni (Saffron Ground-Rice Custard)",
    "description": "Silky Eid classic crafted from coarsely ground Chinigura rice cooked in saffron-infused full-cream milk, scented with rose water and topped with pistachios.",
    "imageQueries": [
      "saffron rice custard pistachio",
      "indian firni dessert bowl",
      "creamy pudding nuts"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "meat",
      "curry"
    ],
    "cuisine": "Bangladeshi",
    "category": "Bangladeshi Sweets & Pitha",
    "foodCategory": "Dessert",
    "difficulty": "Easy",
    "prep_time": 10,
    "cook_time": 25,
    "servings": 5,
    "spiceLevel": "Sweet",
    "macros": {
      "calories": 270,
      "protein": 7,
      "carbs": 39,
      "fats": 9
    },
    "tags": [
      "Desi",
      "Classic",
      "Dessert",
      "Festive",
      "Vegetarian",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Full-cream milk",
        "name_en": "Milk",
        "quantity": 1,
        "unit_en": "liter",
        "category": "dairy",
        "essential": true
      },
      {
        "name": "Coarsely ground rice",
        "name_en": "Rice",
        "quantity": 0.33,
        "unit_en": "cup",
        "category": "staple",
        "essential": true
      },
      {
        "name": "Sugar",
        "name_en": "Sugar",
        "quantity": 0.6,
        "unit_en": "cup",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Cardamom & saffron",
        "name_en": "Cardamom",
        "quantity": 3,
        "unit_en": "pods",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Soak Chinigura rice 20 minutes, drain, and pulse coarsely into tiny semolina-like granules.",
        "instruction_en": "Soak Chinigura rice 20 minutes, drain, and pulse coarsely into tiny semolina-like granules.",
        "timerMinutes": 5
      },
      {
        "step_number": 2,
        "instruction": "Boil milk with cardamom and saffron; whisk in ground rice slowly so no lumps form.",
        "instruction_en": "Boil milk with cardamom and saffron; whisk in ground rice slowly so no lumps form.",
        "timerMinutes": 10
      },
      {
        "step_number": 3,
        "instruction": "Simmer gently 12 minutes until glossy and thick, sweeten with sugar, add a few drops rose water, and chill in earthen bowls.",
        "instruction_en": "Simmer gently 12 minutes until glossy and thick, sweeten with sugar, add a few drops rose water, and chill in earthen bowls.",
        "timerMinutes": 12
      }
    ],
    "substitutions": [
      {
        "ingredient": "Rose water",
        "substitute": "Kewra water",
        "reason": "Classic Bangladeshi wedding perfume."
      }
    ]
  },
  {
    "slug": "chana-masala",
    "title": "Punjabi Chana Masala (Spiced Chickpeas)",
    "description": "Protein-packed chickpeas simmered in a bold, tangy onion-tomato-ginger gravy brightened with roasted cumin, coriander, and fresh lime.",
    "imageQueries": [
      "chana masala chickpea curry bowl",
      "indian chickpea stew rice",
      "spicy chole masala"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Indian",
    "category": "South Asian Curries",
    "foodCategory": "Lunch",
    "difficulty": "Easy",
    "prep_time": 10,
    "cook_time": 22,
    "servings": 4,
    "spiceLevel": "Medium",
    "macros": {
      "calories": 310,
      "protein": 13,
      "carbs": 46,
      "fats": 9
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "One-Pot",
      "Vegetarian",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Cooked chickpeas",
        "name_en": "Chickpeas",
        "quantity": 2.5,
        "unit_en": "cups",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Onions (finely chopped)",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "large",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Ripe tomatoes (pureed)",
        "name_en": "Tomato",
        "quantity": 2,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Garlic & ginger paste",
        "name_en": "Garlic",
        "quantity": 1.5,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Cumin & chili powder",
        "name_en": "Cumin",
        "quantity": 1.5,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Lemon juice",
        "name_en": "Lemon",
        "quantity": 1,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Temper cumin seeds in warm oil; sauté diced onions until deeply golden brown.",
        "instruction_en": "Temper cumin seeds in warm oil; sauté diced onions until deeply golden brown.",
        "timerMinutes": 6
      },
      {
        "step_number": 2,
        "instruction": "Add ginger-garlic paste, tomato puree, turmeric, chili, and coriander; cook until oil separates.",
        "instruction_en": "Add ginger-garlic paste, tomato puree, turmeric, chili, and coriander; cook until oil separates.",
        "timerMinutes": 6
      },
      {
        "step_number": 3,
        "instruction": "Stir in chickpeas and ¾ cup water. Simmer 12 minutes, mashing a few peas to thicken naturally, then finish with lime juice.",
        "instruction_en": "Stir in chickpeas and ¾ cup water. Simmer 12 minutes, mashing a few peas to thicken naturally, then finish with lime juice.",
        "timerMinutes": 12
      }
    ],
    "substitutions": [
      {
        "ingredient": "Canned chickpeas",
        "substitute": "Overnight soaked dried chola",
        "reason": "Even richer traditional bite."
      }
    ]
  },
  {
    "slug": "aloo-gobi-masala",
    "title": "Spiced Aloo Gobi Masala",
    "description": "Golden roasted cauliflower florets and tender potato cubes tumbled with caramelized onions, turmeric, roasted cumin, tomato, and fresh cilantro.",
    "imageQueries": [
      "aloo gobi cauliflower potato curry",
      "roasted cauliflower spiced skillet",
      "indian cauliflower curry"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Indian",
    "category": "South Asian Curries",
    "foodCategory": "Lunch",
    "difficulty": "Easy",
    "prep_time": 12,
    "cook_time": 20,
    "servings": 4,
    "spiceLevel": "Medium",
    "macros": {
      "calories": 225,
      "protein": 6,
      "carbs": 32,
      "fats": 9
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "One-Pot",
      "Vegetarian",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Cauliflower florets",
        "name_en": "Cauliflower",
        "quantity": 400,
        "unit_en": "g",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Potatoes (cubed)",
        "name_en": "Potato",
        "quantity": 2,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Onion (diced)",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "large",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Tomato (chopped)",
        "name_en": "Tomato",
        "quantity": 1,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Ginger, cumin & turmeric",
        "name_en": "Cumin",
        "quantity": 1.5,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Pan-roast cauliflower florets and potato cubes in warm oil until lightly browned on edges. Set aside.",
        "instruction_en": "Pan-roast cauliflower florets and potato cubes in warm oil until lightly browned on edges. Set aside.",
        "timerMinutes": 7
      },
      {
        "step_number": 2,
        "instruction": "Temper cumin seeds, sauté onion, ginger, tomato, turmeric, chili, and salt until aromatic.",
        "instruction_en": "Temper cumin seeds, sauté onion, ginger, tomato, turmeric, chili, and salt until aromatic.",
        "timerMinutes": 6
      },
      {
        "step_number": 3,
        "instruction": "Return veggies, toss well, cover and steam gently 8 minutes until fork-tender. Garnish with fresh coriander.",
        "instruction_en": "Return veggies, toss well, cover and steam gently 8 minutes until fork-tender. Garnish with fresh coriander.",
        "timerMinutes": 8
      }
    ],
    "substitutions": [
      {
        "ingredient": "Cauliflower",
        "substitute": "Broccoli florets",
        "reason": "Bright green weeknight variation."
      }
    ]
  },
  {
    "slug": "chicken-tikka-masala",
    "title": "Smoky Chicken Tikka Masala",
    "description": "Char-grilled yogurt-spiced chicken bites simmered in a bold, creamy spiced tomato-onion sauce finished with roasted cumin and fresh herbs.",
    "imageQueries": [
      "chicken tikka masala bowl",
      "grilled chicken orange curry",
      "indian chicken masala naan"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Indian",
    "category": "South Asian Curries",
    "foodCategory": "Dinner",
    "difficulty": "Medium",
    "prep_time": 20,
    "cook_time": 25,
    "servings": 4,
    "spiceLevel": "Medium",
    "macros": {
      "calories": 440,
      "protein": 35,
      "carbs": 17,
      "fats": 25
    },
    "tags": [
      "Desi",
      "Classic",
      "Comfort",
      "High Protein",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Chicken breast or thighs",
        "name_en": "Chicken",
        "quantity": 600,
        "unit_en": "g",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Plain yogurt",
        "name_en": "Yogurt",
        "quantity": 0.5,
        "unit_en": "cup",
        "category": "dairy",
        "essential": true
      },
      {
        "name": "Tomatoes (crushed)",
        "name_en": "Tomato",
        "quantity": 3,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Onion (finely diced)",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "large",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Garlic & ginger paste",
        "name_en": "Garlic",
        "quantity": 2,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Cumin & chili powder",
        "name_en": "Cumin",
        "quantity": 2,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Coat chicken cubes in yogurt, half the spices, and salt. Pan-sear over high heat until smoky charred spots appear.",
        "instruction_en": "Coat chicken cubes in yogurt, half the spices, and salt. Pan-sear over high heat until smoky charred spots appear.",
        "timerMinutes": 8
      },
      {
        "step_number": 2,
        "instruction": "Sauté onion, ginger-garlic paste, crushed tomatoes, cumin, and chili until rich and velvety.",
        "instruction_en": "Sauté onion, ginger-garlic paste, crushed tomatoes, cumin, and chili until rich and velvety.",
        "timerMinutes": 10
      },
      {
        "step_number": 3,
        "instruction": "Stir in chicken, a splash of cream, and simmer 8 minutes before topping with fresh coriander.",
        "instruction_en": "Stir in chicken, a splash of cream, and simmer 8 minutes before topping with fresh coriander.",
        "timerMinutes": 8
      }
    ],
    "substitutions": [
      {
        "ingredient": "Chicken",
        "substitute": "Paneer cubes",
        "reason": "Turns it into classic Paneer Tikka Masala."
      }
    ]
  },
  {
    "slug": "paneer-tikka-masala",
    "title": "Charred Paneer Tikka Masala",
    "description": "Golden spiced cottage cheese cubes and crisp bell peppers tossed in a rich, aromatic tomato-cumin masala sauce.",
    "imageQueries": [
      "paneer tikka masala bowl",
      "indian cottage cheese curry",
      "paneer butter masala"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Indian",
    "category": "South Asian Curries",
    "foodCategory": "Dinner",
    "difficulty": "Easy",
    "prep_time": 15,
    "cook_time": 18,
    "servings": 3,
    "spiceLevel": "Medium",
    "macros": {
      "calories": 380,
      "protein": 21,
      "carbs": 16,
      "fats": 25
    },
    "tags": [
      "Desi",
      "Classic",
      "High Protein",
      "Vegetarian",
      "Gluten-Free",
      "One-Pot"
    ],
    "ingredients": [
      {
        "name": "Paneer (cubed)",
        "name_en": "Paneer",
        "quantity": 300,
        "unit_en": "g",
        "category": "protein",
        "essential": true
      },
      {
        "name": "Ripe tomatoes (pureed)",
        "name_en": "Tomato",
        "quantity": 3,
        "unit_en": "medium",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Onion (diced)",
        "name_en": "Onion",
        "quantity": 1,
        "unit_en": "large",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Garlic & ginger paste",
        "name_en": "Garlic",
        "quantity": 1.5,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Ghee & cumin",
        "name_en": "Ghee",
        "quantity": 2,
        "unit_en": "tbsp",
        "category": "seasoning",
        "essential": true
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Toss paneer cubes with turmeric, chili, and salt. Pan-sear lightly in ghee until crisp golden edges appear.",
        "instruction_en": "Toss paneer cubes with turmeric, chili, and salt. Pan-sear lightly in ghee until crisp golden edges appear.",
        "timerMinutes": 4
      },
      {
        "step_number": 2,
        "instruction": "Sauté onion, ginger-garlic paste, tomato puree, cumin, and garam masala until oil surfaces.",
        "instruction_en": "Sauté onion, ginger-garlic paste, tomato puree, cumin, and garam masala until oil surfaces.",
        "timerMinutes": 8
      },
      {
        "step_number": 3,
        "instruction": "Fold in paneer cubes and a splash of cream; simmer gently 5 minutes and serve hot.",
        "instruction_en": "Fold in paneer cubes and a splash of cream; simmer gently 5 minutes and serve hot.",
        "timerMinutes": 5
      }
    ],
    "substitutions": [
      {
        "ingredient": "Paneer",
        "substitute": "Extra-firm tofu",
        "reason": "Same texture, vegan-friendly."
      }
    ]
  },
  {
    "slug": "crispy-bengali-beguni",
    "title": "Crispy Bengali Beguni (Eggplant Fritters)",
    "description": "Paper-thin eggplant slices dipped in a light kalojira-turmeric chickpea flour batter and puffed golden — essential alongside khichuri or muri.",
    "imageQueries": [
      "crispy fried eggplant fritters",
      "indian pakora golden fritters",
      "vegetable tempura crispy snack"
    ],
    "rejectTerms": [
      "pizza",
      "burger",
      "cake",
      "idli"
    ],
    "cuisine": "Bangladeshi",
    "category": "Street Food & Snacks",
    "foodCategory": "Snack",
    "difficulty": "Easy",
    "prep_time": 10,
    "cook_time": 10,
    "servings": 4,
    "spiceLevel": "Mild-Medium",
    "macros": {
      "calories": 220,
      "protein": 6,
      "carbs": 24,
      "fats": 11
    },
    "tags": [
      "Desi",
      "Street Food",
      "Classic",
      "Under 20 Min",
      "Vegetarian",
      "Gluten-Free"
    ],
    "ingredients": [
      {
        "name": "Long eggplant (thin slices)",
        "name_en": "Eggplant",
        "quantity": 1,
        "unit_en": "large",
        "category": "vegetable",
        "essential": true
      },
      {
        "name": "Chickpea flour (besan)",
        "name_en": "Flour",
        "quantity": 1,
        "unit_en": "cup",
        "category": "staple",
        "essential": true
      },
      {
        "name": "Turmeric & chili powder",
        "name_en": "Turmeric",
        "quantity": 1,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": true
      },
      {
        "name": "Nigella seeds (kalojira)",
        "name_en": "Nigella Seeds",
        "quantity": 0.5,
        "unit_en": "tsp",
        "category": "seasoning",
        "essential": false
      }
    ],
    "steps": [
      {
        "step_number": 1,
        "instruction": "Slice eggplant lengthwise into thin ribbons and lightly salt for 5 minutes.",
        "instruction_en": "Slice eggplant lengthwise into thin ribbons and lightly salt for 5 minutes.",
        "timerMinutes": 5
      },
      {
        "step_number": 2,
        "instruction": "Whisk chickpea flour, turmeric, chili powder, kalojira, salt, and cold water into a smooth ribbon-thick batter.",
        "instruction_en": "Whisk chickpea flour, turmeric, chili powder, kalojira, salt, and cold water into a smooth ribbon-thick batter.",
        "timerMinutes": 3
      },
      {
        "step_number": 3,
        "instruction": "Dip each slice cleanly into batter and fry in hot oil until puffed, crisp, and bright golden on both sides.",
        "instruction_en": "Dip each slice cleanly into batter and fry in hot oil until puffed, crisp, and bright golden on both sides.",
        "timerMinutes": 6
      }
    ],
    "substitutions": [
      {
        "ingredient": "Eggplant",
        "substitute": "Thin potato slices",
        "reason": "Makes crisp Bengali Aloor Chop/Fritters."
      }
    ]
  }
];
