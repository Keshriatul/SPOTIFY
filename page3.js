console.log("welcome to JAVA SCRIPT");

// Initialize the Variables
let songIndex = 0;
let audioElement = new Audio('1.mp3');
let masterPlay = document.getElementById('masterPlay');
let myProgressBar = document.getElementById('myProgressBar');
let songItems = Array.from(document.getElementsByClassName('songItems'));

let songs = [
    { songName: "Love Me Like You Do", filePath: "song/1.mp3", coverPath: "covers/1.png" },
    { songName: "Dil Ne Ye Kaha H Humse", filePath: "song/2.mp3", coverPath: "covers/2.png" },
    { songName: "Tune Mere Jana", filePath: "song/3.mp3", coverPath: "covers/3.png" },
    { songName: "O Mere Dil Ke Chain", filePath: "song/4.mp3", coverPath: "covers/4.png" },
    { songName: "Humari Adhuri Kahani", filePath: "song/5.mp3", coverPath: "covers/5.png" },
    { songName: "Pyar Tune Kya Kia", filePath: "song/6.mp3", coverPath: "covers/6.png" },
    { songName: "Kaun Disha Me Leke Chala", filePath: "song/7.mp3", coverPath: "covers/7.png" },
    { songName: "Mera Piya Ghar Aaya", filePath: "song/8.mp3", coverPath: "covers/8.png" },
    { songName: "Tere Mast Mast Do Nain", filePath: "song/9.mp3", coverPath: "covers/9.png" },
    { songName: "Par Channa De", filePath: "song/10.mp3", coverPath: "covers/10.png" }
];

// Fill song items (works only if your HTML has class="songItems")
songItems.forEach((element, i) => {
    console.log(element, i);
    element.getElementsByTagName('img')[0].src = songs[i].coverPath;
    element.getElementsByClassName('songName')[0].innerText = songs[i].songName;
});

// Reset all song icons to play
const makeAllPlays = () => {
    Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
        if (element.id !== 'masterPlay') {
            element.classList.remove('fa-pause-circle');
            element.classList.add('fa-play-circle');
        }
    });
};

// Handle Play/Pause click on master button
masterPlay.addEventListener('click', () => {
    if (audioElement.paused || audioElement.currentTime <= 0) {
        // PLAY
        audioElement.play();

        masterPlay.classList.remove('fa-play-circle');
        masterPlay.classList.add('fa-pause-circle');

        makeAllPlays();
        document.getElementById(songIndex.toString()).classList.remove('fa-play-circle');
        document.getElementById(songIndex.toString()).classList.add('fa-pause-circle');

    } else {
        // PAUSE
        audioElement.pause();

        masterPlay.classList.remove('fa-pause-circle');
        masterPlay.classList.add('fa-play-circle');

        document.getElementById(songIndex.toString()).classList.remove('fa-pause-circle');
        document.getElementById(songIndex.toString()).classList.add('fa-play-circle');
    }
});

// Update progress bar
audioElement.addEventListener('timeupdate', () => {
    let progress = parseInt((audioElement.currentTime / audioElement.duration) * 100);
    myProgressBar.value = progress;
});

// Change song position using progress bar
myProgressBar.addEventListener('change', () => {
    audioElement.currentTime = myProgressBar.value * audioElement.duration / 100;
});

// Handle individual song play/pause
Array.from(document.getElementsByClassName('songItemPlay')).forEach((element) => {
    if (element.id !== 'masterPlay') {
        element.addEventListener('click', (e) => {

            // If same song is already playing, pause it
            if (
                songIndex === parseInt(e.target.id) &&
                !audioElement.paused
            ) {
                audioElement.pause();

                e.target.classList.remove('fa-pause-circle');
                e.target.classList.add('fa-play-circle');

                masterPlay.classList.remove('fa-pause-circle');
                masterPlay.classList.add('fa-play-circle');

                return;
            }

            // Play selected song
            makeAllPlays();

            songIndex = parseInt(e.target.id);

            e.target.classList.remove('fa-play-circle');
            e.target.classList.add('fa-pause-circle');

            audioElement.src = `${songIndex + 1}.mp3`;
            audioElement.currentTime = 0;
            audioElement.play();

            masterPlay.classList.remove('fa-play-circle');
            masterPlay.classList.add('fa-pause-circle');
        });
    }
});

// Forward button
document.getElementById('forward').addEventListener('click', () => {
    if (songIndex >= 9) {
        songIndex = 0;
    } else {
        songIndex += 1;
    }

    audioElement.src = `${songIndex + 1}.mp3`;
    audioElement.currentTime = 0;
    audioElement.play();

    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');

    makeAllPlays();
    document.getElementById(songIndex.toString()).classList.remove('fa-play-circle');
    document.getElementById(songIndex.toString()).classList.add('fa-pause-circle');
});

// Previous button
document.getElementById('previous').addEventListener('click', () => {
    if (songIndex <= 0) {
        songIndex = 0;
    } else {
        songIndex -= 1;
    }

    audioElement.src = `${songIndex + 1}.mp3`;
    audioElement.currentTime = 0;
    audioElement.play();

    masterPlay.classList.remove('fa-play-circle');
    masterPlay.classList.add('fa-pause-circle');

    makeAllPlays();
    document.getElementById(songIndex.toString()).classList.remove('fa-play-circle');
    document.getElementById(songIndex.toString()).classList.add('fa-pause-circle');
});

// When song ends
audioElement.addEventListener('ended', () => {
    masterPlay.classList.remove('fa-pause-circle');
    masterPlay.classList.add('fa-play-circle');

    makeAllPlays();
});