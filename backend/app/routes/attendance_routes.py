from flask import Blueprint, request, jsonify
from app.extensions import db
from app.models.attendance import Attendance
from app.models.employee import Employee
from datetime import datetime

attendance_bp = Blueprint("attendance", __name__)

@attendance_bp.post("/")
def mark_attendance():
    data = request.json

    required = ["employeeId", "date", "status"]
    if not all(field in data for field in required):
        return jsonify({"message": "All fields required"}), 400

    employee = Employee.query.filter_by(employee_id=data["employeeId"]).first()
    if not employee:
        return jsonify({"message": "Employee not found"}), 404

    attendance = Attendance(
        employee_id=employee.id,
        date=datetime.strptime(data["date"], "%Y-%m-%d"),
        status=data["status"]
    )

    try:
        db.session.add(attendance)
        db.session.commit()
    except Exception:
        db.session.rollback()
        return jsonify({"message": "Attendance already marked"}), 409

    return jsonify({"message": "Attendance marked"}), 201

@attendance_bp.get("/employee/<int:id>")
def get_attendance(id):
    records = Attendance.query.filter_by(employee_id=id).all()
    return jsonify([
        {
            "date": r.date.isoformat(),
            "status": r.status
        } for r in records
    ])
