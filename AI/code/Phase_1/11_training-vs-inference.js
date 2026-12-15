// Training data
const dataset = [
  { size: 1000, price: 20 },
  { size: 1500, price: 30 },
  { size: 2000, price: 40 },
  { size: 2500, price: 50 },
  { size: 3000, price: 60 }
];

let avgPricePersqft = 0;
function training(){
    let totPrice = 0;
    let totSize = 0;
    dataset.forEach((data)=>{
        totSize+=data.size;
        totPrice+=data.price;
    })
    avgPricePersqft =totPrice/totSize;
}
function inference(size){
 return size*avgPricePersqft
}
training();
console.log(inference(3500));