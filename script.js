function processText(action) {
    const text = document.getElementById('inputText').value;
    const key = document.getElementById('secretKey').value;
    const output = document.getElementById('outputText');

    if (text === "") {
        alert("Please write something first!");
        return;
    }
    if (key === "") {
        alert("A Secret Key (Password) is required!");
        return;
    }

    if (action === 'encrypt') {
        output.value = encrypt(text, key);
    } else {
        try {
            output.value = decrypt(text, key);
        } catch (e) {
            alert("Decryption Failed! Wrong Key or Text.");
        }
    }
}

// Simple XOR Encryption logic combined with Base64
function encrypt(text, key) {
    let result = "";
    for (let i = 0; i < text.length; i++) {
        result += String.fromCharCode(text.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    }
    // Convert to Base64 to make it look like a clean code
    return btoa(result);
}

function decrypt(text, key) {
    // Convert back from Base64
    let decoded = atob(text);
    let result = "";
    for (let i = 0; i < decoded.length; i++) {
        result += String.fromCharCode(decoded.charCodeAt(i) ^ key.charCodeAt(i % key.length));
    }
    return result;
}

function copyText() {
    const output = document.getElementById('outputText');
    output.select();
    document.execCommand('copy');
    alert("Copied to clipboard! 📋");
}