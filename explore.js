let itemContainer = document.querySelector(".itemContainer")


async function getItems() {
    try {
        const response = await fetch("https://6b0dc491895470b8a160e07f.mockapi.io/items");

        let items = await response.json();

        for (let i =0 ; i < items.length; i++){
            console.log(items[i]);
        }

       
        

    }catch(error){
        console.log(error);
    }
    
}

getItems()