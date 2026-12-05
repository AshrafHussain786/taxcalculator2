/* Behaviour of the "password-generator" tool (moved out of the HTML page). */
  const lowercaseChars = 'abcdefghijklmnopqrstuvwxyz';
  const uppercaseChars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
  const numberChars = '0123456789';
  const specialChars = '!@#$%^&*()_-+=<>?';

  document.getElementById('generateBtn').addEventListener('click', generatePassword);

  function generatePassword() {
    const length = parseInt(document.getElementById('length').value);
    const includeNumbers = document.getElementById('includeNumbers').checked;
    const includeUppercase = document.getElementById('includeUppercase').checked;
    const includeLowercase = document.getElementById('includeLowercase').checked;
    const includeSpecialChars = document.getElementById('includeSpecialChars').checked;

    let charSet = '';
    if (includeNumbers) charSet += numberChars;
    if (includeUppercase) charSet += uppercaseChars;
    if (includeLowercase) charSet += lowercaseChars;
    if (includeSpecialChars) charSet += specialChars;

    if (charSet.length === 0) {
      document.getElementById('result').textContent = 'Please select at least one option.';
      return;
    }

    let password = '';
    for (let i = 0; i < length; i++) {
      const randomIndex = Math.floor(Math.random() * charSet.length);
      password += charSet.charAt(randomIndex);
    }

    document.getElementById('result').textContent = 'Generated Password: ' + password;
  }
