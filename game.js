const fs = require('fs')
const { exit, exitCode } = require('process')
const readline = require('readline')
const versionapp = "1.4-fixed"

readline.emitKeypressEvents(process.stdin)
if (process.stdin.isTTY){
    process.stdin.setRawMode(true)
}

let humain = {
    name: "John",
    money: 100,
    age: 18,
    niveau: 1,
    Propriété: 0,
    stockprice: 0,
    ownedStocks: 0,
    ownedStocksPrice: 0,
}

let travail = {
    travail1: "Plombier",
    travail2: "Chauffeur",
    travail3: "Employé de bureau",
    travail4: "Analyste Financier",
    travail5: "Banquier Junior",
    travail6: "Président de Banque",
    travail7: "Vice-Président d'entreprise",
    travail8: "Gérant de Production et des Finances chez Google",
    travail9: "Bras-droit chez Amazon",
    travail10: "CEO"
}

let travailStatus = travail.travail1

function travailStatusFunction(){
    if (humain.niveau === 1){
      travailStatus = travail.travail1
    } else if (humain.niveau === 2){
      travailStatus = travail.travail2
    } else if (humain.niveau === 3){
      travailStatus = travail.travail3
    } else if (humain.niveau === 4){
      travailStatus = travail.travail4
    } else if (humain.niveau === 5){
      travailStatus = travail.travail5
    } else if (humain.niveau === 6){
      travailStatus = travail.travail6
    } else if (humain.niveau === 7){
        travailStatus = travail.travail7
    } else if (humain.niveau === 8){
        travailStatus = travail.travail8
    } else if (humain.niveau === 9){
        travailStatus = travail.travail9
    } else if (humain.niveau === 10){
        travailStatus = travail.travail10
    }
}       

let scene = "menu"
let newJobCost = 500;
let PropCost = 1500;
let salaire = 100;
let profits = 0;
let depenses = 0;
let gainBourse = 0;
let revBourse = 0;
let taxesPrice = 0;
let depensesTaxes = 0;
let gainProps = 0;
let revenus = 0;

// Badges
let millionaireBadges = false;
let milliardaireBadges = false;
let prodelaBourse = false;
let collectioneurdeProps = false;
let lancetre = false;
let bosseurPro = false;

function advanceStats(){
    // Money
    if (humain.niveau === 1){
        humain.money += 300
        newJobCost = 2500
        salaire = 300
        profits += 300
    } else if (humain.niveau === 2){
        humain.money += 800
        newJobCost = 7500
        salaire = 800
        profits += 800
    } else if (humain.niveau === 3){
        humain.money += 1200
        newJobCost = 15000
        salaire = 1200
        profits += 1200
    } else if (humain.niveau === 4){
        humain.money += 1800
        newJobCost = 35000
        salaire = 1800
        profits += 1800
    } else if (humain.niveau === 5){
        humain.money += 2500
        newJobCost = 80000
        salaire = 2500
        profits += 2500
    } else if (humain.niveau === 6){
        humain.money += 80000
        newJobCost = 1000000
        salaire = 80000
        profits += 80000
    } else if (humain.niveau === 7){
        humain.money += 10000
        newJobCost = 1500000
        salaire = 10000
        profits += 10000
    } else if (humain.niveau === 8){
        humain.money += 30000
        newJobCost = 5000000
        salaire = 30000
        profits += 30000
    } else if (humain.niveau === 9){
        humain.money += 30000
        newJobCost = 8000000
        salaire = 30000
        profits += 30000
    } else if (humain.niveau === 10){
        humain.money += 100000
        newJobCost = "Niveau Max Atteint"
        salaire = 100000
        profits += 100000
    }

    revenus = salaire + revBourse + gainProps
}

