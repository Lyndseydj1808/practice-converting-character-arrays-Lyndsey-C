//Task 1: Decode the Following Reversed Messages
let message1 = "!yako eb ll'uoy dna ,gniog peeK !sgnittes fo yteirav a ni slliks gnidoc esu osla nac uoY !ti teg ll'uoy ,tsisrep uoy fi tub ,tsrif ta drah mees yam gnidoC";
let decodedMessage1 = message1.split('').reverse().join('');
console.log(decodedMessage1);

let message2 =  "!ecitcarp htiw retteb teg ll‘uoy ,emit ekaT .tsrif ta drah leef lliw gnitirw edoc tuB";
let decodedMessage2 = message2.split('').reverse().join('');
console.log(decodedMessage2);

let message3 =  "!elpoep rehto morf tnereffid on era uoy ,elbuort evah uoy fI .lanoisseforp a ekil leef ot evah t'nod uoY";
let decodedMessage3 = message3.split('').reverse().join('');
console.log(decodedMessage3);

let message4 = ".rettam llits yeht ,smargorp llams etirw ylno nac uoy fI .tnemom tcefrep eht rof tiaw t'noD .yadot trats tsuJ";
let decodedMessage4 = message4.split('').reverse().join('');
console.log(decodedMessage4);

//Task 2: Write your own reverse messages
let myMessage1 = "You are smart and capable.";
let reversedMyMessage1 = myMessage1.split('').reverse().join('');
console.log(reversedMyMessage1);

let myMessage2 = "You can do hard things!";
let reversedMyMessage2 = myMessage2.split('').reverse().join('');
console.log(reversedMyMessage2);