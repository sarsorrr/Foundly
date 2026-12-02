let itemContainer = document.querySelector("#itemContainer")


async function getItems() {
    try {
        const response = await fetch("https://6b0dc491895470b8a160e07f.mockapi.io/items");

        let items = await response.json();

        items.forEach(item => {
            let img = document.createElement("img");
            img.src = item.image;
            img.className = "item-img";
            

            let badge = document.createElement("span");
            badge.className = "badge " + item.status.toLowerCase();
            badge.textContent = item.status;

            let imagebox = document.createElement("div");
            imagebox.className = "item-image";
            imagebox.append(img, badge);

            let title = document.createElement("h3");
            title.className = "card-title";
            title.textContent = item.title;

            let place = document.createElement("p");
            place.innerHTML = '<i class="fa-solid fa-location-dot"></i> ' + item.location;

            let date = document.createElement("p");
            date.innerHTML = '<i claas="fa-solid fa-calendar-days"></i> ' + item.date;

            let body = document.createElement("div");
            body.className = "card-body";
            body.append(title , place, date);

            let card = document.createElement("div");
            card.className = "item-card";
            card.append(imagebox,body);

            itemContainer.append(card);
        });
            
        

       
        

    }catch(error){
        console.log(error);
    }
    
}

getItems()