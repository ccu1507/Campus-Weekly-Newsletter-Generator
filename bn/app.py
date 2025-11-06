from flask import Flask, request, jsonify, send_from_directory
from flask_cors import CORS
import openai
import os
from datetime import datetime

app = Flask(__name__, static_folder='.')
CORS(app)
#here we have

@app.route('/')
def index():
    return send_from_directory('.', 'index.html')

@app.route('/api/generate', methods=['POST'])
def generate_newsletter():
    try:
        data = request.json
        
        school_name = data.get('schoolName', '')
        events = data.get('events', '')
        announcements = data.get('announcements', '')
        achievements = data.get('achievements', '')
        upcoming_dates = data.get('upcomingDates', '')
        tone = data.get('tone', 'professional')
        include_emojis = data.get('includeEmojis', False)
        
        if not school_name:
            return jsonify({'error': 'School name is required'}), 400
        
        # Build the prompt
        emoji_instruction = "Include relevant emojis throughout the newsletter." if include_emojis else "Do not use emojis."
        
        prompt = f"""Create a professional weekly campus newsletter for {school_name}. 
        
Tone: {tone}
{emoji_instruction}

Include the following sections if information is provided:

Recent Events:
{events if events else 'No events provided'}

Important Announcements:
{announcements if announcements else 'No announcements provided'}

Student/Faculty Achievements:
{achievements if achievements else 'No achievements provided'}

Upcoming Important Dates:
{upcoming_dates if upcoming_dates else 'No upcoming dates provided'}

Format the newsletter in a well-structured, engaging way with:
- A catchy title
- A brief welcome message
- Clear sections with headers
- A warm closing message
- Date: {datetime.now().strftime('%B %d, %Y')}

Make it approximately 400-600 words. Skip any sections where no information was provided, but mention that updates will come in future newsletters if appropriate."""

        # Call OpenAI API
        response = openai.ChatCompletion.create(
            model="gpt-3.5-turbo",
            messages=[
                {"role": "system", "content": "You are a creative newsletter writer for educational institutions. You write engaging, well-formatted newsletters that keep the campus community informed and connected."},
                {"role": "user", "content": prompt}
            ],
            temperature=0.8,
            max_tokens=1500
        )
        
        newsletter = response.choices[0].message.content.strip()
        
        return jsonify({'newsletter': newsletter})
    
    except openai.error.AuthenticationError:
        return jsonify({'error': 'OpenAI API key is invalid or missing. Please set the OPENAI_API_KEY environment variable.'}), 500
    except openai.error.RateLimitError:
        return jsonify({'error': 'OpenAI API rate limit reached. Please try again later.'}), 429
    except Exception as e:
        return jsonify({'error': f'An error occurred: {str(e)}'}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)