const baseurl="https://api.weatherapi.com/v1/current.json?key=65dbfe649eea42edb73113306240103";
export const weatherApi=async (city) => {
    const response=await fetch(`${baseurl}&q=${city}&aqi=yes`)
    return await response.json();
}

export const currLoc=async (lat,lon) => {
    const response=await fetch(`${baseurl}&q=${lat}&q=${lon}&aqi=yes`)
    return await response.json();
}

