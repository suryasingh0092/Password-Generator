const passwordbox = document.getElementById("password");
const length = 10;

const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const lowercase = "abcdefghijklmnopqrstuvwxyz";
const number = "0123456789";
const symbol = "!@#%^&*()_-+-*/=?" 

const allchars = uppercase + lowercase +number + symbol;

function createpassword(){
    let password = ""
     password +=allchars[Math.floor(Math.random() *allchars.length)];
    password += uppercase[Math.floor(Math.random() * uppercase.length)];
    password += lowercase[Math.floor(Math.random() * lowercase.length)];
    password += number[Math.floor(Math.random()* number.length)];
    password +=symbol[Math.floor(Math.random() *symbol.length)];

    while(length > password.length)
    {
        password +=allchars[Math.floor(Math.random() *allchars.length)];
    }
    passwordbox.value = password;
}
function copyPassword() {
    navigator.clipboard.writeText(passwordbox.value)
        .then(() => alert("Password copied to clipboard!"))
        .catch(err => alert("Failed to copy: " + err));
}

// function copy(){
//     passwordbox.select();
//     document.execCommand("copy");
// }