        const urlapi = "https://69954072b081bc23e9c26ff3.mockapi.io/game"
        let gameName = document.querySelector('#gameName')
        let gameImg = document.querySelector('#gameImg')
        let gameDate = document.querySelector('#gameDate')
        let gameJanr = document.querySelector('#gameJanr')
        let gamerate = document.querySelector('#gamerate')
        let gameDesc = document.querySelector('#gameDesc')
        let addgame =document.querySelector('#addgame')
        let tbody =document.querySelector('tbody')
        let row = document.querySelector('#row')
        let input = document.querySelector('#search')
        let empty = []
        async function addData() {
            let now = new Date(gameDate.value)
            let data = now.getDay() + "." + (now.getMonth() + 1) + "." + now.getFullYear()
            let newData = {
                gameName: gameName.value,
                gameImg: gameImg.value,
                gameDate: data,
                gameJanr: gameJanr.value,
                gamerate: gamerate.value,
                gameDesc:gameDesc.value,
            }
            try {
                let data = await fetch(urlapi, {
                    method: "POST",
                    headers: { "Content-Type" : "application/json"},
                    body: JSON.stringify(newData),
                })
                console.log(data);
                getdata()
            }catch (err) {
            console.log(err);

        } 
        }



        async function getdata(){
            
        try{
            let res = await fetch(urlapi , {
                method: "GET"
            })
                let data = await res.json()
                empty = data
            renderData(data)
            console.log(data);
        } catch(err) {
            console.log(err);
        }
        }

        function renderData(data) {
            tbody.innerHTML = ""
        try{
            data.forEach(item => {
                let tr =  document.createElement('tr')
                tr.className = 'hover:bg-slate-50 dark:hover:bg-slate-800/40 transition-colors group '
                tr.innerHTML= `<td class="px-6 py-4">
                                        <div class="flex items-center gap-3">
                                            <div
                                                class="size-10 rounded bg-slate-200 dark:bg-slate-700 overflow-hidden flex-shrink-0">
                                                <img alt="Cyber Odyssey" class="size-full object-cover"
                                                    data-alt="Action game cover artwork placeholder"
                                                    src="${item.gameImg}" />
                                            </div>
                                            <div>
                                                <p
                                                    class="font-bold text-slate-900 dark:text-white group-hover:text-primary transition-colors">
                                                    ${item.gameName}</p>
                                                <p class="text-xs text-slate-500 font-mono">ID: 884-291</p>
                                            </div>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4 text-sm">
                                        <span
                                            class="bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 px-2 py-1 rounded text-xs font-semibold">${item.gameJanr}</span>
                                    </td>
                                    <td class="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">${item.storage}</td>
                                    <td class="px-6 py-4 text-sm text-slate-500 dark:text-slate-400">${item.gameDate}</td>
                                    <td class="px-6 py-4">
                                        <div class="flex flex-col">
                                            <span class="text-sm font-semibold">12,402</span>
                                            <span class="text-[10px] text-green-500 flex items-center gap-0.5"><span
                                                    class="material-symbols-outlined text-[10px]">trending_up</span>+12%</span>
                                        </div>
                                    </td>
                                    <td class="px-6 py-4">
                                        <span
                                            class="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold bg-green-500/10 text-green-500 border border-green-500/20">
                                            <span class="size-1.5 rounded-full bg-green-500"></span> Live
                                        </span>
                                    </td>
                                    <td class="px-6 py-4 text-right">
                                        <div class="flex items-center justify-end gap-2">
                                            <button  onclick="ediddata(${item.id})"
                                                class="p-1.5 hover:bg-primary/10 hover:text-primary rounded-lg transition-colors"
                                                title="Edit Game">
                                                <span class="material-symbols-outlined text-xl">edit_square</span>
                                            </button>
                                            <button onclick="deletedata(${item.id})"
                                                class="p-1.5 hover:bg-red-500/10 hover:text-red-500 rounded-lg transition-colors"
                                                title="Delete Game">
                                                <span class="material-symbols-outlined text-xl">delete</span>
                                            </button>
                                        </div>
                                    </td>`
            tbody.appendChild(tr)
            });
        }catch(err){
            console.log(err);
        }     
        }

        async function deletedata(id){
            try{
                let res = await fetch(`${urlapi}/${id}`, {
                    method:"DELETE",
                })
                let data = await res.json()
                getdata()
            }catch(err){
                console.log(err);
            }
        }
        async function ediddata(id) {
        try {
            console.log(empty[id -1]);
            console.log(id);
            gameName.value = empty[id -1].gameName
            gameDesc.value = empty[id -1].gameDesc
            gameImg.value = empty[id -1].gameImg
            gameJanr.value= empty[id -1].gameJanr
            gameDate.value = empty[id -1].gameDate
            gameDate.rate = empty[id - 1].gamerate
            
        } catch (error) {
            
        } 
        }
        getdata()
        function search(event) {
            
    let sech = input.value.toLowerCase()

    if (sech === "") {
        renderData(empty)
        return
    }

    let filt = empty.filter(item =>
        item.gameName.toLowerCase().includes(sech)
    )

    renderData(filt)
}
    input.addEventListener("input", search)        
        
    addgame.addEventListener('click', addData , search)
    // Kodni tekshirish uchun:
// addgame.addEventListener('click', async (e) => {
//     e.preventDefault(); // Sahifa yangilanib ketishini to'xtatadi
    
//     // Inputlarni tekshirish
//     if (!gameName.value.trim() || !gameImg.value.trim()) {
//         alert("Iltimos, kamida nomi va rasmini kiriting!");
//         return;
//     }

//     let newData = {
//         gameName: gameName.value,
//         gameImg: gameImg.value,
//         gameDate: gameDate.value, // Sana formatini backend o'zi tushunadi odatda
//         gameJanr: gameJanr.value,
//         gamerate: gamerate.value,
//         gameDesc: gameDesc.value,
//     };

//     try {
//         let response = await fetch(urlapi, {
//             method: "POST",
//             headers: { "Content-Type": "application/json" },
//             body: JSON.stringify(newData),
//         });

//         if (response.ok) {
//             console.log("Ma'lumot qo'shildi!");
//             // Inputlarni tozalash
//             gameName.value = "";
//             gameImg.value = "";
//             getdata(); // Ro'yxatni yangilash
//         }
//     } catch (err) {
//         console.error("Xatolik yuz berdi:", err);
//     }
// });

   