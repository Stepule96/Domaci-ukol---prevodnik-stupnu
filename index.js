const stupenFahrenheita = Number(prompt("Zadej teplotu ve stupních Fahrenheita"));
const stupenCelsia = Math.round((((stupenFahrenheita - 32) * (5/9))*10))/10;

document.body.innerHTML += "<p>Teplota ve stupních Celsia: " + stupenCelsia + "°C<p/>";5
