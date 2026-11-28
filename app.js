const CHARS = [
    {
        "name": "Harry Potter",
        "actor": "Daniel Radcliffe",
        "gender": "male",
        "house": "Gryffindor",
        "wand_core": "phoenix feather",
        "alive": "yes",
        "image": "https://i.pinimg.com/736x/a3/d5/b0/a3d5b019a0dc55695bb1584378a7f188.jpg"
    },
    {
        "name": "Hermione Granger",
        "actor": "Emma Watson",
        "gender": "female",
        "house": "Gryffindor",
        "wand_core": "dragon heartstring",
        "alive": "yes",
        "image": "https://i.pinimg.com/1200x/21/33/14/213314bea6994ddbaef44d100ee89d27.jpg"
    },
    {
        "name": "Ron Weasley",
        "actor": "Rupert Grint",
        "gender": "male",
        "house": "Gryffindor",
        "wand_core": "unicorn tail-hair",
        "alive": "yes",
        "image": "https://i.pinimg.com/736x/c5/77/8f/c5778f015ac94a09340d2b211bdce551.jpg"
    },
    {
        "name": "Draco Malfoy",
        "actor": "Tom Felton",
        "gender": "male",
        "house": "Slytherin",
        "wand_core": "unicorn tail-hair",
        "alive": "yes",
        "image": "https://i.pinimg.com/1200x/a7/e4/0e/a7e40e40c4e13ed1d33d21af2fd5ab69.jpg"
    },
    {
        "name": "Severus Snape",
        "actor": "Alan Rickman",
        "gender": "male",
        "house": "Slytherin",
        "wand_core": null,
        "alive": "no",
        "image": "https://i.pinimg.com/1200x/41/98/f4/4198f49d1faa7319555241a8aaf93a90.jpg"
    },
    {
        "name": "Albus Dumbledore",
        "actor": "Richard Harris / Michael Gambon",
        "gender": "male",
        "house": "Gryffindor",
        "wand_core": "thestral tail-hair",
        "alive": "no",
        "image": "https://i.pinimg.com/736x/f5/22/a5/f522a5af640eccd7c0192ceb215dffc2.jpg"
    },
    {
        "name": "Luna Lovegood",
        "actor": "Evanna Lynch",
        "gender": "female",
        "house": "Ravenclaw",
        "wand_core": null,
        "alive": "yes",
        "image": "https://i.pinimg.com/736x/6f/84/63/6f846336b74c5f6f5cb873f6cdf8498c.jpg"
    },
    {
        "name": "Cedric Diggory",
        "actor": "Robert Pattinson",
        "gender": "male",
        "house": "Hufflepuff",
        "wand_core": "unicorn hair",
        "alive": "no",
        "image": "https://i.pinimg.com/736x/8c/bc/bd/8cbcbd30b88a28426b1701006cef1f4b.jpg"
    },
    {
        "name": "Minerva McGonagall",
        "actor": "Maggie Smith",
        "gender": "female",
        "house": "Gryffindor",
        "wand_core": "dragon heartstring",
        "alive": "yes",
        "image": "https://i.pinimg.com/1200x/81/4b/27/814b27dc9f827a097c46267a6fb03807.jpg"
    },
    {
        "name": "Bellatrix Lestrange",
        "actor": "Helena Bonham Carter",
        "gender": "female",
        "house": "Slytherin",
        "wand_core": "dragon heartstring",
        "alive": "no",
        "image": "https://i.pinimg.com/736x/0a/df/e9/0adfe9bab3a9ea111405805f6cffd4ca.jpg"
    }
];

const NAME_INPUT = document.querySelector('#name');
const HOUSE_SELECTOR = document.querySelector('#house');
const CARD_BOX = document.querySelector('.cards');

function printCharacters(characters) {
    CARD_BOX.innerHTML = '';

    if (characters.length === 0) {
        CARD_BOX.innerHTML = '<p class="no-results">No characters found matching your criteria.</p>';
        return;
    }

    characters.forEach(character => {
        CARD_BOX.innerHTML += `
            <div class="card">
                <img src="${character.image}" alt="${character.name}">
                <div class="text-data">
                    <h2>${character.name}</h2>
                    <div class="actor">Actor: ${character.actor}</div>
                    <div class="gender">Gender: ${character.gender}</div>
                    <div class="house">House: ${character.house}</div>
                    <div class="wand-core">Wand core: ${character.wand_core}</div>
                    <div class="is-alive">Alive: ${character.alive}</div>
                </div>
            </div>
        `;
    });
}

function searchChars() {
    const inputValue = NAME_INPUT.value.trim().toLowerCase();
    const selectorValue = HOUSE_SELECTOR.value.trim().toLowerCase();

    const searchResult = CHARS.filter((item) => {
        const matchesNameOrActor =
            inputValue === '' ||
            item.name.toLowerCase().includes(inputValue) ||
            (item.actor && item.actor.toLowerCase().includes(inputValue));

        const matchesHouse =
            selectorValue === '' ||
            selectorValue === 'all' ||
            item.house.toLowerCase() === selectorValue;

        return matchesNameOrActor && matchesHouse;
    });

    printCharacters(searchResult);
}

printCharacters(CHARS);
NAME_INPUT.oninput = searchChars;
HOUSE_SELECTOR.onchange = searchChars;