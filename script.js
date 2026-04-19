/* 
   BIRTHDAY PIANO - MAIN SCRIPT
   Piano Audio Engine & Interactions
    */

// 
// AUDIO ENGINE
// 

let audioContext;

function initAudio() {
    if (!audioContext) {
        audioContext = new (window.AudioContext || window.webkitAudioContext)();
    }
}

function playNote(freq, duration = 0.5) {
    initAudio();
    try {
        const now = audioContext.currentTime;
        const osc = audioContext.createOscillator();
        const gain = audioContext.createGain();

        osc.connect(gain);
        gain.connect(audioContext.destination);

        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now);

        gain.gain.setValueAtTime(0.3, now);
        gain.gain.exponentialRampToValueAtTime(0.01, now + duration);

        osc.start(now);
        osc.stop(now + duration);
    } catch (e) {
        console.log('Audio error:', e);
    }
}

// .
// PIANO KEYS CONFIGURATION - FULL 3 OCTAVE RANGE
// Keyboard mapping: Sequential left-to-right, top-to-bottom
// Row 1 (Numbers): Octave 3 (C3-B3)
// Row 2 (QWERTY): Octave 4 (C4-B4) 
// Row 3 (ASDF): Octave 5 (C5-G5)
// . 

const notes = [
    // OCTAVE 3 - NUMBER ROW (1-0 and - =)
    { name: 'C3', freq: 130.81, key: '1' },
    { name: 'C#3', freq: 138.59, key: '2' },
    { name: 'D3', freq: 146.83, key: '3' },
    { name: 'D#3', freq: 155.56, key: '4' },
    { name: 'E3', freq: 164.81, key: '5' },
    { name: 'F3', freq: 174.61, key: '6' },
    { name: 'F#3', freq: 185.00, key: '7' },
    { name: 'G3', freq: 196.00, key: '8' },
    { name: 'G#3', freq: 207.65, key: '9' },
    { name: 'A3', freq: 220.00, key: '0' },
    { name: 'A#3', freq: 233.08, key: '-' },
    { name: 'B3', freq: 246.94, key: '=' },
    
    // OCTAVE 4 - QWERTY ROW (Q to P)
    { name: 'C4', freq: 261.63, key: 'q' },
    { name: 'C#4', freq: 277.18, key: 'w' },
    { name: 'D4', freq: 293.66, key: 'e' },
    { name: 'D#4', freq: 311.13, key: 'r' },
    { name: 'E4', freq: 329.63, key: 't' },
    { name: 'F4', freq: 349.23, key: 'y' },
    { name: 'F#4', freq: 369.99, key: 'u' },
    { name: 'G4', freq: 392.00, key: 'i' },
    { name: 'G#4', freq: 415.30, key: 'o' },
    { name: 'A4', freq: 440.00, key: 'p' },
    { name: 'A#4', freq: 466.16, key: '[' },
    { name: 'B4', freq: 493.88, key: ']' },
    
    // OCTAVE 5 - ASDF ROW (A to K)
    { name: 'C5', freq: 523.25, key: 'a' },
    { name: 'C#5', freq: 554.37, key: 's' },
    { name: 'D5', freq: 587.33, key: 'd' },
    { name: 'D#5', freq: 622.25, key: 'f' },
    { name: 'E5', freq: 659.25, key: 'g' },
    { name: 'F5', freq: 698.46, key: 'h' },
    { name: 'F#5', freq: 739.99, key: 'j' },
    { name: 'G5', freq: 783.99, key: 'k' }
];

// 
// PIANO DISPLAY
// 

