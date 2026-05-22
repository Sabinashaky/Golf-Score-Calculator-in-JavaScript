const names = ["Hole-in-one!", "Eagle", "Birdie", "Par", "Bogey", "Double Bogey", "Go Home!"];
function golfScore(par, strokes){
 if (strokes == 1){
  return "Hole-in-one!";
 }else if(strokes <= par - 2) {
  return "Eagle";
 }else if(strokes == par - 1){
  return "Birdie";
 }else if(strokes == par){
  return "Par";
 }else if (strokes == par + 1){
  return "Bogey";
 }else if(strokes == par + 2){
  return "Double Bogey";
 }else if(strokes >= par - 3){
  return "Go Home!";
 }
}
//This JavaScript program calculates a golf score based on the course par and number of strokes. It uses conditional statements to return scores such as Hole-in-one, Eagle, Birdie, Par, Bogey, Double Bogey, or Go Home based on golf rules.