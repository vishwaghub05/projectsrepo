function walkDonald(){
    return new Promise((resolve,reject) =>{
        setTimeout(()=>{
            const walkedDonald = true;
            if(walkedDonald){
            resolve("I walked the cat");
            }
            else{
                reject("you didn't walked donald");
            }
        },2000);
    });
}

function cleanRoom(){
    return new Promise((resolve,reject) =>{
        setTimeout(()=>{
            const cleanedRoom = false;
            if(cleanedRoom){
            resolve("I swept the room");
            }
            else{
                reject("you didn't cleaned ther room");
            }
        },2000);
    });
}

function takeoutTrash(){
    return new Promise((resolve,reject) =>{
        setTimeout(()=>{
            const takedoutTrash = true;
            if(takedoutTrash){

            
            resolve("I taked out the trash");
            }
            else{
                reject("you didn't took the trash");
            }
        },3000);
    });
}

/*walkDonald().then(value => {console.log(value); return cleanRoom()})
            .then(value => {console.log(value); return takeoutTrash()})
            .then(value => {console.log(value); console.log("task completed");})
            .catch(error => {console.error(error);});
*/

async function doChores(){
    try{
    const walkDonaldResult = await walkDonald();
    console.log(walkDonaldResult);
    const cleanRoomResult = await cleanRoom();
    console.log(cleanRoomResult);
    const takeoutTrashResult = await takeoutTrash();
    console.log(takeoutTrashResult);
    console.log("Tasks Completed");
    }
    catch(error){
        console.error(error);
    }
}
doChores();