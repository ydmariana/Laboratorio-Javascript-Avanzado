const refTime = Date.now();
const { Results } = require('./function.js');

function eventOne() {
  return new Promise((resolve, reject) => {
    try {
      setTimeout(() => {
        resolve({
          eventName: 'eventOne',
          eventType: 'aviso corto', 
          scheduledTime: refTime + 300,
          realTime: Date.now(),
        });
      }, 300);
    } catch (error) {
      reject(error);
    }
  });
}
function eventTwo() {
  return new Promise((resolve, reject) => {
    try {
      setTimeout(() => {
        resolve({
          eventName: 'eventTwo',
          eventType: 'aviso largo',
          scheduledTime: refTime + 700,
          realTime: Date.now(),
        });
      }, 700);
    } catch (error) {
      reject(error);
    }
  });
}
function eventThree() {
  return new Promise((resolve, reject) => {
    try {
      setTimeout(() => {
        resolve({
          eventName: 'eventThree',
          eventType: 'aviso corto',
          scheduledTime: refTime + 150,
          realTime: Date.now(),
        });
      }, 150);
    } catch (error) {
      reject(error);
    }
  });
}

function eventFour() {
  return new Promise((resolve, reject) => {
    try {
      setTimeout(() => {
        resolve({
          eventName: 'eventFour',
          eventType: 'aviso largo',
          scheduledTime: refTime + 900,
          realTime: Date.now(),
        });
      }, 900);
    } catch (error) {
      reject(error);
    }
  });
}

function eventFive() {
  return new Promise((resolve, reject) => {
    try {
      setTimeout(() => {
        resolve({
          eventName: 'eventFive',
          eventType: 'aviso corto',
          scheduledTime: refTime + 400,
          realTime: Date.now(),
        });
      }, 400);
    } catch (error) {
      reject(error);
    }
  });
}

function eventSix() {
  return new Promise((resolve, reject) => {
    try {
      setTimeout(() => {
        resolve({
          eventName: 'eventSix',
          eventType: 'aviso largo',
          scheduledTime: refTime + 1200,
          realTime: Date.now(),
        });
      }, 1200);
    } catch (error) {
      reject(error);
    }
  });
}

function eventSeven() {
  return new Promise((resolve, reject) => {
    try {
      setTimeout(() => {
        resolve({
          eventName: 'eventSeven',
          eventType: 'aviso corto',
          scheduledTime: refTime + 290,
          realTime: Date.now(),
        });
      }, 290);
    } catch (error) {
      reject(error);
    }
  });
}

function eventEight() {
  return new Promise((resolve, reject) => {
    try {
      setTimeout(() => {
        resolve({
          eventName: 'eventEight',
          eventType: 'aviso largo',
          scheduledTime: refTime + 600,
          realTime: Date.now(),
        });
      }, 600);
    } catch (error) {
      reject(error);
    }
  });
}

async function runEvents() {
  const register = [];

  try {
    register.push(await eventOne());
    register.push(await eventTwo());
    register.push(await eventThree());
    register.push(await eventFour());
    register.push(await eventFive());
    register.push(await eventSix());
    register.push(await eventSeven());
    register.push(await eventEight());

    Results(register);
  } catch (error) {
    console.error('Error al ejecutar los eventos:', error.message);
  }
}

runEvents();