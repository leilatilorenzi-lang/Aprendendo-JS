let username = window.prompt("Username: ");



console.log(username);


function name(username) 
{
    username = username.trim().charAt(0).toUpperCase() + username.slice(1)
    let lastname = username.slice(username.indexOf(" ") + 1).charAt(0).toUpperCase() + username.slice(username.indexOf(" ") + 2);
    username = username.slice(0,username.indexOf(" ") + 1) + lastname;
    return username
}