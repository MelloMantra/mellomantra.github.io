document.addEventListener("DOMContentLoaded", () => {
    //var coords = {x: 0, y: 0};
    //var mouseMagnifier = 1;
    //var fadingOut = false;
    let hintTimer = null;
    let scrollarrow = document.getElementById("scrollIndicator");
    //let blobs = document.querySelectorAll(".blob");
    //let mouse = document.querySelector(".mouse");
    let topButton = document.getElementById("bttButton");
    let topText = document.getElementById("topText");
    let typetext = document.getElementById("typetext");
    //let cursor = document.getElementById('cursor');
    let chart = document.getElementById('tbody');
    let betwiz = document.getElementById("betwizard");
    let actiondropdown = document.querySelector(".dropdown");
    if (actiondropdown!=null) {let namesdropdown = document.querySelectorAll(".dropdown")[1]};

    var data = [
        {name: "P1 Average", scores: [85, 88.5], overunder: [0,0]},
        {name: "P4 Average", scores: [85, 82.5], overunder: [0,0]}
    ]

    var users = [
        {username: "Matteo", password: "password", email: "mgdr0777@gmail.com", points: 5}
    ]

    const words = ["programmer.", "musician.", "maker.", "engineer.", "composer.", "speedrunner.", "dreamer.", "producer.", "comedian.", "student.", "artist.", "creator.", "performer.", "writer."];

    const colors = ["Yellow", "Merlot", "Green"/*, "Purple"*/];
    const shapes = ["Swirl", "Star"/*, "Twinkle"*/];



    // back to tops
    window.onscroll = function( ) {scrollFunction()};
    topText.onclick = function( ) {topFunction()};
    topButton.onclick = function( ) {topFunction()};

    function topFunction() {
        document.body.scrollTop = 0;
        document.documentElement.scrollTop = 0;
    }

    const scrollFunction = async() => {
        if (document.body.scrollTop > 20 || document.documentElement.scrollTop > 20) {
            topButton.style.display = "block";
        } else {
            topButton.style.display = "none";
        }

        const pos = window.scrollY * 0.2;
        //document.querySelector(".chevrons").style.backgroundPosition = `left ${pos}px, right ${pos}px`;
    }



    // scroll indicator arrow
    function startHintTimer() {
        clearTimeout(hintTimer);
        hintTimer = setTimeout(() => {
            if (window.scrollY < 20) scrollarrow.classList.add("show");
        }, 1000);
    }

    function handleHintScroll() {
        if (window.scrollY > 20) {
            clearTimeout(hintTimer);
            scrollarrow.classList.remove("show");
        } else if (!scrollarrow.classList.contains("show")) {
            startHintTimer();
        }
    }

    if (scrollarrow) {
        startHintTimer();
        window.addEventListener("scroll", handleHintScroll);
    }



    // background floater (PNG)

    const floatersEnabled = document.body.classList.contains("floaters");

    const numFloaters = 8;
    const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
    const floaterSrc = (color, shape, n) => encodeURI(`assets/${color} ${shape} ${n}.png`);

    // one layer as tall as the page; absolute and clipped, so it can't change the layout
    const floaterLayer = document.createElement("div");
    floaterLayer.setAttribute("aria-hidden", "true");
    Object.assign(floaterLayer.style, {
        position: "absolute",
        inset: "0",
        overflow: "hidden",
        pointerEvents: "none",
    });
    document.body.style.position = "relative";   // makes the layer match the body's height
    document.body.prepend(floaterLayer);

    function createDoodles(doodles) {
        // each entry: [x%, y%, rotationDeg, widthVw]
        doodles.forEach(([x, y, rot, widthVw, shape, color]) => {
            if (!color) color = pick(colors);
            if (!shape) shape = pick(shapes);
            const el = document.createElement("img");
            el.className = "bg-floater";
            el.alt = "";
            el.draggable = false;
            el.style.width = widthVw + "vw";
            el.style.left = x + "%";
            el.style.top = y + "%";
            el.style.transform = `rotate(${rot}deg)`;
            el.src = floaterSrc(color, shape, pick([1]));
            floaterLayer.appendChild(el);
        });
    }

    // ACTUAL DOODLE POSITION
    window.addEventListener("load", () => {
        if (!floatersEnabled) return;
        createDoodles([
            [68, 1, 0, 26, "Star", "Merlot"],     // top
            [44, 10.5, -15, 16, "Star", "Merlot"],     // top2
            [68, 1, 0, 25, "Star", "Yellow"],     // top3
            [44, 10.5, -15, 15, "Star", "Yellow"],     // top4
            [0, 23.3, 0, 25, "Swirl", "Merlot"],     // about
            [86, 37, 0, 10, "Twinkle", "Purple"],    // music
            [55, 28, 0, 10, "Twinkle", "Purple"],     // music 2
            [86.5, 37.5, -2, 8, "Twinkle", "Green"],    // music 3
            [55.5, 28.5, 2, 8, "Twinkle", "Green"],     // music 4
            [80, 44, 95, 10, "Swirl", "Yellow"],     // poetry
            [80, 44, 100, 9, "Swirl", "Merlot"],     // poetry
            [34, 51, 80, 10, "Star", "Merlot"],     // poetry
            [34, 51, 75, 9, "Star", "Yellow"],     // poetry
            [4, 42, 5, 10, "Swirl", "Yellow"],     // poetry
            [4, 42, 10, 9, "Swirl", "Merlot"],     // poetry
            [6, 56, 0, 9, "Twinkle", "Purple"],    // eng
            [3, 58, 0, 6.5, "Twinkle", "Purple"],     // eng 2
            [80, 68, 90, 11, "Swirl", "Yellow"],     // cooking 2
            [80, 68, 95, 10, "Swirl", "Green"],     // cooking 3
            [81, 68, 103, 8, "Swirl", "Merlot"],     // cooking 4
        ]);
    });


    // scrolly text
    gsap.registerPlugin(ScrollTrigger);

    const splitTypes = document.querySelectorAll('.reveal-type')

    splitTypes.forEach((char,i) => {

        const text = new SplitType(char, { types: 'words, chars'})

        gsap.from(text.chars, {
            scrollTrigger: {
                trigger: char,
                start: 'top 100%',
                end: 'top 55%',
                scrub: true,
                markers: false
            },
            y: -20,
            opacity: 0,
            stagger: 0.1
        });

    });



    // lenis smooth scroll
    const lenis = new Lenis();

    function raf(time) {
        lenis.raf(time);
        requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);



    // typewriter text
    var wordIndex = 0;
    const writeLoop = async () => {
        while (true) {
            typetext.innerHTML = "";
            typetext.style.backgroundColor = 'inherit';
            typetext.style.color = 'var(--merlot)';
            cursor.style.display = 'inline-block';
            await sleep(1000);
            let word = words[wordIndex];
            let sleeptime = 400/word.length + Math.random()*80;
            for (let i=0; i<word.length; i++) {
                typetext.innerHTML += word.charAt(i);
                await sleep(sleeptime);
            }
            if (wordIndex==words.length-1) {
                wordIndex = 0;
            } else {
                wordIndex++;
            }
            await sleep(1500);
            typetext.style.backgroundColor = 'var(--merlot)';
            typetext.style.color = 'var(--bg)';
            cursor.style.display = 'none';
            await sleep(250);
        }
    }

    writeLoop();

    function sleep(ms) {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }



    // mouse followers
    /*
    blobs.forEach(function(blob) {
        blob.x = 0;
        blob.y = 0;
        blob.style.backgroundColor = "var(--bg)";
    });

    document.addEventListener("mousemove", (e) => {
        coords.x = e.clientX;
        coords.y = e.clientY;
    });

    function animateBlobs() {
        let x = coords.x;
        let y = coords.y;

        mouse.style.left = x;
        mouse.style.top = y;

        blobs.forEach(function(blob, index) {
            const scrollLeft = (window.scrollX !== undefined) ? window.scrollX : (document.documentElement || document.body.parentNode || document.body).scrollLeft;
            const scrollTop = (window.scrollY !== undefined) ? window.scrollY : (document.documentElement || document.body.parentNode || document.body).scrollTop;

            blob.style.left = (x - 12) + scrollLeft +"px";
            blob.style.top = (y - 12) + scrollTop + "px";
            blob.x = x;
            blob.y = y;

            blob.style.scale = ((blobs.length - index) / blobs.length) * mouseMagnifier;

            const nextBlob = blobs[index+1] || blobs[0];
            x+=(nextBlob.x - x)*0.32;
            y+=(nextBlob.y - y)*0.32;

            blob.style.zIndex = 9999 - index;
        });

        requestAnimationFrame(animateBlobs)
    }

    animateBlobs();



    // populate table
    function loadTable(items) {
        items.forEach(item => {
            let row = chart.insertRow();
            let namecell = row.insertCell(0);
            namecell.innerHTML = '"'+item.name+'"';
            namecell.style.textAlign = "center";
            namecell.style.paddingRight = "50px";
            namecell.style.paddingLeft = "50px";

            var g = 0;
            for (var j=0; j<item.scores.length; j++) {
                g += item.scores[j];
            }
            g /= item.scores.length;
            let gradecell = row.insertCell(1);
            gradecell.innerHTML = g.toString();
            gradecell.style.fontWeight = "bold";
            gradecell.style.paddingLeft = "30px";
            gradecell.style.paddingRight = "30px";
            gradecell.style.textAlign = "center";

            var trend = Math.round(((item.scores[item.scores.length-1]-item.scores[item.scores.length-2]) + Number.EPSILON) * 100) / 100;
            let trendcell = row.insertCell(2);
            if (trend>0 && Math.abs(trend)>=2.5) {
                var color = "Green";
                var icon = "▲";
                trend = "+"+trend;
                trendcell.style.backgroundColor = "rgba(85, 204, 61, 0.5)";
            } else if (trend<0 && Math.abs(trend)>=2.5) {
                var color = "red";
                var icon = "▼";
                trendcell.style.backgroundColor = "rgba(247, 126, 126, 0.5)";
            } else {
                var color = "black";
                var icon = "◀";
            }
            trend = trend+" "+icon;
            trendcell.innerHTML = trend;
            trendcell.style.color = color;
            trendcell.style.textAlign = "center";
            trendcell.style.borderRadius = "5px";
        });
    }

    if (chart!=null) {
        loadTable(data);
    }



    // populate dropdown
    function popDrop(data, menu) {
        
    }

    if (chart!=null) {
        var names = []
        for (var i=0; i<data.length; i++) {
            names.append(data[i].name);
        }
        popDrop(names, namesdropdown);
        popDrop(["Over", "Under"], actiondropdown);
    }
    */


    // set navbar height
    function setNavHeight() {
        const header = document.querySelector("header");
        document.documentElement.style.setProperty("--nav-h", header.offsetHeight + "px");
    }
    setNavHeight();
    window.addEventListener("resize", setNavHeight);


});
