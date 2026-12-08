const queue = [];

function addToBuffer(data) {
    if (queue.length >= 100) {
        queue.shift();
    }
    queue.push(data);
}

function getFromBuffer() {
    return queue.shift();
}

function hasBufferedData() {
    return queue.length > 0;
}

module.exports = { addToBuffer, getFromBuffer, hasBufferedData };