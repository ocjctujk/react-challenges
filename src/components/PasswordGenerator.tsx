import { useState } from "react";
import { useGeneratePassword } from "../hooks/useGeneratePassword";

export interface Preferences {
  charLength: number;
  includeUpperLetter: boolean;
  includeLowerLetter: boolean;
  includeNumbers: boolean;
  includeSymbols: boolean;
}

const PasswordGenerator = () => {
  const [preferences, setPreferences] = useState<Preferences>({
    charLength: 8,
    includeLowerLetter: true,
    includeUpperLetter: false,
    includeNumbers: true,
    includeSymbols: false,
  });
  const { password, strength } = useGeneratePassword(preferences);
  async function setClipboard(text: string) {
    const type = "text/plain";
    const clipboardItemData = {
      [type]: text,
    };
    const clipboardItem = new ClipboardItem(clipboardItemData);
    await navigator.clipboard.write([clipboardItem]);
    alert("Copied !");
  }
  return (
    <>
      <h1>React Password Generator</h1>
      {password}
      <br />
      Password Strength : {strength}
      <hr />
      Character Length : {preferences.charLength}
      <button
        onClick={async () => {
          setClipboard(password);
        }}
      >
        Copy
      </button>
      <input
        min={5}
        max={20}
        type="range"
        value={preferences.charLength}
        onChange={(e) => {
          setPreferences((prev) => ({
            ...prev,
            charLength: Number(e.target.value),
          }));
        }}
      />
      <br />
      <label>Include Uppercase Letters :</label>
      <input
        type="checkbox"
        checked={preferences.includeUpperLetter}
        onChange={(e) => {
          setPreferences((prev) => ({
            ...prev,
            includeUpperLetter: e.target.checked,
          }));
        }}
      />
      <br />
      <label>Include Lowercase Letters :</label>
      <input
        type="checkbox"
        checked={preferences.includeLowerLetter}
        onChange={(e) => {
          setPreferences((prev) => ({
            ...prev,
            includeLowerLetter: e.target.checked,
          }));
        }}
      />
      <br />
      <label>Include Numbers :</label>
      <input
        type="checkbox"
        checked={preferences.includeNumbers}
        onChange={(e) => {
          setPreferences((prev) => ({
            ...prev,
            includeNumbers: e.target.checked,
          }));
        }}
      />
      <br />
      <label>Include Symbols :</label>
      <input
        type="checkbox"
        checked={preferences.includeSymbols}
        onChange={(e) => {
          setPreferences((prev) => ({
            ...prev,
            includeSymbols: e.target.checked,
          }));
        }}
      />
    </>
  );
};

export default PasswordGenerator;
