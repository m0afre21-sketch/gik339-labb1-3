/*
UPPGIFT 2

var fungerar annorlunda än let och const när det gäller block.
let och const kan bara användas inne i det block där de skapas,
medan var fortfarande går att komma åt utanför blocket.

När jag testade att skriva ut variablerna före deklarationen fick
jag fel, medan de fungerade inne i blocket. Efter blocket fungerade
bara variabeln som skapades med var.
*/

// Före blocket
// console.log(blockVar);
// console.log(blockLet);
// console.log(blockConst);

{
    var blockVar = "Jag är var";
    let blockLet = "Jag är let";
    const blockConst = "Jag är const";

    // Inuti blocket
    console.log(blockVar);
    console.log(blockLet);
    console.log(blockConst);
}

// Efter blocket
console.log(blockVar);

// Dessa fungerar inte utanför blocket
// console.log(blockLet);
// console.log(blockConst);


/*
UPPGIFT 3

Om add hade skapats med let hade det gått att ändra innehållet i
variabeln senare i programmet. Med const ligger funktionen kvar
oförändrad.

Samma funktion med funktionsdeklaration:

function add(num1, num2) {
    return num1 + num2;
}

När en funktion returnerar ett värde skickas resultatet tillbaka
till den plats där funktionen anropades så att det kan användas
eller sparas i en variabel.
*/

const add = (num1, num2) => {

    console.log(num1 == 0);
    console.log(num2 === "0");
    console.log(num2 === 0);
    console.log(num1 == NaN);

    console.log(num1 ? "truthy" : "falsy");

    if (
        num1 !== null &&
        num2 !== null &&
        num1 !== undefined &&
        num2 !== undefined &&
        !isNaN(num1) &&
        !isNaN(num2)
    ) {
        return Number(num1) + Number(num2);
    } else {
        return "Felaktig input";
    }
};


/*
UPPGIFT 4

En ternary operator är ett kortare sätt att skriva en enkel if-sats.
Den passar bra när man bara vill välja mellan två värden.

Syntax:
villkor ? värdeOmSant : värdeOmFalskt

Skillnaden mellan == och === är att == kan göra typomvandling
automatiskt medan === kräver att både värde och datatyp är lika.

För att kontrollera att parametrarna inte är null använde jag
num1 !== null och num2 !== null. Jag gjorde samma kontroll för
undefined innan summan returneras.
*/


/*
UPPGIFT 5
*/

const num1 = 0;
let arg1;
let sum = false;

// Test 1
console.log(add(sum, 1));

// Test 2
console.log(add("0", 3));

// Test 3
console.log(add(3, "num1"));

// Test 4
console.log(add(-5, num1));

// Test 5
console.log(add(arg1, 7));

// Test 6
console.log(add());

// Extra tester
console.log(add(null, 5));
console.log(add(5, null));
console.log(add(NaN, 5));
console.log(add(5, NaN));

console.log("num1:", num1);
console.log("sum:", sum);


/*
UPPGIFT 5 - REFLEKTION

En parameter är namnet som står i funktionens definition.
Ett argument är värdet som skickas in när funktionen anropas.
En variabel används för att lagra data.

Värdet på num1 är fortfarande 0 längst ned i programmet eftersom
funktionen använder sina egna parametrar. Parametern num1 inuti
funktionen är alltså inte samma sak som den globala variabeln num1.

Exempel: add(-5, num1)

Då får parametrarna värdena -5 och 0.
Kontrollerna i funktionen körs först.
Eftersom båda värdena är giltiga går programmet vidare till
if-satsen och returnerar summan -5.

Övriga testanrop returnerar antingen en summa eller meddelandet
"Felaktig input" beroende på om argumenten klarar kontrollerna.

Ett viktigt test är att prova null och NaN eftersom valideringen
är gjord för att stoppa just sådana ogiltiga värden.
*/


/*
UPPGIFT 6

En sträng är enkel att visa direkt för användaren men kan vara
svårare att arbeta vidare med i programmet.

En array passar bra när flera värden ska sparas tillsammans i en
bestämd ordning.

Jag valde att returnera ett objekt eftersom resultatet blir mer
tydligt när varje värde får ett eget namn.

Koden hade kunnat delas upp ännu mer, till exempel genom att låta
en funktion sköta valideringen och en annan göra beräkningarna.
Det hade gjort koden enklare att underhålla.
*/

const firstInput = prompt("Mata in första talet:");
const secondInput = prompt("Mata in andra talet:");

if (
    firstInput !== null &&
    secondInput !== null &&
    firstInput.trim() !== "" &&
    secondInput.trim() !== "" &&
    !isNaN(firstInput) &&
    !isNaN(secondInput)
) {
    const calculate = (a, b) => {
        return {
            difference: a - b,
            product: a * b,
            equal: a === b
        };
    };

    const result = calculate(
        Number(firstInput),
        Number(secondInput)
    );

    console.table(result);

} else {
    console.log("Ogiltig input");
}