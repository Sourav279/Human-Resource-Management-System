from flask import Flask
from flask_cors import CORS
from .config import Config
from .extensions import db, migrate
from .routes.employee_routes import employee_bp
from .routes.attendance_routes import attendance_bp
from .errors import register_error_handlers

def create_app():
    app = Flask(__name__)
    app.url_map.strict_slashes = False
    app.config.from_object(Config)

    CORS(app)
    db.init_app(app)
    migrate.init_app(app, db)

    app.register_blueprint(employee_bp, url_prefix="/employees")
    app.register_blueprint(attendance_bp, url_prefix="/attendance")

    register_error_handlers(app)

    return app
