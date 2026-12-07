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



//add a way to access data using optimum. 

let checkButton = document.getElementById('checkButton'); 
let fromSearch = document.getElementById('fromSearch'); 
let toSearch = document.getElementById('toSearch'); 

let addButton = document.getElementById('addButton'); 
let fromEntry = document.getElementById('fromEntry'); 
let toEntry = document.getElementById('toEntry'); 

function addToNetworks(){
    if (fromEntry.value.trim() === '' || toEntry.value.trim() === ''){
        alert('Add in these fields please.'); 
       
    }

    else {
         networks.unshift(`${fromEntry.value.}-${toEntry.value}`); 
         fromEntry.value = '';
         toEntry.value = ''; 

         
         //bring in a regex that suggests amd checks if it is really a new route. 
    }  

}

function checker(){
     if (fromSearch.value.trim() === '' || toSearch.value.trim() === ''){
        alert('Add in these fields please.');  
        fromSearch.value = '';
        toSearch.value = '';  
    }

    try {
        alert(optimum(fromSearch.value,toSearch.value));
    }
    catch {alert("can't find the routes, wait for the regex")} 
}

addButton.addEventListener('click', addToNetworks); 
checkButton.addEventListener('click', checker)