function startGame(){
    loadFile()
    humain.stockprice = 100  // FIX: Initialiser le prix de stock à 100 au lieu de 0
    gameloop = setInterval(() => {
        displayStatus()
        travailStatusFunction()
        advanceStats()
        propsGain()
        updateStock()
        actionGain()
        taxes()
        badges()
    }, 1000)
    ageLoop = setInterval(() => {
        humain.age++
    }, 5000);
}

menuStart()

function menuStart(){
    process.stdout.write('\x1Bc')
    console.log("=====================================================")
    console.log(`👤LIFE SIMULATOR BY TERORYX || Version:${versionapp}`)
    console.log("=====================================================")
    console.log("Docs📜(Bientot)")
    console.log("Github🐈‍⬛(Bientot)")
    console.log("[C]ontenu de Sauvegarde Actuel🖨️")
    console.log("======================================================")
    console.log("[R]eprendre")
    console.log("[L]Nouvelle Partie")
    console.log("[Ctrl+C]Quitter")
}

function saveContenu(){
    process.stdout.write('\x1Bc')
    loadFile()
    console.log("========================================================")
    console.log("Contenu de Sauvegarde")
    console.log(`💰Argent:${humain.money}$`)
    console.log(`👤Age:${humain.age}`)
    console.log(`💼Travail:${travailStatus}`)
    console.log(`📊Niveau:${humain.niveau}`)
    console.log(`📦Stock de Bourse:${humain.ownedStocks}`)
    console.log(`💲Prix de Stock Bourse:${humain.ownedStocksPrice}`)
    console.log(`🏠Propriété:${humain.Propriété}`)
    console.log("========================================================")
    console.log("[R]Jouer avec cette Sauvegarde")
    console.log("[L]Jouer avec une nouvelle Sauvegarde")
    console.log("[F]Retourner au Menu")
}

function displayStatus(){
    process.stdout.write('\x1Bc')
    console.log("=====================================================")
    console.log(`👤LIFE SIMULATOR || Age: ${humain.age}ans`);
    console.log(`💰Argent:${humain.money.toFixed(2)}$`)
    console.log(`💼Travail:${travailStatus}`)
    console.log(`📊Niveau:${humain.niveau}`)
    console.log(`🏠Propriété:${humain.Propriété}`)
    console.log("======================================================")
    console.log("---Actions Disponnibles---")
    console.log(`[N]ouveau Travail(Cout: ${typeof newJobCost === 'number' ? newJobCost.toLocaleString('fr') : newJobCost}$)`)
    console.log("[S]auvegarder et [Q]uitter")
    console.log(`[A]cheter une Propriete(Cout:${PropCost.toLocaleString('fr')}$)`)
    console.log("=======================================================")
    console.log(`💵Revenus:${revenus.toFixed(2)}$`)
    console.log(`📊SALAIRE:${salaire.toFixed(2)}$ Par Secondes`)
    console.log(`🧾TAXES:${taxesPrice.toFixed(2)}$ Par Secondes`)
    console.log("=======================================================")
    console.log(`📉BOURSE || 📦Stocks D'actions:${humain.ownedStocks} || Prix Actions:${humain.stockprice.toFixed(2)}$`)
    console.log(`---Actions Disponibles---`)
    console.log(`[B]Acheter une action`)
    console.log(`[V]endre une action`)
    console.log(`[D]Vendre tout`)
    console.log("----------------------------")
    console.log(`Prix de l'inventaire:${humain.ownedStocksPrice.toFixed(2)}`)
    console.log("========================================================")
    console.log("\nEntrez votre Choix:")
}

