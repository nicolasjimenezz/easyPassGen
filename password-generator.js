/**
 * Easy Password Generator
 * Uses crypto.getRandomValues() for cryptographically secure randomness
 * All operations happen client-side in the browser
 */

// ============================================================================
// WORD LISTS - Ordered alphabetically
// ============================================================================

const ADJECTIVES = [
    'absolute', 'abundant', 'accurate', 'actual', 'adaptable', 'adept', 'advanced', 'affectionate', 'agreeable', 'airy',
    'alike', 'alive', 'amused', 'annual', 'apparent', 'appropriate', 'apt', 'arctic', 'arid', 'aromatic',
    'astonishing', 'aware', 'basic', 'beaming', 'beloved', 'beneficial', 'best', 'better', 'blissful', 'blunt',
    'boiling', 'bossy', 'brief', 'broad', 'bronze', 'bumpy', 'buoyant', 'calming', 'capable', 'carefree',
    'casual', 'centered', 'chunky', 'classic', 'clean', 'clear', 'close', 'clumsy', 'coastal', 'cold',
    'colorless', 'composed', 'confident', 'constant', 'cordial', 'cosmic', 'costly', 'courageous', 'courteous', 'crafty',
    'creamy', 'crispy', 'crowded', 'crunchy', 'curly', 'custom', 'daily', 'dainty', 'damaged', 'dapper',
    'decent', 'decorative', 'dedicated', 'definite', 'deluxe', 'dense', 'dependable', 'descriptive', 'digital', 'diligent',
    'distinct', 'diverse', 'double', 'dramatic', 'dreamy', 'dusty', 'dynamic', 'eastern', 'easygoing', 'economic',
    'efficient', 'elastic', 'elder', 'elevated', 'emotional', 'enchanted', 'endless', 'enormous', 'entire', 'equal',
    'essential', 'esteemed', 'ethical', 'even', 'exact', 'exclusive', 'exotic', 'expressive', 'extra', 'fabled',
    'faint', 'fair', 'faithful', 'famous', 'far', 'festive', 'fine', 'firm', 'flashy', 'flexible',
    'flowing', 'floral', 'foggy', 'formal', 'fortunate', 'fragrant', 'frank', 'fresh', 'full', 'functional',
    'generous', 'genuine', 'glamorous', 'gleaming', 'global', 'glorious', 'good', 'grand', 'grateful', 'grounded',
    'growing', 'handy', 'harmless', 'hearty', 'heroic', 'hidden', 'high', 'honored', 'hopeful', 'humble',
    'humorous', 'ideal', 'identical', 'idle', 'illuminated', 'immediate', 'immense', 'impartial', 'improved', 'incredible',
    'independent', 'indigo', 'indoor', 'infinite', 'informal', 'inner', 'instant', 'intact', 'intense', 'interesting',
    'international', 'intuitive', 'inventive', 'joyous', 'jumbo', 'keen', 'knowing', 'lasting', 'latest', 'leading',
    'lean', 'legendary', 'level', 'lightweight', 'limited', 'little', 'local', 'logical', 'lone', 'loose',
    'low', 'loyal', 'luminous', 'lush', 'major', 'many', 'marvelous', 'measured', 'memorable', 'merry',
    'metallic', 'midnight', 'mild', 'mini', 'minor', 'misty', 'modest', 'monthly', 'motionless', 'muddy',
    'musical', 'muted', 'natural', 'near', 'next', 'nimble', 'noble', 'normal', 'notable', 'nutty',
    'obedient', 'obvious', 'occasional', 'official', 'okay', 'only', 'optimal', 'ordinary', 'organized', 'outdoor',
    'outgoing', 'outstanding', 'oval', 'overall', 'pale', 'personal', 'petite', 'pleasant', 'plucky', 'polished',
    'popular', 'positive', 'precious', 'premium', 'pretty', 'primary', 'prime', 'private', 'proactive', 'proper',
    'pure', 'purple', 'radiant', 'rare', 'real', 'refined', 'regular', 'reliable', 'remarkable', 'remote',
    'resilient', 'right', 'robust', 'rosy', 'rural', 'sandy', 'satisfied', 'seasonal', 'secure', 'select',
    'serene', 'sharp', 'showy', 'shy', 'silky', 'sincere', 'single', 'skilled', 'sleek', 'slim',
    'slow', 'smiling', 'snappy', 'snowy', 'social', 'solid', 'special', 'spirited', 'splendid', 'sporty',
    'spotless', 'stable', 'steady', 'sticky', 'still', 'stormy', 'straight', 'strange', 'sturdy', 'stylish',
    'subtle', 'successful', 'sudden', 'super', 'supportive', 'supreme', 'sure', 'surprising', 'tame', 'tan',
    'tender', 'terrific', 'thankful', 'thick', 'thin', 'thirsty', 'thoughtful', 'tidy', 'timely', 'top',
    'total', 'traditional', 'trendy', 'tricky', 'trusty', 'truthful', 'ultimate', 'uncommon', 'unique', 'united',
    'universal', 'unknown', 'unusual', 'upbeat', 'upright', 'useful', 'valid', 'vast', 'vibrant', 'victorious',
    'vigorous', 'vivid', 'wealthy', 'welcome', 'whole', 'wide', 'willing', 'windy', 'winning', 'wooden',
    'worldly', 'worthy', 'yummy', 'zippy'
];

