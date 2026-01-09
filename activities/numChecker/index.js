export function negative(value){
  return value < 0;
}

export function positive(value){
  return value > 0;
}

export function zero(value){
  return value === 0;
}

export function even(value){
  return value % 2 === 0;
}

export function odd(value){
  return value % 2 !== 0;
}
