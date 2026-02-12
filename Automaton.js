const roads = [
"Alice's House-Bob's House", "Alice's House-Cabin",
"Alice's House-Post Office", "Bob's House-Town Hall",
"Daria's House-Ernie's House", "Daria's House-Town Hall",
"Ernie's House-Grete's House", "Grete's House-Farm",
"Grete's House-Shop", "Marketplace-Farm",
"Marketplace-Post Office", "Marketplace-Shop",
"Marketplace-Town Hall", "Shop-Town Hall"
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

let outPutPrint = sortRoads(roads); 

function randomLoads(object){
    let myArray = [];
    Object.keys(object).forEach(x=> myArray.push(x));

    if (myArray.length < 2){
        return 'There are no registered places to transfer mail';
    }
    
    let origin = Math.floor(Math.random()*(myArray.length)); 
    let destination = Math.floor(Math.random()*(myArray.length));

    while (origin === destination){
        destination = Math.floor(Math.random()*(myArray.length));
    }


    return {to: myArray[destination], from: myArray[origin], nowAt: myArray[origin]}; 

}


class VillageClass{
    constructor(currentLocation, load=[]){
        this.collected = []; 
        this.currentLocation = currentLocation;
        this.load = load.map(p => ({to: p.to, from: p.from, nowAt: this.currentLocation})); 
    }

    // define the optimum function here. 

    move(destination){
        if (destination in outPutPrint[this.currentLocation]){
            return 'fast connection'
        }
        else {
           this.optimum(this.currentLocation,destination)
        }
       return `No road access towards ${destination}`
    }

    bookPickUp(numbers){
        for (let x=0; x<=numbers; x++){
            this.load.push(randomLoads(outPutPrint)); 
        }
        
    }

      
}

let minutia = new VillageClass("Alice's House", []); 

minutia.bookPickUp(6);  




function pickUp(robot,location){
    let count = 0; 

    robot.load = robot.load.filter(p => {
        if (p.from === location){
            count++; 
            robot.collected.push(p);
            return false; 
        }
        return true; 
    })

    console.log(`We Collected ${count} mail${count>0?'s':''} at ${location}`)

};


//pickUp(minutia); 


function dropOff(robot, location){
    let count = 0; 
    robot.collected = robot.collected.filter(p => {
        if (p.to === location){
            count ++; 
            return false;

        }
        return true; 
    }

    )
    console.log(`We dropped ${count} mail${count>0?'s':''} at ${location}`)
};


function findNewDestination(robot){

     
    if (robot.collected.length == 0)
        {
            if (robot.load.length == 0)
            {return  'Complete'}
        
                return robot.load[0].from
            }
    else {
        return robot.collected[0].to; 
    }

    }; 
    

function operateRobot(robot){
    let tasks = 0; 
    let nextStop = findNewDestination(robot)

    if (nextStop == 'Complete'){
        return `All tasks complete, robot now parked at ${robot.currentLocation}`;
    }

    else {
        robot.move(nextStop); 
    }
    
};

//console.log(outPutPrint);


//console.log(traceRoute(minutia)); 


//optimise the pick-up route; 

let textual = {
  "Alice's House": [ "Bob's House", 'Cabin', 'Post Office' ],
  "Bob's House": [ 'Town Hall', "Alice's House" ],
  "Daria's House": [ "Ernie's House", 'Town Hall' ],
  "Ernie's House": [ "Grete's House", "Daria's House" ],
  "Grete's House": [ 'Farm', 'Shop', "Ernie's House" ],
  Marketplace: [ 'Farm', 'Post Office', 'Shop', 'Town Hall' ],
  Shop: [ 'Town Hall', "Grete's House", 'Marketplace' ],
  Cabin: [ "Alice's House" ],
  'Post Office': [ "Alice's House", 'Marketplace' ],
  'Town Hall': [ "Bob's House", "Daria's House", 'Marketplace', 'Shop' ],
  Farm: [ "Grete's House", 'Marketplace' ]
}

// How do you move from Daria's house to the cabin?

function optimum(start, goal){
    let queue = [[start]];
    let visited = new Set();

    while (queue.length > 0){
        let path = queue.shift();
        let place = path[path.length-1];
        if (place === goal){
            return path;
        }
        if (!visited.has(place)){
            visited.add(place);

            for (let neighbor of textual[place]){
                queue.push([...path, neighbor])
            }
        }
    }
    return 'No access'
}

//console.log(optimum("Daria's House", "Cabin")); 
console.log(optimum("Farm", 'Marketplace')); 


