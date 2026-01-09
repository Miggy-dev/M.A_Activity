export function negative(nega){
    if (nega <= -1){
        return true;
    }else{
        return false;
    }
   
}
export function positive(posi){
    if (posi >= 1){
        return true;
    }else{
        return false;
    }
}
export function zero(zero){
    if (zero == 0){
        return true;
    }else{
        return false;
    }   
}
export function even(even){
    if (even % 2 == 0){
        return true;
    }else{
        return false;
    }
}
export function odd(odd){
    if (odd % 2 != 0){
        return true;
    }else{
        return false;
    }
}