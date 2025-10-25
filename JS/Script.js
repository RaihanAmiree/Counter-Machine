let counter = document.getElementById("counter")
let count = 0
let wait;

let timer = function(){
    wait = setInterval(() => {
    count ++
    counter.innerHTML = count
}, 10);

    stopIt = setTimeout(() => {
        clearInterval(wait);
    }, 15000);
}

function stopCounting() {
    clearInterval(wait);
    
}
let restart = function(){
    clearInterval(wait)
    count = 0
    counter.innerHTML = count
}


