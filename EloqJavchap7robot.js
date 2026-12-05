const { moduleRunnerTransform } = require("vite");

const roads = [
"Alice's House-Bob's House", "Alice's House-Cabin",
"Alice's House-Post Office", "Bob's House-Town Hall",
"Daria's House-Ernie's House", "Daria's House-Town Hall",
"Ernie's House-Grete's House","Grete's House-Farm",
"Grete's House-Shop", "Marketplace-Farm",
"Marketplace-Post Office", "Marketplace-Shop",
"Marketplace-Town Hall", "Shop-Town Hall"
];


function sortGraph(networks){
    let output = Object.create(null); 
    for (let x of networks){
        [from,to] = x.split('-');
        if (from in  output){
            output[from].push(to)
        }
        else {
            output[from]=[to]
        }
    }
    for (let x of networks){
        [from,to] = x.split('-');
        if (to in  output){
            output[to].push(from)
        }
        else {
            output[to]=[from]
        }
    }

    return output; 

}

let roadGraph = sortGraph(roads); 

// console.log(roadGraph); 

class VillageState{
    constructor(place, parcels){
        this.place = place;
        this.parcels = parcels;
    }

    move(destination){
        if (!roadGraph[this.place].includes(destination)){return this}
        else {
            let parcels = this.parcels.map(p=> { 
                if (p.place != this.place){return p;}
                else {return {place: destination, address: p.address}}
                
            }).filter(p => p.place != p.address);


            return new VillageState(destination, parcels); 
        }
    }
}

function generate(DeliveryArea, numberOfParcels ){
    let collector = [...Object.keys(DeliveryArea)].filter(x=> x !== 'Post Office'); 
    let density = []; 
    for (let x =0; x<numberOfParcels; x++){
        let one = collector[Math.floor(Math.random()*collector.length)];
        let two = collector[Math.floor(Math.random()*collector.length)];

        while (one == two){
            two = collector[Math.floor(Math.random()*collector.length)];
        }

        density.push({place: one , address: two}); 

     }
    
    return new VillageState('Post Office', density); 
}

let dynamicState = generate(roadGraph, 7); 

let testState = new VillageState(
    "Post Office", [
    { place: 'Marketplace', address: "Daria's House" },
    { place: "Ernie's House", address: 'Farm' },
    { place: 'Marketplace', address: "Alice's House" },
    { place: "Ernie's House", address: "Grete's House" },
    { place: "Alice's House", address: 'Shop' },
    { place: 'Town Hall', address: 'Cabin' },
    { place: "Ernie's House", address: 'Cabin' }
  ]
); 

// console.log(testState); 
// console.log(dynamicState); 

function breadthFirst(start, end){
     if (end == null || end == undefined){
            return start
        }

    let graph = [[start]];
    let visited = new Set();

    while (graph.length > 0){
       
        let tracer = graph.shift(); 
        let currentNode = tracer[tracer.length-1]; 

        if (currentNode ==  end) {
            return tracer;
            
        }
       
        
        for (let x of roadGraph[currentNode]){
             if (!visited.has(x)){
            visited.add(x); 
            graph.push([...tracer,x]); 
        }

            //console.log(graph); 
            
           
        }; 
        
    } 

    return null; 

}

const villageLine = [
"Alice's House", "Cabin", "Alice's House", "Bob's House",
"Town Hall", "Daria's House", "Ernie's House",
"Grete's House", "Shop", "Grete's House", "Farm",
"Marketplace", "Post Office"
];

function OneLineRobot(ObjectToWorkOn, memory){
    if (memory.length == 0) {
        memory = villageLine; 
    }

    return {direction : memory[0], memory: memory.slice(1)}; 

}

function BookRobot(ObjectToWorkOn, memory){
    //trying the book one. 
}



