let jatekosPont = 0
let gepPont = 0

function UjraKezdes()
{
    let gomb = document.getElementById("ujrakezdes").value
    gepPont = 0
    jatekosPont = 0
    document.getElementById("eredmeny").innerHTML = ""
    document.getElementById('ko').style.border = "white solid 0px"
    document.getElementById('papir').style.border = "white solid 0px"
    document.getElementById('ollo').style.border = "white solid 0px"
    document.getElementById("jatekos").innerHTML = 0
    document.getElementById("gep").innerHTML = 0
    document.getElementById("ko").onclick = function() { Jatek("ko") }
    document.getElementById("papir").onclick = function() { Jatek("papir") }
    document.getElementById("ollo").onclick = function() { Jatek("ollo") }
    

}
function UrlapGomb()    
{
    let nev = document.getElementById("nev").value
    let email = document.getElementById("email").value
    const betuk = /^[A-Za-záÁéÉíÍóÓöÖőŐúÚüÜűŰ]+$/;
    if (nev.length < 8 || nev.length > 20 || !betuk.test(nev))
    {
        document.getElementById("uzenet").innerHTML = "A névnek 8 és 20 karakter között kell lennie és csak betűket tartalmazhat."
        return false
    }
    else if (   !email.includes("@") || 
                !email.includes(".") || 
                !email.includes(".", email.indexOf("@")) || 
                email.indexOf("@") == email.length - 1 ||
                email.indexOf(".") == email.length - 1)
    {
        document.getElementById("uzenet").innerHTML = "Nem helyes az e-mail cím formátuma."
        return false
    }
    else
    {
        document.getElementById("uzenet").innerHTML = "Az űrlap sikeresen elküldve."
        document.getElementById("container").style.display = "block"
        document.getElementById("form").style.display = "none"
        document.getElementById("valasztasCim").innerHTML = "Válassz! " + nev
        document.getElementById("jatekosCim").innerHTML = nev + " pontja"
        return false
    }
}

function Jatek(elem)
{
    let nev = document.getElementById("nev").value
    let koimg = document.getElementById("ko")
    let papirimg = document.getElementById("papir")
    let olloimg = document.getElementById("ollo")
    document.getElementById('ko').style.border = "white solid 0px"
    document.getElementById('papir').style.border = "white solid 0px"
    document.getElementById('ollo').style.border = "white solid 0px"

    document.getElementById(elem).style.border = "3px solid red"
    let rnd = Math.floor(Math.random() * 3)
    let valasztasok = ["ko", "papir", "ollo"]
    let gepValasztas = valasztasok[rnd]
    const gepKep = document.getElementById("gepKep")
    gepKep.src = `./img/${gepValasztas}.png`

let eredmeny
    if (elem == "ko")
    {
        if(gepValasztas == "ko")
        {
            eredmeny = "Döntetlen"
        }
        else if(gepValasztas == "papir")
        {
            eredmeny = "Gép nyert"
        }
        else
            eredmeny = nev + " nyert"
    }
    else if(elem == "papir")
    {
        if (gepValasztas =="ko")
        {
            eredmeny = nev + " nyert"
        }
        else if (gepValasztas == "papir")
        {
            eredmeny = "Döntetlen"
        }
        else eredmeny = "Gép nyert"
    }
    else (elem =="ollo")
    if (gepValasztas =="ko")
        {
            eredmeny = "Gép nyert"
        }
        else if (gepValasztas == "papir")
        {
            eredmeny = nev + " nyert"
        }
        else eredmeny = "Döntetlen"
     
      if (eredmeny == nev + " nyert")
      {
        jatekosPont++
        document.getElementById("jatekos").innerHTML = jatekosPont
            if (jatekosPont == 10)
            {
                document.getElementById("eredmeny").innerHTML = "Gratulálunk! " + nev + " nyert!"
                ko.onclick = false
                papir.onclick = false
                ollo.onclick = false

            }
      }
        
    else if (eredmeny == "Gép nyert")
    {   gepPont++
        document.getElementById("gep").innerHTML = gepPont
            if (gepPont == 10)
            {
                document.getElementById("eredmeny").innerHTML = "Sajnos a gép nyert!"
                ko.onclick = false
                papir.onclick = false
                ollo.onclick = false
            }
    }
        
if (gepPont !=10 && jatekosPont != 10)
{
    document.getElementById("eredmeny").innerHTML = "Eredmény: "  + eredmeny
}
    

    console.log(`A gép választása: ${gepValasztas}, Játékos választása: ${elem}, Az eredmény: ${eredmeny} , Gép pontja: ${gepPont}, Játékos pontja: ${jatekosPont}`)
}