function createPiano() {
    const container = document.getElementById('pianoContainer');
    if (!container) return;

    container.innerHTML = '';

    notes.forEach((note, index) => {
        const key = document.createElement('div');
        key.className = 'key';
        
        // Determine octave label for frequency reference
        // Octave 3: Below C4 (< 261.63 Hz)
        // Octave 4: C4 to B4 (261.63 - 493.88 Hz)
        // Octave 5: C5 and higher (>= 523.25 Hz)
        let octave = 'Octave 4';
        if (note.freq < 261.63) octave = 'Octave 3';
        else if (note.freq >= 523.25) octave = 'Octave 5';
        
        // Create label with note name and frequency
        key.innerHTML = `<div class="key-name">${note.name}</div><div class="key-freq">${note.freq} Hz<br>${octave}</div>`;
        key.dataset.freq = note.freq;
        key.dataset.note = note.name;

        // Mouse events
        key.addEventListener('mousedown', () => {
            key.classList.add('active');
            playNote(note.freq, 0.8);
            triggerConfetti();
        });

        key.addEventListener('mouseup', () => key.classList.remove('active'));
        key.addEventListener('mouseleave', () => key.classList.remove('active'));

        // Touch events
        key.addEventListener('touchstart', (e) => {
            e.preventDefault();
            key.classList.add('active');
            playNote(note.freq, 0.8);
            triggerConfetti();
        });

        key.addEventListener('touchend', () => key.classList.remove('active'));

        container.appendChild(key);
    });
}

// 
// KEYBOARD SUPPORT
// 

document.addEventListener('keydown', (e) => {
    if (e.repeat) return;
    const note = notes.find(n => n.key === e.key.toLowerCase());
    if (note) {
        const keyEl = document.querySelector(`[data-note="${note.name}"]`);
        if (keyEl && !keyEl.classList.contains('active')) {
            keyEl.classList.add('active');
            playNote(note.freq, 0.8);
            triggerConfetti();
        }
    }
});

document.addEventListener('keyup', (e) => {
    const note = notes.find(n => n.key === e.key.toLowerCase());
    if (note) {
        const keyEl = document.querySelector(`[data-note="${note.name}"]`);
        if (keyEl) keyEl.classList.remove('active');
    }
});

// .
// HAPPY BIRTHDAY SONG
// .

function playHappyBirthday() {
    // Happy Birthday with natural rhythm timing
    const melody = [
        // Line 1: Happy Birthday (to you)

  // Part 1 - "Happy Birthday to You"
  { freq: 392.00, duration: 0.45 }, // G4
  { freq: 392.00, duration: 0.45 }, // G4
  { freq: 440.00, duration: 0.45 }, // A4
  { freq: 392.00, duration: 0.45 }, // G4
  { freq: 523.25, duration: 0.45 }, // C5
  { freq: 493.88, duration: 0.9  }, // B4 (held)

  // Part 2 - "Happy Birthday to You"
  { freq: 392.00, duration: 0.45 }, // G4
  { freq: 392.00, duration: 0.45 }, // G4
  { freq: 440.00, duration: 0.45 }, // A4
  { freq: 392.00, duration: 0.45 }, // G4
  { freq: 587.33, duration: 0.45 }, // D5
  { freq: 523.25, duration: 0.9  }, // C5 (held)

  // Part 3 - "Happy Birthday dear..."
  { freq: 392.00, duration: 0.45 }, // G4
  { freq: 392.00, duration: 0.45 }, // G4
  { freq: 783.99, duration: 0.45 }, // G5
  { freq: 659.25, duration: 0.45 }, // E5

  // Part 4 - "...dear [name]"
  { freq: 523.25, duration: 0.45 }, // C5
  { freq: 493.88, duration: 0.45 }, // B4
  { freq: 440.00, duration: 0.9  }, // A4 (held)

  // Part 5 - "Happy Birthday..."
  { freq: 698.46, duration: 0.45 }, // F5
  { freq: 698.46, duration: 0.45 }, // F5
  { freq: 659.25, duration: 0.45 }, // E5
  { freq: 523.25, duration: 0.45 }, // C5

  // Part 6 - "...to You"
  { freq: 587.33, duration: 0.45 }, // D5
  { freq: 523.25, duration: 1.5  }// C5 (final held)
];    // C5 (final long hold)


    playMelody(melody);
    triggerConfetti();
}

function playMelody(melody) {
    initAudio();
    let delay = 0;
    melody.forEach(note => {
        setTimeout(() => playNote(note.freq, note.duration), delay * 1000);
        delay += note.duration;
    });
}

