export type MemberProfile = { // Defines member profile, a named data shape or group of allowed values.
  name: string; // Declares name with type string.
  phone: string; // Declares phone with type string.
  address: string; // Declares address with type string.
  description: string; // Declares description with type string.
  image: string; // Declares image with type string.
}; // Closes the current function, condition, or object.

export const defaultMemberProfile: MemberProfile = { // Creates default member profile so the next steps can use this value.
  name: "Martin", // Stores the name shown to the user. Its value comes from "Martin".
  phone: "821024694424", // Sets phone to "821024694424".
  address: "no address", // Sets address to "no address".
  description: "no description", // Sets description to "no description".
  image: "/icons/default-user.svg", // Stores the image path. Its value comes from "/icons/default-user.svg".
}; // Closes the current function, condition, or object.

const storageKey = "burak-member-profile"; // Creates storage key so the next steps can use this value.

export function loadMemberProfile(): MemberProfile { // Defines load member profile; other code calls it to run this step.
  try { // Begins code that might fail; the catch block handles an error.
    const saved = localStorage.getItem(storageKey); // Creates saved so the next steps can use this value.
    return saved // Sends this value back to the function caller.
      ? { ...defaultMemberProfile, ...JSON.parse(saved) } // Turns saved JSON text back into a JavaScript value.
      : defaultMemberProfile; // Continues the current program step.
  } catch { // Continues the current program step.
    return defaultMemberProfile; // Sends this value back to the function caller.
  } // Closes the current function, condition, or object.
} // Closes the current function, condition, or object.

export function saveMemberProfile(profile: MemberProfile): void { // Defines save member profile; other code calls it to run this step.
  localStorage.setItem(storageKey, JSON.stringify(profile)); // Saves this value in the browser so it survives a page refresh.
} // Closes the current function, condition, or object.
