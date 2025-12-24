const tasks = [
    () => new Promise(res => setTimeout(() => res("Task 1"), 1000)),
    () => new Promise(res => setTimeout(() => res("Task 2"), 500)),
    () => new Promise(res => setTimeout(() => res("Task 3"), 300))
];

async function sequentialExecution() {
    for (let task of tasks) {
        await task().then((result) => console.log(result))
        // console.log(result);
    }
}

sequentialExecution();