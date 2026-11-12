console.log("JavaScript är kopplat!");

console.log("Före blocket");

{
    var namn = "Moa";
    let ålder = 20;
    const skola = "Högskolan Dalarna";

    console.log("I blocket:");
    console.log(namn);
    // console.log(ålder);
    // console.log(skola);
    /* Kommentera bort raderna ovan eftersom de ger fel */
}

console.log("Efter blocket:");
console.log(namn);

/* var, let och const fungerar olika i olika block. 
Var är globalt och kan användas utanför blocket, 
medan let och const är block-scoped och kan inte användas utanför blocket. */ 

/* Om console,log() placeras utanför blocket kommer det att ge ett felmeddelande 
eftersom variablerna ålder och skola inte är tillgängliga utanför blocket. */

// const add = (num1, num2) => {
//   return num1 + num2;
// };

/* Om variablerna skapades med let istället för const hade man kunnat ändra värdet senare i koden. */
/* Samma funktion som en funktionsdeklaration:

function add(num1, num2) {
    return num1 + num2;
}
    */
// console.log(add(5, 3));

/* Att en funktion returerar ett värde innebär att den skickar tillbaka ett värde som kan användas i koden. 
I det här fallet skickar funktionen add tillbaka summan av de två argumenten som skickas in. */

const add = (num1, num2) => {

    console.log(num1 == 0);
    console.log(num2 === "0");
    console.log(num2 === 0);
    console.log(num1 == NaN);

    console.log(num1 ? "truthy" : "falsy");

    /* En tenary operator används för att skriva en if-sats på en rad 
    och är en kortare syntax för att skriva en if-sats.*/

    if (
        num1 !== null &&
        num2 !== null &&
        num1 !== undefined &&
        num2 !== undefined &&
        /* Skllinaden mellan == och === är att == jämför värden och konverterar dem till samma typ om de inte är det, 
        medan === jämför både värden och typer. */
        !isNaN(num1) &&
        !isNaN(num2)
    ) {
        return num1 + num2;
    } else {
        return "Felaktig input";
    }

    const num1 = 0;
let arg1;
let sum = false;

// Test 1
console.log(add(sum, 1));

// Test 2
sum = add("0", 3);
console.log(sum);

// Test 3
console.log(add(3, "num1"));

// Test 4
console.log(add(-5, num1));

// Test 5
console.log(add(arg1, 7));

// Test 6
console.log(add());

// Valfritt eget test
console.log(add(10, 20));

console.log(num1);
console.log(sum);
};

console.log(add(5, 3));
/* För att kontrollera att parametrarna inte är null används villkoren num1 !== null och num2 !== null. */

/* Skillnaden mellan parameter, variabel och argument är att en parameter är en plats i en funktion 
där ett värde kan skickas in. En variabel är en plats i minnet där ett värde kan lagras. 
Och ett argument är det värde som skickas in till en parameter när en funktion anropas. */

/* Det sista värdet som retureras är num1 + num2, 
vilket är summan av de två argumenten som skickas in till funktionen. */

/* If satsen kontrollerar att värderna som skickas in till funktionen inte är null, undefined eller NaN. */