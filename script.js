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
        typeof num1 === "number" &&
        typeof num2 === "number" &&
        !isNaN(num1) &&
        !isNaN(num2)
    ) {
        return num1 + num2;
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

En parameter är variabeln som anges i funktionens definition.
Ett argument är värdet som skickas in när funktionen anropas.
En variabel används för att lagra data som kan användas senare.

Exempel: add(-5, num1)

Argumenten är -5 och 0. Dessa tilldelas parametrarna num1 och num2
i funktionen.

Följande utskrifter sker:

num1 == 0
-5 == 0 ger false.

num2 === "0"
0 === "0" ger false eftersom värdet har olika datatyp.

num2 === 0
0 === 0 ger true eftersom både värde och datatyp är samma.

num1 == NaN
-5 == NaN ger false. Jämförelser mot NaN blir alltid false.

num1 ? "truthy" : "falsy"
Eftersom -5 är ett truthy-värde skrivs "truthy" ut.

Därefter kontrollerar if-satsen att båda argumenten är av typen
number och att de inte är NaN. Villkoret blir sant och funktionen
returnerar summan -5 + 0, alltså -5.

Resultat för övriga testanrop:

Test 1: add(sum, 1)
sum innehåller false och är inte ett tal.
Returvärde: "Felaktig input".

Test 2: add("0", 3)
"0" är en sträng och inte ett tal.
Returvärde: "Felaktig input".

Test 3: add(3, "num1")
Det andra argumentet är en sträng.
Returvärde: "Felaktig input".

Test 4: add(-5, num1)
Båda argumenten är giltiga tal.
Returvärde: -5.

Test 5: add(arg1, 7)
arg1 är undefined.
Returvärde: "Felaktig input".

Test 6: add()
Inga argument skickas in, båda blir undefined.
Returvärde: "Felaktig input".

Extra test: add(null, 5)
null är inte ett tal.
Returvärde: "Felaktig input".

Extra test: add(5, null)
null är inte ett tal.
Returvärde: "Felaktig input".

Extra test: add(NaN, 5)
NaN godkänns inte av kontrollen.
Returvärde: "Felaktig input".

Extra test: add(5, NaN)
NaN godkänns inte av kontrollen.
Returvärde: "Felaktig input".

Den globala variabeln num1 påverkas inte av funktionen eftersom
funktionens parametrar är lokala variabler. Därför är värdet på
num1 fortfarande 0 efter att alla tester har körts.
*/
