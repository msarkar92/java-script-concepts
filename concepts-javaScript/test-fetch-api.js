async function loadData() {
    const preLoader = document.getElementById('pre-loader');
    preLoader.innerHTML = 'Loading...';

    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    // console.log(response);

    if (!response.ok) {
        preLoader.innerHTML = 'Loading failed !!!';
        throw new Error("Something went wrong !! Status code: ", response.status)
    }

    preLoader.innerHTML = '';
    const users = await response.json();

    const userListDiv = document.getElementById('user-list');
    users.forEach(user => {
        const div = document.createElement("div");
        div.innerHTML = `
        <p><strong>Name:</strong> <label class='upper-char'> ${user.name} </label> </p>
        <p><strong>Email:</strong> <label class='lower-char'> ${user.email} </label> </p>
        <p><strong>City:</strong> ${user.address.city} </p>
        <hr>`;
        userListDiv.appendChild(div);
    });
}

loadData();