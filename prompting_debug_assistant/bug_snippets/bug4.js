function formatUserNames(users) {
    const formatted = [];
    for (let i = 0; i <= users.length; i++) {
        const name = users[i].name.toUpperCase();
        formatted.push(name);
    }
    return formatted;
}

const members = [
    { id: 1, name: "kamran" },
    { id: 2, name: "nigar" },
    { id: 3, name: "tural" }
];
console.log(formatUserNames(members));