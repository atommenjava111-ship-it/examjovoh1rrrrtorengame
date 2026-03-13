const urlapi = "https://69954072b081bc23e9c26ff3.mockapi.io/game"
let row = document.querySelector('#row')
const params = new URLSearchParams(window.location.search)
const id =params.get('id')
console.log(id);

async function getdata() {
    try {
        const res = await fetch(`${urlapi}/${id}`)
        const item = await res.json()
        render(item)
    } catch (error) {
        console.log(error)
    }
}

function render(item) {
    let div = document.createElement('div')
    row.style.display = "flex"
    div.innerHTML = `<div
                            class="  group bg-surface-dark border border-white/5 rounded-xl overflow-hidden hover:border-primary/50 transition-all hover:-translate-y-1">
                        <div class="aspect-[3/4] relative overflow-hidden">
                            <img id="img"w-[800px]  h-[740px]   object-cover object-center class="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 "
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
                    </div>
                    <div>
                    <h1>Game deascription</h1>
                    <p>${item.gameDesc}</p>
                    </div>`
                    row.appendChild(div)
                    img.style.with = "full"
}
getdata()

