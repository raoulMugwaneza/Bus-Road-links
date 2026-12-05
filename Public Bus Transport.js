const networks = [
"Rubangura-Nyabugogo", "Rubangura-Remera",
"Rubangura-Kimisagara", "Kimisagara-Kuri40",
"Kuri40-Kuryanyuma", "Kuryanyuma-Kimisagara",
"Kimisagara-Nyabugogo", "Remera-Kimironko",
"Kimironko-Zindiro", "Remera-Kanombe","Nyabugogo-Remera",
"Remera-Kabeza", "Remera-Kabuga",
"KicukiroNyanza-Rubangura", "Kimironko-Nyarutarama", "Nyabugogo-Gikondo", "Remera-Gikondo", "KicukiroNyanza-Remera"
];



function sortRoads(input){
    let output = Object.create(null);

    for(let x of input){
        [from,to]=x.split('-');
        if (output[from]){
            output[from].push(to); 
        }
        else {
            output[from]=[to];
        }
    }


    for(let x of input){
        [from,to]=x.split('-');
        if (output[to]){
            output[to].push(from)
        }
        else {
            output[to]=[from];
        }
    }
    return output; 
}

let outPutPrint = sortRoads(networks); 
//console.log(outPutPrint); 

function optimum(start, goal){
    let queue = [[start]];
    let linked = new Set(); 

    while (queue.length > 0){
        let path = queue.shift();
        let lastItem = path[path.length-1];

        if (lastItem === goal){
            return path;
        }

        if (!linked.has(lastItem)){
            linked.add(lastItem); 

            for (let x of outPutPrint[lastItem]){
                queue.push([...path,x])
            }
        }
    }

    return `Unable to calibrate a bus transport link from ${start} to ${goal}.`
}
console.log(optimum("Gikondo", "Kimisagara"));

//add a way to include data to networks
//add a way to access data using optimum. 