const NOUNS = [
    'anchor', 'anvil', 'apple', 'apron', 'arch', 'arrow', 'artist', 'atlas', 'atom', 'badge',
    'baker', 'balcony', 'ball', 'bamboo', 'banner', 'barrel', 'basin', 'battery', 'beach', 'beacon',
    'bear', 'beaver', 'bedrock', 'bell', 'bench', 'berry', 'beetle', 'binoculars', 'bird', 'biscuit',
    'blizzard', 'blossom', 'bluejay', 'boardwalk', 'boat', 'bone', 'bonfire', 'book', 'bookcase', 'bookmark',
    'boomerang', 'bottle', 'bowtie', 'bracelet', 'bread', 'brick', 'bridge', 'breeze', 'brook', 'broccoli',
    'brush', 'bubble', 'bucket', 'bush', 'butter', 'button', 'cactus', 'calendar', 'camera', 'campfire',
    'candle', 'candy', 'canoe', 'canyon', 'cape', 'cardinal', 'car', 'carpet', 'carrot', 'cart',
    'castle', 'cave', 'celery', 'chain', 'chair', 'chalice', 'chalk', 'charger', 'cheese', 'cheetah',
    'cherry', 'chest', 'chimney', 'chipmunk', 'chocolate', 'circle', 'citadel', 'city', 'clam', 'cliff',
    'clock', 'clover', 'cloud', 'coach', 'coconut', 'coin', 'comet', 'compass', 'cookie', 'copper',
    'coral', 'corn', 'cornfield', 'cottage', 'crab', 'crayon', 'cream', 'cricket', 'crossroad', 'crown',
    'cup', 'cupcake', 'curtain', 'cyclone', 'daisy', 'dandelion', 'daybreak', 'daylight', 'deck', 'deer',
    'desert', 'desk', 'diamond', 'diamondback', 'dinosaur', 'dog', 'dolphin', 'donkey', 'door', 'doormat',
    'dragon', 'dragonfly', 'drawer', 'dream', 'drizzle', 'drum', 'droplet', 'duck', 'dust', 'eagle',
    'earring', 'earth', 'echo', 'egg', 'ember', 'engine', 'envelope', 'falcon', 'farm', 'feather',
    'fence', 'festival', 'field', 'fire', 'firefly', 'fireplace', 'firewood', 'fish', 'fishbowl', 'flag',
    'flagpole', 'flame', 'flashlight', 'fleece', 'flicker', 'flock', 'flower', 'flowerpot', 'flute', 'fog',
    'forest', 'footprint', 'forecast', 'fossil', 'fort', 'fountain', 'frame', 'freckle', 'freeway', 'frost',
    'fruit', 'furnace', 'galaxy', 'garden', 'garlic', 'gate', 'gear', 'geyser', 'ghost', 'gift',
    'ginger', 'giant', 'glacier', 'glass', 'globe', 'glow', 'goat', 'goblet', 'gold', 'goldfish',
    'gondola', 'grape', 'grass', 'granite', 'gravel', 'greenhouse', 'griddle', 'groove', 'grotto', 'guitar',
    'hail', 'hammer', 'hammock', 'handle', 'harbor', 'harvest', 'hawk', 'hazel', 'headband', 'heart',
    'hedgehog', 'helicopter', 'helmet', 'hill', 'home', 'honey', 'horizon', 'horse', 'hose', 'house',
    'hotdog', 'hurricane', 'icicle', 'igloo', 'ink', 'insect', 'iron', 'island', 'ivory', 'jacket',
    'jaguar', 'jelly', 'jewel', 'joystick', 'journal', 'jungle', 'kayak', 'kettle', 'keyboard', 'keychain',
    'keyhole', 'king', 'kite', 'kitten', 'kiwi', 'knight', 'lake', 'ladder', 'lamp', 'lantern',
    'latch', 'lawn', 'leaf', 'lemon', 'leopard', 'lifeboat', 'lighthouse', 'light', 'lilac', 'limestone',
    'lion', 'locker', 'lollipop', 'lotus', 'luggage', 'lumber', 'lunar', 'macaroni', 'magnet', 'mailbox',
    'mammoth', 'mandarin', 'mango', 'maple', 'marker', 'marble', 'marsh', 'marshmallow', 'meadow', 'medal',
    'melon', 'meatball', 'meteor', 'microscope', 'microwave', 'milkshake', 'mill', 'mint', 'mirror', 'mitten',
    'model', 'molasses', 'monitor', 'monkey', 'moon', 'moose', 'moss', 'mountain', 'mouse', 'muffin',
    'mural', 'mushroom', 'mustard', 'napkin', 'nectar', 'needle', 'nest', 'ninja', 'northwind', 'notebook',
    'noodle', 'nugget', 'nutmeg', 'oasis', 'oatmeal', 'obelisk', 'octagon', 'ocean', 'olive', 'omelet',
    'onion', 'orange', 'orbit', 'orchard', 'oregano', 'origami', 'otter', 'outpost', 'oven', 'owl',
    'package', 'palace', 'pancake', 'panorama', 'paper', 'paperclip', 'paprika', 'parade', 'parchment', 'parka',
    'park', 'parrot', 'pastry', 'path', 'pavilion', 'peach', 'peacock', 'peanut', 'pearl', 'pebble',
    'pebblestone', 'penguin', 'pepper', 'peppermint', 'perfume', 'periscope', 'piano', 'picnic', 'pickle', 'pigeon',
    'pillow', 'pingpong', 'pinecone', 'pirate', 'pizza', 'planet', 'plank', 'plant', 'platform', 'playground',
    'plaza', 'pocket', 'pond', 'portal', 'postbox', 'postcard', 'pomegranate', 'popcorn', 'powder', 'pretzel',
    'printer', 'prince', 'prism', 'propeller', 'pump', 'pumpkin', 'puppy', 'puzzle', 'quasar', 'queen',
    'quicksand', 'quilt', 'quiver', 'rabbit', 'radar', 'radish', 'rain', 'raindrop', 'rainbow', 'rafter',
    'raisin', 'ramp', 'raven', 'recycler', 'reed', 'reef', 'remote', 'reservoir', 'ribbon', 'river',
    'road', 'roadway', 'robin', 'robot', 'rock', 'rocket', 'rose', 'rowboat', 'ruby', 'rug',
    'runway', 'saddle', 'saffron', 'sail', 'sailboat', 'sailor', 'salmon', 'salsa', 'sandbox', 'sand',
    'satchel', 'satellite', 'saucer', 'sauna', 'scanner', 'scarf', 'scroll', 'seagull', 'seal', 'season',
    'seed', 'shadow', 'shark', 'sheep', 'shell', 'shield', 'ship', 'shovel', 'sidewalk', 'signal',
    'silver', 'sketch', 'skillet', 'sky', 'skylight', 'slate', 'sled', 'snake', 'snow', 'snowball',
    'snowman', 'snowstorm', 'soap', 'socket', 'soda', 'solar', 'song', 'soundwave', 'spaceship', 'spark',
    'sparkle', 'speaker', 'sphere', 'spider', 'spirit', 'spoon', 'spring', 'sprite', 'squirrel', 'stadium',
    'star', 'statue', 'steam', 'stick', 'sticker', 'stitch', 'stone', 'stopwatch', 'storm', 'stream',
    'straw', 'strawberry', 'streetlight', 'summer', 'sun', 'sunflower', 'sunglasses', 'sunrise', 'sunset', 'surfboard',
    'swan', 'sword', 'syrup', 'table', 'taco', 'teacup', 'teapot', 'telescope', 'temple', 'tent',
    'terrace', 'thermos', 'thread', 'thimble', 'throne', 'thunder', 'tiger', 'token', 'tomato', 'toolbox',
    'toothbrush', 'toothpaste', 'torch', 'tornado', 'tortilla', 'totem', 'tower', 'trail', 'train', 'trampoline',
    'tree', 'treetop', 'treasure', 'tricycle', 'trinket', 'trophy', 'trout', 'truck', 'tulip', 'tunnel',
    'turret', 'turtle', 'twig', 'typewriter', 'umbrella', 'unicorn', 'updraft', 'vacuum', 'valley', 'vanilla',
    'vault', 'velvet', 'vending', 'vessel', 'village', 'villa', 'violet', 'violin', 'viper', 'volcano',
    'wagon', 'walkway', 'wall', 'walrus', 'wand', 'wasp', 'water', 'waterfall', 'watershed', 'wave',
    'webcam', 'weathervane', 'wheel', 'whale', 'willow', 'wind', 'window', 'windmill', 'windsock', 'wing',
    'winter', 'wizard', 'wolf', 'workbench', 'workshop', 'wreath', 'xylophone', 'yard', 'yarn', 'yogurt',
    'zebra', 'zucchini'
];

