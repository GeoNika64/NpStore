async function loadUser() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users/3');
        const user = await response.json();

        const card = document.getElementById('user-card');
        
        const address = `${user.address.street}, ${user.address.suite}, ${user.address.city}, ${user.address.zipcode}`;

        card.innerHTML = `
            <img src="./assets/user.png" alt="Profile Picture">
            <h2>${user.name}</h2>
            <p><strong>Email:</strong> ${user.email}</p>
            <p><strong>Phone:</strong> ${user.phone}</p>
            <p><strong>Address:</strong> ${address}</p>
            <p><strong>Company:</strong> ${user.company.name}</p>
            <p><strong>"${user.company.catchPhrase}"</strong></p>
        `;

    } catch (error) {
        console.error('Error:', error);
        document.getElementById('user-card').innerHTML = `
            <p style="color: red;">Failed to load user information.</p>
        `;
    }
}

loadUser();