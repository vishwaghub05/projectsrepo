function task1(callback){
    setTimeout(()=>{
        console.log("Task1 completed");
        callback();
    },3000);
}
function task2(callback){
    setTimeout(()=>{
        console.log("Task2 completed");
        callback();
    },1000);
}
function task3(callback){
    setTimeout(()=>{
        console.log("Task3 completed");
        callback();
    },2000);
}
function task4(callback){
    setTimeout(()=>{
        console.log("Task4 completed");
        callback();
    },1000);
}
function task5(callback){
    setTimeout(()=>{
        console.log("Task5 completed");
        callback();
    },2000);
}
function task6(callback){
    setTimeout(()=>{
        console.log("Task6 completed");
        callback();
    },1000);
}

task1(()=>{
    task2(()=>{
        task3(()=>{
            task4(() =>{
                task5(()=>{
                    task6(()=>{
                        console.log("Tasks completed");
                    })
                })
            })
        })
    })
})