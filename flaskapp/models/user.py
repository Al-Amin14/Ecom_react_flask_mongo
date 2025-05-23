from flask import jsonify
from bson.objectid import ObjectId

def create_user(db,username,email,password,role_id=None):
    user={
        "username":username,
        "email":email,
        "password":password,
        "role_id":ObjectId(role_id) if role_id  else None
    } 
    result=db.alamin.insert_one(user)
    user["id"]=result.inserted_id
    return user

def  get_user_with_role(db,user_id):
    user=db.users.find_one({"_id":ObjectId(user_id)})
    print(user)
    return user
    # if not user:
    #     return None
    # if user.get("role_id"):
    #     role=db.roles.find_one({"_id":user["role_id"]})
    #     user["role"]=role
    #     if user:
    #         return jsonify({})
    # return user