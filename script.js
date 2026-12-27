// daily recommended album
var albums = [
    { title: "Invincible", artist: "Michael Jackson", cover: "https://upload.wikimedia.org/wikipedia/en/9/98/Mjinvincible.jpg" },
    { title: "Dangerous", artist: "Michael Jackson", cover: "https://upload.wikimedia.org/wikipedia/en/1/11/Michaeljacksondangerous.jpg" },
    { title: "HIStory - Book 1", artist: "Michael Jackson", cover: "https://upload.wikimedia.org/wikipedia/en/3/35/MJ-HIStory.jpg" },
    { title: "Off The Wall", artist: "Michael Jackson", cover: "https://upload.wikimedia.org/wikipedia/en/f/f6/Off_the_wall.jpg" },
    { title: "BAD", artist: "Michael Jackson", cover: "https://upload.wikimedia.org/wikipedia/en/5/51/Michael_Jackson_-_Bad.png" },
    { title: "FLOWER BOY", artist: "Tyler, The Creator", cover: "https://upload.wikimedia.org/wikipedia/en/c/c3/Tyler%2C_the_Creator_-_Flower_Boy.png" },
    { title: "IGOR", artist: "Tyler, The Creator", cover: "https://upload.wikimedia.org/wikipedia/en/5/51/Igor_-_Tyler%2C_the_Creator.jpg" },
    { title: "Producer 01", artist: "LTJ Bukem", cover: "https://i.scdn.co/image/ab67616d0000b2735da6acaf9750589cb216deaf" },
    { title: "Scenery", artist: "Ryo Fukui", cover: "https://upload.wikimedia.org/wikipedia/en/2/24/Ryo_Fukui_-_Scenery_album_cover.png" },
    { title: "Toxicity", artist: "System Of A Down", cover: "https://upload.wikimedia.org/wikipedia/en/6/64/SystemofaDownToxicityalbumcover.jpg" },
    { title: "My Beautiful Dark Twisted Fantasy", artist: "Kanye West", cover: "https://upload.wikimedia.org/wikipedia/en/b/be/MBDTF_ALT.jpg" },
    { title: "YEEZUS", artist: "Kanye West", cover: "https://upload.wikimedia.org/wikipedia/en/0/03/Yeezus_album_cover.png" },
    { title: "Late Registration", artist: "Kanye West", cover: "https://upload.wikimedia.org/wikipedia/en/f/f4/Late_registration_cd_cover.jpg" },
    { title: "Spyro Gyra", artist: "Spyro Gyra", cover: "https://upload.wikimedia.org/wikipedia/en/e/ec/Spyrogyra-st.jpg" },
    { title: "To Pimp A Butterfly", artist: "Kendrick Lamar", cover: "https://upload.wikimedia.org/wikipedia/en/f/f6/Kendrick_Lamar_-_To_Pimp_a_Butterfly.png" },
    { title: "Madvillainy", artist: "MF DOOM", cover: "https://upload.wikimedia.org/wikipedia/en/5/5e/Madvillainy_cover.png" },
    { title: "Good Kid, M.A.A.D City", artist: "Kendrick Lamar", cover: "https://upload.wikimedia.org/wikipedia/en/9/93/KendrickGKMC.jpg" },
    { title: "Songs In The Key Of Life", artist: "Stevie Wonder", cover: "https://upload.wikimedia.org/wikipedia/en/8/8e/Stevie_Wonder_-_Songs_in_the_Key_of_Life_cover.png" },
    { title: "Voodoo", artist: "D'Angelo", cover: "https://upload.wikimedia.org/wikipedia/en/c/cc/Voodoo_UK.jpg" },
    { title: "Blacks And Blues", artist: "Bobbi Humphrey", cover: "https://upload.wikimedia.org/wikipedia/en/0/09/Blacks_and_Blues.jpg" },
    { title: "Emergency on Planet Earth", artist: "Jamiroquai", cover: "https://upload.wikimedia.org/wikipedia/en/4/4f/Emergencyonplanetearth.png" },
    { title: "Afro-Cuban Fantasy", artist: "Poncho Sanchez", cover: "https://www.jazzmessengers.com/20840/afro-cuban-fantasy.jpg" },
    { title: "The Dark Side Of The Moon", artist: "Pink Floyd", cover: "https://cdn.sonemic.net/i/600/s/b87ea178beaaaf0e0e4a39aaf9d1b834/12206378" },
    { title: "Ser Hümano!!", artist: "Tiro De Gracia", cover: "https://upload.wikimedia.org/wikipedia/en/2/28/Ser_humano%21%21.jpg" }
];

var FALLBACK_COVER = "images/nocover.gif"; // put a placeholder image here

function pickDailyAlbum() {
    var el = document.getElementById("dailyAlbum");
    var elcov = document.getElementById("dailyAlbumCover");
    if (!el) return;

    var now = new Date();
    var seed = now.getFullYear() * 10000 + (now.getMonth() + 1) * 100 + now.getDate();
    var index = seed % albums.length;
    var album = albums[index];

    el.innerHTML = "<b>" + album.title + "</b><br><i>" + album.artist + "</i>";

    if (elcov) {
        elcov.src = album.cover || FALLBACK_COVER;
        elcov.alt = "";
    }
}

pickDailyAlbum();