process.stdin.on('keypress',(str, key) => {
    const keyString = key.sequence || str;

    if (keyString === 'q'){
        clearInterval(gameloop)
        clearInterval(ageLoop) // FIX: Arrêter aussi le timer d'âge
        process.stdout.write('\x1Bc')
        console.log("==========================================")
        console.log("----Statisques de Fin-----")
        console.log(`💰Profits:${profits.toFixed(2)}$`)
        console.log(`📉Depenses:${depenses.toFixed(2)}$`)
        console.log(`💲Gain Bourse:${gainBourse.toFixed(2)}`)
        console.log(`👤Age:${humain.age}`)
        console.log(`💼Travail:${travailStatus}`)
        console.log("----Succés----")

        if (millionaireBadges === true){
            console.log(`Millionaire Badge💰`)
        }
        if (milliardaireBadges === true){
            console.log(`Milliardaire Badge💰`)
        }
        if (prodelaBourse === true){
            console.log(`Pro de la Bourse📉`)
        }
        if (collectioneurdeProps === true){
            console.log(`Collectionneur de Propriété🏠`)
        }
        if (lancetre === true){
            console.log(`L'ancêtre👴🏽`)
        }
        if (bosseurPro === true){
            console.log(`Bosseur Pro💼`)
        }

        console.log("===========================================")
        console.log("[S]auvegarder")
        console.log("[R]ejouer")
        console.log("[L]Nouvellle Partie")
        console.log("[Ctrl+c]Quit")
    }

    if (keyString === 'n'){
        if (humain.niveau >= 1 && humain.niveau < 10){
            if (typeof newJobCost === 'number' && humain.money >= newJobCost){
                humain.money -= newJobCost
                depenses += newJobCost // FIX: += au lieu de -=
                humain.niveau++
            } else if (typeof newJobCost === 'string'){
                console.log("Niveau Max Atteint")
            } else {
                console.log("Pas assez d'argent❌")
            }
        } else {
            console.log("Niveau Max Atteint")
        }
    }

    if (keyString === 's'){
        saveGame()
        console.log("Sauvegardé avec succès✅")
    }

    if (keyString === 'r'){
        scene = "menu"
        startGame()
    }

    if (keyString === 'a'){
        if (humain.money >= PropCost){
            humain.money -= PropCost
            depenses += PropCost // FIX: += au lieu de -=
            humain.Propriété++
        } else {
            console.log("Pas assez d'argent❌")
        }
    }

    if (keyString === '\u0003'){
        process.exit(exitCode)
    }

    if (keyString === 'l'){
        humain = {name: "John", money: 100, age: 18, niveau: 1, "Propriété": 0, "stockprice": 100, "ownedStocks": 0, "ownedStocksPrice": 0}
        saveGame()
        startGame()
    }

    if (keyString === 'b'){
        if (humain.money >= humain.stockprice){
            humain.money -= humain.stockprice
            humain.ownedStocks++
            depenses += humain.stockprice // FIX: += au lieu de -=
        }
    }

    if (keyString === 'v'){
        if (humain.ownedStocks > 0){
            humain.money += humain.stockprice
            humain.ownedStocks--
            profits += humain.stockprice
            gainBourse += humain.stockprice
        }
    }

    if (keyString === 'd'){
        if (humain.ownedStocks > 0){
            let calcBourse = humain.ownedStocks * humain.stockprice
            humain.money += calcBourse
            humain.ownedStocks = 0 // FIX: Simplifié
            profits += calcBourse
            gainBourse += calcBourse
        }
    }

    if (keyString === 'c'){
        scene = "save contenu"
        saveContenu()
    }

    if (keyString === 'f'){
        scene = "menu"
        menuStart()
    }
})

function badges(){
    if (humain.money >= 1000000){
        millionaireBadges = true
    }
    if (humain.money >= 1000000000){
        milliardaireBadges = true
    }
    if (gainBourse >= 10000){
        prodelaBourse = true
    }
    if (humain.Propriété >= 20){
        collectioneurdeProps = true
    }
    if (humain.age >= 100){
        lancetre = true
    }
    if (humain.niveau === 10){ // FIX: Vérifier le niveau au lieu du string
        bosseurPro = true
    }
}

