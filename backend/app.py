from flask import Flask, send_from_directory
from flask_cors import CORS

from backend.routes.articles import articles_bp
from backend.routes.topics import topics_bp

import os

dist_path = os.path.abspath(
    os.path.join(
        os.path.dirname(__file__),
        "..",
        "frontend",
        "dist"
    )
)

def create_app():
    app = Flask(
        __name__,
        static_folder=dist_path,
        static_url_path=""
    )

    CORS(app, origins="*")

    app.register_blueprint(
        articles_bp,
        url_prefix="/api"
    )

    app.register_blueprint(
        topics_bp,
        url_prefix="/api"
    )

    @app.route("/health")
    def health():
        return {"status": "ok"}

    @app.route("/", defaults={"path": ""})
    @app.route("/<path:path>")
    def serve(path):
        if path and os.path.exists(os.path.join(dist_path, path)):
            return send_from_directory(dist_path, path)

        return send_from_directory(dist_path, "index.html")

    return app

app = create_app()