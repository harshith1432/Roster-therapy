import os
import uuid
from gtts import gTTS

AUDIO_DIR = os.path.join('static', 'audio')

def generate_voice_roast(text):
    """
    Convert the roasted text to an audio file using gTTS.
    Returns the filename of the generated audio.
    """
    if not os.path.exists(AUDIO_DIR):
        os.makedirs(AUDIO_DIR, exist_ok=True)
        
    # Generate unique filename
    filename = f"roast_{uuid.uuid4().hex}.mp3"
    filepath = os.path.join(AUDIO_DIR, filename)
    
    # Create and save audio 
    # Use English with a slow/normal speed
    tts = gTTS(text=text, lang='en', slow=False)
    tts.save(filepath)
    
    return filename
