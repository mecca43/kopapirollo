let jatekosPont = 0;
let gepPont = 0;
let jatekVege = false; 

let felhasznalok = JSON.parse(localStorage.getItem("felhasznalok")) || [
    {
        nev: "superadmin",
        email: "superadmin@admin.hu",
        nyeresSzam: 0,
    }
];

let aktivFelhasznalo = null;

function UjraKezdes() {
   gepPont = 0;
   jatekosPont = 0;
   jatekVege = false; 
   document.getElementById("eredmeny").innerHTML = "Eredmény: ";
   document.getElementById('ko').style.border = "white solid 0px";
   document.getElementById('papir').style.border = "white solid 0px";
   document.getElementById('ollo').style.border = "white solid 0px";
   document.getElementById("jatekos").innerHTML = 0;
   document.getElementById("gep").innerHTML = 0;    
}

function AdatEllenorzes(nev,email) {
   const betuk = /^[A-Za-záÁéÉíÍóÓöÖőŐúÚüÜűŰ]+$/;
   if (nev.length < 8 || nev.length > 20 || !betuk.test(nev)) {
       document.getElementById("uzenet").innerHTML = "A névnek 8 és 20 karakter között kell lennie és csak betűket tartalmazhat.";
       return false;
   } else if (!email.includes("@") ||
              !email.includes(".") ||
              !email.includes(".", email.indexOf("@")) ||
              email.indexOf("@") == email.length - 1 ||
              email.indexOf(".") == email.length - 1) {
       document.getElementById("uzenet").innerHTML = "Nem helyes az e-mail cím formátuma.";
       return false;
   }
   return true;
}

function RegisztracioGomb() {
   try {
       let nev = document.getElementById("nev").value;
       let email = document.getElementById("email").value;

       if (!AdatEllenorzes(nev,email)) {
           return;
       }

       let foglaltNev = felhasznalok.find(f => f.nev === nev);
       let foglaltEmail = felhasznalok.find(f => f.email === email);

       if (foglaltNev || foglaltEmail) {
           document.getElementById("uzenet").innerHTML = "A név vagy az e-mail cím már foglalt!";
           document.getElementById("nev").value = "";
            document.getElementById("email").value = "";
           return;
       }

       let ujUser = {
           nev: nev,
           email: email,
           nyeresSzam: 0,
       };

       felhasznalok.push(ujUser);
       FelhasznaloMentes();
       document.getElementById("nev").value = "";
       document.getElementById("email").value = "";
       document.getElementById("uzenet").innerHTML = "Sikeres regisztráció! Most jelentkezz be.";
   } catch (hiba) {
       document.getElementById("uzenet").innerHTML = "Hiba történt a regisztráció során!";
       console.error(hiba);
   }
}

function FelhasznaloMentes() {
    localStorage.setItem("felhasznalok", JSON.stringify(felhasznalok));
}

function BelepesGomb() {
   try {
       let nev = document.getElementById("nev").value;
       let email = document.getElementById("email").value;

       if (!AdatEllenorzes(nev, email)) {
           return;
       }

       let letezoUser = felhasznalok.find(f => f.nev === nev && f.email === email);

       if (!letezoUser) {
           document.getElementById("uzenet").innerHTML = "Hibás adatok vagy nem regisztrált felhasználó!";
           return;
       }

       aktivFelhasznalo = letezoUser;
       document.getElementById("uzenet").innerHTML = "Sikeres bejelentkezés!";
       document.getElementById("container").style.display = "block";
       document.getElementById("reg").style.display = "none";
       document.getElementById("valasztasCim").innerHTML = "Válassz! " + nev;
       document.getElementById("jatekosCim").innerHTML = nev + " pontja";
   } catch (hiba) {
       document.getElementById("uzenet").innerHTML = "Hiba történt a bejelentkezés során!";
       console.error(hiba);
   }
}

function Jatek(elem) {
   
   if (jatekVege) {
       return;
   }
   let nev = document.getElementById("nev").value;
   document.getElementById('ko').style.border = "white solid 0px";
   document.getElementById('papir').style.border = "white solid 0px";
   document.getElementById('ollo').style.border = "white solid 0px";
   document.getElementById(elem).style.border = "3px solid red";
   let rnd = Math.floor(Math.random() * 3);
   let valasztasok = ["ko", "papir", "ollo"];
   let gepValasztas = valasztasok[rnd];
   const gepKep = document.getElementById("gepKep");
   gepKep.src = `./img/${gepValasztas}.png`;
   let eredmeny = "";
   if (elem == "ko") {
       if (gepValasztas == "ko") {
           eredmeny = "Döntetlen";
       } else if (gepValasztas == "papir") {
           eredmeny = "Gép nyert";
       } else {
           eredmeny = nev + " nyert";
       }
   } else if (elem == "papir") {
       if (gepValasztas == "ko") {
           eredmeny = nev + " nyert";
       } else if (gepValasztas == "papir") {
           eredmeny = "Döntetlen";
       } else {
           eredmeny = "Gép nyert";
       }
   } else if (elem == "ollo") { 
       if (gepValasztas == "ko") {
           eredmeny = "Gép nyert";
       } else if (gepValasztas == "papir") {
           eredmeny = nev + " nyert";
       } else {
           eredmeny = "Döntetlen";
       }
   }
   
   if (eredmeny == nev + " nyert") {
       jatekosPont++;
       document.getElementById("jatekos").innerHTML = jatekosPont;
   } else if (eredmeny == "Gép nyert") {
       gepPont++;
       document.getElementById("gep").innerHTML = gepPont;
   }
   
   if (jatekosPont == 10) {
       document.getElementById("eredmeny").innerHTML = "Gratulálunk! " + nev + " nyert! Nyerések: " + (aktivFelhasznalo.nyeresSzam + 1);
       jatekVege = true; 
       if (aktivFelhasznalo) {
           aktivFelhasznalo.nyeresSzam++;
           FelhasznaloMentes();
           
       }
   } else if (gepPont == 10) {
       document.getElementById("eredmeny").innerHTML = "Sajnos a gép nyert!";
       jatekVege = true; 
       
   } else {
       document.getElementById("eredmeny").innerHTML = "Eredmény: " + eredmeny;
   }}
