const quantitytEl = document.getElementById("input-amount");
const btnEl = document.getElementById("convert");
const meterEl = document.getElementById("meter-sec");
const volumeEl = document.getElementById("volume-sec");
const massEl = document.getElementById("mass-sec");

const toFeet = 3.281;
const toGallon = 0.264
const toPound = 2.204
let quantity = 0;

const convertionRate = {
  meterToFoot: (quantity) => (quantity * toFeet).toFixed(3),
  feetToMeter: (quantity) => (quantity * (1 / toFeet)).toFixed(3),

  literToGallon: (quantity) => (quantity * toGallon).toFixed(3),
  gallonToMeter: (quantity) => (quantity * (1 / toGallon)).toFixed(3),

  kiloToPound: (quantity) => (quantity * toPound).toFixed(3),
  poundToKilo: (quantity) => (quantity * (1 / toPound)).toFixed(3),
};

btnEl.addEventListener("click", () => {
  if (quantitytEl.value) quantity = Number(quantitytEl.value);

  meterEl.textContent = `${quantity} meters = ${convertionRate.meterToFoot(
    quantity
  )} feet | ${quantity} feet = ${convertionRate.feetToMeter(quantity)} meters`;

  volumeEl.textContent = `${quantity} liters = ${convertionRate.literToGallon(
    quantity
  )} gallons | ${quantity} gallons = ${convertionRate.gallonToMeter(quantity)} liters`;

  massEl.textContent = `${quantity} kilos = ${convertionRate.kiloToPound(
    quantity
  )} pounds | ${quantity} pounds = ${convertionRate.poundToKilo(quantity)} kilos`;
});