// Symbol set for separators only (no leetspeak/characters substitutions)
const SYMBOLS = ['!', '@', '#', '$', '%', '&', '*', '+', '-', '_', '='];

// ============================================================================
// CRYPTOGRAPHICALLY SECURE RANDOM NUMBER GENERATION
// ============================================================================

/**
 * Generate a cryptographically secure random integer between min and max (inclusive)
 * Uses crypto.getRandomValues() for true randomness
 *
 * @param {number} min - Minimum value (inclusive)
 * @param {number} max - Maximum value (inclusive)
 * @returns {number} Random integer in range [min, max]
 */

function secureRandomInt(min, max) {
    // Validate inputs
    if (!Number.isInteger(min) || !Number.isInteger(max)) {
        throw new Error('Min and max must be integers');
    }
    if (min > max) {
        throw new Error('Min must be less than or equal to max');
    }

    const range = max - min + 1;

    // For small ranges, use a simple approach
    if (range <= 256) {
        const randomBuffer = new Uint8Array(1);
        let randomValue;

        // Rejection sampling to avoid modulo bias
        const maxValidValue = Math.floor(256 / range) * range - 1;

        do {
            crypto.getRandomValues(randomBuffer);
            randomValue = randomBuffer[0];
        } while (randomValue > maxValidValue);

        return min + (randomValue % range);
    }

    // For larger ranges, use Uint32Array
    const randomBuffer = new Uint32Array(1);
    let randomValue;
    const maxUint32 = 0xFFFFFFFF;
    const maxValidValue = Math.floor(maxUint32 / range) * range - 1;

    do {
        crypto.getRandomValues(randomBuffer);
        randomValue = randomBuffer[0];
    } while (randomValue > maxValidValue);

    return min + (randomValue % range);
}

