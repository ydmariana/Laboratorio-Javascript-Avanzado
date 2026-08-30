const refTime = Date.now();

let Results;
try {
    ({ Results } = require('./function.js'));
    if (typeof Results !== 'function') {
        throw new Error('Results no es una función válida exportada por function.js');
    }
} catch (err) {
    console.error('Error al cargar function.js:', err.message);
    process.exit(1);
}

process.on('uncaughtException', (err) => {
    console.error('Error no capturado en la ejecución de eventos:', err.message);
});
process.on('unhandledRejection', (err) => {
    console.error('Promesa rechazada sin manejar:', err);
});

function safeCallback(nameEvento, fn) {
    return (...args) => {
        try {
            fn(...args);
        } catch (err) {
            console.error(`Error dentro del callback de ${nameEvento}:`, err.message);
        }
    };
}

function Firstevent(callback) {
    const scheduleTime = refTime + 300;

    setTimeout(() => {
        try {
            callback({
                eventName: 'eventOne',
                eventType: 'aviso corto',
                scheduledTime: scheduleTime,
                realTime: Date.now()
            });
        } catch (err) {
            console.error('Error en Firstevent:', err.message);
        }
    }, Math.max(0, scheduleTime - Date.now()));
}

function Secondevent(callback) {
    const scheduleTime = refTime + 700;

    setTimeout(() => {
        try {
            callback({
                eventName: 'eventTwo',
                eventType: 'aviso largo',
                scheduledTime: scheduleTime,
                realTime: Date.now()
            });
        } catch (err) {
            console.error('Error en Secondevent:', err.message);
        }
    }, Math.max(0, scheduleTime - Date.now()));
}

function Thirdevent(callback) {
    const scheduleTime = refTime + 150;

    setTimeout(() => {
        try {
            callback({
                eventName: 'eventThree',
                eventType: 'aviso corto',
                scheduledTime: scheduleTime,
                realTime: Date.now()
            });
        } catch (err) {
            console.error('Error en Thirdevent:', err.message);
        }
    }, Math.max(0, scheduleTime - Date.now()));
}

function Fourevent(callback) {
    const scheduleTime = refTime + 900;

    setTimeout(() => {
        try {
            callback({
                eventName: 'eventFour',
                eventType: 'aviso largo',
                scheduledTime: scheduleTime,
                realTime: Date.now()
            });
        } catch (err) {
            console.error('Error en Fourevent:', err.message);
        }
    }, Math.max(0, scheduleTime - Date.now()));
}

function Fiveevent(callback) {
    const scheduleTime = refTime + 400;

    setTimeout(() => {
        try {
            callback({
                eventName: 'eventFive',
                eventType: 'aviso corto',
                scheduledTime: scheduleTime,
                realTime: Date.now()
            });
        } catch (err) {
            console.error('Error en Fiveevent:', err.message);
        }
    }, Math.max(0, scheduleTime - Date.now()));
}

function Sixevent(callback) {
    const scheduleTime = refTime + 1200;

    setTimeout(() => {
        try {
            callback({
                eventName: 'eventSix',
                eventType: 'aviso largo',
                scheduledTime: scheduleTime,
                realTime: Date.now()
            });
        } catch (err) {
            console.error('Error en Sixevent:', err.message);
        }
    }, Math.max(0, scheduleTime - Date.now()));
}

function Sevenevent(callback) {
    const scheduleTime = refTime + 290;

    setTimeout(() => {
        try {
            callback({
                eventName: 'eventSeven',
                eventType: 'aviso corto',
                scheduledTime: scheduleTime,
                realTime: Date.now()
            });
        } catch (err) {
            console.error('Error en Sevenevent:', err.message);
        }
    }, Math.max(0, scheduleTime - Date.now()));
}

function Eightevent(callback) {
    const scheduleTime = refTime + 600;

    setTimeout(() => {
        try {
            callback({
                eventName: 'eventEight',
                eventType: 'aviso largo',
                scheduledTime: scheduleTime,
                realTime: Date.now()
            });
        } catch (err) {
            console.error('Error en Eightevent:', err.message);
        }
    }, Math.max(0, scheduleTime - Date.now()));
}

const register = [];

Firstevent(safeCallback('eventOne', (e1) => {
    register.push(e1);

    Secondevent(safeCallback('eventTwo', (e2) => {
        register.push(e2);

        Thirdevent(safeCallback('eventThree', (e3) => {
            register.push(e3);

            Fourevent(safeCallback('eventFour', (e4) => {
                register.push(e4);

                Fiveevent(safeCallback('eventFive', (e5) => {
                    register.push(e5);

                    Sixevent(safeCallback('eventSix', (e6) => {
                        register.push(e6);

                        Sevenevent(safeCallback('eventSeven', (e7) => {
                            register.push(e7);

                            Eightevent(safeCallback('eventEight', (e8) => {
                                register.push(e8);

                                try {
                                    Results(register);
                                } catch (err) {
                                    console.error('Error al ejecutar Results:', err.message);
                                }
                            }));
                        }));
                    }));
                }));
            }));
        }));
    }));
}));