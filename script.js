// Show page
function goTo(page) {
    document.querySelectorAll('.container').forEach(c => {
        c.classList.remove('active'); // hide all pages
    });

    document.getElementById(page).classList.add('active'); // show selected page
}

// Show story
function showStory(story) {
    let text = "";

    if (story === "adam") {
        text = "<h3>Adam and Eve</h3><p>God created Adam and Eve and placed them in the beautiful Garden of Eden...</p>";
    }

    if (story === "noah") {
        text = "<h3>Noah's Ark</h3><p>Noah obeyed God and built an ark to save his family and animals from the great flood...</p>";
    }

    document.getElementById("storyContent").innerHTML = text;
}

// Show verse
function showVerse(v) {
    let verse = "";

    if (v === 1) {
        verse = "Genesis 1:1 - In the beginning God created the heaven and the earth.";
    }

    if (v === 2) {
        verse = "Genesis 1:2 - And the earth was without form, and void...";
    }

    document.getElementById("verseContent").innerHTML = verse;
}