export interface GrammarTip {
  title: string;
  points: string[];
  examples?: { vietnamese: string; pronunciation: string; english: string }[];
}

export const grammarTips: Record<string, GrammarTip> = {
  greetings: {
    title: "Pronouns & Greeting Etiquette",
    points: [
      "Vietnamese has no single word for 'I' or 'you.' Pronouns change based on age, relationship, and formality. The most common 'I' is 'tôi' (neutral/polite).",
      "With family or close friends: 'anh' (older brother/male), 'chị' (older sister/female), 'em' (younger person), 'con' (child to parent), 'cháu' (grandchild to grandparent).",
      "'Xin chào' is a safe, formal greeting. In casual speech, Vietnamese often skip greetings and ask 'Ăn cơm chưa?' (Have you eaten yet?).",
      "Northern Vietnamese say 'Vâng' for 'yes' (polite). Southern Vietnamese say 'Dạ.' Both show respect to elders.",
      "Always add 'ạ' at the end of sentences when speaking to elders: 'Cảm ơn ạ' (Thank you, respectfully).",
    ],
    examples: [
      { vietnamese: "Chào anh, anh khỏe không?", pronunciation: "chow ahn, ahn kweh kohm", english: "Hello (to older male), how are you?" },
      { vietnamese: "Dạ, em khỏe. Cảm ơn chị.", pronunciation: "yah, em kweh. kahm uhn chee", english: "Yes (Southern), I'm fine. Thank you, older sister." },
      { vietnamese: "Con chào bà ạ.", pronunciation: "kon chow bah ah", english: "Hello, Grandmother (respectfully)." },
    ],
  },
  numbers: {
    title: "Number System & Classifiers",
    points: [
      "Vietnamese numbers are straightforward: 1-10 are unique words. Teens are 'mười + digit': mười một (11), mười hai (12).",
      "Multiples of ten: hai mươi (20), ba mươi (30). Note: 'mười' becomes 'mươi' after the tens digit.",
      "Vietnamese uses classifiers (similar to English 'a piece of'). Common ones: 'con' (animals), 'cái' (objects), 'người' (people), 'quả/trái' (round fruits).",
      "The classifier comes between the number and noun: 'ba con mèo' = three (classifier-animal) cats.",
      "Special number rules: 'một' becomes 'mốt' in teens (hai mươi mốt = 21). 'Năm' (5) becomes 'lăm' in teens (mười lăm = 15).",
    ],
    examples: [
      { vietnamese: "Ba con mèo", pronunciation: "bah kon meh-ow", english: "Three cats" },
      { vietnamese: "Hai cái bàn", pronunciation: "hi kai bahn", english: "Two tables" },
      { vietnamese: "Hai mươi mốt", pronunciation: "hi muh-oy moht", english: "Twenty-one" },
    ],
  },
  colors: {
    title: "Adjectives Follow Nouns",
    points: [
      "In Vietnamese, adjectives come AFTER the noun: 'áo đỏ' (shirt red) = red shirt.",
      "There is no verb 'to be' needed with adjectives. 'The car is red' = 'Xe ô tô đỏ' (car red).",
      "To say 'very,' add 'rất' BEFORE the adjective: 'rất đẹp' = very beautiful. Or add 'lắm/quá' AFTER: 'đẹp lắm' = so beautiful.",
      "Some colors have regional variations: 'xanh lá' (leaf-green), 'xanh dương' (ocean-blue). Just 'xanh' alone can mean either!",
      "To ask about color: 'Màu gì?' (What color?).",
    ],
    examples: [
      { vietnamese: "Áo đỏ", pronunciation: "ow daw", english: "Red shirt (shirt red)" },
      { vietnamese: "Nhà rất đẹp", pronunciation: "nyah ruht dep", english: "Very beautiful house" },
      { vietnamese: "Cái này màu gì?", pronunciation: "kai nay mow zee", english: "What color is this?" },
    ],
  },
  family: {
    title: "Family Terms as Pronouns & Hierarchy",
    points: [
      "Vietnamese family terms double as pronouns everywhere. Even with strangers, you use kinship words based on their apparent age.",
      "'Anh' (older brother) for men slightly older, 'chị' (older sister) for women slightly older, 'em' for anyone younger.",
      "'Cô' (aunt/miss) for women your parent's age, 'chú/bác' (uncle) for men. 'Ông' (grandfather) and 'bà' (grandmother) for elderly people.",
      "Using the wrong pronoun is a serious social faux pas. When in doubt, use a term that shows MORE respect (address someone as older, not younger).",
      "Children call parents 'ba/bố' (dad) and 'mẹ/má' (mom). They refer to themselves as 'con' (child). This hierarchy extends to teachers and bosses.",
    ],
    examples: [
      { vietnamese: "Anh đi đâu?", pronunciation: "ahn dee dow", english: "Where are you going? (to older male)" },
      { vietnamese: "Em tên gì?", pronunciation: "em ten zee", english: "What's your name? (to younger person)" },
      { vietnamese: "Cô ơi, giúp con!", pronunciation: "koh uy, yoop kon", english: "Miss/Auntie, please help me!" },
    ],
  },
  food: {
    title: "No Verb Conjugation - Time Words",
    points: [
      "Vietnamese verbs NEVER change form. No conjugation for tense, person, or number. Time is shown with additional words.",
      "'Đã' indicates past: 'Tôi đã ăn' = I ate / I have eaten.",
      "'Sẽ' indicates future: 'Tôi sẽ ăn' = I will eat.",
      "'Đang' indicates ongoing: 'Tôi đang ăn' = I am eating.",
      "'Rồi' at the end means 'already/completed': 'Tôi ăn rồi' = I've already eaten.",
      "Negative: put 'không' before the verb: 'Tôi không ăn' = I don't eat.",
    ],
    examples: [
      { vietnamese: "Tôi đã ăn cơm rồi.", pronunciation: "toy dah ahn kuhm zoy", english: "I already ate rice." },
      { vietnamese: "Tôi sẽ đi Sài Gòn.", pronunciation: "toy seh dee sai gon", english: "I will go to Saigon." },
      { vietnamese: "Tôi đang học tiếng Việt.", pronunciation: "toy dahng hohk tee-eng vee-et", english: "I am studying Vietnamese." },
    ],
  },
  animals: {
    title: "Classifiers for Animals",
    points: [
      "All animals use the classifier 'con': con chó (dog), con mèo (cat), con cá (fish).",
      "'Con' literally means 'child/offspring' but is the universal animal classifier.",
      "Even insects and mythical creatures use 'con': con kiến (ant), con rồng (dragon).",
      "When counting: number + con + animal name: 'hai con chó' = two dogs.",
      "Fun fact: rivers also use 'con': 'con sông' = a river. And rain uses 'cơn': 'cơn mưa' = a rain shower.",
    ],
    examples: [
      { vietnamese: "Hai con mèo", pronunciation: "hi kon meh-ow", english: "Two cats" },
      { vietnamese: "Con chó đang ngủ.", pronunciation: "kon chaw dahng ngoo", english: "The dog is sleeping." },
      { vietnamese: "Ba con cá trong hồ.", pronunciation: "bah kon kah chong hoh", english: "Three fish in the pond." },
    ],
  },
  body: {
    title: "Possessives & Body Parts",
    points: [
      "Possessives are formed by adding 'của' (of) between the noun and possessor: 'mắt của tôi' = eyes of me (my eyes).",
      "In casual speech, 'của' is often dropped: 'tay tôi' = my hand (hand I).",
      "Body part idioms are common: 'mất mặt' (lose face) = embarrassed, 'tay trắng' (white hands) = empty-handed, 'đau đầu' (hurt head) = headache/worried.",
      "To describe pain, use 'đau' + body part: 'đau bụng' = stomachache, 'đau lưng' = backache.",
      "Vietnamese distinguishes left ('trái') and right ('phải') for body parts: 'tay trái' = left hand, 'tay phải' = right hand.",
    ],
    examples: [
      { vietnamese: "Tay tôi đau.", pronunciation: "tai toy dow", english: "My hand hurts." },
      { vietnamese: "Mắt cô ấy rất đẹp.", pronunciation: "maht koh ay ruht dep", english: "Her eyes are very beautiful." },
      { vietnamese: "Đau đầu quá!", pronunciation: "dow dow kwah", english: "Such a headache!" },
    ],
  },
  "bas-house": {
    title: "Household Vocabulary & Commands",
    points: [
      "Vietnamese homes often have an altar (bàn thờ) in the main room for ancestor worship. This is the most respected space in the house.",
      "Polite commands use 'mời' (invite/please): 'Mời vào nhà' = Please come in.",
      "It's common to remove shoes (cởi giày) before entering a Vietnamese home.",
      "'Nhà' means both 'house' and 'home.' 'Gia đình' means 'family.' 'Quê' means 'hometown' (your ancestral village).",
      "Directional verbs: 'lên' (go up), 'xuống' (go down), 'vào' (go in), 'ra' (go out) are used with rooms: 'vào bếp' = go into the kitchen.",
    ],
    examples: [
      { vietnamese: "Mời vào nhà.", pronunciation: "muy vow nyah", english: "Please come in." },
      { vietnamese: "Cởi giày ra nhé.", pronunciation: "kuy zay zah nyeh", english: "Take off your shoes, okay?" },
      { vietnamese: "Về nhà thôi!", pronunciation: "veh nyah toy", english: "Let's go home!" },
    ],
  },
  celebration: {
    title: "Vietnamese Celebration Culture",
    points: [
      "Before drinking, Vietnamese say 'Một, hai, ba, dô!' (1, 2, 3, cheers!). In the South, it's 'Một, hai, ba, vô!'",
      "Karaoke (hát karaoke) is a massive part of Vietnamese social culture. Nearly every celebration involves singing.",
      "'Nhậu' means to drink/feast socially. 'Đi nhậu' (go drinking) is a major social activity, especially for men.",
      "At celebrations, the host always insists guests eat more: 'Ăn thêm đi!' (Eat more!). Refusing food can seem impolite.",
      "Vietnamese parties often last very late. Leaving early without explanation is considered rude — always say goodbye to the host.",
    ],
    examples: [
      { vietnamese: "Một, hai, ba, dô!", pronunciation: "moht hi bah yoh", english: "1, 2, 3, cheers!" },
      { vietnamese: "Đi nhậu không?", pronunciation: "dee nyow kohm", english: "Wanna go out for drinks?" },
      { vietnamese: "Ăn thêm đi!", pronunciation: "ahn tehm dee", english: "Eat more!" },
    ],
  },
  phrases: {
    title: "Question Words & Sentence Structure",
    points: [
      "Vietnamese follows Subject-Verb-Object order, same as English: 'Tôi ăn cơm' = I eat rice.",
      "Question words usually go at the END: 'Bạn tên gì?' (You name what?) = What's your name?",
      "'Gì' = what, 'đâu' = where, 'khi nào' = when, 'ai' = who, 'tại sao' = why, 'bao nhiêu' = how much/many.",
      "Yes/no questions add 'không' at the end: 'Bạn khỏe không?' = Are you well?",
      "Alternative: 'có...không' wraps around the verb: 'Bạn có thích không?' = Do you like it?",
    ],
    examples: [
      { vietnamese: "Bạn đi đâu?", pronunciation: "bahn dee dow", english: "Where are you going?" },
      { vietnamese: "Cái này bao nhiêu tiền?", pronunciation: "kai nay bow nyew tee-en", english: "How much is this?" },
      { vietnamese: "Bạn có thích phở không?", pronunciation: "bahn kaw tick fuh kohm", english: "Do you like phở?" },
    ],
  },
  feelings: {
    title: "Expressing Emotions",
    points: [
      "Emotions use the structure: Subject + adjective: 'Tôi vui' = I'm happy. No 'am/is/are' needed.",
      "Intensifiers: 'rất' (very) before, 'lắm/quá' (so/really) after: 'Vui quá!' = So happy!",
      "Vietnamese often express feelings indirectly. Rather than 'I'm sad,' people say 'Buồn quá' (So sad) without stating the subject.",
      "'Thấy' (feel) is used to express how something feels: 'Tôi thấy mệt' = I feel tired.",
      "Face-saving is important. Vietnamese tend to understate negative feelings publicly and may say 'bình thường' (normal/okay) even when upset.",
    ],
    examples: [
      { vietnamese: "Vui quá!", pronunciation: "voo-ee kwah", english: "So happy!" },
      { vietnamese: "Tôi thấy hơi buồn.", pronunciation: "toy tay hoy boo-uhn", english: "I feel a bit sad." },
      { vietnamese: "Bình thường thôi.", pronunciation: "bing tuhng toy", english: "Just normal/okay." },
    ],
  },
  nha: {
    title: "Respect Language with Elders",
    points: [
      "When speaking to elders, always add 'ạ' at the end: 'Dạ, con hiểu ạ' = Yes, I understand (respectfully).",
      "Use 'con' (child) for yourself and 'bà/ông' (grandma/grandpa) for them. Never use 'tôi' with grandparents.",
      "Show respect through actions: pour tea for elders first, let them eat first, never point or gesture rudely.",
      "'Thưa' is a very respectful opener: 'Thưa ông, ...' = Respectfully, grandfather...",
      "At family gatherings, always greet the eldest person first. The greeting order follows the age hierarchy.",
    ],
    examples: [
      { vietnamese: "Dạ, con hiểu ạ.", pronunciation: "yah, kon hee-oh ah", english: "Yes, I understand (respectfully)." },
      { vietnamese: "Thưa bà, con đã về.", pronunciation: "thua bah, kon dah veh", english: "Grandmother, I'm home (respectfully)." },
      { vietnamese: "Con mời bà ăn cơm.", pronunciation: "kon muy bah ahn kuhm", english: "Grandmother, please eat (I invite you)." },
    ],
  },
};
