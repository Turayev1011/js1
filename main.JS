let sozla = ['non', 'asal', 'banan', 'olma', 'aziza', 'Gul', 'mashina']


let nbilan =[]

let nsiz = []

for (let i = 0; i < sozla.length; i++) {
  if (sozla[i].includes("n")) {
    nbilan.push(sozla[i]);
  } else {
    nsiz.push(sozla[i]);
  }
}


console.log("n bilan sozlar: ", nbilan );
console.log("n bolmagan sozlar: ", nsiz);