//**********operational errors******************
const age = 5;
if (age >0 ){
    throw new Error("Invalid Age");
}
console.log("Age is valid");
// Programmer Error***************************************
// let x = 10;
// console.log(y); 
aysn error **************************
async function getData() {
    throw "Network Error";
}

async function main() {
    try {
        await getData();
    } catch (error) {
        console.log("Error:", error);
    }
}
main();