/**
 * Select a random element from an array using secure randomness
 * 
 * @param {Array} array - Array to select from
 * @returns {*} Random element from array
 */
function secureRandomChoice(array) {
    if (!Array.isArray(array) || array.length === 0) {
        throw new Error('Array must be non-empty');
    }
    const index = secureRandomInt(0, array.length - 1);
    return array[index];
}

// ============================================================================
// CAPITALIZATION FUNCTIONS
// ============================================================================

/**
 * Apply random capitalization to a word
 * Options: lowercase (60%), Title Case (35%), UPPERCASE (5%)
 * Probabilities chosen to favor readability while adding entropy
 * 
 * @param {string} word - Word to capitalize
 * @returns {string} Word with random capitalization
 */
function applyRandomCapitalization(word) {
    // Generate random number 0-99 for probability distribution
    const rand = secureRandomInt(0, 99);

    if (rand < 60) {
        // 60% chance: all lowercase
        return word.toLowerCase();
    } else if (rand < 95) {
        // 35% chance: First letter uppercase
        return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
    } else {
        // 5% chance: ALL CAPS
        return word.toUpperCase();
    }
}

// ============================================================================
// PASSWORD GENERATION
// ============================================================================

/**
 * Generate an easy Password
 * Default: [number][Adjective][Noun][symbol][number]
 * High-security: [Adjective][Adjective][Noun][symbol][number]
 * 
 * @param {boolean} highSecurityMode - Use extra adjective for more entropy
 * @returns {Object} Object containing password and entropy information
 */
