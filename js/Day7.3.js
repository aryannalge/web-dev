function orderpizza() {
    console.log("Pizza ordered");
}
function deliverpizza() {
    console.log("Pizza delivered");
}
function newpreparepizza( callbackFunction ) {
    setTimeout (() => {
        console.log("Pizza prepared");
        callbackFunction()
    }, 2000);
}
orderpizza();
newpreparepizza( deliverpizza );
