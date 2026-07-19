import numpy as np


class ScratchLogisticRegression:
    def __init__(self, lr=0.01, n_iter=10000, fit_intercept=True, verbose=False):
        self.lr = lr
        self.n_iter = n_iter
        self.fit_intercept = fit_intercept
        self.verbose = verbose

    def _add_intercept(self, X):
        intercept = np.ones((X.shape[0], 1))
        return np.concatenate((intercept, X), axis=1)

    def _sigmoid(self, z):
        return 1 / (1 + np.exp(-z))

    def fit(self, X, y):
        if self.fit_intercept:
            X = self._add_intercept(X)
        # weights initialization
        self.theta = np.zeros(X.shape[1])

        for i in range(self.n_iter):
            z = np.dot(X, self.theta)
            h = self._sigmoid(z)
            gradient = np.dot(X.T, (h - y)) / y.size
            self.theta -= self.lr * gradient
            if self.verbose and i % (self.n_iter // 10 + 1) == 0:
                loss = -np.mean(y * np.log(h + 1e-15) + (1 - y) * np.log(1 - h + 1e-15))
                print(f'Iter {i} loss: {loss:.4f}')

    def predict_proba(self, X):
        if self.fit_intercept:
            X = self._add_intercept(X)
        probs = self._sigmoid(np.dot(X, self.theta))
        return np.vstack([1 - probs, probs]).T

    def predict(self, X, threshold=0.5):
        proba = self.predict_proba(X)[:, 1]
        return (proba >= threshold).astype(int)


if __name__ == '__main__':
    # tiny sanity check
    from sklearn.datasets import make_classification
    X, y = make_classification(n_samples=200, n_features=4, random_state=0)
    model = ScratchLogisticRegression(lr=0.1, n_iter=1000, verbose=True)
    model.fit(X, y)
    preds = model.predict(X)
    print('Accuracy:', (preds == y).mean())
