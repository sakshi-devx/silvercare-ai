from flask import Flask, jsonify

app = Flask(__name__)

@app.route('/api/health', methods=['GET'])
def health_check():
    """Basic health check route."""
    return jsonify({
        'status': 'healthy',
        'message': 'SilverCare AI Backend is running successfully.'
    })

if __name__ == '__main__':
    app.run(debug=True, port=5000)
