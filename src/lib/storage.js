// localStorage throws (SecurityError) when the browser blocks site data;
// a missing preference must never take the page down with it.
export const readPref = (key) => {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
};

export const writePref = (key, value) => {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    /* preference just won't persist */
  }
};
