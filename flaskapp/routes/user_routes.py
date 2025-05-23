from flask import Blueprint , request , jsonify
from models.user import create_user,get_user_with_role
from models.roles import create_role

user_bp=Blueprint('user_routes',__name__)

@user_bp.route('/create_user',methods=["POST"])
def create_sample_user():
    data=request.json
    # role=create_role(request.db, data.get("role","User"))
    user=create_user(request.db,data["username"], data["email"], data["password"])
    return jsonify({"user_id":str(user["id"])})

@user_bp.route('/user/<user_id>',methods=["GET"])
def get_user(user_id):
    print(user_id)
    user=get_user_with_role(request.db, user_id)
    user["_id"] = str(user["_id"])
    if user.get("role_id"):
       user["role_id"] = str(user["role_id"])
    return jsonify(user)