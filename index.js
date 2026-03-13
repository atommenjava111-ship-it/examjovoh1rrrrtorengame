const urlapi = "https://69954072b081bc23e9c26ff3.mockapi.io/game"
let row = document.querySelector('#row')
let input = document.querySelector('#search')
let empty = []
async function getdata() {
    try {
        let response = await fetch(urlapi, { method: "GET" });
        let res = await response.json()
        console.log(res)
        renderdata(res)
        empty = res
    } catch (err) {
        console.log(err);
    }
}
function renderdata(data) {
    row.innerHTML = ""
    data.forEach(item => {
        let card = document.createElement('div')
        card.innerHTML = `<div 
                        class="group bg-surface-dark border border-white/5 rounded-xl overflow-hidden hover:border-primary/50 transition-all hover:-translate-y-1">
                        <div class="aspect-[3/4] relative overflow-hidden">
                            <img class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                data-alt="Fantasy dark landscape warrior"
                                src="${item.gameImg}" />
                            <div
                                class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity flex items-end p-4">

                            </div>
                            <div class="absolute top-2 right-2 flex flex-col gap-2">
                                <button
                                    class="p-2 bg-black/60 backdrop-blur-md rounded-lg text-white hover:text-accent-purple transition-colors">
                                    <span
                                        class="material-symbols-outlined text-[20px] fill-0 hover:fill-1">favorite</span>
                                </button>
                            </div>
                        </div>
                        <div class="p-4">
                            <h3 class="font-bold text-lg mb-1 truncate">${item.gameName}</h3>
                            <div class="flex flex-wrap gap-1 mb-3">
                                <span
                                    class="text-[10px] uppercase font-black bg-accent-purple/10 text-accent-purple px-1.5 py-0.5 rounded">${item.gameJanr}</span>
                                <span
                                    class="text-[10px] uppercase font-black bg-blue-500/10 text-blue-500 px-1.5 py-0.5 rounded">${item.gameDate}</span>
                            </div>
                         
                        </div>
                    </div>`

        card.addEventListener('click', () => {
            window.location.href = `infoPage.html?id=${item.id}`
        })
        row.appendChild(card)
    });



}
getdata()

function search(event) {

    let sech = input.value.toLowerCase()

    if (sech === "") {
        renderdata(empty)
        return
    }

    let filt = empty.filter(item =>
        item.gameName.toLowerCase().includes(sech)
    )

    renderdata(filt)
}
input.addEventListener("input", search)



