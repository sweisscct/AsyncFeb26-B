let futureValue = new Promise((resolve, reject) => {
reject(20);
    // resolve acts like a return, but sucessful
    resolve(3);

    // reject acts like a return, but unsucessful
    reject(20);
});

futureValue
.then(result => {
    console.log(result);
})
.catch(error => {
    console.log(error);
})

console.log(typeof(futureValue + 5));
console.log(String(futureValue))
console.log(futureValue * 5)

/*
APIs
Application Programming Interface
- Ways for programs to talk to each other

REST API

https://    - communication protocol
api.        - subdomain
open-meteo. - domain name
com         - top level domain
/v1/forecast - api endpoint
? - start of api query : key=value
latitude=53.3331&
longitude=-6.2489&
hourly=temperature_2m,rain

*/

let weatherData = fetch("https://api.open-meteo.com/v1/forecast?latitude=53.3331&longitude=-6.2489&hourly=temperature_2m,rain");
console.log(weatherData);

weatherData.then(response => {
    // console.log(response);
    response.json().then(processedData => {
        // console.log(processedData);
        const hourlyData = processedData.hourly;
        const timeData = hourlyData.time;
        const tempData = hourlyData.temperature_2m;
        const rainData = hourlyData.rain;
        for (let time=0; time<24; time++) {
            console.log(`Time: ${timeData[time]},
                 temperature: ${tempData[time] + 10},
                 rain: ${rainData[time]}`);
        }
    })
});

