const responses = [
    "An inordinate number of belly scratches and then to bite your hand slightly too hard.",
    "Food. No, not that food. Some other food. No, not that either. Hmm yes, maybe that one. Actually, not hungry any more.",
    "Entry to this particular cupboard so it can take a nap (and shed) on some important papers/clothes/valuables. And then destroy them.",
    "Head scratches.",
    "Water. No, not *that* water. That water's been sat there for at least ten minutes. What is this, prison?",
    "For that door to be opened so that it can go out.",
    "For that door to be opened so that it can think about going out, then eventually decide against it.",
    "Nothing at all, it thought you said something and was just responding to be polite.",
    "Coffee and cigarettes.",
    "A \"whoever speaks last wins\" contest.",
    "Smoked yellowtail sashimi from that fancy place across town.",
    "To be fed, but only from the bowl you're not currently putting food in.",
    "Validation of their superiority, via a slow blink.",
    "To be on the other side of this closed door. Immediately.",
    "A box. Specifically, the empty box that the expensive cat bed arrived in.",
    "For you to move your laptop, because it is currently the warmest spot in the house.",
    "Three o'clock in the morning zoomies. The floor is lava, and you are the obstacle."
];

const display = document.getElementById('response-display');
const button = document.getElementById('ask-button');

function getRandomResponse() {
    if (responses.length === 0) {
        return "The cat is currently contemplating the universe and has no requests.";
    }
    return responses[Math.floor(Math.random() * responses.length)];
}

function updateDisplay() {
    display.textContent = getRandomResponse();
}

button.addEventListener('click', updateDisplay);

// Initial load
updateDisplay();
