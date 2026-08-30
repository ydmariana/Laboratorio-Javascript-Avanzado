const refTime = Date.now();
const { Results } = require('./function.js');

function eventOne() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                eventName: 'eventOne',
                eventType: 'aviso corto',
                scheduledTime: refTime + 300,
                realTime: Date.now(),
            });
        }, 300);
    });
}


function eventTwo() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                eventName: 'eventTwo',
                eventType: 'aviso largo',
                scheduledTime: refTime + 700,
                realTime: Date.now(),
            });
        }, 700);
    });
}


function eventThree() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                eventName: 'eventThree',
                eventType: 'aviso corto',
                scheduledTime: refTime + 150,
                realTime: Date.now(),
            });
        }, 150);
    });
}

function eventFour() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                eventName: 'eventFour',
                eventType: 'aviso largo',
                scheduledTime : refTime + 900,
                realTime: Date.now(),
            });
        }, 900);
    });
}


function eventFive() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                eventName: 'eventFive',
                eventType: 'aviso corto',
                scheduledTime : refTime + 400,
                realTime: Date.now(),
            });
        }, 400);
    });
}

function eventSix() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                eventName: 'eventSix',
                eventType: 'aviso largo',
                scheduledTime : refTime + 1200,
                realTime: Date.now(),
            });
        }, 1200);
    });
}

function eventSeven() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                eventName: 'eventSeven',
                eventType: 'aviso corto',
                scheduledTime : refTime + 290,
                realTime: Date.now(),
            });
        }, 290);
    });
}

function eventEight() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({
                eventName: 'eventEight',
                eventType: 'aviso largo',
                scheduledTime : refTime + 600,
                realTime: Date.now(),
            });
        }, 600);
    });
}

const register = [];

eventOne()
    .then((e1)=>{
    register.push(e1);
    return eventTwo();
    })

    .then((e2)=>{
    register.push(e2);
    return eventThree();
    })

    .then((e3)=>{
    register.push(e3);
    return eventFour();
    })

    .then((e4)=>{
    register.push(e4);
    return eventFive();
    })

    .then((e5)=>{
    register.push(e5);
    return eventSix();
    })

    .then((e6)=>{
    register.push(e6);
    return eventSeven();
    })

    .then((e7)=>{
    register.push(e7);
    return eventEight();
    })


    .then((e8) => {
    register.push(e8);
    
    Results(register);
})
.catch((error) => {
        console.error("Ocurrió un error:", error);
});