from flask import Flask , jsonify ,request ,session, g 
# from flask_pymongo import PyMongo
import bcrypt
import pymongo
from flask_cors import CORS ,cross_origin
from flask_jwt_extended import create_access_token  , JWTManager
from routes.user_routes import user_bp


app =Flask(__name__)
CORS(app)
app.config["JWT_SECRET_KEY"] = "super-secret"  # Change this!
jwt = JWTManager(app)



myclient = pymongo.MongoClient("mongodb://localhost:27017/ecom")

mongo = myclient["ecom"]


print(mongo)

app.secret_key="secret key"

@app.before_request
def attach_db():
    request.db=mongo.db

app.register_blueprint(user_bp)


if __name__=='__main__':
    app.run(debug=True)