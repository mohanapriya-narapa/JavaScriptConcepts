async function getName() {
    const name = await Promise.resolve("Priya");
    return name;
}

getName().then(name => console.log(name)); // Priya
