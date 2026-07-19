from flask import Flask, request, jsonify
from flask_cors import CORS
import logging
import os
import sys

# ensure the api folder is on sys.path so we can import predict.py when running directly
sys.path.append(os.path.dirname(__file__))
import predict as predict_module

app = Flask(__name__)
CORS(app)

logger = logging.getLogger(__name__)

# Load model at startup (may be None if not trained yet)
MODEL = predict_module.load_model()


@app.route('/health', methods=['GET'])
def health():
    return jsonify({'status': 'ok', 'model_loaded': MODEL is not None})


@app.route('/predict', methods=['POST'])
@app.route('/api/predict', methods=['POST'])
def predict():
    data = request.get_json(force=True)
    try:
        if MODEL is None:
            # fallback mock response
            return jsonify({'risk_percentage': 50.0, 'confidence': 0.5, 'class': 0})

        out = predict_module.predict_from_json(MODEL, data)
        # ensure response keys consistent with frontend
        resp = {
            'risk_percentage': round(float(out.get('risk_probability', 0)) * 100, 2),
            'confidence': round(float(out.get('risk_probability', 0)), 2),
            'class': int(out.get('class', 0))
        }
        return jsonify(resp)
    except Exception as e:
        logger.exception('Prediction error')
        return jsonify({'error': 'prediction failed', 'message': str(e)}), 500


if __name__ == '__main__':
    app.run(host='0.0.0.0', port=5000, debug=True)
