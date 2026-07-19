import os
import numpy as np
import pandas as pd

BASE_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), '..'))
MODEL_PATH = os.path.join(BASE_DIR, 'models', 'model.joblib')


def load_model(path=MODEL_PATH):
    if os.path.exists(path):
        try:
            import joblib
        except Exception:
            return None
        return joblib.load(path)
    return None


def preprocess_input(data):
    # Build an input vector that matches the training DataFrame columns.
    # We try to load the cleaned CSV to get column order and normalization stats.
    base_csv = os.path.join(BASE_DIR, 'dataset', 'cardio_cleaned.csv')
    if os.path.exists(base_csv):
        df_ref = pd.read_csv(base_csv)
    else:
        # fallback to raw if cleaned not present
        raw = os.path.join(BASE_DIR, 'dataset', 'cardio_train.csv')
        if os.path.exists(raw):
            df_ref = pd.read_csv(raw)
        else:
            df_ref = None

    # incoming values (assume `age` in years from frontend)
    age_in = float(data.get('age', 0))
    height_in = float(data.get('height', 0))
    weight_in = float(data.get('weight', 0))
    gender = data.get('gender', 'M')
    gender_num = 1 if str(gender).lower() in ('m', 'male', '1') else 0
    ap_hi_in = float(data.get('ap_hi', np.nan))
    ap_lo_in = float(data.get('ap_lo', np.nan))

    # default feature order if we can't read reference
    default_cols = ['age', 'height', 'weight', 'gender', 'ap_hi', 'ap_lo', 'age_years']
    cols = default_cols
    if df_ref is not None:
        cols = [c for c in df_ref.columns if c != 'cardio']

    vals = []
    # compute normalization stats if possible
    stats = {}
    if df_ref is not None:
        for nc in ('age_years', 'height', 'weight'):
            if nc in df_ref.columns:
                stats[nc] = (df_ref[nc].mean(), df_ref[nc].std(ddof=0))

    # determine if `age` column is in days (mean > 200)
    age_is_days = False
    if df_ref is not None and 'age' in df_ref.columns:
        try:
            if df_ref['age'].mean() > 200:
                age_is_days = True
        except Exception:
            age_is_days = False

    for c in cols:
        if c == 'age':
            if age_is_days:
                vals.append(age_in * 365.0)
            else:
                vals.append(age_in)
        elif c == 'age_years':
            a = age_in
            if 'age_years' in stats:
                mu, sd = stats['age_years']
                sd = sd if sd != 0 else 1.0
                vals.append((a - mu) / sd)
            else:
                vals.append(a)
        elif c == 'height':
            if 'height' in stats:
                mu, sd = stats['height']
                sd = sd if sd != 0 else 1.0
                vals.append((height_in - mu) / sd)
            else:
                vals.append(height_in)
        elif c == 'weight':
            if 'weight' in stats:
                mu, sd = stats['weight']
                sd = sd if sd != 0 else 1.0
                vals.append((weight_in - mu) / sd)
            else:
                vals.append(weight_in)
        elif c == 'gender':
            vals.append(gender_num)
        elif c == 'ap_hi':
            if not np.isnan(ap_hi_in):
                vals.append(ap_hi_in)
            elif df_ref is not None and 'ap_hi' in df_ref.columns:
                vals.append(float(df_ref['ap_hi'].median()))
            else:
                vals.append(120.0)
        elif c == 'ap_lo':
            if not np.isnan(ap_lo_in):
                vals.append(ap_lo_in)
            elif df_ref is not None and 'ap_lo' in df_ref.columns:
                vals.append(float(df_ref['ap_lo'].median()))
            else:
                vals.append(80.0)
        else:
            # unknown column: try to supply 0
            vals.append(0.0)

    X = np.array([vals])
    return X


def predict_from_json(model, data):
    X = preprocess_input(data)
    if model is None:
        return {'risk_probability': 0.5, 'class': 0}
    if hasattr(model, 'predict_proba'):
        proba = model.predict_proba(X)[:, 1][0]
    else:
        proba = float(model.predict(X)[0])
    cls = int(proba > 0.5)
    return {'risk_probability': float(proba), 'class': cls}
