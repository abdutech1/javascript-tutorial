// falsy => false, 0, null,undefined,''

// &&
// ||
// !
// ??

// const age = 21;
// const hasTicket = true;

// if(age > 20 || hasTicket){
//   console.log('You can Enter')
// }else{
//   console.log('Sorry, Go back!')
// }

// const count = 'hello';

// const initial = count ?? 1;

// console.log(initial)


// Ternary Operator (? :)

// const age = 17;

// if(age >= 20){
//   console.log('Adult')
// } else if(age >= 18){
//   console.log('You are almost there')
// }
// else{
//   console.log('Minor')
// }


// age >= 20 ? console.log('Adult') : console.log('Minor');


// switch statement;

const day = 'hello';
let dayName;

switch(day){
  case 1:
    dayName = 'Sunday';
    break;
  case 2:
    dayName = 'Monday';
    break;
  case 3:
    dayName = 'Tuesday';
    break;
  case 4:
    dayName = 'Wednesday';
    break;
  case 5:
    dayName = 'Thursday';
    break;
  case 6:
    dayName = 'Friday';
    break;
  case 7:
    dayName = 'Saturday';
    break;
  default:
    console.log('Invalid')
}

if(dayName){
console.log(dayName)
}