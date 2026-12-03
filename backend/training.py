from sklearn.model_selection import cross_val_predict,RepeatedStratifiedKFold
from sklearn.preprocessing import PowerTransformer,OneHotEncoder
from sklearn.impute import SimpleImputer
from sklearn.compose import ColumnTransformer
from imblearn.pipeline import Pipeline
from imblearn.over_sampling import SMOTE
import pandas as pd
import numpy as np
from joblib import dump 
import matplotlib.pyplot as plt
from sklearn.model_selection import cross_val_score
from sklearn.linear_model import LogisticRegression

def load_data():
    df=pd.read_csv(r'D:\ml_project_kanak\backend\healthcare-dataset-stroke-data.csv')
    df=df.drop('id',axis=1)
    categorical=['hypertension','heart_disease','ever_married','work_type','Residence_type','smoking_status']
    numerical=['avg_glucose_level','bmi','age']
    y=df['stroke']
    X=df.drop('stroke',axis=1)
    return X,y,categorical,numerical

def evaluate_model(X,y,model):
    cv=RepeatedStratifiedKFold(n_splits=10,n_repeats=3,random_state=42)
    scores=cross_val_score(model,X,y,scoring='roc_auc',cv=cv,n_jobs=-1)
    return scores

X,y,categorical,numerical=load_data()
print(X.shape,y.shape)

model=LogisticRegression()
transformer=ColumnTransformer(transformers=[
    ('imp',SimpleImputer(strategy='median'),numerical),
    ('o',OneHotEncoder(handle_unknown='ignore'),categorical)
])

pipeline=Pipeline(steps=[
    ('t',transformer),
    ('p',PowerTransformer(method='yeo-johnson',standardize=True)),
    ('over',SMOTE()),
    ('m',model)
])

scores = evaluate_model(X, y, pipeline)
#print('Logistics  %.3f (%.3f)' %(np.mean(scores), np.std(scores)))

plt.boxplot([scores],tick_labels=['logistics'],showmeans=True)
plt.show()

pipeline.fit(X,y)

dump(pipeline,'stroke_prediction_model.joblib')

