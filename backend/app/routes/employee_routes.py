from flask import Blueprint, request, jsonify
from app.extensions import db
from app.models.employee import Employee
import re

employee_bp = Blueprint("employees", __name__)

EMAIL_REGEX = r"[^@]+@[^@]+\.[^@]+"

@employee_bp.get("/")
def get_employees():
    employees = Employee.query.all()
    return jsonify([
        {
            "id": e.id,
            "employeeId": e.employee_id,
            "name": e.name,
            "email": e.email,
            "department": e.department
        } for e in employees
    ])

@employee_bp.post("/")
def create_employee():
    data = request.json

    required = ["employeeId", "name", "email", "department"]
    if not all(field in data for field in required):
        return jsonify({"message": "All fields are required"}), 400

    if not re.match(EMAIL_REGEX, data["email"]):
        return jsonify({"message": "Invalid email format"}), 400

    if Employee.query.filter(
        (Employee.employee_id == data["employeeId"]) |
        (Employee.email == data["email"])
    ).first():
        return jsonify({"message": "Employee already exists"}), 409

    employee = Employee(
        employee_id=data["employeeId"],
        name=data["name"],
        email=data["email"],
        department=data["department"]
    )

    db.session.add(employee)
    db.session.commit()

    return jsonify({"message": "Employee created"}), 201

@employee_bp.delete("/<int:id>")
def delete_employee(id):
    employee = Employee.query.get(id)
    if not employee:
        return jsonify({"message": "Employee not found"}), 404

    db.session.delete(employee)
    db.session.commit()

    return jsonify({"message": "Employee deleted"})
