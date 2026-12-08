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
let addressList = Object.keys(outPutPrint); 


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

            for (let x of outPutPrint[lastItem] || []){
                queue.push([...path,x])
            }
        }
    }

    return `Unable to calibrate a bus transport link from ${start} to ${goal}.`
}





let checkButton = document.getElementById('checkButton'); 
let fromSearch = document.getElementById('fromSearch'); 
let fromSearchSuggestions = document.getElementById('fromSearchSuggestions');
let toSearch = document.getElementById('toSearch'); 

let addButton = document.getElementById('addButton'); 
let fromEntry = document.getElementById('fromEntry'); 
let toEntry = document.getElementById('toEntry'); 

function addToNetworks(){
    if (fromEntry.value.trim() === '' || toEntry.value.trim() === ''){
        alert('Add in these fields please.'); 
       
    }

    
         networks.unshift(`${fromEntry.value.trim()}-${toEntry.value.trim()}`); 
         
           outPutPrint = sortRoads(networks);
    addressList = Object.keys(outPutPrint);
         
         fromEntry.value = '';
         toEntry.value = ''; 


}

function checker(){
     if (fromSearch.value.trim() === '' || toSearch.value.trim() === ''){
        alert('Add in these fields please.');  
        return;}

    try {
        alert(optimum(fromSearch.value,toSearch.value));
        
    }
    catch {alert("can't find the routes, wait for the regex")} 
}

function innerBrowser(){
    const value = fromSearch.value.toLowerCase(); 
    fromSearchSuggestions.innerHTML =''; 

    if (!value) {
        fromSearchSuggestions.classList.remove('show');
        return; 
    }

    const filtered = addressList.filter(item =>
        item.toLowerCase().includes(value)
    );

    filtered.forEach(item => {
        const li = document.createElement("li");
        li.textContent = item; 

        li.addEventListener('click', function (){
            fromSearch.value = item;
            fromSearchSuggestions.classList.remove('show')
        });
        fromSearchSuggestions.appendChild(li);
    });

    fromSearchSuggestions.classList.toggle('show', filtered.length > 0)

   

}

 document.addEventListener('click', function (event) {
        if(!event.target.closest(".autocomplete")){
            fromSearchSuggestions.classList.remove("show")
        }
    })

addButton.addEventListener('click', addToNetworks); 
checkButton.addEventListener('click', checker); 
fromSearch.addEventListener('input', innerBrowser); 



