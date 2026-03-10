let quotes=["Life is a long lesson in humility",
    "To live is the rarest thing in the world",
    "There is no perfection,only life",
    "Live in the sunshine,swim the sea,drink the wild air",
    "It is never too late to be what you might have been"];

    let i=0;
    function change()
    {
        while(i<quotes.length)
        {
            let checkVar=document.getElementById("ap")
            checkVar.innerHTML= quotes[i];
            checkVar.style.color="blue"; 
            i++;
            break;

        }
        if(i===quotes.length)
        {
            i=0;
        }
    }
// change()