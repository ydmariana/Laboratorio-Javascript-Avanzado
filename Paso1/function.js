function calculateResults(register) {
    const totalLatency = register.reduce(
        (accum, current) => accum + (current.realTime - current.scheduledTime),
        0
    );
    const averageLatency = totalLatency / register.length;

    const filteredEvents = register
        .filter(event => (event.realTime - event.scheduledTime) > 100)
        .map(event => event.eventName);

    let maxScheduledSoFar = -Infinity;
    const outOfOrderEvent = register.find((event) => {
        if (event.scheduledTime < maxScheduledSoFar) return true;
        maxScheduledSoFar = Math.max(maxScheduledSoFar, event.scheduledTime);
        return false;
    });

    return { averageLatency, filteredEvents, outOfOrderEvent };
}

function printResults(register, results) {
    console.log('\nBitácora final');
    console.log(register);

    console.log(`\nLatencia promedio: ${results.averageLatency} ms`);

    console.log('\nEventos con desvío mayor a 100 ms');
    console.log(results.filteredEvents);

    console.log('\nPrimer evento que llegó fuera de orden');
    console.log(results.outOfOrderEvent);
}

function Results(register) {
    try {
        const results = calculateResults(register);
        printResults(register, results);
        return results;
    } catch (error) {
        console.error('Error al procesar los resultados:', error.message);
        return null;
    }
}

module.exports = { Results, calculateResults };