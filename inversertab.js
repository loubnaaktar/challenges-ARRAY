const prompt = require("prompt-sync")();
let Tableau = [4] ;

  for(let i = 0 ;i <= 4;i++){
    Tableau[i] = prompt("entez un nombre " , i);
 }

 for(let i = 4 ;i >= 0;i--){
    console.log("le nombre ", i , " est : " , Tableau[i]);
 }