function VipRobot(ObjectToWorkOn){

    let targetDestination= {name:'', degree:-Infinity};
    let logicalTracer = {}; 

    if (ObjectToWorkOn.parcels.length == 0){
        //If all parcels are delivered. We should return to the post office. 
        targetDestination.name = 'Post Office'; 
        }

    else { 
        ObjectToWorkOn.parcels.forEach(x => {
            if (x.place !== ObjectToWorkOn.place){
                logicalTracer[x.place]? logicalTracer[x.place]++ : logicalTracer[x.place]=1;
            
            
            }
        }); 

            //now all objects to pick up and all objects to deliver are stored in logicalTracer, we can easily see where more business is and move towards there. 

            for (let key in logicalTracer){
                //console.log(key, logicalTracer[key]); 
                if (logicalTracer[key]>targetDestination.degree){
                    targetDestination.degree = logicalTracer[key]; 
                    targetDestination.name = key; 
                }
            } 
        }

        let road = breadthFirst(ObjectToWorkOn.place, targetDestination.name);
        //console.log(logicalTracer); 
        //console.log(targetDestination.name); 

        if (road){
            return road
        }
        else {

            ObjectToWorkOn.parcels.forEach( x => {
                logicalTracer[x.address]? logicalTracer[x.address]++: logicalTracer[x.address]=1
            }); 

             for (let key in logicalTracer){
                //console.log(key, logicalTracer[key]); 
                if (logicalTracer[key]>targetDestination.degree){
                    targetDestination.degree = logicalTracer[key]; 
                    targetDestination.name = key; 
                }
            } 

            let road = breadthFirst(ObjectToWorkOn.place, targetDestination.name);

            return road; 

        }


    

}

// function myRobot(ObjectToWorkOn){
//     //think of better robot! how would it behave? 

// }


function runRobot(state, robot, memory){
    let count = 0 ; 
    while(state.parcels.length >0){
        let direction = robot(state);

        for (let x of direction.slice(1)){
        state = state.move(x);
        //console.log(`Moved to ${x}, remaining ${state.parcels.length}`); 
        count++; 
    } 
}

   // return `We are now located at ${state.place} with ${state.parcels.length} parcel. It took ${count} turns!`
return count; 
    // for (let turn =0; ;turn++){
    //     if (state.parcels.length == 0){
    //         console.log(`Done in ${turn} turns`);
    //         break; 
    //     }

    //     else {

    //         let direction = robot(state);
    //         for (let x of direction.slice(1)){
    //         state = state.move(x);
    //         console.log(`Moved to ${x}, still have ${state.parcels.length}`); 
    //         turn++; 
            
    //     }

    //     }
    // }

//    return `We are now located at ${state.place} with ${state.parcels.length} parcel.`; 
}


//console.log(testState); 

//console.log(runRobot(testState, VipRobot)); 

let mynewdis = new VillageState("Ernie's House", [
    { place: "Ernie's House", address: "Daria's House" },
    { place: "Ernie's House", address: 'Farm' },
    { place: "Ernie's House", address: "Alice's House" },
    { place: "Ernie's House", address: "Grete's House" },
    { place: "Alice's House", address: 'Shop' },
    { place: 'Town Hall', address: 'Cabin' },
    { place: "Ernie's House", address: 'Cabin' }
  ]); 

  //let the100tasks = generate(roadGraph, 100);
  let the5tasks = generate(roadGraph,5); 

  //console.log(runRobot(the5tasks, VipRobot)); 

//console.log(the100tasks); 
//console.log(mynewdis); 

//console.log(myRobot(mynewdis)); 
let the100tasks = generate(roadGraph, 100);

//console.log(runRobot(the100tasks, VipRobot)); 
//console.log(runRobot(the100tasks, OneLineRobot)); 

function compareRobots(robot1, memory1, robot2, memory2){
    let total1=0;
    let total2=0;
   
    for (let x=0; x<100; x++){
        let task = generate(roadGraph,7);
        total1 += runRobot(task, robot1);
        total2 += runRobot(task, robot2); 

      

    }

    console.log('first gave:' , total1/100);
    console.log('Second gave:', total2/100); 

}

//console.log(compareRobots(BookRobot, [], OneLineRobot, [])); 

console.log(OneLineRobot(the100tasks,[])); 

