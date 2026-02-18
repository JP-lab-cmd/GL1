const message = {
    app: "TaskBoard",
    status: "Node is working",
    timestamp: new Date().toISOString()
};

console.log(JSON.stringify(message, null, 2));
