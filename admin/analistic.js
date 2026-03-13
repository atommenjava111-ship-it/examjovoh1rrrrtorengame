const urlapi = "https://69954072b081bc23e9c26ff3.mockapi.io/game"
let mychart = document.querySelector('#myChart')
async function getdata() {
    try {
        const res = await fetch(urlapi, {
            method: "GET"
        })
        const data = await res.json()
        rander(data)
        console.log(data);
    } catch (err) {
        console.log(err);

    }
}

function rander(data) {
    let datachart = {
        labels: data.map(item => item.gameName),
        datasets: [{
            label: 'game rate',
            data: data.map(item => item.gamerate),
            fill: false,
            borderColor: 'rgb(31, 91, 211)',
            tension: 0.1
        }]
    };

    new Chart(mychart, {
        type: 'line',
        data: datachart,
    })


}

getdata()