from app.extensions import db

class Attendance(db.Model):
    __tablename__ = "attendance"

    id = db.Column(db.Integer, primary_key=True)
    employee_id = db.Column(
        db.Integer,
        db.ForeignKey("employees.id", ondelete="CASCADE"),
        nullable=False
    )
    date = db.Column(db.Date, nullable=False)
    status = db.Column(db.String(10), nullable=False)

    __table_args__ = (
        db.UniqueConstraint("employee_id", "date", name="unique_attendance"),
    )
