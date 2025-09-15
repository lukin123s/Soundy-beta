const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

//Velikost plátna
function resizeCanvas() {
    const sidebarWidth = document.querySelector(".form").offsetWidth;
    const screenWidth = window.innerWidth - sidebarWidth;
    const screenHeight = window.innerHeight;
    canvas.width = screenWidth;
    canvas.height = screenHeight;
}

//Inicializace velikosti
resizeCanvas();

window.addEventListener("resize", function() {
    resizeCanvas();
    draw();
});

//Proměná pro uložení plátna
let history = [];

//funkce pro uložení aktuální bitmapy plátna
function saveState() {
    let snapshot = JSON.stringify(objects.map(function(o) {
        let copy = {};
        for (let key in o) {
            if (o.hasOwnProperty(key)) {
                copy[key] = o[key];
            }
        }
        return copy;
    }));
    history.push(snapshot);
}

//Vypnutí contextmenu
canvas.addEventListener("contextmenu", function(event) {
    event.preventDefault();
});

//Definování základních hodnot
let selectedColor = "";
let selectedStokeColor = "";
let selectedTransparency = 1;
let selectedWidth = 2;
let selectedSize = 50;
let selectedRotation = 0;

//Tool box
let selectedShapeBox = null;

document.querySelectorAll('#shapeOptions .tool-box').forEach(function(box) {
  box.addEventListener("click", function() {
    selectedShapeBox = box.dataset.value;
    document.getElementById("shapes").value = selectedShapeBox; // synchronizace se selectem

    // zvýraznění
    document.querySelectorAll('#shapeOptions .tool-box').forEach(b => b.classList.remove('selected'));
    box.classList.add('selected');
  });
});

//Stroke box

let selectedStrokeBox = null;

document.querySelectorAll('#strokeOptions .stroke-box').forEach(function(box) {
  box.addEventListener('click', function() {
    selectedStrokeBox = box.dataset.value;
    document.getElementById('stroke').value = selectedStrokeBox; // sync se selectem
    console.log("Ohraničení:", selectedStrokeBox);

    // vizuální zvýraznění
    document.querySelectorAll('#strokeOptions .stroke-box')
      .forEach(b => b.classList.remove('selected'));
    box.classList.add('selected');
  });
});

//Color box
let selectedColorBox = null;
let selectedColorMixBox = null;

document.querySelectorAll('#colorOptions .color-box').forEach(function (box) {
  box.addEventListener("click", function () {
    selectedColorBox = box.dataset.value;
    document.getElementById("color").value = selectedColorBox; // synchronizace se selectem

    updateColor(); // aktualizace náhledu

    // zvýraznění vybrané barvy
    document.querySelectorAll('#colorOptions .color-box').forEach(function (b) {
      b.classList.remove('selected');
    });
    box.classList.add('selected');
  });
});

// Mixid barvy
document.querySelectorAll('#colorMixOptions .color-box').forEach(function (box) {
  box.addEventListener("click", function () {
    selectedColorMixBox = box.dataset.value;
    document.getElementById("colorMix").value = selectedColorMixBox; // synchronizace se selectem

    updateColor(); // aktualizace náhledu

    // zvýraznění vybrané barvy
    document.querySelectorAll('#colorMixOptions .color-box').forEach(function (b) {
      b.classList.remove('selected');
    });
    box.classList.add('selected');
  });
});

//Proměná pro uložení hodnot
let objects = [];

