document.addEventListener('DOMContentLoaded', () => {
    // Check if we're on the home page with the form
    const roastForm = document.getElementById('roast-form');
    if (!roastForm) return;

    const userInput = document.getElementById('user-input');
    const intensitySlider = document.getElementById('intensity');
    const intensityValBox = document.getElementById('intensity-val');
    const submitBtn = document.getElementById('submit-btn');
    const voiceInputBtn = document.getElementById('voice-input-btn');
    const recordingStatus = document.getElementById('recording-status');
    const loadingSpinner = document.getElementById('loading-spinner');
    const resultContainer = document.getElementById('result-container');
    const roastText = document.getElementById('roast-text');
    const playVoiceBtn = document.getElementById('play-voice-btn');
    const audioPlayer = document.getElementById('audio-player');
    const audioLoading = document.getElementById('audio-loading');

    // Labels for Intensity Slider
    const intensityLabels = {
        1: { text: "Friendly Tease", class: "level-1" },
        2: { text: "Medium Roast", class: "level-2" },
        3: { text: "Savage Roast", class: "level-3" }
    };

    intensitySlider.addEventListener('input', (e) => {
        const val = e.target.value;
        intensityValBox.textContent = intensityLabels[val].text;
        intensityValBox.className = `level-badge ${intensityLabels[val].class}`;
    });

    // Handle Form Submission
    roastForm.addEventListener('submit', async (e) => {
        e.preventDefault();
        
        const text = userInput.value.trim();
        const intensity = intensitySlider.value;
        
        if (!text) return;

        // UI updates for loading
        submitBtn.disabled = true;
        resultContainer.classList.add('hidden');
        loadingSpinner.classList.remove('hidden');

        try {
            const response = await fetch('/generate_roast', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ input: text, intensity: intensity })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                // Show result
                roastText.textContent = data.roast;
                loadingSpinner.classList.add('hidden');
                resultContainer.classList.remove('hidden');
                
                // Reset audio state
                playVoiceBtn.disabled = false;
                audioPlayer.src = "";
                audioPlayer.classList.add('hidden');
                audioLoading.classList.add('hidden');
                
            } else {
                alert('Error generating roast: ' + (data.error || 'Unknown error'));
                loadingSpinner.classList.add('hidden');
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Something went wrong. Have you checked your internet connection? Wait, we are supposed to roast you, not be tech support.');
            loadingSpinner.classList.add('hidden');
        } finally {
            submitBtn.disabled = false;
        }
    });

    // Handle audio playback
    playVoiceBtn.addEventListener('click', async () => {
        const textToRead = roastText.textContent;
        if (!textToRead || textToRead === '...') return;
        
        // If we already loaded exactly this audio, just play it
        if (audioPlayer.src && audioPlayer.src.includes('audio/roast_')) {
            audioPlayer.play();
            return;
        }

        playVoiceBtn.disabled = true;
        audioLoading.classList.remove('hidden');

        try {
            const response = await fetch('/voice_roast', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ text: textToRead })
            });
            
            const data = await response.json();
            
            if (response.ok) {
                audioPlayer.src = data.audio_url;
                audioPlayer.play();
            } else {
                alert('Error generating voice: ' + (data.error || 'Unknown error'));
            }
        } catch (error) {
            console.error('Error:', error);
            alert('Failed to generate audio. Even our voice engine refused to speak to you.');
        } finally {
            playVoiceBtn.disabled = false;
            audioLoading.classList.add('hidden');
        }
    });

    // Web Speech API for voice input
    const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
    
    if (SpeechRecognition) {
        const recognition = new SpeechRecognition();
        recognition.continuous = false;
        recognition.interimResults = false;
        recognition.lang = 'en-US';

        let isRecording = false;

        voiceInputBtn.addEventListener('click', () => {
            if (isRecording) {
                recognition.stop();
            } else {
                recognition.start();
            }
        });

        recognition.onstart = () => {
            isRecording = true;
            voiceInputBtn.classList.add('recording');
            recordingStatus.classList.remove('hidden');
            userInput.placeholder = "Listening...";
        };

        recognition.onresult = (event) => {
            const transcript = event.results[0][0].transcript;
            const currentVal = userInput.value;
            userInput.value = currentVal ? currentVal + " " + transcript : transcript;
        };

        recognition.onerror = (event) => {
            console.error('Speech recognition error', event.error);
            alert(`Speech recognition error: ${event.error}`);
            isRecording = false;
            voiceInputBtn.classList.remove('recording');
            recordingStatus.classList.add('hidden');
            userInput.placeholder = "e.g., I failed my exam today...";
        };

        recognition.onend = () => {
            isRecording = false;
            voiceInputBtn.classList.remove('recording');
            recordingStatus.classList.add('hidden');
            userInput.placeholder = "e.g., I failed my exam today...";
        };
    } else {
        // Fallback if browser doesn't support Web Speech API
        voiceInputBtn.style.display = 'none';
        recordingStatus.style.display = 'none';
    }
});
