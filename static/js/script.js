function simplifyText() {
    const text = document.getElementById("textInput").value;
    let result = text;

    const replacements = {
    utilization: "use",
    utilize: "use",
    approximately: "about",
    frequently: "often",
    obfuscates: "hides",
    thereby: "so",
    impeding: "blocking",
    comprehension: "understanding",
    individual: "person",
    require: "need",
    commence: "start",
    terminate: "end",
    demonstrate: "show",
    sufficient: "enough"
};


    for (let word in replacements) {
        const regex = new RegExp(word, "gi");
        result = result.replace(regex, replacements[word]);
    }

    document.getElementById("textResult").innerHTML =
        "<strong>Simplified Text:</strong><br>" + result;
}

function readAloud() {
    const text = document.getElementById("speechText").value;
    if ("speechSynthesis" in window) {
        speechSynthesis.speak(new SpeechSynthesisUtterance(text));
    }
}

function stopSpeech() {
    speechSynthesis.cancel();
}

function toggleContrast() {
    document.body.classList.toggle("contrast");

    if (document.body.classList.contains("contrast")) {
        document.body.style.background = "black";
        document.body.style.color = "yellow";
    } else {
        document.body.style.background = "";
        document.body.style.color = "";
    }
}
