    function calculateResults(register) {
    let totalLatency = register.reduce((total, event) => {
        return total + (event.realTime - event.scheduledTime);
    }, 0);

    let averageLatency = register.length
        ? totalLatency / register.length
        : 0;

    const threshold = 100;

    let filteredEvents = register
        .filter(event => {
            return (event.realTime - event.scheduledTime) > threshold;
        })
        .map(event => event.eventName);

    let maxScheduledSoFar = -Infinity;
    let outOfOrderEvent = register.find(event => {
        if (event.scheduledTime < maxScheduledSoFar) {
            return true;
        }

        maxScheduledSoFar = Math.max(
            maxScheduledSoFar,
            event.scheduledTime
        );

        return false;
    });

    return {
        averageLatency,
        filteredEvents,
        outOfOrderEvent
    };
}

function printResults(register, results) {
    console.log("\nBitacora final");
    console.log(register);

    console.log(
        `\nLatencia promedio: ${results.averageLatency} ms`
    );

    console.log("\nEventos con desvio mayor a 100 ms");
    console.log(results.filteredEvents);

    console.log("\nPrimer evento que llego fuera de orden");
    console.log(results.outOfOrderEvent);
}

function showResults(register) {
    try {
        const results = calculateResults(register);
        printResults(register, results);

        return results;
    } catch (error) {
        console.error("Error al procesar los resultados:", error.message);
        return null;
    }
}

const refTime = Date.now();
const delay = 300;

let sharedToken = null;

function fetchTokenCallback(callback) {
    const scheduleTime = refTime + delay;

    setTimeout(() => {
        sharedToken = {
            id: "abc123",
            scope: "user-library-read"
        };

        callback({
            eventName: "fetchTokenCallback",
            eventType: "aviso corto",
            scheduledTime: scheduleTime,
            realTime: Date.now()
        });
    }, delay);
}

function playTrackPromise(scheduleTime) {
    return new Promise((resolve, reject) => {
        if (!sharedToken) {
            reject(
                new Error(
                    "playTrackPromise: sharedToken es null, el callback aun no ha respondido"
                )
            );
            return;
        }

        resolve({
            eventName: "playTrackPromise",
            eventType: "aviso corto",
            scheduledTime: scheduleTime,
            realTime: Date.now()
        });
    });
}

const register = [];

fetchTokenCallback(event => {
    register.push(event);
});

playTrackPromise(refTime + delay)
    .then(event => {
        register.push(event);
    })
    .catch(error => {
        register.push({
            eventName: "playTrackPromise",
            eventType: "error-carrera",
            scheduledTime: refTime + delay,
            realTime: Date.now(),
            error: error.message
        });
    })
    .finally(() => {
        setTimeout(() => {
            showResults(register);
        }, 500);
    });