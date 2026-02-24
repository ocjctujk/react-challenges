import type { Preferences } from "../components/PasswordGenerator";

export const useGeneratePassword = (preferences: Preferences) => {
  let charSet = "";
  let strength = 0;
  if (preferences.includeLowerLetter) {
    charSet += "abcdefghijklmnopqrstuvwxyz";
    strength++;
  }
  if (preferences.includeUpperLetter) {
    charSet += "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    strength++;
  }
  if (preferences.includeNumbers) {
    charSet += "0123456789";
    strength++;
  }
  if (preferences.includeSymbols) {
    charSet += "!@#$%^&*_+";
    strength++;
  }
  let tempPassword = "";
  for (let i = 0; i < preferences.charLength; i++) {
    tempPassword += charSet[Math.floor(Math.random() * charSet.length)];
  }
  let strengthStr = "weak";
  if (strength < 2 || preferences.charLength < 6) {
    strengthStr = "weak";
  } else if (strength < 3 && preferences.charLength > 6) {
    strengthStr = "medium";
  }
  if (strength <= 4 && preferences.charLength > 8) {
    strengthStr = "strong";
  }
  return {
    password: tempPassword,
    strength: strengthStr,
  };
};
