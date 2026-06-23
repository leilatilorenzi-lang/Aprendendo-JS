const passwordLength = 12;
const includeUpperCase = true;
const includeLowerCase = true;
const includeNumbers = true;
const includeSymbols = true;

function GeneratePassword(passwordLength, includeUpperCase, includeLowerCase, includeNumbers, includeSymbols) 
{
    const lowerchars = "abcdefghijklmnopqrstuvwxyz";
    const upperchars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const numberchars = "0123456789";
    const symbolschars = "%@!#$&*/+-";
    
    let allowedchars = "";
    let password = "";

    if(passwordLength <= 0){ 
        return "Invalid argument password length is lower than 1";
    }

    allowedchars += includeLowerCase ? lowerchars : "";
    allowedchars += includeUpperCase ? upperchars : "";
    allowedchars += includeNumbers ? numberchars : "";
    allowedchars += includeSymbols ? symbolschars : "";


    for(let i = 0; i < passwordLength; i++) {
        let randomIndex = Math.floor(Math.random() * allowedchars.length);
        password += allowedchars[randomIndex];
    }

    return password; 
}

let password1 = GeneratePassword(passwordLength, includeUpperCase, 
                                 includeLowerCase, includeNumbers, 
                                 includeSymbols);

console.log(password1);