//Funkce pro kresbu objektů
function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < objects.length; i++) {
        let obj = objects[i];
        ctx.save();
        ctx.translate(obj.x, obj.y);
        ctx.rotate(obj.rotation * Math.PI / 180);
        ctx.globalAlpha = obj.transparency;
        ctx.lineWidth = obj.lineWidth;
        ctx.strokeStyle = obj.stroke;
        ctx.fillStyle = obj.color;

        if (obj.shape === "circle") {
            ctx.beginPath();
            ctx.arc(0, 0, obj.size, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        } else if (obj.shape === "square") {
            ctx.fillRect(-obj.size / 2, -obj.size / 2, obj.size, obj.size);
            ctx.strokeRect(-obj.size / 2, -obj.size / 2, obj.size, obj.size);
        } else if (obj.shape === "rectangle") {
            ctx.fillRect(-obj.size, -obj.size / 2, obj.size * 2, obj.size);
            ctx.strokeRect(-obj.size, -obj.size / 2, obj.size * 2, obj.size);
        } else if (obj.shape === "triangle") {
            ctx.beginPath();
            ctx.moveTo(0, -obj.size);
            ctx.lineTo(obj.size, obj.size);
            ctx.lineTo(-obj.size, obj.size);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        } else if (obj.shape === "line") {
            ctx.beginPath();
            ctx.moveTo(0, -obj.size);
            ctx.lineTo(0, obj.size);
            ctx.globalAlpha = obj.transparency;
            ctx.strokeStyle = obj.color;
            ctx.lineWidth = obj.lineWidth;
            ctx.stroke();
        } else if (obj.shape === "curve") {
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.quadraticCurveTo(obj.size / 2, -obj.size * 1.5, obj.size, 0);
            ctx.globalAlpha = obj.ransparency;      
            ctx.strokeStyle = obj.color;  
            ctx.lineWidth = obj.lineWidth; 
            ctx.stroke();
        } else if (obj.shape === "rightTriangle") {
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.lineTo(0, obj.size * 1.5);
            ctx.lineTo(obj.size * 1.5, 0);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        } else if(obj.shape === "rubber"){
        }else if(obj.shape === "synus"){
            let width = obj.size;
            let amplitude = obj.size / 2;  
            let frequency = 0.1;           

            ctx.beginPath();
            ctx.moveTo(0, 0);

            for(let x = 0; x <= width; x++){
                let y = amplitude * Math.sin(frequency * x);
                ctx.lineTo(x, y);
            }

            ctx.globalAlpha = obj.transparency;
            ctx.strokeStyle = obj.color;
            ctx.lineWidth = obj.lineWidth;
            ctx.stroke();
        }else if(obj.shape === "halfCircle"){
            ctx.beginPath();
            ctx.arc(0, 0, obj.size, Math.PI, 0, false); 
            ctx.lineTo(obj.size, 0);  
            ctx.lineTo(-obj.size, 0); 
            ctx.closePath();
            ctx.fill();
            ctx.stroke();

        }else if(obj.shape === "quaterCircle"){
             ctx.save();                    
            ctx.rotate(Math.PI);           
            ctx.beginPath();
            ctx.moveTo(0, 0);              
            ctx.arc(0, 0, obj.size, 0, Math.PI / 2, false);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
            ctx.restore();
        }else if(obj.shape === "pentagon"){
            let sides = 5;
            ctx.beginPath();
            for (let i = 0; i <= sides; i++) {
                let angle = i * 2 * Math.PI / sides - Math.PI / 2;
                let x = obj.size * Math.cos(angle);
                let y = obj.size * Math.sin(angle);
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        }else if(obj.shape === "hexagon"){
            let sides = 6;
            ctx.beginPath();
            for (let i = 0; i <= sides; i++) {
                let rotationOffset = Math.PI / 2;
                let angle = i * 2 * Math.PI / sides - Math.PI / 2 + rotationOffset;
                let x = obj.size * Math.cos(angle);
                let y = obj.size * Math.sin(angle);
                if (i === 0) ctx.moveTo(x, y);
                else ctx.lineTo(x, y);
            }
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        }else if(obj.shape === "arch"){
            ctx.beginPath();
            let offset = Math.PI;
            ctx.arc(0, 0, obj.size, Math.PI + offset, Math.PI/2 + offset, true);
            ctx.arc(0, 0, obj.size * 0.6, Math.PI/2 + offset, Math.PI + offset, false);
            ctx.closePath();
            ctx.fill();
            ctx.stroke();
        }else if(obj.shape === "oval"){
            ctx.beginPath();
            ctx.ellipse(0, 0, obj.size * 1.5, obj.size, 0, 0, Math.PI * 2);
            ctx.fill();
            ctx.stroke();
        }else if(obj.shape === "text"){
            ctx.font = `${obj.size}px Arial`;
            ctx.fillStyle = obj.color;
            ctx.globalAlpha = obj.transparency;
            ctx.textAlign = "center";
            ctx.textBaseline = "middle";
            ctx.fillText(obj.text, 0, 0);
        }else if(obj.shape === "lis"){
            let A = obj.size;        // amplituda v X
            let B = obj.size;        // amplituda v Y
            let a = 3;               // frekvence v X
            let b = 2;               // frekvence v Y
            let delta = Math.PI / 2; // fázový posun

                // Počet bodů úměrný velikosti, ale s limitem
            let points = Math.min(500, obj.size * 10);

            ctx.beginPath();
            for(let i = 0; i <= points; i++){
                let t = (i / points) * Math.PI * 2;
                let x = A * Math.sin(a * t + delta);
                let y = B * Math.sin(b * t);
                if(i === 0){
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }

            ctx.strokeStyle = obj.color;
            ctx.stroke();
        }else if(obj.shape === "spiral"){
            let turns = 5; // počet otoček
            let steps = Math.min(500, obj.size * 10); // adaptivní počet kroků
            let maxT = turns * Math.PI * 2;
            let k = obj.size / maxT; // měřítko

            ctx.beginPath();
            for(let i = 0; i <= steps; i++){
                let t = (i / steps) * maxT;
                let r = k * t;
                let x = r * Math.cos(t);
                let y = r * Math.sin(t);
                if(i === 0){
                    ctx.moveTo(x, y);
                } else {
                    ctx.lineTo(x, y);
                }
            }
            ctx.strokeStyle = obj.color;
            ctx.stroke();
        }else if (obj.shape === "random"){

            if(obj.shapeText === "circle"){
                        ctx.beginPath();
                        ctx.arc(0, 0, obj.size, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.stroke();
            }else if(obj.shapeText === "square"){
                ctx.fillRect(-obj.size / 2, -obj.size / 2, obj.size, obj.size);
                ctx.strokeRect(-obj.size / 2, -obj.size / 2, obj.size, obj.size);
            }else if(obj.shapeText === "triangle"){
                ctx.beginPath();
                ctx.moveTo(0, -obj.size);
                ctx.lineTo(obj.size, obj.size);
                ctx.lineTo(-obj.size, obj.size);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            }else if(obj.shapeText === "line"){
                ctx.beginPath();
                ctx.moveTo(0, -obj.size);
                ctx.lineTo(0, obj.size);
                ctx.globalAlpha = obj.transparency;
                ctx.strokeStyle = obj.color;
                ctx.lineWidth = obj.lineWidth;
                ctx.stroke();

            }else if(obj.shapeText === "curve"){
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.quadraticCurveTo(obj.size / 2, -obj.size * 1.5, obj.size, 0);
                ctx.globalAlpha = obj.ransparency;      
                ctx.strokeStyle = obj.color;  
                ctx.lineWidth = obj.lineWidth; 
                ctx.stroke();
            }else if(obj.shapeText === "rightTriangle"){
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.lineTo(0, obj.size * 1.5);
                ctx.lineTo(obj.size * 1.5, 0);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            }else if(obj.shapeText === "synus"){
                let width = obj.size;
                let amplitude = obj.size / 2;  
                let frequency = 0.1;           

                ctx.beginPath();
                ctx.moveTo(0, 0);

                for(let x = 0; x <= width; x++){
                    let y = amplitude * Math.sin(frequency * x);
                    ctx.lineTo(x, y);
                }

                ctx.globalAlpha = obj.transparency;
                ctx.strokeStyle = obj.color;
                ctx.lineWidth = obj.lineWidth;
                ctx.stroke();

            }else if(obj.shapeText === "halfCircle"){
                ctx.beginPath();
                ctx.arc(0, 0, obj.size, Math.PI, 0, false); 
                ctx.lineTo(obj.size, 0);  
                ctx.lineTo(-obj.size, 0); 
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            }else if(obj.shapeText === "quaterCircle"){
                 ctx.save();                    
                ctx.rotate(Math.PI);           
                ctx.beginPath();
                ctx.moveTo(0, 0);             
                ctx.arc(0, 0, obj.size, 0, Math.PI / 2, false); 
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
                ctx.restore();
            }else if(obj.shapeText === "pentagon"){
                let sides = 5;
                ctx.beginPath();
                for (let i = 0; i <= sides; i++) {
                    let angle = i * 2 * Math.PI / sides - Math.PI / 2;
                    let x = obj.size * Math.cos(angle);
                    let y = obj.size * Math.sin(angle);
                    if (i === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            }else if(obj.shapeText === "hexagon"){
                let sides = 6;
                ctx.beginPath();
                for (let i = 0; i <= sides; i++) {
                    let rotationOffset = Math.PI / 2;
                    let angle = i * 2 * Math.PI / sides - Math.PI / 2 + rotationOffset;
                    let x = obj.size * Math.cos(angle);
                    let y = obj.size * Math.sin(angle);
                    if (i === 0) ctx.moveTo(x, y);
                    else ctx.lineTo(x, y);
                }
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            }else if(obj.shapeText === "arch"){
                ctx.beginPath();
                let offset = Math.PI;
                ctx.arc(0, 0, obj.size, Math.PI + offset, Math.PI/2 + offset, true);
                ctx.arc(0, 0, obj.size * 0.6, Math.PI/2 + offset, Math.PI + offset, false);
                ctx.closePath();
                ctx.fill();
                ctx.stroke();
            }else if(obj.shapeText === "oval"){
                ctx.beginPath();
                ctx.ellipse(0, 0, obj.size * 1.5, obj.size, 0, 0, Math.PI * 2);
                ctx.fill();
                ctx.stroke();
            }else if(obj.shapeText === "text"){
                ctx.font = `${obj.size}px Arial`;
                ctx.fillStyle = obj.color;
                ctx.globalAlpha = obj.transparency;
                ctx.textAlign = "center";
                ctx.textBaseline = "middle";
                ctx.fillText(obj.text, 0, 0);
            }else if(obj.shapeText === "lis"){
                let A = obj.size;        // amplituda v X
                let B = obj.size;        // amplituda v Y
                let a = 3;               // frekvence v X
                let b = 2;               // frekvence v Y
                let delta = Math.PI / 2; // fázový posun

                    // Počet bodů úměrný velikosti, ale s limitem
                let points = Math.min(500, obj.size * 10);

                ctx.beginPath();
                for(let i = 0; i <= points; i++){
                    let t = (i / points) * Math.PI * 2;
                    let x = A * Math.sin(a * t + delta);
                    let y = B * Math.sin(b * t);
                    if(i === 0){
                        ctx.moveTo(x, y);
                    } else {
                        ctx.lineTo(x, y);
                    }
                }

                ctx.strokeStyle = obj.color;
                ctx.stroke();
            }else if(obj.shapeText === "spiral"){
                 let turns = 5; // počet otoček
                    let steps = Math.min(500, obj.size * 10); // adaptivní počet kroků
                    let maxT = turns * Math.PI * 2;
                    let k = obj.size / maxT; // měřítko

                ctx.beginPath();
                for(let i = 0; i <= steps; i++){
                    let t = (i / steps) * maxT;
                    let r = k * t;
                    let x = r * Math.cos(t);
                    let y = r * Math.sin(t);
                    if(i === 0){
                        ctx.moveTo(x, y);
                    } else {
                        ctx.lineTo(x, y);
                    }
                }
                ctx.strokeStyle = obj.color;
                ctx.stroke();

            }else if(obj.shapeText === "rectangle"){
                ctx.fillRect(-obj.size, -obj.size / 2, obj.size * 2, obj.size);
                ctx.strokeRect(-obj.size, -obj.size / 2, obj.size * 2, obj.size);
            }
    
        }

        ctx.restore()
    }
}

// Funkce pro náhodná slova
function getRandomWord(){
    let words = [
        // Japonština (50)
        "こんにちは","さようなら","ありがとう","おはよう","こんばんは",
        "ねこ","いぬ","さかな","とり","くるま",
        "でんしゃ","みず","ひと","やま","かわ",
        "そら","ほし","つき","たいよう","はな",
        "き","くも","あめ","ゆき","かぜ",
        "赤","青","緑","黄色","黒",
        "丸","四角","三角","星","ハート",
        "菱形","楕円","長方形","台形","六角形",

        // Čínština (50)
        "你好","再见","谢谢","早上好","晚上好",
        "猫","狗","鱼","鸟","车",
        "火车","水","人","山","河",
        "天空","星星","月亮","太阳","花",
        "树","云","雨","雪","风",
        "红色","蓝色","绿色","黄色","黑色",
        "圆形","方形","三角形","星形","心形",
        "菱形","椭圆","长方形","梯形","六边形",

        // Angličtina (50)
        "hello","goodbye","thanks","morning","evening",
        "cat","dog","fish","bird","car",
        "train","water","person","mountain","river",
        "sky","star","moon","sun","flower",
        "tree","cloud","rain","snow","wind",
        "red","blue","green","yellow","black",
        "circle","square","triangle","star","heart",
        "diamond","oval","rectangle","trapezoid","hexagon",

        // Čeština (50)
        "ahoj","sbohem","děkuji","dobré ráno","dobrý večer",
        "kočka","pes","ryba","pták","auto",
        "vlak","voda","člověk","hora","řeka",
        "nebe","hvězda","měsíc","slunce","květina",
        "strom","mrak","déšť","sníh","vítr",
        "červená","modrá","zelená","žlutá","černá",
        "kruh","čtverec","trojúhelník","hvězda","srdce",
        "kosočtverec","elipsa","obdélník","lichoběžník","šestiúhelník"
    ];
    let randomIndex = Math.floor(Math.random() * words.length);
    return words[randomIndex];
}

//Funkce pro výběr náhodného tvaru

function getRandomShape(){
    let shapes = ["circle", "square", "triangle", "line","curve", "rightTriangle","synus","rectangle" ,
         "halfCircle","quaterCircle","pentagon", "hexagon","arch", "oval", "text", "lis", "spiral" ]

    let random = Math.floor(Math.random() * shapes.length)
    return shapes[random]
}



//Hudební systém
function getMusic(){
    let color = document.getElementById("color");
    let colorValue = color.value;

    let colorMix = document.getElementById("colorMix");
    let colorMixValue = colorMix.value;

    let shapes = document.getElementById("shapes");
    let shapesValue = shapes.value;

    let background = document.getElementById("background");
    let backgroundValue = background.value;

    if (((shapesValue >= 1 && shapesValue <= 7) || shapesValue >= 10 && shapesValue <= 20) && (backgroundValue !=="8" && backgroundValue !=="11" && backgroundValue !=="12" && backgroundValue !== "9" && backgroundValue !== "10")) {
        if ((colorValue === "1" && (colorMixValue === "0" || colorMixValue === "1"))) {
            let black = document.getElementById("bell");
            black.currentTime = 0;
            black.play();
        }else if((colorValue === "2" && (colorMixValue === "0" || colorMixValue === "2"))){
            let piano3 = document.getElementById("piano3");

            let samples = [piano3];
            let randomIndex = Math.floor(Math.random() * samples.length);
            let whitePiano = samples[randomIndex];
            whitePiano.currentTime = 0;
            whitePiano.play();
        }else if ((colorValue === "3" && (colorMixValue === "0" || colorMixValue === "3"))) {
            let guitar1 = document.getElementById("eletric"); 

            let samples = [guitar1];
            let randomIndex = Math.floor(Math.random() * samples.length);
            let redSample = samples[randomIndex];
            redSample.currentTime = 0;
            redSample.play();
        } else if ((colorValue === "4" && (colorMixValue === "0" || colorMixValue === "4"))) {
            let flute = document.getElementById("flute"); 
            let flute2 = document.getElementById("flute2");
            
            let samples = [flute, flute2];
            let randomIndex = Math.floor(Math.random() * samples.length);
            let blueSample = samples[randomIndex];
            blueSample.currentTime = 0;
            blueSample.play();
        } else if ((colorValue === "5" && (colorMixValue === "0" || colorMixValue === "5"))) {
            let xylo = document.getElementById("xylo");
            let xylo2 = document.getElementById("xylo2")
            let xylo3 = document.getElementById("xylo3")
            let xylo4 = document.getElementById("xylo4")

            let samples = [xylo, xylo2, xylo3, xylo4];
            let randomIndex = Math.floor(Math.random() * samples.length);
            let yellowSample = samples[randomIndex];
            yellowSample.currentTime = 0;
            yellowSample.play();
        } else if ((colorValue === "2" && colorMixValue === "1") || (colorValue === "1" && colorMixValue === "2")) {
            let vibraphone = document.getElementById("vibraphone");
            let vibraphone2 = document.getElementById("vibraphone2");

            let samples = [vibraphone, vibraphone2];
            let randomIndex = Math.floor(Math.random() * samples.length);
            let greySample = samples[randomIndex];
            greySample.currentTime = 0;
            greySample.play();
        } else if ((colorValue === "3" && colorMixValue === "1") || (colorValue === "1" && colorMixValue === "3")) {
            let violin = document.getElementById("violin");
            violin.currentTime = 0;
            violin.play();
        } else if ((colorValue === "4" && colorMixValue === "1") || (colorValue === "1" && colorMixValue === "4")) {
            let darkBlue = document.getElementById("bass2");
            darkBlue.currentTime = 0;
            darkBlue.play();
        } else if ((colorValue === "5" && colorMixValue === "1") || (colorValue === "1" && colorMixValue === "5")) {
            let clarinet = document.getElementById("clarinet")

            let samples = [clarinet];
            let randomIndex = Math.floor(Math.random() * samples.length);
            let pinkSample = samples[randomIndex];
            pinkSample.currentTime = 0;
            pinkSample.play();
        } else if ((colorValue === "2" && colorMixValue === "3") || (colorValue === "3" && colorMixValue === "2")) {
            let ukulele = document.getElementById("ukulele");
            ukulele.currentTime = 0;
            ukulele.play();
        } else if ((colorValue === "2" && colorMixValue === "4") || (colorValue === "4" && colorMixValue === "2")) {
            let mysticFlute = document.getElementById("mystic")
            let mysticFlute2 = document.getElementById("mystic2")

            let samples = [mysticFlute, mysticFlute2];
            let randomIndex = Math.floor(Math.random() * samples.length);
            let lightBlueSample = samples[randomIndex];
            lightBlueSample.currentTime = 0;
            lightBlueSample.play();

        } else if ((colorValue === "2" && colorMixValue === "5") || (colorValue === "5" && colorMixValue === "2")) {
            let harp2 = document.getElementById("harp2");

            let samples = [harp2];
            let randomIndex = Math.floor(Math.random() * samples.length);
            let harpSample = samples[randomIndex];
            harpSample.currentTime = 0;
            harpSample.play();
            
        } else if ((colorValue === "3" && colorMixValue === "4") || (colorValue === "4" && colorMixValue === "3")) {
            let violinCello = document.getElementById("cello");
            violinCello.currentTime = 0;
            violinCello.play();
            
        } else if ((colorValue === "3" && colorMixValue === "5") || (colorValue === "5" && colorMixValue === "3")) {
            let trumpet = document.getElementById("trumpet");
            trumpet.currentTime = 0;
            trumpet.play();

        } else if ((colorValue === "4" && colorMixValue === "5") || (colorValue === "5" && colorMixValue === "4")) {
            let flute = document.getElementById("green")
            let flute2 = document.getElementById("green2")

            let samples = [flute, flute2];
            let randomIndex = Math.floor(Math.random() * samples.length);
            let greenSample = samples[randomIndex];
            greenSample.currentTime = 0;
            greenSample.play();


        }else if(colorValue === "6" || colorMixValue === "6"){
            let flute = document.getElementById("green");
            let flute2 = document.getElementById("green2");
            let harp = document.getElementById("harp");
            let harp2 = document.getElementById("harp2");
            let mysticFlute = document.getElementById("mystic");
            let mysticFlute2 = document.getElementById("mystic2");
            let ukulele = document.getElementById("ukulele");
            let xylo = document.getElementById("xylo");
            let xylo2 = document.getElementById("xylo2");
            let xylo3 = document.getElementById("xylo3");
            let xylo4 = document.getElementById("xylo4");
            let piano2 = document.getElementById("piano2");
            let piano3 = document.getElementById("piano3");
            let black = document.getElementById("bell");

            

            let samples = [flute, flute2, harp, harp2, mysticFlute, mysticFlute2, ukulele, xylo, xylo2, xylo3, xylo4, piano2, piano3, black];
            let randomIndex = Math.floor(Math.random() * samples.length);
            let chosenSample = samples[randomIndex];
            chosenSample.currentTime = 0;
            chosenSample.play();
        }
    }else if(((shapesValue >= 1 && shapesValue <= 7) ||  shapesValue >= 10 && shapesValue <= 20) && (backgroundValue === "9" || backgroundValue === "10")){
            if ((colorValue === "1" && (colorMixValue === "0" || colorMixValue === "1"))) {
                let black1 = document.getElementById("black");
                let black2 = document.getElementById("black2");
                let black3 = document.getElementById("black3");
                let black4 = document.getElementById("black4");
                let black5 = document.getElementById("black5");
                let black6 = document.getElementById("black6");

                let samples = [black1, black2, black3, black4, black5, black6]
                let randomIndex = Math.floor(Math.random() * samples.length);
                let chosenSample = samples[randomIndex];
                chosenSample.currentTime = 0;
                chosenSample.play();
            }else if((colorValue === "2" && (colorMixValue === "0" || colorMixValue === "2"))){
                let white = document.getElementById("white")
                let white2 = document.getElementById("white2")

                let samples = [white, white2]
                let randomIndex = Math.floor(Math.random() * samples.length);
                let chosenSample = samples[randomIndex];
                chosenSample.currentTime = 0;
                chosenSample.play();
            }else if ((colorValue === "3" && (colorMixValue === "0" || colorMixValue === "3"))) {
                let red = document.getElementById("red");
                let red2 = document.getElementById("red2");
                let red3 = document.getElementById("red3");
                let red4 = document.getElementById("red4");

                let samples = [red, red2, red3, red4]
                let randomIndex = Math.floor(Math.random() * samples.length);
                let chosenSample = samples[randomIndex];
                chosenSample.currentTime = 0;
                chosenSample.play();
            } else if ((colorValue === "4" && (colorMixValue === "0" || colorMixValue === "4"))) {
                let blue = document.getElementById("blue");
                let blue2 = document.getElementById("blue2");

                let samples = [blue, blue2]
                let randomIndex = Math.floor(Math.random() * samples.length);
                let chosenSample = samples[randomIndex];
                chosenSample.currentTime = 0;
                chosenSample.play();
            } else if ((colorValue === "5" && (colorMixValue === "0" || colorMixValue === "5"))) {
                let yellow = document.getElementById("yellow");
                let yellow2 = document.getElementById("yellow2");
                let yellow3 = document.getElementById("yellow3");

                let samples = [yellow, yellow2, yellow3]
                let randomIndex = Math.floor(Math.random() * samples.length);
                let chosenSample = samples[randomIndex];
                chosenSample.currentTime = 0;
                chosenSample.play();
            }else if ((colorValue === "2" && colorMixValue === "1") || (colorValue === "1" && colorMixValue === "2")) {
                let grey = document.getElementById("grey");
                let grey2 = document.getElementById("grey2");

                let samples = [grey, grey2]
                let randomIndex = Math.floor(Math.random() * samples.length);
                let chosenSample = samples[randomIndex];
                chosenSample.currentTime = 0;
                chosenSample.play();
            } else if ((colorValue === "3" && colorMixValue === "1") || (colorValue === "1" && colorMixValue === "3")) {
                let darkRed = document.getElementById("darkRed");
                let darkRed3 = document.getElementById("darkRed3");
                let samples = [darkRed, darkRed3]
                let randomIndex = Math.floor(Math.random() * samples.length);
                let chosenSample = samples[randomIndex];
                chosenSample.currentTime = 0;
                chosenSample.play();
            } else if ((colorValue === "4" && colorMixValue === "1") || (colorValue === "1" && colorMixValue === "4")) {
                let darkBlue = document.getElementById("darkBlue");
                let darkBlue2 = document.getElementById("darkBlue2");
                let darkBlue3 = document.getElementById("darkBlue3");
                let samples = [darkBlue, darkBlue2, darkBlue3]
                let randomIndex = Math.floor(Math.random() * samples.length);
                let chosenSample = samples[randomIndex];
                chosenSample.currentTime = 0;
                chosenSample.play();
            } else if ((colorValue === "5" && colorMixValue === "1") || (colorValue === "1" && colorMixValue === "5")) {
                let olive = document.getElementById("olive");
                let olive2 = document.getElementById("olive2");
                let samples = [olive, olive2]
                let randomIndex = Math.floor(Math.random() * samples.length);
                let chosenSample = samples[randomIndex];
                chosenSample.currentTime = 0;
                chosenSample.play();
            } else if ((colorValue === "2" && colorMixValue === "3") || (colorValue === "3" && colorMixValue === "2")) {
                let pink =document.getElementById("pink");
                let pink2 = document.getElementById("pink2");
                let pink3 =document.getElementById("pink3");
                let pink4 =document.getElementById("pink4");
                let samples = [pink, pink2, pink3, pink4]
                let randomIndex = Math.floor(Math.random() * samples.length);
                let chosenSample = samples[randomIndex];
                chosenSample.currentTime = 0;
                chosenSample.play();
            } else if ((colorValue === "2" && colorMixValue === "4") || (colorValue === "4" && colorMixValue === "2")) {
                let lightBlue = document.getElementById("lightBlue");
                let lightBlue2 = document.getElementById("lightBlue2");
                let lightBlue3 = document.getElementById("lightBlue3");
                let samples = [lightBlue, lightBlue2, lightBlue3]
                let randomIndex = Math.floor(Math.random() * samples.length);
                let chosenSample = samples[randomIndex];
                chosenSample.currentTime = 0;
                chosenSample.play();
            } else if ((colorValue === "2" && colorMixValue === "5") || (colorValue === "5" && colorMixValue === "2")) {
                let cream = document.getElementById("cream");
                let cream2 = document.getElementById("cream2");
                let cream3 = document.getElementById("cream3");
                let samples = [cream, cream2, cream3]
                let randomIndex = Math.floor(Math.random() * samples.length);
                let chosenSample = samples[randomIndex];
                chosenSample.currentTime = 0;
                chosenSample.play();
            } else if ((colorValue === "3" && colorMixValue === "4") || (colorValue === "4" && colorMixValue === "3")) {
                let violet = document.getElementById("violet");
                let violet2 = document.getElementById("violet2");
                let violet3 = document.getElementById("violet3");
                let samples = [violet, violet2, violet3]
                let randomIndex = Math.floor(Math.random() * samples.length);
                let chosenSample = samples[randomIndex];
                chosenSample.currentTime = 0;
                chosenSample.play();
            } else if ((colorValue === "3" && colorMixValue === "5") || (colorValue === "5" && colorMixValue === "3")) {
                let orange =document.getElementById("orange");
                let orange2 = document.getElementById("orange2");
                let orange3 = document.getElementById("orange3");
                let samples = [orange, orange2, orange3]
                let randomIndex = Math.floor(Math.random() * samples.length);
                let chosenSample = samples[randomIndex];
                chosenSample.currentTime = 0;
                chosenSample.play();
            } else if ((colorValue === "4" && colorMixValue === "5") || (colorValue === "5" && colorMixValue === "4")) {
                let green = document.getElementById("green11");
                let green2 = document.getElementById("green12");
                let green3 = document.getElementById("green13");
                let green4 = document.getElementById("green14");
                let samples = [green, green2, green3, green4]
                let randomIndex = Math.floor(Math.random() * samples.length);
                let chosenSample = samples[randomIndex];
                chosenSample.currentTime = 0;
                chosenSample.play();
            }else if (colorValue === "6" || colorMixValue === "6"){
                let black1 = document.getElementById("black");
                let black2 = document.getElementById("black2");
                let black3 = document.getElementById("black3");
                let black4 = document.getElementById("black4");
                let black5 = document.getElementById("black5");
                let black6 = document.getElementById("black6");
                let green = document.getElementById("green11");
                let green2 = document.getElementById("green12");
                let green3 = document.getElementById("green13");
                let green4 = document.getElementById("green14");
                let orange =document.getElementById("orange");
                let orange2 = document.getElementById("orange2");
                let orange3 = document.getElementById("orange3");
                let violet = document.getElementById("violet");
                let violet2 = document.getElementById("violet2");
                let violet3 = document.getElementById("violet3");
                let cream = document.getElementById("cream");
                let cream2 = document.getElementById("cream2");
                let cream3 = document.getElementById("cream3");
                let lightBlue = document.getElementById("lightBlue");
                let lightBlue2 = document.getElementById("lightBlue2");
                let lightBlue3 = document.getElementById("lightBlue3");
                let pink =document.getElementById("pink");
                let pink2 = document.getElementById("pink2");
                let pink3 =document.getElementById("pink3");
                let pink4 =document.getElementById("pink4");
                let olive = document.getElementById("olive");
                let olive2 = document.getElementById("olive2");
                let darkBlue = document.getElementById("darkBlue");
                let darkBlue2 = document.getElementById("darkBlue2");
                let darkBlue3 = document.getElementById("darkBlue3");
                let grey = document.getElementById("grey");
                let grey2 = document.getElementById("grey2");
                let yellow = document.getElementById("yellow");
                let yellow2 = document.getElementById("yellow2");
                let yellow3 = document.getElementById("yellow3");
                let blue = document.getElementById("blue");
                let blue2 = document.getElementById("blue2");
                let white = document.getElementById("white");
                let white2 = document.getElementById("white2");
                let red = document.getElementById("red");
                let red2 = document.getElementById("red2");
                let red3 = document.getElementById("red3");
                let red4 = document.getElementById("red4");

                let samples = [
                    black1, black2, black3, black4, black5, black6,
                    green, green2, green3, green4,
                    orange, orange2, orange3,
                    violet, violet2, violet3,
                    cream, cream2, cream3,
                    lightBlue, lightBlue2, lightBlue3,
                    pink, pink2, pink3, pink4,
                    olive, olive2,
                    darkBlue, darkBlue2, darkBlue3,
                    grey, grey2,
                    yellow, yellow2, yellow3,
                    blue, blue2,
                    white, white2,
                    red, red2, red3, red4
                ];
                let randomIndex = Math.floor(Math.random() * samples.length);
                let chosenSample = samples[randomIndex];
                chosenSample.currentTime = 0;
                chosenSample.play();


            }
    }else if(((shapesValue >= 1 && shapesValue <= 7) ||  shapesValue >= 10 && shapesValue <= 20) && (backgroundValue === "8" || backgroundValue === "11" || backgroundValue === "12")){
        if ((colorValue === "1" && (colorMixValue === "0" || colorMixValue === "1"))) {
                let chord = document.getElementById("jazz");
                chord.currentTime = 0;
                chord.play();
            }else if((colorValue === "2" && (colorMixValue === "0" || colorMixValue === "2"))){
                let chord = document.getElementById("jazz2");
                chord.currentTime = 0;
                chord.play();
            }else if ((colorValue === "3" && (colorMixValue === "0" || colorMixValue === "3"))) {
                let chord = document.getElementById("jazz3");
                chord.currentTime = 0;
                chord.play();
            } else if ((colorValue === "4" && (colorMixValue === "0" || colorMixValue === "4"))) {
                let chord = document.getElementById("jazz4");
                chord.currentTime = 0;
                chord.play();
            } else if ((colorValue === "5" && (colorMixValue === "0" || colorMixValue === "5"))) {
                let chord = document.getElementById("jazz5");
                chord.currentTime = 0;
                chord.play();
            }else if ((colorValue === "2" && colorMixValue === "1") || (colorValue === "1" && colorMixValue === "2")) {
                let chord = document.getElementById("jazz6");
                chord.currentTime = 0;
                chord.play();
            } else if ((colorValue === "3" && colorMixValue === "1") || (colorValue === "1" && colorMixValue === "3")) {
                let chord = document.getElementById("jazz7");
                chord.currentTime = 0;
                chord.play();
            } else if ((colorValue === "4" && colorMixValue === "1") || (colorValue === "1" && colorMixValue === "4")) {
                let chord = document.getElementById("jazz8");
                chord.currentTime = 0;
                chord.play();
            } else if ((colorValue === "5" && colorMixValue === "1") || (colorValue === "1" && colorMixValue === "5")) {
                let chord = document.getElementById("jazz9");
                chord.currentTime = 0;
                chord.play();
            } else if ((colorValue === "2" && colorMixValue === "3") || (colorValue === "3" && colorMixValue === "2")) {
                let chord = document.getElementById("jazz10");
                chord.currentTime = 0;
                chord.play();
            } else if ((colorValue === "2" && colorMixValue === "4") || (colorValue === "4" && colorMixValue === "2")) {
                let chord = document.getElementById("jazz11");
                chord.currentTime = 0;
                chord.play();
            } else if ((colorValue === "2" && colorMixValue === "5") || (colorValue === "5" && colorMixValue === "2")) {
                let chord = document.getElementById("jazz12");
                chord.currentTime = 0;
                chord.play();
            } else if ((colorValue === "3" && colorMixValue === "4") || (colorValue === "4" && colorMixValue === "3")) {
                let chord = document.getElementById("jazz13");
                chord.currentTime = 0;
                chord.play();
            } else if ((colorValue === "3" && colorMixValue === "5") || (colorValue === "5" && colorMixValue === "3")) {
                let chord = document.getElementById("jazz14");
                chord.currentTime = 0;
                chord.play();
            } else if ((colorValue === "4" && colorMixValue === "5") || (colorValue === "5" && colorMixValue === "4")) {
                let chord = document.getElementById("jazz15");
                chord.currentTime = 0;
                chord.play();
            }else if(colorValue === "6" || colorMixValue === "6"){
                let chord = document.getElementById("jazz");
                let chord2 = document.getElementById("jazz2");
                let chord3 = document.getElementById("jazz3");
                let chord4 = document.getElementById("jazz4");
                let chord5 = document.getElementById("jazz5");
                let chord6 = document.getElementById("jazz6");
                let chord7 = document.getElementById("jazz7");
                let chord8 = document.getElementById("jazz8");
                let chord9 = document.getElementById("jazz9");
                let chord10 = document.getElementById("jazz10");
                let chord11 = document.getElementById("jazz11");
                let chord12 = document.getElementById("jazz12");
                let chord13 = document.getElementById("jazz13");
                let chord14 = document.getElementById("jazz14");
                let chord15 = document.getElementById("jazz15");
                
                let samples = [chord, chord2, chord3, chord4, chord5, chord6, chord7, chord8, chord9, chord10, chord11, chord12, chord13, chord14, chord15];
                let randomIndex = Math.floor(Math.random() * samples.length);
                let chosenSample = samples[randomIndex];
                chosenSample.currentTime = 0;
                chosenSample.play();
            }
    }
}

// Mazání objektů, guma
canvas.addEventListener("mousedown", function(event) {
    let shapeTool = document.getElementById("shapes");
    let shapeToolValue = shapeTool.value;

    // Guma funguje pouze při levém kliknutí a když je zvolená Guma
    if (event.button === 0 && shapeToolValue === "8"){
        const rect = canvas.getBoundingClientRect();
        const mouseX = event.clientX - rect.left;
        const mouseY = event.clientY - rect.top;

        // Projdi objekty odzadu (nejvyšší objekt jako první)
        for (let i = objects.length - 1; i >= 0; i--) {
            let obj = objects[i];
            let dx = mouseX - obj.x;
            let dy = mouseY - obj.y;

            // Pokud je kurzor v dosahu objektu (vzdálenost menší než velikost)
            if (Math.sqrt(dx * dx + dy * dy) < obj.size) {
                saveState();
                objects.splice(i, 1); // smaž objekt
                draw();
                break;
            }
        }
    }
});

//Funkce pro mazání objektů, dotyk
canvas.addEventListener("touchstart", function(event) {
    let shapeTool = document.getElementById("shapes");
    let shapeToolValue = shapeTool.value;

    // Guma funguje pouze při kliknutí na display, když je zvolena možnost gumy
    if (shapeToolValue === "8"){
        let touch = event.touches[0];
        let rect = canvas.getBoundingClientRect();
        let touchX = touch.clientX - rect.left;
        let touchY = touch.clientY - rect.top;

        // Projdi objekty odzadu (nejvyšší objekt jako první)
        for (let i = objects.length - 1; i >= 0; i--) {
            let obj = objects[i];
            let dx = touchX - obj.x;
            let dy = touchY - obj.y;

            if (Math.sqrt(dx * dx + dy * dy) < obj.size) {
                saveState();
                objects.splice(i, 1);
                draw();
                break;
            }
        }
    }
}, { passive: false });



//Funkce pro získání barev
function getColorValue() {

    //Výběr barev
    let color = document.getElementById("color");
    let colorValue = color.value;

    //Mixidová hodnota barvy
    let colorMix = document.getElementById("colorMix");
    let colorMixValue = colorMix.value;

    //Barvy
    if ((colorValue === "1" && (colorMixValue === "0" || colorMixValue === "1"))) {
        return "black"; // černá
    } else if ((colorValue === "2" && (colorMixValue === "0" || colorMixValue === "2"))) {
        return "white"; // bílá
    } else if ((colorValue === "3" && (colorMixValue === "0" || colorMixValue === "3"))) {
        return "#ff0000"; // červená
    } else if ((colorValue === "4" && (colorMixValue === "0" || colorMixValue === "4"))) {
        return "blue"; // modrá
    } else if ((colorValue === "5" && (colorMixValue === "0" || colorMixValue === "5"))) {
        return "yellow"; // žlutá
    } else if ((colorValue === "2" && colorMixValue === "1") || (colorValue === "1" && colorMixValue === "2")) {
        return "#808080"; // šedá
    } else if ((colorValue === "3" && colorMixValue === "1") || (colorValue === "1" && colorMixValue === "3")) {
        return "#722F37"; // tmavě červená
    } else if ((colorValue === "4" && colorMixValue === "1") || (colorValue === "1" && colorMixValue === "4")) {
        return "#151E2E"; // tmavě modrá
    } else if ((colorValue === "5" && colorMixValue === "1") || (colorValue === "1" && colorMixValue === "5")) {
        return "#665C1E"; // olivová
    } else if ((colorValue === "2" && colorMixValue === "3") || (colorValue === "3" && colorMixValue === "2")) {
        return "#F2A0A1"; // růžová
    } else if ((colorValue === "2" && colorMixValue === "4") || (colorValue === "4" && colorMixValue === "2")) {
        return "#5B84B1"; // světle modrá
    } else if ((colorValue === "2" && colorMixValue === "5") || (colorValue === "5" && colorMixValue === "2")) {
        return "#FFF3B0"; // krémová
    } else if ((colorValue === "3" && colorMixValue === "4") || (colorValue === "4" && colorMixValue === "3")) {
        return "#642E6E"; // fialová
    } else if ((colorValue === "3" && colorMixValue === "5") || (colorValue === "5" && colorMixValue === "3")) {
        return "#ffa500"; // oranžová
    } else if ((colorValue === "4" && colorMixValue === "5") || (colorValue === "5" && colorMixValue === "4")) {
        return "#8F943C"; // zelená
    } else if (colorValue === "6" && colorMixValue !== "6") {
        return random(); // náhodná barva
    } else if(colorMixValue === "6"){
        let colors = ["black", "#808080", "#7A1A1A", "#151E2E", "#665C1E", "white", "#F2A0A1", "#5B84B1", "#FFF3B0",
             "red", "#642E6E", "#F15A24", "blue", "#8F943C", "yellow"];
        return colors[Math.floor(Math.random() * colors.length)];
    }
}

//Random funkce pro barvy
function random() {
    let colorValue = document.getElementById("color").value;
    let colorMixValue = document.getElementById("colorMix").value;

    if(colorValue === "6" && colorMixValue === "0"){
        let colors = ["black", "blue", "red", "yellow"];
        return colors[Math.floor(Math.random() * colors.length)];
    }if(colorValue === "6" && colorMixValue === "1"){
        let colors = ["black","	#808080", "#7A1A1A", "#151E2E", "#665C1E"];
        return colors[Math.floor(Math.random() * colors.length)];
    }if(colorValue === "6" && colorMixValue === "2"){
        let colors = ["white", "#808080", "#F2A0A1", "#5B84B1", "#FFF3B0"];
        return colors[Math.floor(Math.random() * colors.length)];
    }if(colorValue === "6" && colorMixValue === "3"){
        let colors = ["red", "#7A1A1A", "#F2A0A1", "#642E6E", "#F15A24"];
        return colors[Math.floor(Math.random() * colors.length)];
    }if(colorValue === "6" && colorMixValue === "4"){
        let colors = ["blue", "#151E2E", "#5B84B1", "#642E6E", "#8F943C"];
        return colors[Math.floor(Math.random() * colors.length)];
    }if(colorValue === "6" && colorMixValue === "5"){
        let colors = ["yellow", "#665C1E", "#FFF3B0", "#F15A24", "#8F943C"];
        return colors[Math.floor(Math.random() * colors.length)];
    }
       
}

//Proměné pro přesun objektů po plátně 
let draggedObject = null;
let dragOffsetX = 0;
let dragOffsetY = 0;

//Funkce pro vytváření a přesun tvarů - ovládání myší
canvas.addEventListener("mousedown", function(event) {
    let rect = canvas.getBoundingClientRect();
    let x = event.clientX - rect.left;
    let y = event.clientY - rect.top;

    //Hodnota tvarů
    let shape = document.getElementById("shapes");
    let shapeValue = shape.value;

    if (event.button === 0 && shapeValue !== "9") {
        //Hodnota tvarů
        let shape = document.getElementById("shapes");
        let shapeValue = shape.value;
        selectedColor = getColorValue();
        
        //Funkce pro výběr barvy ohraničení
        let selectedStokeColorElement = document.getElementById("stroke");
        let selectedStokeColorValue = selectedStokeColorElement.value

        if(selectedStokeColorValue === "1"){
            selectedStokeColor = "black"
        }else if(selectedStokeColorValue === "2"){
            selectedStokeColor = "rgba(0, 0, 0, 0)"
        }

        //uložení stavu plátna
        saveState();

        let shapeName = "";
        if (shapeValue === "1") shapeName = "circle";
        else if (shapeValue === "2") shapeName = "square";
        else if (shapeValue === "3") shapeName = "rectangle";
        else if (shapeValue === "4") shapeName = "triangle";
        else if (shapeValue === "5") shapeName = "rightTriangle";
        else if (shapeValue === "6") shapeName = "line";
        else if (shapeValue === "7") shapeName = "curve";
        else if (shapeValue === "8") shapeName = "rubber";
        else if (shapeValue === "10") shapeName = "synus";
        else if (shapeValue === "11") shapeName = "halfCircle";
        else if (shapeValue === "12") shapeName = "quaterCircle";
        else if (shapeValue === "13") shapeName = "pentagon";
        else if (shapeValue === "14") shapeName = "hexagon";
        else if (shapeValue === "15") shapeName = "arch";
        else if (shapeValue === "16") shapeName = "oval";
        else if(shapeValue === "17") shapeName = "text";
        else if(shapeValue === "18") shapeName = "lis";
        else if(shapeValue === "19") shapeName = "spiral";
        else if(shapeValue === "20") shapeName = "random";

        

        objects.push({
            x: x,
            y: y,
            shape: shapeName,
            color: selectedColor,
            stroke: selectedStokeColor,
            transparency: selectedTransparency,
            lineWidth: selectedWidth,
            size: Number(selectedSize),
            rotation: selectedRotation,
            text: getRandomWord(),
            shapeText: getRandomShape(),

        });

        draw();
        getMusic();

    } else if (event.button === 2 || (event.button === 0 && shapeValue === "9")) {
        // Přesun objektu
        saveState();

        let mouseX = x;
        let mouseY = y;

        draggedObject = null;
        for (let i = objects.length - 1; i >= 0; i--) {
            let obj = objects[i];
            let dx = mouseX - obj.x;
            let dy = mouseY - obj.y;
            if (Math.sqrt(dx * dx + dy * dy) < obj.size) {
                draggedObject = obj;
                dragOffsetX = dx;
                dragOffsetY = dy;
                break;
            }
        }
    }
});

//Funkce pro přesun objektu
canvas.addEventListener("mousemove", function(event) {
    if (!draggedObject) return;
    let rect = canvas.getBoundingClientRect();
    let mouseX = event.clientX - rect.left;
    let mouseY = event.clientY - rect.top;

    draggedObject.x = mouseX - dragOffsetX;
    draggedObject.y = mouseY - dragOffsetY;
    draw();
});

//Funkce pro uvolnění objektů, ukončení akce přesunu
canvas.addEventListener("mouseup", function(event) {
    //Hodnota tvarů
    let shape = document.getElementById("shapes");
    let shapeValue = shape.value;

    if (event.button === 2 || (event.button === 0 && shapeValue === "9")) {
        draggedObject = null;
    } 
});

// Dotykový začátek (vytvoření nebo přesun)
canvas.addEventListener("touchstart", function(event) {
    event.preventDefault(); // zabrání posouvání stránky

    let touch = event.touches[0];
    let rect = canvas.getBoundingClientRect();
    let x = touch.clientX - rect.left;
    let y = touch.clientY - rect.top;

    let shape = document.getElementById("shapes");
    let shapeValue = shape.value;

    if (shapeValue !== "9") {
        selectedColor = getColorValue();

        let selectedStokeColorElement = document.getElementById("stroke");
        let selectedStokeColorValue = selectedStokeColorElement.value;

        if (selectedStokeColorValue === "1") {
            selectedStokeColor = "black";
        } else if (selectedStokeColorValue === "2") {
            selectedStokeColor = "rgba(0, 0, 0, 0)";
        }

        saveState();

        let shapeName = "";
        if (shapeValue === "1") shapeName = "circle";
        else if (shapeValue === "2") shapeName = "square";
        else if (shapeValue === "3") shapeName = "rectangle";
        else if (shapeValue === "4") shapeName = "triangle";
        else if (shapeValue === "5") shapeName = "rightTriangle";
        else if (shapeValue === "6") shapeName = "line";
        else if (shapeValue === "7") shapeName = "curve";
        else if (shapeValue === "8") shapeName = "rubber";
        else if (shapeValue === "10") shapeName = "synus";
        else if (shapeValue === "11") shapeName = "halfCircle";
        else if (shapeValue === "12") shapeName = "quaterCircle";
        else if (shapeValue === "13") shapeName = "pentagon";
        else if (shapeValue === "14") shapeName = "hexagon";
        else if (shapeValue === "15") shapeName = "arch";
        else if (shapeValue === "16") shapeName = "oval";
        else if(shapeValue === "17") shapeName = "text";
        else if(shapeValue === "18") shapeName = "lis";
        else if(shapeValue === "19") shapeName = "spiral";
        else if(shapeValue === "20") shapeName = "random";

        objects.push({
            x: x,
            y: y,
            shape: shapeName,
            color: selectedColor,
            stroke: selectedStokeColor,
            transparency: selectedTransparency,
            lineWidth: selectedWidth,
            size: Number(selectedSize),
            rotation: selectedRotation,
            text: getRandomWord(),
            shapeText: getRandomShape(),
        });

        draw();
        getMusic()
    } else {
        // Přesun
        saveState();

        let mouseX = x;
        let mouseY = y;

        draggedObject = null;
        for (let i = objects.length - 1; i >= 0; i--) {
            let obj = objects[i];
            let dx = mouseX - obj.x;
            let dy = mouseY - obj.y;
            if (Math.sqrt(dx * dx + dy * dy) < obj.size) {
                draggedObject = obj;
                dragOffsetX = dx;
                dragOffsetY = dy;
                break;
            }
        }
    }
}, { passive: false });

// Přesun objektu prstem
canvas.addEventListener("touchmove", function(event) {
    if (!draggedObject) return;

    let touch = event.touches[0];
    let rect = canvas.getBoundingClientRect();
    let mouseX = touch.clientX - rect.left;
    let mouseY = touch.clientY - rect.top;

    draggedObject.x = mouseX - dragOffsetX;
    draggedObject.y = mouseY - dragOffsetY;
    draw();
}, { passive: false });

// Ukončení přesunu objektu prstem
canvas.addEventListener("touchend", function(event) {
    let shape = document.getElementById("shapes");
    let shapeValue = shape.value;

    if (shapeValue === "9") {
        draggedObject = null;
    }
}, { passive: false });

//Grafická aktulizace posuvníku podle hodnoty u všech posuvníků
let activeColor = "blueviolet";
let inactiveColor = "#ddd";

//Nastavení velikosti
//Získání posuvníku a získání hodnoty velikosti
let transparencySlider = document.getElementById("transparency");
let transparencyDisplayValue = document.getElementById("transparencyValue");

//Aktulizace hodnoty podle posuvníku
transparencySlider.addEventListener("input", function(){
    selectedTransparency = transparencySlider.value;
    transparencyDisplayValue.textContent = selectedTransparency;
    let ratio = (this.value - this.min) / (this.max - this.min) * 100;
    this.style.background = `linear-gradient(90deg, ${activeColor} ${ratio}%, ${inactiveColor} ${ratio}%)`
})

//Nastavení šířky
//Získání hodnot šířky
let widthSlider = document.getElementById("width");
let widthValueDisplay = document.getElementById("widthValue")

//Defaltní velikost
widthSlider.addEventListener("input", function(){
    selectedWidth = widthSlider.value;
    widthValueDisplay.textContent = selectedWidth;
    let ratio = (this.value - this.min) / (this.max - this.min) * 100;
    this.style.background = `linear-gradient(90deg, ${activeColor} ${ratio}%, ${inactiveColor} ${ratio}%)`
})

//Nastavení velikosti
// Získání posuvníku a zobrazení velikosti
let sizeSlider = document.getElementById("size");
let sizeValueDisplay = document.getElementById("sizeValue");

//Aktualizace velikosti tvaru podle posuvníku
sizeSlider.addEventListener("input", function () {
    selectedSize = sizeSlider.value;
    selectedSize2 = 2 * sizeSlider.value;
    sizeValueDisplay.textContent = selectedSize;
    let ratio = (this.value - this.min) / (this.max - this.min) * 100;
    this.style.background = `linear-gradient(90deg, ${activeColor} ${ratio}%, ${inactiveColor} ${ratio}%)`
});

//Rotace
//Získání posuvníku a hodnoty rotace
let rotationSlider = document.getElementById("rotation");
let rotationValueDisplay = document.getElementById("rotationValue");

//Aktualizace hodnoty rotace
rotationSlider.addEventListener("input", function () {
    selectedRotation = parseInt(rotationSlider.value);
    rotationValueDisplay.textContent = selectedRotation + "°";
    let ratio = (this.value - this.min) / (this.max - this.min) * 100;
    this.style.background = `linear-gradient(90deg, ${activeColor} ${ratio}%, ${inactiveColor} ${ratio}%)`
});

//Funkce pro dynamickou barevnou paletu
let colorSelect = document.getElementById("color");
let colorMix = document.getElementById("colorMix");
let colorPreview = document.getElementById("colorPreview");

//Seznam jednotlivých barev
function updateColor() {
    let colorValue = colorSelect.value;
    let colorMixValue = colorMix.value;

    if ((colorValue === "1" && (colorMixValue === "0" || colorMixValue === "1"))) {
        colorPreview.style.background = "black"; // černá
    } else if ((colorValue === "2" && (colorMixValue === "0" || colorMixValue === "2"))) {
        colorPreview.style.background = "white"; // bílá
    } else if ((colorValue === "3" && (colorMixValue === "0" || colorMixValue === "3"))) {
        colorPreview.style.background = "#ff0000"; // červená
    } else if ((colorValue === "4" && (colorMixValue === "0" || colorMixValue === "4"))) {
        colorPreview.style.background = "blue"; // modrá
    } else if ((colorValue === "5" && (colorMixValue === "0" || colorMixValue === "5"))) {
        colorPreview.style.background = "yellow"; // žlutá
    } else if ((colorValue === "2" && colorMixValue === "1") || (colorValue === "1" && colorMixValue === "2")) {
        colorPreview.style.background = "#808080"; // šedá
    } else if ((colorValue === "3" && colorMixValue === "1") || (colorValue === "1" && colorMixValue === "3")) {
        colorPreview.style.background = "#722F37"; // tmavě červená
    } else if ((colorValue === "4" && colorMixValue === "1") || (colorValue === "1" && colorMixValue === "4")) {
        colorPreview.style.background = "#151E2E"; // tmavě modrá
    } else if ((colorValue === "5" && colorMixValue === "1") || (colorValue === "1" && colorMixValue === "5")) {
        colorPreview.style.background = "#665C1E"; // olivová
    } else if ((colorValue === "2" && colorMixValue === "3") || (colorValue === "3" && colorMixValue === "2")) {
        colorPreview.style.background = "#F2A0A1"; // růžová
    } else if ((colorValue === "2" && colorMixValue === "4") || (colorValue === "4" && colorMixValue === "2")) {
        colorPreview.style.background = "#5B84B1"; // světle modrá
    } else if ((colorValue === "2" && colorMixValue === "5") || (colorValue === "5" && colorMixValue === "2")) {
        colorPreview.style.background = "#FFF3B0"; // krémová
    } else if ((colorValue === "3" && colorMixValue === "4") || (colorValue === "4" && colorMixValue === "3")) {
        colorPreview.style.background = "#642E6E"; // fialová
    } else if ((colorValue === "3" && colorMixValue === "5") || (colorValue === "5" && colorMixValue === "3")) {
        colorPreview.style.background = "#ffa500"; // oranžová
    } else if ((colorValue === "4" && colorMixValue === "5") || (colorValue === "5" && colorMixValue === "4")) {
        colorPreview.style.background = "#8F943C"; // zelená
    }else if(colorMixValue === "6"){
        colorPreview.style.background = "linear-gradient(45deg, red, blue)";
    }else if(colorValue === "6" && colorMixValue === "0"){
        colorPreview.style.background = "linear-gradient(45deg, rgba(0,0,255,1), rgba(255,0,0,1), rgba(255,255,0,1))";
    }else if(colorValue === "6" && colorMixValue === "1"){
        colorPreview.style.background = "linear-gradient(45deg, rgba(0,0,0,1), rgba(128,128,128,1))";
    }else if(colorValue === "6" && colorMixValue === "2"){
        colorPreview.style.background = "linear-gradient(45deg, rgba(255,255,255,1), rgba(91,132,177,1))";
    }else if(colorValue === "6" && colorMixValue === "3"){
        colorPreview.style.background = "linear-gradient(45deg, rgba(255,0,0,1), rgba(242,160,161,1))";
    }else if(colorValue === "6" && colorMixValue === "4"){
        colorPreview.style.background = "linear-gradient(45deg, rgba(0,0,255,1), rgba(100,46,110,1))";
    }else if(colorValue === "6" && colorMixValue === "5"){
        colorPreview.style.background = "linear-gradient(45deg, rgba(255,255,0,1), rgba(143,148,60,1))";
    }
}

//Pozadí
background.addEventListener("change", function () {
    let backgroundValue = background.value;

    //Funkce pro změnu pozadí
    if (backgroundValue === "1") {
        canvas.style.backgroundColor = "#ecf0f1";
        canvas.style.border = "4px solid #2c3e50";
        canvas.style.backgroundImage = "";
    } else if (backgroundValue === "2") {
        canvas.style.backgroundColor = "#000000";
        canvas.style.border = "4px solid #ecf0f1";
        canvas.style.backgroundImage = "";
    } else if (backgroundValue === "3") {
        canvas.style.backgroundImage = "url('Img/Checkboard.jfif')";
        canvas.style.backgroundSize = "cover";
        canvas.style.backgroundColor = "";
    } else if (backgroundValue === "4") {
        canvas.style.backgroundImage = "url('Img/Dots.png')";
        canvas.style.backgroundSize = "cover";
        canvas.style.backgroundColor = "";
    } else if (backgroundValue === "5") {
        canvas.style.backgroundImage = "url('Img/Paint.png')";
        canvas.style.backgroundSize = "cover";
        canvas.style.backgroundColor = "";
    } else if (backgroundValue === "6"){
        canvas.style.backgroundImage = "url('Img/DNA.png')";
        canvas.style.backgroundSize = "cover";
        canvas.style.backgroundColor = "";
    }else if (backgroundValue === "7"){
        canvas.style.backgroundImage = "url('Img/cornered-stairs.png')";
        canvas.style.backgroundSize = "cover";
        canvas.style.backgroundColor = "";
    }else if (backgroundValue === "8"){
        canvas.style.backgroundImage = "url('Img/large-triangles.png')";
        canvas.style.backgroundSize = "cover";
        canvas.style.backgroundColor = "";
    }else if(backgroundValue === "9"){
        canvas.style.backgroundColor = "#ecf0f1";
        canvas.style.border = "4px solid #2c3e50";
        canvas.style.backgroundImage = "";
    }else if(backgroundValue === "10"){
        canvas.style.backgroundImage = "url('Img/Ashes.jpg')";
        canvas.style.backgroundSize = "cover";
        canvas.style.backgroundColor = "";
    }else if (backgroundValue === "11") {
        canvas.style.backgroundColor = "#ecf0f1";
        canvas.style.border = "4px solid #2c3e50";
        canvas.style.backgroundImage = "";
    }else if(backgroundValue === "12"){
        canvas.style.backgroundImage = "url('Img/IMG_0310.png')";
        canvas.style.backgroundSize = "cover";
        canvas.style.backgroundColor = "";
    }
});

//Funkce krok zpátky
document.getElementById("back").addEventListener("click", function() {
    if (history.length > 0) {
        let previous = history.pop();
        objects.length = 0;
        let parsed = JSON.parse(previous);
        for (let i = 0; i < parsed.length; i++) {
            objects.push(parsed[i]);
        }
        draw();
    }
});

//Krok zpátky pomocí kolečka na myši
addEventListener("mousedown", function(event){
    if(event.button === 1){
        if (history.length > 0) {
        let previous = history.pop();
        objects.length = 0;
        let parsed = JSON.parse(previous);
        for (let i = 0; i < parsed.length; i++) {
            objects.push(parsed[i]);
        }
            draw();
        }
    }
})


//Vyčištění plátna
document.getElementById("clearCanvas").addEventListener("click", function(event){
    event.preventDefault();
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    objects.length = 0;
})

//Uložení plátna v jpg
document.getElementById("saveCanvas").addEventListener("click", function() {
    let link = document.createElement("a");
    link.download = "kresba.jpg";
    link.href = canvas.toDataURL("image/jpeg");
    link.click();
});
