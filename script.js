const { createApp, ref, onMounted } = Vue;

const app = createApp({
    setup() {
        const isOpened = ref(false);
        const isPlaying = ref(false);
        let audio;

        onMounted(() => {
            audio = document.getElementById('newYearMusic');
            startCountdown(); 
        });

        const openCard = () => {
            if (!isOpened.value) {
                isOpened.value = true;
                if (!isPlaying.value) {
                    playMusic();
                }
            }
        };

        const toggleMusic = () => {
            if (isPlaying.value) {
                pauseMusic();
            } else {
                playMusic();
            }
        };

        const playMusic = () => {
            if (audio) {
                audio.play().catch(error => {
                    console.log("Audio playback failed:", error);
                });
                isPlaying.value = true;
            }
        };

        const pauseMusic = () => {
            if (audio) {
                audio.pause();
                isPlaying.value = false;
            }
        };

        return {
            isOpened,
            isPlaying,
            openCard,
            toggleMusic,
            playMusic,
            pauseMusic,
        };
    }
});

app.mount('#app');


// ==================================================
// LOGIKA COUNTDOWN (Diluar Vue, menggunakan ID HTML murni)
// ==================================================

function startCountdown() {
    const now = new Date();
    const currentYear = now.getFullYear();
    let targetDate = new Date(`January 1, ${currentYear + 1} 00:00:00`).getTime();

    
    const interval = setInterval(() => {

        const currentTime = new Date().getTime();
        const distance = targetDate - currentTime;

        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);

        const pad = (num) => String(num).padStart(2, '0');

        const daysEl = document.getElementById('days');
        const hoursEl = document.getElementById('hours');
        const minutesEl = document.getElementById('minutes');
        const secondsEl = document.getElementById('seconds');
        
        if (daysEl && hoursEl && minutesEl && secondsEl) {
            daysEl.innerHTML = pad(days);
            hoursEl.innerHTML = pad(hours);
            minutesEl.innerHTML = pad(minutes);
            secondsEl.innerHTML = pad(seconds);
        }

        if (distance < 0) {
            clearInterval(interval);
            const countdownEl = document.getElementById('countdown-timer');
            if (countdownEl) {
                 countdownEl.innerHTML = "<h1 class='text-4xl text-white font-bold'>SUDAH TAHUN BARU!</h1>";
            }
        }
    }, 1000);
}

