import os
import random
import re
from huggingface_hub import InferenceClient

# Mental Health Filter Keywords
SENSITIVE_KEYWORDS = [
    'suicide', 'kill myself', 'depressed', 'depression', 'useless',
    'worthless', 'trauma', 'self harm', 'cut myself', 'hate my life',
    'want to die', 'give up on life', 'nobody loves me', 'anxiety attack'
]

SUPPORTIVE_MESSAGES = [
    "Wait, hold up. I'm taking the roasting hat off for a second. You matter, and things will get better. Please talk to someone who can help.",
    "Hey. You are not useless. If uselessness was a competition, you'd still forget to show up because you're actually destined for great things. Take a deep breath.",
    "Roast canceled! You're actually doing your best, and that's enough. Be kind to yourself today.",
    "I'm a bot designed to make jokes, but seriously: you are valuable and loved. Take a break, drink some water, and reach out to a friend."
]
def check_mental_health(user_input):
    """Check if the user input contains sensitive keywords."""
    input_lower = user_input.lower()
    for word in SENSITIVE_KEYWORDS:
        if re.search(r'\b' + word + r'\b', input_lower):
            return random.choice(SUPPORTIVE_MESSAGES)
    return None

def generate_roast(user_input, intensity_level):
    """Generate a roast based on input and intensity level using Hugging Face API."""
    # Check mental health safety first
    supportive_msg = check_mental_health(user_input)
    if supportive_msg:
        return supportive_msg
    
    HUGGINGFACE_API_KEY = os.environ.get("HUGGINGFACE_API_KEY")
    
    if not HUGGINGFACE_API_KEY:
        return "I would roast you right now, but the developer forgot to give me an API key. Consider yourself lucky."
        
    intensity_labels = {
        1: "friendly tease",
        2: "medium roast",
        3: "savage roast"
    }
    intensity_label = intensity_labels.get(intensity_level, "friendly tease")
    
    prompt = f"Write a short, funny, {intensity_label} response to this statement: '{user_input}'. Keep it under 2 sentences."
    
    try:
        client = InferenceClient(api_key=HUGGINGFACE_API_KEY)
        messages = [
            {"role": "system", "content": "You are a funny AI that roasts people safely based on their input. Keep it short (1-2 sentences)."},
            {"role": "user", "content": prompt}
        ]
        completion = client.chat_completion(
            model="HuggingFaceH4/zephyr-7b-beta",
            messages=messages,
            max_tokens=60,
            temperature=0.8
        )
        return completion.choices[0].message.content.strip()
    except Exception as e:
        print(f"Hugging Face API Error: {e}")
        
    return "Wow, your input was so boring it actually crashed my roasting engine. Try something else."
