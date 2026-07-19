import pandas as pd
import numpy as np
from pathlib import Path

BASE = Path(__file__).resolve().parents[1]
RAW_PATH = BASE / 'dataset' / 'cardio_train.csv'
OUT_PATH = BASE / 'dataset' / 'cardio_cleaned.csv'


def load_and_clean(in_path=RAW_PATH, out_path=OUT_PATH):
    # If the raw CSV doesn't exist, create a small synthetic dataset for testing
    if not in_path.exists():
        print(f'{in_path} not found — generating synthetic dataset for testing')
        rng = np.random.default_rng(42)
        n = 500
        ages = rng.integers(20 * 365, 70 * 365, size=n)
        heights = rng.integers(150, 195, size=n)
        weights = rng.integers(50, 120, size=n)
        genders = rng.choice([1, 2], size=n)
        ap_hi = rng.integers(90, 180, size=n)
        ap_lo = rng.integers(60, 110, size=n)
        age_years = ages / 365.0
        risk_score = (age_years - 45) / 20.0 + (ap_hi - 120) / 60.0 + (weights - 75) / 30.0
        proba = 1 / (1 + np.exp(-risk_score))
        cardio = (proba > rng.random(n)).astype(int)
        df = pd.DataFrame({
            'age': ages,
            'height': heights,
            'weight': weights,
            'gender': genders,
            'ap_hi': ap_hi,
            'ap_lo': ap_lo,
            'cardio': cardio,
        })
        df.to_csv(in_path, index=False)
        print(f'Wrote synthetic {in_path}')
    else:
        df = pd.read_csv(in_path)

    # Basic cleaning: drop exact duplicates
    df = df.drop_duplicates()

    # Fill or drop missing values (drop rows with missing core features)
    core_cols = ['age', 'height', 'weight', 'gender']
    df = df.dropna(subset=core_cols)

    # Encode gender if needed
    if df['gender'].dtype == object:
        df['gender'] = df['gender'].map({'F': 0, 'M': 1})
    else:
        # assume already numeric
        df['gender'] = df['gender'].astype(int)

    # Normalize numeric features (age likely in days in some datasets; convert to years if >120)
    df['age_years'] = df['age']
    if df['age_years'].mean() > 200:
        df['age_years'] = (df['age_years'] / 365).round(1)

    num_cols = ['age_years', 'height', 'weight']
    # Simple z-score normalization
    df[num_cols] = (df[num_cols] - df[num_cols].mean()) / df[num_cols].std()

    # Save cleaned dataset
    df.to_csv(out_path, index=False)
    print(f'Cleaned dataset saved to {out_path}')


if __name__ == '__main__':
    load_and_clean()