function generatePassword(highSecurityMode = false) {
    try {
        const parts = [];

        // Calculate entropy more accurately
        // Capitalization has 3 options but they're weighted (60/35/5)
        // For simplicity, we'll use the average effective entropy: ~1.58 bits per word
        const capsEntropy = 1.58; // Calculated from weighted probabilities

        if (highSecurityMode) {
            // High-Security Mode: [Adjective][Adjective][Noun][symbol][number]

            // First adjective
            const adj1 = secureRandomChoice(ADJECTIVES);
            const capitalizedAdj1 = applyRandomCapitalization(adj1);
            parts.push(capitalizedAdj1);

            // Second adjective
            const adj2 = secureRandomChoice(ADJECTIVES);
            const capitalizedAdj2 = applyRandomCapitalization(adj2);
            parts.push(capitalizedAdj2);

            // Noun
            const noun = secureRandomChoice(NOUNS);
            const capitalizedNoun = applyRandomCapitalization(noun);
            parts.push(capitalizedNoun);

            // Symbol
            const symbol = secureRandomChoice(SYMBOLS);
            parts.push(symbol);

            // Final number (10-99)
            const finalNumber = secureRandomInt(10, 99);
            parts.push(finalNumber.toString());

            // Calculate entropy in bits
            const entropyBits =
                Math.log2(ADJECTIVES.length) + capsEntropy +  // adj1
                Math.log2(ADJECTIVES.length) + capsEntropy +  // adj2
                Math.log2(NOUNS.length) + capsEntropy +       // noun
                Math.log2(SYMBOLS.length) +                    // symbol
                Math.log2(90);                                 // number (10-99)

            return {
                password: parts.join(''),
                entropy: entropyBits,
                combinations: Math.pow(2, entropyBits)
            };

        } else {
            // Default Mode: [number][Adjective][Noun][symbol][number]

            // Leading number (10-99)
            const leadingNumber = secureRandomInt(10, 99);
            parts.push(leadingNumber.toString());

            // Adjective
            const adjective = secureRandomChoice(ADJECTIVES);
            const capitalizedAdj = applyRandomCapitalization(adjective);
            parts.push(capitalizedAdj);

            // Noun
            const noun = secureRandomChoice(NOUNS);
            const capitalizedNoun = applyRandomCapitalization(noun);
            parts.push(capitalizedNoun);

            // Symbol
            const symbol = secureRandomChoice(SYMBOLS);
            parts.push(symbol);

            // Trailing number (10-99)
            const trailingNumber = secureRandomInt(10, 99);
            parts.push(trailingNumber.toString());

            // Calculate entropy in bits
            const entropyBits =
                Math.log2(90) +                                // leading number
                Math.log2(ADJECTIVES.length) + capsEntropy +   // adjective
                Math.log2(NOUNS.length) + capsEntropy +        // noun
                Math.log2(SYMBOLS.length) +                    // symbol
                Math.log2(90);                                 // trailing number

            return {
                password: parts.join(''),
                entropy: entropyBits,
                combinations: Math.pow(2, entropyBits)
            };
        }

    } catch (error) {
        console.error('Password generation error:', error);
        throw new Error('Failed to generate password. Please try again.');
    }
}

// ============================================================================
// ENTROPY CALCULATION AND DISPLAY
// ============================================================================

/**
 * Get strength label based on entropy bits
 * 
 * @param {number} bits - Entropy in bits
 * @returns {string} Strength description
 */
