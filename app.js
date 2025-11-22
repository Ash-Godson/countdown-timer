const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];
const weekdays = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];

function format(value){
  return value < 10 ? `0${value}` : value;
}

const giveaway = document.querySelector('.giveaway');
const deadline = document.querySelector('.deadline');
const items = document.querySelectorAll('.deadline-format h4');

let tempDate = new Date();
let tempYear = tempDate.getFullYear();
let tempMonth = tempDate.getMonth();
let tempDay = tempDate.getDate();

const futureDate = new Date(tempYear, tempMonth, tempDay + 10, 20, 0, 0);

const year = futureDate.getFullYear();
const month = months[futureDate.getMonth()];
const date = futureDate.getDate();
const weekday = weekdays[futureDate.getDay()];
const hours = format(futureDate.getHours());
const mins = format(futureDate.getMinutes());

giveaway.textContent = `Giveaway ends on ${weekday}, ${date} ${month} ${year} ${hours}:${mins}am`;

// future Time in ms (milliseconds)

const futureTime = futureDate.getTime();

function getRemainingTime(){

  const currentTime = new Date().getTime();
  const t = futureTime - currentTime;

  // values in ms

  const oneDay = 24*60*60*1000;
  const oneHour = 60*60*1000;
  const oneMinute = 60*1000;
  const oneSecond = 1000;

  // calculate values

  let days = Math.floor(t/oneDay);
  let hours = Math.floor((t%oneDay)/oneHour);
  let minutes = Math.floor((t%oneHour)/oneMinute);
  let seconds = Math.floor((t%oneMinute)/oneSecond);

  // set values array

  const values = [days, hours, minutes, seconds];

  items.forEach(function(item, index){
    item.innerHTML = format(values[index]);
  });

  if(t < 0){
    clearInterval(countdown);
    deadline.innerHTML = `<h4 class = "expired">sorry, this giveaway has expired</h4>`;
  }

}

// countdown

let countdown = setInterval(getRemainingTime, 1000);

getRemainingTime();

