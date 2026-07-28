// A motorokat tároló tömb kezdőadatokkal
let motorok = [
  { gyarto: "Suzuki", tipus: "GSX-R 600", urtartalom: 599, kivitel: "Gyorsasági", ar: 2200000 },
  { gyarto: "Honda", tipus: "CB650R", urtartalom: 649, kivitel: "Naked", ar: 2900000 },
  { gyarto: "Suzuki", tipus: "V-Strom 650", urtartalom: 645, kivitel: "Túra", ar: 3100000 },
  { gyarto: "Yamaha", tipus: "MT-07", urtartalom: 689, kivitel: "Naked", ar: 2800000 }
];

// Eseményfigyelők regisztrálása az oldal betöltésekor
document.addEventListener('DOMContentLoaded', () => {
  frissitTabla();

  // Űrlap beküldése (Új motor hozzáadása)
  document.getElementById('motorForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    const ujMotor = {
      gyarto: document.getElementById('gyarto').value,
      tipus: document.getElementById('tipus').value,
      urtartalom: Number(document.getElementById('urtartalom').value),
      kivitel: document.getElementById('kivitel').value,
      ar: Number(document.getElementById('ar').value)
    };

    motorok.push(ujMotor);
    frissitTabla();
    this.reset();
  });

  // Elemzés gomb kattintásának kezelése
  document.getElementById('elemzesGomb').addEventListener('click', elemzesItt);
});

// Táblázat frissítése a tömb tartalma alapján
function frissitTabla() {
  const tbody = document.getElementById('motorokTabla');
  tbody.innerHTML = '';
  
  motorok.forEach(m => {
    tbody.innerHTML += `
      <tr>
        <td>${m.gyarto}</td>
        <td>${m.tipus}</td>
        <td>${m.urtartalom} cm³</td>
        <td>${m.kivitel}</td>
        <td>${m.ar.toLocaleString('hu-HU')} Ft</td>
      </tr>
    `;
  });
}

// ==========================================
// A FELADATBAN KÉRT ELEMZŐ FÜGGVÉNYEK
// ==========================================

// 1. Mi a legdrágább motor gyártója?
function legdragabbGyartoja(lista) {
  if (lista.length === 0) return "Nincs adat";
  let max = lista[0];
  for (let i = 1; i < lista.length; i++) {
    if (lista[i].ar > max.ar) {
      max = lista[i];
    }
  }
  return max.gyarto;
}

// 2. Mi az átlag hengerűrtartalom?
function atlagUrtartalom(lista) {
  if (lista.length === 0) return 0;
  let osszeg = lista.reduce((acc, m) => acc + m.urtartalom, 0);
  return osszeg / lista.length;
}

// 3. Hány motor van az átlag hengerűrtartalomnál nagyobb ccm-el?
function atlagnalNagyobbCcmDsb(lista) {
  const atlag = atlagUrtartalom(lista);
  return lista.filter(m => m.urtartalom > atlag).length;
}

// 4. Mi a Suzuki gyártójú motorok átlagára?
function suzukiAtlagAr(lista) {
  const suzukik = lista.filter(m => m.gyarto.toLowerCase() === 'suzuki');
  if (suzukik.length === 0) return "Nincs Suzuki a listában";
  let osszAr = suzukik.reduce((acc, m) => acc + m.ar, 0);
  return (osszAr / suzukik.length).toLocaleString('hu-HU') + " Ft";
}

// 5. Döntsd el, hogy van-e Ducati gyártójú motorkerékpár!
function vanEDucati(lista) {
  const van = lista.some(m => m.gyarto.toLowerCase() === 'ducati');
  return van ? "Igen, van Ducati." : "Nem, nincs Ducati.";
}

// Elemzési eredmények kiírása a felületre
function elemzesItt() {
  if (motorok.length === 0) {
    alert("Előbb vigyél fel legalább egy motort!");
    return;
  }

  const atlagCcm = atlagUrtartalom(motorok);

  const eredmenyekHTML = `
    <li class="list-group-item"><strong>Legdrágább motor gyártója:</strong> ${legdragabbGyartoja(motorok)}</li>
    <li class="list-group-item"><strong>Átlag hengerűrtartalom:</strong> ${atlagCcm.toFixed(1)} cm³</li>
    <li class="list-group-item"><strong>Átlagos cm³-nél nagyobb motorok száma:</strong> ${atlagnalNagyobbCcmDsb(motorok)} db</li>
    <li class="list-group-item"><strong>Suzuki motorok átlagára:</strong> ${suzukiAtlagAr(motorok)}</li>
    <li class="list-group-item"><strong>Van Ducati motorkerékpár?</strong> ${vanEDucati(motorok)}</li>
  `;

  document.getElementById('eredmenyek').innerHTML = eredmenyekHTML;
}