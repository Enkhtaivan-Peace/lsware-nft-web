export function getLocal(storageName) {
    if(typeof window !== 'undefined') {
        const item = localStorage.getItem(storageName)
        const retVal =  item ? JSON.parse(item) : 'ийм local storage байхгүй!'
        return retVal;
    }
}

export function setLocal(storageName, item) {
  const parsedItem = JSON.stringify(item)
  typeof window !== 'undefined' && localStorage.setItem(storageName, parsedItem);
}

export function getCookie(name) {
  const value = typeof window !== "undefined" && document.cookie.match("(^|;) ?" + name + "=([^;]*)(;|$)");
  return value ? unescape(value[2]) : undefined;
}