// ===================================================================
// HOW TO ADD A NEW SONG (Mini Guide for Future Additions)
// ===================================================================
// 
// STEP 1: Create a new function in this file
// ───────────────────────────────────────────
// function playNewSong() {
//     const newSongMelody = [
//         // Add note objects here - see format below
//     ];
//     playMelody(newSongMelody);
//     triggerConfetti();
// }
//
// STEP 2: Note Format (Important!)
// ────────────────────────────────
// Each note is an object: { freq: 440.00, duration: 0.5 }
//   - freq: Frequency in Hz (see note-to-frequency mapping below)
//   - duration: Time in seconds (0.25, 0.5, 0.75, 1.0, etc.)
//
// NOTE-TO-FREQUENCY REFERENCE:
//   C3: 130.81  | C4: 261.63  | C5: 523.25
//   C#3: 138.59 | C#4: 277.18 | C#5: 554.37
//   D3: 146.83  | D4: 293.66  | D5: 587.33
//   D#3: 155.56 | D#4: 311.13 | D#5: 622.25
//   E3: 164.81  | E4: 329.63  | E5: 659.25
//   F3: 174.61  | F4: 349.23  | F5: 698.46
//   F#3: 185.00 | F#4: 369.99 | F#5: 739.99
//   G3: 196.00  | G4: 392.00  | G5: 783.99
//   G#3: 207.65 | G#4: 415.30 | G#5: 830.61
//   A3: 220.00  | A4: 440.00  | A5: 880.00
//   A#3: 233.08 | A#4: 466.16 | A#5: 932.33
//   B3: 246.94  | B4: 493.88  | B5: 987.77
//
// STEP 3: Add button in HTML (first.html)
// ──────────────────────────────────────
// <button class="play-song-btn" onclick="playNewSong()">🎵 New Song</button>
//
// TIPS TO AVOID ISSUES:
// ✓ Keep all note frequencies and durations within the arrays
// ✓ Don't modify existing functions (playHappyBirthday, playNote, etc.)
// ✓ Always call playMelody() with your melody array
// ✓ Always call triggerConfetti() at the end for effect
// ✓ Test in browser by clicking the button before going live
// ✓ CSS for buttons is already styled - don't add new CSS classes
//
// ===================================================================



// .
// CONFETTI EFFECT - FLOATING NAMES
// 1-2 names float at once, gently fade in/out
// .

function triggerConfetti() {
    const names = ['sandy', 'sandwich', 'bandar', 'bhondu', 'talented', 'cutie', 'bgmi paglu', 'pdhaku', 'sweetu'];
    
    // Create 1-2 random names appearing at random intervals
    const randomCount = Math.random() > 0.5 ? 2 : 1; // 50% chance of 1 or 2 names
    
    for (let i = 0; i < randomCount; i++) {
        setTimeout(() => {
            const confetti = document.createElement('div');
            confetti.className = 'confetti-piece';
            confetti.textContent = names[Math.floor(Math.random() * names.length)];
            
            // Random horizontal position
            confetti.style.left = Math.random() * 90 + 5 + '%';
            // Random vertical position (middle area of screen)
            confetti.style.top = Math.random() * 40 + 20 + '%';
            
            // Gentle floating animation with fade
            confetti.style.animation = `float 4s ease-in-out forwards`;
            confetti.style.fontSize = '1.2rem';
            confetti.style.fontWeight = 'bold';
            confetti.style.opacity = '0';

            document.body.appendChild(confetti);

            setTimeout(() => confetti.remove(), 4500);
        }, i * 200); // 200ms between multiple names appearing together
    }
}

// .
// MESSAGES DISPLAY
// .

const messages = [
    "Happy Birthday! 🎉",
    "Wishing you all the best today!",
    "oyeeeeeeeee bdayyyyyyyyy yayyyyyyy",
    "You deserve the best today and every day",
    "mai to yehi kahungi badia jaaye aapka har saal🌟"
];

function displayMessages() {
    const container = document.getElementById('messagesContainer');
    if (!container) return;
    
    container.innerHTML = '';
    messages.forEach((msg, index) => {
        const msgDiv = document.createElement('div');
        msgDiv.className = 'message-item';
        msgDiv.textContent = msg;
        msgDiv.style.animationDelay = `${index * 0.1}s`;
        container.appendChild(msgDiv);
    });
}

// .
// INITIALIZATION
// .

document.addEventListener('DOMContentLoaded', () => {
    createPiano();
    displayMessages();
    console.log('🎹 Birthday Piano Ready!');
});