function taxes(){
    if (humain.niveau === 1){
        taxesPrice = 100
        humain.money -= taxesPrice
        depensesTaxes += taxesPrice // FIX: += au lieu de -=
        depenses += taxesPrice // FIX: += au lieu de -=
    } else if (humain.niveau === 2){
        taxesPrice = 150
        humain.money -= taxesPrice
        depensesTaxes += taxesPrice
        depenses += taxesPrice
    } else if (humain.niveau === 3){
        taxesPrice = 200
        humain.money -= taxesPrice
        depensesTaxes += taxesPrice
        depenses += taxesPrice
    } else if (humain.niveau === 4){
        taxesPrice = 250
        humain.money -= taxesPrice
        depensesTaxes += taxesPrice
        depenses += taxesPrice
    } else if (humain.niveau === 5){
        taxesPrice = 500
        humain.money -= taxesPrice
        depensesTaxes += taxesPrice
        depenses += taxesPrice
    } else if (humain.niveau === 6){
        taxesPrice = 700
        humain.money -= taxesPrice
        depensesTaxes += taxesPrice
        depenses += taxesPrice
    } else if (humain.niveau === 7){
        taxesPrice = 950
        humain.money -= taxesPrice
        depensesTaxes += taxesPrice
        depenses += taxesPrice
    } else if (humain.niveau === 8){
        taxesPrice = 3500
        humain.money -= taxesPrice
        depensesTaxes += taxesPrice
        depenses += taxesPrice
    } else if (humain.niveau === 9){
        taxesPrice = 5000
        humain.money -= taxesPrice
        depensesTaxes += taxesPrice
        depenses += taxesPrice
    } else if (humain.niveau === 10){
        taxesPrice = 10000
        humain.money -= taxesPrice
        depensesTaxes += taxesPrice
        depenses += taxesPrice
    }
}

function updateStock(){
    let variation = (Math.random() * 1000) - 500;
    humain.stockprice += variation;
    humain.ownedStocksPrice = humain.ownedStocks * humain.stockprice

    if (humain.stockprice < 100){
        humain.stockprice = 100
    }

    if (humain.stockprice >= 5000){
        humain.stockprice -= 2000
    }
}

function actionGain(){
    let gain = humain.ownedStocksPrice * 0.01 // FIX: Réduit de 25% à 1% par seconde pour équilibrer
    humain.money += gain
    profits += gain
    revBourse = gain
}

function propsGain(){
    gainProps = 0 // FIX: Réinitialiser avant de calculer
    
    // FIX: Utiliser >= au lieu de === pour que les paliers fonctionnent correctement
    if (humain.Propriété >= 100){
        gainProps = 10000
    } else if (humain.Propriété >= 80){
        gainProps = 8000
    } else if (humain.Propriété >= 50){
        gainProps = 5000
    } else if (humain.Propriété >= 30){
        gainProps = 3000
    } else if (humain.Propriété >= 20){
        gainProps = 2000
    } else if (humain.Propriété >= 15){
        gainProps = 1500
    } else if (humain.Propriété >= 10){
        gainProps = 1000
    } else if (humain.Propriété >= 5){
        gainProps = 500
    } else if (humain.Propriété >= 1){
        gainProps = 100
    }
    
    humain.money += gainProps
    profits += gainProps
}

function saveGame(){
    const textSave = JSON.stringify(humain)
    fs.writeFileSync('save.json', textSave)
}

function loadFile(){
    if (!fs.existsSync('save.json')){
        console.log("Aucune Sauvegarde")
        humain = {name: "John", money: 100, age: 18, niveau: 1, "Propriété": 0, "stockprice": 100, "ownedStocks": 0, "ownedStocksPrice": 0}
        return humain
    }
    try {
        const loadText = fs.readFileSync('save.json', 'utf-8')
        const données = JSON.parse(loadText)
        humain = données
        return données
    } catch (erreur){
        console.log("Fichier corrompu impossible de lire")
        return null
    }
}