const profilGomb = document.getElementById('profil-gomb');
const kosarGomb = document.getElementById('kosar-gomb');
const profilAblak = document.getElementById('profil-modal');
const kosarAblak = document.getElementById('kosar-modal');
const bezarGombok = document.querySelectorAll('.close-btn');
const appTartalom = document.getElementById('app-tartalom');
const appLab = document.getElementById('app-lab');

function ablakMegnyitasa(ablak) {
    ablak.style.display = 'block';
    setTimeout(() => ablak.classList.add('show'), 10);
}

function ablakBezarasa(ablak) {
    ablak.classList.remove('show');
    setTimeout(() => ablak.style.display = 'none', 300);
}

profilGomb.onclick = () => ablakMegnyitasa(profilAblak);
kosarGomb.onclick = () => ablakMegnyitasa(kosarAblak);

bezarGombok.forEach(gomb => {
    gomb.onclick = (e) => {
        e.stopPropagation();
        ablakBezarasa(gomb.closest('.modal'));
    }
});

window.onclick = (e) => {
    if (e.target.classList.contains('modal')) {
        ablakBezarasa(e.target);
    }
};

function oldalValtas(oldal) {
    document.querySelectorAll('.nav-tabs a').forEach(link => {
        link.classList.remove('active');
    });

    if (oldal === 'kezdolap') {
        document.querySelector('[data-tab="kezdolap"]').classList.add('active');
    } else {
        document.querySelector(`[data-tab="${oldal}"]`).classList.add('active');
    }

    document.querySelectorAll('.tab-content').forEach(tartalom => {
        tartalom.style.display = 'none';
    });
    document.getElementById(oldal).style.display = 'block';

    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

document.querySelectorAll('.nav-tabs a, .logo-link').forEach(link => {
    link.onclick = (e) => {
        e.preventDefault();
        const cel = link.getAttribute('data-tab');
        oldalValtas(cel);
    };
});

window.onload = () => {
    oldalValtas('kezdolap');
  
    ablakMegnyitasa(profilAblak);
  
    if (appTartalom) appTartalom.style.display = 'none';
    if (appLab) appLab.style.display = 'none';
};

const kosarTartalma = [];

function kosarFrissitese() {
    const kosarSzam = document.querySelector('.kosar-szam');
    const kosarLista = document.getElementById('kosar-termekek');
    const uresUzenet = document.getElementById('ures-kosar-uzenet');
    const osszegzes = document.querySelector('.kosar-osszeg');

    const termekekSzama = kosarTartalma.reduce((ossz, tetel) => ossz + tetel.db, 0);
    kosarSzam.textContent = termekekSzama;

    if (termekekSzama === 0) {
        uresUzenet.style.display = 'block';
        osszegzes.style.display = 'none';
        return;
    }

    uresUzenet.style.display = 'none';
    osszegzes.style.display = 'block';
    kosarLista.innerHTML = '';

    let vegosszeg = 0;

    kosarTartalma.forEach(tetel => {
        const termekAr = tetel.ar * tetel.db;
        vegosszeg += termekAr;

        const termekElem = document.createElement('div');
        termekElem.className = 'cart-item';
        termekElem.innerHTML = `
            <div class="cart-item-info">
                <div class="cart-item-name">${tetel.nev}</div>
                <div class="cart-item-price">${tetel.ar.toLocaleString()} Ft</div>
            </div>
            <div class="cart-item-controls">
                <div class="quantity-control">
                    <button class="quantity-btn minus">-</button>
                    <input type="number" class="quantity" value="${tetel.db}" readonly>
                    <button class="quantity-btn plus">+</button>
                </div>
                <button class="remove-item">🗑️</button>
            </div>
        `;

        const minuszGomb = termekElem.querySelector('.minus');
        const pluszGomb = termekElem.querySelector('.plus');
        const torlesGomb = termekElem.querySelector('.remove-item');

        minuszGomb.onclick = () => mennyisegValtoztatasa(tetel, -1);
        pluszGomb.onclick = () => mennyisegValtoztatasa(tetel, 1);
        torlesGomb.onclick = () => termekTorlese(tetel);

        kosarLista.appendChild(termekElem);
    });

    const afa = Math.round(vegosszeg * 0.27);
    document.getElementById('kosar-reszosszeg').textContent = `${vegosszeg.toLocaleString()} Ft`;
    document.getElementById('kosar-afa').textContent = `${afa.toLocaleString()} Ft`;
    document.getElementById('kosar-vegosszeg').textContent = `${(vegosszeg + afa).toLocaleString()} Ft`;
}

document.querySelectorAll('.add-to-cart').forEach(gomb => {
    gomb.onclick = () => {
        const termekAdatok = {
            id: gomb.dataset.id,
            nev: gomb.dataset.name,
            ar: parseInt(gomb.dataset.price),
            db: 1
        };

        const meglevoTermek = kosarTartalma.find(t => t.id === termekAdatok.id);
        if (meglevoTermek) {
            meglevoTermek.db++;
        } else {
            kosarTartalma.push(termekAdatok);
        }

        kosarFrissitese();
    }
});

function mennyisegValtoztatasa(tetel, valtozas) {
    tetel.db = Math.max(0, tetel.db + valtozas);
    if (tetel.db === 0) {
        termekTorlese(tetel);
    } else {
        kosarFrissitese();
    }
}

function termekTorlese(tetel) {
    const index = kosarTartalma.indexOf(tetel);
    if (index > -1) {
        kosarTartalma.splice(index, 1);
        kosarFrissitese();
    }
}



let felhasznaloBelepve = false;
const belepesUrlap = document.getElementById('bejelentkezes-mezok');
const regisztraciosUrlap = document.getElementById('regisztracio-mezok');

document.getElementById('regisztracio-valtas').onclick = (e) => {
    e.preventDefault();
    belepesUrlap.style.display = 'none';
    regisztraciosUrlap.style.display = 'block';
};

document.getElementById('bejelentkezes-valtas').onclick = (e) => {
    e.preventDefault();
    regisztraciosUrlap.style.display = 'none';
    belepesUrlap.style.display = 'block';
};

document.getElementById('elfelejtett-jelszo-link').onclick = (e) => {
    e.preventDefault();
    const emailMezo = document.getElementById('bejelentkezes-email');
    const emailCim = emailMezo.value.trim();

    if (!emailCim) {
        emailMezo.focus();
        alert('Kérlek, először add meg az email címed!');
        return;
    }

    if (!emailCim.includes('@') || !emailCim.includes('.')) {
        emailMezo.focus();
        alert('Kérlek, ellenőrizd az email címed!');
        return;
    }

    alert(`Segítünk a jelszavad visszaállításában! \nElküldtük a lépéseket a ${emailCim} email címre. \nKérlek, ellenőrizd a bejövő/spam mappádban!`);
};

function urlapEllenorzes(mezo) {
    const urlapCsoport = mezo.closest('.form-group');
    let ervenyesE = true;
    let hibaUzenet = '';

    switch (mezo.id) {
        case 'regisztracio-vezeteknev':
        case 'regisztracio-keresztnev':
            const nev = mezo.value.trim();
            if (nev && nev[0] !== nev[0].toUpperCase()) {
                ervenyesE = false;
                hibaUzenet = 'A névnek nagy betűvel kell kezdődnie!';
            }
            break;

        case 'regisztracio-email':
        case 'bejelentkezes-email':
            const email = mezo.value.trim();
            if (email && !email.includes('@')) {
                ervenyesE = false;
                hibaUzenet = 'Az email címnek tartalmaznia kell a @ jelet!';
            }
            break;

        case 'regisztracio-telefon':
            let telefonszam = '';
            for (const karakter of mezo.value) {
                if (karakter !== ' ') {
                    telefonszam += karakter;
                }
            }

            const csakSzamok = telefonszam.split('').every(karakter => '0123456789'.includes(karakter));

            if (!csakSzamok) {
                ervenyesE = false;
                hibaUzenet = 'A telefonszám csak számjegyeket tartalmazhat!';
            } else if (telefonszam.length !== 10) {
                ervenyesE = false;
                hibaUzenet = 'A telefonszámnak pontosan 10 számjegyből kell állnia!';
            } else if (!telefonszam.startsWith('06')) {
                ervenyesE = false;
                hibaUzenet = 'A telefonszámnak 06-tal kell kezdődnie! (pl. 0612345678)';
            }
            break;

        case 'regisztracio-jelszo':
        case 'bejelentkezes-jelszo':
            const jelszo = mezo.value;
            const vanBenne = {
                betu: false,
                szam: false
            };

            for (const karakter of jelszo) {
                if ('abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ'.includes(karakter)) {
                    vanBenne.betu = true;
                }
                if ('0123456789'.includes(karakter)) {
                    vanBenne.szam = true;
                }
            }

            if (jelszo.length < 8) {
                ervenyesE = false;
                hibaUzenet = 'A jelszó túl rövid - legalább 8 karakter szükséges!';
            } else if (!vanBenne.betu) {
                ervenyesE = false;
                hibaUzenet = 'Kérlek, használj legalább egy betűt a jelszóban!';
            } else if (!vanBenne.szam) {
                ervenyesE = false;
                hibaUzenet = 'Kérlek, használj legalább egy számot a jelszóban!';
            }
            break;

        case 'regisztracio-jelszo-megerosites':
            const eredetiJelszo = document.getElementById('regisztracio-jelszo').value;
            if (mezo.value !== eredetiJelszo) {
                ervenyesE = false;
                hibaUzenet = 'A két jelszó nem egyezik!';
            }
            break;

        case 'kartya-szam':
            const kartyaSzam = mezo.value.replace(/\s+/g, '');
            if (kartyaSzam && (kartyaSzam.length < 15 || kartyaSzam.length > 19)) {
                ervenyesE = false;
                hibaUzenet = 'A kártyaszám 15-19 számjegyből kell állnia!';
            }
            break;

        case 'kartya-lejarat':
            const lejarat = mezo.value.trim();
            if (lejarat && !/^\d{2}\/\d{2}$/.test(lejarat)) {
                ervenyesE = false;
                hibaUzenet = 'A lejárat formátuma: HH/ÉÉ (pl. 08/27)';
            }
            break;

        case 'kartya-cvv':
            const cvv = mezo.value.trim();
            if (cvv && (cvv.length < 3 || cvv.length > 4)) {
                ervenyesE = false;
                hibaUzenet = 'A CVV 3-4 számjegyből kell állnia!';
            }
            break;

        case 'szallitasi-nev':
            const szallitasiNev = mezo.value.trim();
            if (szallitasiNev && szallitasiNev[0] !== szallitasiNev[0].toUpperCase()) {
                ervenyesE = false;
                hibaUzenet = 'A név nagy betűvel kell kezdődnie!';
            }
            break;

        case 'szamlazasi-email':
            const szamlazasiEmail = mezo.value.trim();
            if (szamlazasiEmail && !szamlazasiEmail.includes('@')) {
                ervenyesE = false;
                hibaUzenet = 'Az email címnek tartalmaznia kell a @ jelet!';
            }
            break;

        case 'szallitasi-utca':
            const utca = mezo.value.trim();
            if (utca && utca[0] !== utca[0].toUpperCase()) {
                ervenyesE = false;
                hibaUzenet = 'Az utca neve nagy betűvel kell kezdődnie!';
            }
            break;

        case 'szallitasi-hazszam':
            const hazszam = mezo.value.trim();
            if (hazszam && !/^\d+[a-zA-Z]?$/.test(hazszam)) {
                ervenyesE = false;
                hibaUzenet = 'A házszám csak számokat és opcionálisan egy betűt tartalmazhat! (pl. 1, 2A)';
            }
            break;

        case 'szallitasi-varos':
            const varos = mezo.value.trim();
            if (varos && varos[0] !== varos[0].toUpperCase()) {
                ervenyesE = false;
                hibaUzenet = 'A város neve nagy betűvel kell kezdődnie!';
            }
            break;

        case 'szallitasi-irsz':
            const irsz = mezo.value.trim();
            if (irsz && (!/^\d{4}$/.test(irsz))) {
                ervenyesE = false;
                hibaUzenet = 'Az irányítószámnak pontosan 4 számjegyből kell állnia!';
            }
            break;
    }

    if (!mezo.value.trim()) {
        ervenyesE = false;
        hibaUzenet = 'Ez a mező nem lehet üres!';
    }

    urlapCsoport.classList.toggle('input-valid', ervenyesE);
    urlapCsoport.classList.toggle('input-invalid', !ervenyesE);

    if (hibaUzenet && !ervenyesE) {
        function hibaKiiras(elem, szoveg) {
            const regiHiba = elem.querySelector('.hiba');
            if (regiHiba) {
                regiHiba.remove();
            }

            const ujHiba = document.createElement('div');
            ujHiba.className = 'hiba';
            ujHiba.textContent = szoveg;
            elem.appendChild(ujHiba);
        }

        hibaKiiras(urlapCsoport, hibaUzenet);
    }

    return ervenyesE;
}

document.getElementById('profil-urlap').onsubmit = (e) => {
    e.preventDefault();

    const ezBejelentkezes = belepesUrlap.style.display !== 'none';

    if (ezBejelentkezes) {
        const emailMezo = document.getElementById('bejelentkezes-email');
        const jelszoMezo = document.getElementById('bejelentkezes-jelszo');

        const emailValid = urlapEllenorzes(emailMezo);
        const jelszoValid = urlapEllenorzes(jelszoMezo);

        if (!emailValid || !jelszoValid) {
            return;
        }

        const email = emailMezo.value;
        const jelszo = jelszoMezo.value;

        felhasznaloBelepve = true;
        const nev = email.split('@')[0];
        document.querySelector('.profil-nev').textContent = nev;
        document.querySelector('.profil-email').textContent = email;
        alert(`Szia ${nev}! Sikeresen bejelentkeztél.`);
        ablakBezarasa(profilAblak);
        if (appTartalom) appTartalom.style.display = 'block';
        if (appLab) appLab.style.display = 'block';

    } else {
        const vezeteknevMezo = document.getElementById('regisztracio-vezeteknev');
        const keresztnevMezo = document.getElementById('regisztracio-keresztnev');
        const emailMezo = document.getElementById('regisztracio-email');
        const jelszoMezo = document.getElementById('regisztracio-jelszo');
        const jelszoMegerositesMezo = document.getElementById('regisztracio-jelszo-megerosites');

        
        const vezeteknevValid = urlapEllenorzes(vezeteknevMezo);
        const keresztnevValid = urlapEllenorzes(keresztnevMezo);
        const emailValid = urlapEllenorzes(emailMezo);
        const jelszoValid = urlapEllenorzes(jelszoMezo);
        const jelszoMegerositesValid = urlapEllenorzes(jelszoMegerositesMezo);

        if (!vezeteknevValid || !keresztnevValid || !emailValid || !jelszoValid || !jelszoMegerositesValid) {
            return;
        }

        const vezeteknev = vezeteknevMezo.value;
        const keresztnev = keresztnevMezo.value;
        const email = emailMezo.value;
        const jelszo = jelszoMezo.value;
        const jelszo2 = jelszoMegerositesMezo.value;

        felhasznaloBelepve = true;
        const teljesNev = `${vezeteknev} ${keresztnev}`;
        document.querySelector('.profil-nev').textContent = teljesNev;
        document.querySelector('.profil-email').textContent = email;
        alert(`Üdv ${teljesNev}! Sikeres regisztráció!`);
        ablakBezarasa(profilAblak);
        if (appTartalom) appTartalom.style.display = 'block';
        if (appLab) appLab.style.display = 'block';
    }
};

const fizetesAblak = document.getElementById('fizetes-modal');
const fizetesBezarGomb = document.getElementById('fizetes-bezar-gomb');

document.getElementById('fizetes-gomb').onclick = () => {
    if (!felhasznaloBelepve) {
        alert('A vásárláshoz kérjük, jelentkezz be vagy regisztrálj!');
        ablakBezarasa(kosarAblak);
        ablakMegnyitasa(profilAblak);
        return;
    }
    ablakBezarasa(kosarAblak);
    ablakMegnyitasa(fizetesAblak);
};

if (fizetesBezarGomb) {
    fizetesBezarGomb.onclick = (e) => {
        e.stopPropagation();
        ablakBezarasa(fizetesAblak);
    };
}

const fizetesUrlap = document.getElementById('fizetes-urlap');
if (fizetesUrlap) {
    fizetesUrlap.onsubmit = (e) => {
        e.preventDefault();

        const nevMezo = document.getElementById('szallitasi-nev');
        const utcaMezo = document.getElementById('szallitasi-utca');
        const hazszamMezo = document.getElementById('szallitasi-hazszam');
        const varosMezo = document.getElementById('szallitasi-varos');
        const irszMezo = document.getElementById('szallitasi-irsz');
        const emailMezo = document.getElementById('szamlazasi-email');
        const kartyaMezo = document.getElementById('kartya-szam');
        const lejaratMezo = document.getElementById('kartya-lejarat');
        const cvvMezo = document.getElementById('kartya-cvv');

        
        const nevValid = urlapEllenorzes(nevMezo);
        const utcaValid = urlapEllenorzes(utcaMezo);
        const hazszamValid = urlapEllenorzes(hazszamMezo);
        const varosValid = urlapEllenorzes(varosMezo);
        const irszValid = urlapEllenorzes(irszMezo);
        const emailValid = urlapEllenorzes(emailMezo);
        const kartyaValid = urlapEllenorzes(kartyaMezo);
        const lejaratValid = urlapEllenorzes(lejaratMezo);
        const cvvValid = urlapEllenorzes(cvvMezo);

        if (!nevValid || !utcaValid || !hazszamValid || !varosValid || !irszValid || !emailValid || !kartyaValid || !lejaratValid || !cvvValid) {
            return;
        }

        const nev = nevMezo.value.trim();
        const utca = utcaMezo.value.trim();
        const hazszam = hazszamMezo.value.trim();
        const varos = varosMezo.value.trim();
        const irsz = irszMezo.value.trim();
        const email = emailMezo.value.trim();
        const kartya = kartyaMezo.value.replace(/\s+/g, '');
        const lejarat = lejaratMezo.value.trim();
        const cvv = cvvMezo.value.trim();

        alert('Köszönjük a vásárlást! A rendelésedet feldolgozzuk.');
        ablakBezarasa(fizetesAblak);
        
        kosarTartalma.splice(0, kosarTartalma.length);
        kosarFrissitese();
    };
}

const termekek = document.querySelectorAll('.product-card');

function termekekMegjelenese() {
    termekek.forEach(termek => {
        const termekPozicio = termek.getBoundingClientRect();
        const lathatoE = (
            termekPozicio.top >= 0 &&
            termekPozicio.top <= window.innerHeight
        );

        if (lathatoE) {
            termek.style.opacity = '1';
            termek.style.transform = 'translateY(0)';
        }
    });
}

termekek.forEach(termek => {
    termek.style.opacity = '0';
    termek.style.transform = 'translateY(20px)';
});

window.addEventListener('scroll', termekekMegjelenese);
termekekMegjelenese();

function gombHullam(e) {
    const gomb = e.currentTarget;
    const hullam = document.createElement('span');
    const terulet = gomb.getBoundingClientRect();

    Object.assign(hullam.style, {
        position: 'absolute',
        borderRadius: '50%',
        backgroundColor: 'rgba(255, 255, 255, 0.3)',
        width: '100px',
        height: '100px',
        left: (e.clientX - terulet.left - 50) + 'px',
        top: (e.clientY - terulet.top - 50) + 'px',
        transform: 'scale(0)',
        animation: 'hullam 0.6s linear'
    });

    gomb.appendChild(hullam);
    setTimeout(() => hullam.remove(), 600);
}

const hullam = document.createElement('style');
hullam.textContent = `
    @keyframes hullam {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
    .btn, .add-to-cart {
        position: relative;
        overflow: hidden;
    }
`;
document.head.appendChild(hullam);

document.querySelectorAll('.btn, .add-to-cart')
    .forEach(gomb => gomb.addEventListener('click', gombHullam));

document.addEventListener('DOMContentLoaded', function() {
  
    const validationInputs = [
        'regisztracio-vezeteknev',
        'regisztracio-keresztnev', 
        'regisztracio-email',
        'regisztracio-telefon',
        'regisztracio-jelszo',
        'regisztracio-jelszo-megerosites',
        'bejelentkezes-email',
        'bejelentkezes-jelszo',
        'kartya-szam',
        'kartya-lejarat',
        'kartya-cvv',
        'szallitasi-nev',
        'szallitasi-utca',
        'szallitasi-hazszam',
        'szallitasi-varos',
        'szallitasi-irsz',
        'szamlazasi-email'
    ];

    validationInputs.forEach(inputId => {
        const input = document.getElementById(inputId);
        if (input) {
            input.addEventListener('blur', function() {
                urlapEllenorzes(this);
            });
            input.addEventListener('input', function() {
               
                const formGroup = this.closest('.form-group');
                formGroup.classList.remove('input-valid', 'input-invalid');
                const hiba = formGroup.querySelector('.hiba');
                if (hiba) {
                    hiba.remove();
                }
            });
        }
    });
});