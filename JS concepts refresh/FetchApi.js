async function getUsers() {
    const response = await fetch("https://jsonplaceholder.typicode.com/users");

    if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
    }

    const users = await response.json();
    console.log(users[0].name);
}

getUsers().catch(error => console.error(error.message));