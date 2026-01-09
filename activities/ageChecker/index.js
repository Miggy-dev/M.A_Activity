export function age(minor){
  return minor <= 17;
}

export function adult(value){
  return value >= 30;
}

export function senior(value){
  return value >= 60;
}
