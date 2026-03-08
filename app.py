import os
from flask import Flask, render_template, request, jsonify, url_for
from dotenv import load_dotenv
from models import db, User, RoastHistory, Settings
from roast_engine import generate_roast
from voice_engine import generate_voice_roast

# Load environment variables
load_dotenv()

app = Flask(__name__)
# Database config
app.config['SQLALCHEMY_DATABASE_URI'] = os.environ.get('DATABASE_URL', 'sqlite:///roast_therapy.db')
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False

db.init_app(app)

# Initialize DB
with app.app_context():
    db.create_all()

@app.route('/')
def home():
    return render_template('index.html')

@app.route('/generate_roast', methods=['POST'])
def handle_generate_roast():
    data = request.json
    user_input = data.get('input', '')
    intensity = int(data.get('intensity', 1))
    
    if not user_input:
        return jsonify({'error': 'Input cannot be empty'}), 400
        
    rt_text = generate_roast(user_input, intensity)
    
    # Save to history
    history_entry = RoastHistory(
        user_input=user_input,
        generated_roast=rt_text,
        intensity_level=intensity
    )
    db.session.add(history_entry)
    db.session.commit()
    
    return jsonify({'roast': rt_text, 'id': history_entry.id})

@app.route('/voice_roast', methods=['POST'])
def handle_voice_roast():
    data = request.json
    roast_text = data.get('text')
    
    if not roast_text:
        return jsonify({'error': 'No text provided for voice generation'}), 400
        
    audio_filename = generate_voice_roast(roast_text)
    audio_url = url_for('static', filename=f"audio/{audio_filename}")
    
    return jsonify({'audio_url': audio_url})

@app.route('/history')
def history():
    roasts = RoastHistory.query.order_by(RoastHistory.timestamp.desc()).limit(50).all()
    return render_template('history.html', history=roasts)

if __name__ == '__main__':
    port = int(os.environ.get('PORT', 5000))
    app.run(host='0.0.0.0', port=port, debug=True)