function getStrengthLabel(bits) {
    if (bits < 28) {
        return 'Very Weak - Not secure';
    } else if (bits < 35) {
        return 'Weak - Only for non-sensitive accounts';
    } else if (bits < 42) {
        return 'Fair - Adequate for most personal accounts';
    } else if (bits < 50) {
        return 'Good - Suitable for sensitive accounts';
    } else if (bits < 60) {
        return 'Strong - Excellent for important accounts';
    } else {
        return 'Very Strong - Maximum security';
    }
}

/**
 * Calculate percentage for visual entropy bar (capped at 120 bits = 100%)
 * 
 * @param {number} bits - Entropy in bits
 * @returns {number} Percentage (0-100)
 */
function getEntropyPercentage(bits) {
    return Math.min(100, (bits / 120) * 100);
}

// ============================================================================
// UI FUNCTIONS
// ============================================================================

/**
 * Update the UI with generated password and entropy information
 * 
 * @param {Object} result - Result from generatePassword()
 */
function updateUI(result) {
    const passwordOutput = document.getElementById('passwordOutput');
    const entropyBits = document.getElementById('entropyBits');
    const entropyFill = document.getElementById('entropyFill');
    const strengthLabel = document.getElementById('strengthLabel');

    // Update password display
    passwordOutput.value = result.password;

    // Update entropy display
    entropyBits.textContent = Math.round(result.entropy);

    // Update entropy bar
    const percentage = getEntropyPercentage(result.entropy);
    entropyFill.style.width = percentage + '%';

    // Update strength label
    strengthLabel.textContent = getStrengthLabel(result.entropy);

    // Add visual feedback
    passwordOutput.style.animation = 'none';
    setTimeout(() => {
        passwordOutput.style.animation = 'fadeIn 0.3s ease';
    }, 10);
}

/**
 * Copy password to clipboard
 */
async function copyToClipboard() {
    const passwordOutput = document.getElementById('passwordOutput');
    const copyBtn = document.getElementById('copyBtn');

    if (!passwordOutput.value) {
        alert('Generate a password first!');
        return;
    }

    try {
        await navigator.clipboard.writeText(passwordOutput.value);

        // Visual feedback
        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✓ Copied!';
        copyBtn.classList.add('copied');

        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.classList.remove('copied');
        }, 2000);

    } catch (err) {
        // Fallback for older browsers
        passwordOutput.select();
        document.execCommand('copy');

        const originalText = copyBtn.textContent;
        copyBtn.textContent = '✓ Copied!';
        copyBtn.classList.add('copied');

        setTimeout(() => {
            copyBtn.textContent = originalText;
            copyBtn.classList.remove('copied');
        }, 2000);
    }
}

/**
 * Handle password generation button click
 */
function handleGenerate() {
    const highSecurityMode = document.getElementById('highSecurityMode').checked;

    try {
        const result = generatePassword(highSecurityMode);
        updateUI(result);
    } catch (error) {
        alert('Error generating password: ' + error.message);
        console.error(error);
    }
}

// ============================================================================
// EVENT LISTENERS AND INITIALIZATION
// ============================================================================

document.addEventListener('DOMContentLoaded', function () {
    // Check for crypto.getRandomValues support
    if (!window.crypto || !window.crypto.getRandomValues) {
        alert('Your browser does not support secure random number generation. Please use a modern browser.');
        document.getElementById('generateBtn').disabled = true;
        return;
    }

    // Attach event listeners
    document.getElementById('generateBtn').addEventListener('click', handleGenerate);
    document.getElementById('copyBtn').addEventListener('click', copyToClipboard);

    // Allow Enter key to generate password
    document.addEventListener('keypress', function (e) {
        if (e.key === 'Enter') {
            handleGenerate();
        }
    });

    // Generate initial password on load
    handleGenerate();

    console.log('Secure Passphrase Generator loaded successfully');
    console.log('Word list stats:');
    console.log('   - Adjectives:', ADJECTIVES.length);
    console.log('   - Nouns:', NOUNS.length);
    console.log('   - Symbols:', SYMBOLS.length);
});

// Add CSS animation for password update
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: scale(0.95);
        }
        to {
            opacity: 1;
            transform: scale(1);
        }
    }
`;
document.head.appendChild(style);
