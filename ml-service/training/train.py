import pandas as pd
import numpy as np
from pathlib import Path
from sklearn.ensemble import GradientBoostingClassifier
from sklearn.model_selection import train_test_split
from sklearn.metrics import classification_report, confusion_matrix, accuracy_score, f1_score, roc_auc_score
import matplotlib.pyplot as plt
import seaborn as sns
import joblib

BASE = Path(__file__).resolve().parents[1]
DATA_PATH = BASE / 'dataset' / 'cardio_cleaned.csv'
MODELS_DIR = BASE / 'models'
MODELS_DIR.mkdir(exist_ok=True)
MODEL_OUT = MODELS_DIR / 'model.joblib'


def main():
    df = pd.read_csv(DATA_PATH)
    # Assume target column is 'cardio' if exists, otherwise last column
    if 'cardio' in df.columns:
        y = df['cardio']
        X = df.drop(columns=['cardio'])
    else:
        y = df.iloc[:, -1]
        X = df.iloc[:, :-1]

    X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)

    model = GradientBoostingClassifier(n_estimators=300, learning_rate=0.05, max_depth=4, min_samples_leaf=3, random_state=42)
    model.fit(X_train, y_train)

    y_pred = model.predict(X_test)
    y_proba = model.predict_proba(X_test)[:, 1]

    acc = accuracy_score(y_test, y_pred)
    f1 = f1_score(y_test, y_pred)
    roc = roc_auc_score(y_test, y_proba)

    print('Accuracy:', acc)
    print('F1 Score:', f1)
    print('ROC AUC:', roc)

    print('\nClassification Report:\n')
    print(classification_report(y_test, y_pred))

    cm = confusion_matrix(y_test, y_pred)
    plt.figure(figsize=(6, 4))
    sns.heatmap(cm, annot=True, fmt='d', cmap='Blues')
    plt.title('Confusion Matrix')
    plt.xlabel('Predicted')
    plt.ylabel('Actual')
    plt.tight_layout()
    plt.savefig(MODELS_DIR / 'confusion_matrix.png')

    # Feature importances
    if hasattr(model, 'feature_importances_'):
        fi = pd.Series(model.feature_importances_, index=X.columns).sort_values(ascending=False)
        print('\nTop feature importances:')
        print(fi.head(10))
        fi.head(10).to_csv(MODELS_DIR / 'feature_importances.csv')

    joblib.dump(model, MODEL_OUT)
    print(f'Model saved to {MODEL_OUT}')


if __name__ == '__main__':
    main()
