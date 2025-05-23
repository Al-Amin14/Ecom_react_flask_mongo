def create_role(db,name):
    role={"name":name}
    result=db.roles.inset_one(role)
    role["id"]=result.inserted_id
    return role