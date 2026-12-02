from flask import Flask
from flask_cors import CORS

from routes.articles import articles_bp
from routes.topics import topics_bp


def create_app():

    app = Flask(__name__)

    CORS(
        app,
        origins="*"
    )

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

        return {
            "status": "ok"
        }

    @app.route("/")
    def home():

        return {
            "project":
                "Wikipedia Scrollytelling",
            "status":
                "running"
        }

    return app


app = create_app()


if __name__ == "__main__":

    app.run(
        host="0.0.0.0",
        port=5000,
        debug=True
    )

# from flask import Flask, send_from_directory
# import os

# dist_path = os.path.join(
#     os.path.dirname(__file__),
#     "..",
#     "frontend",
#     "dist"
# )

# app = Flask(
#     __name__,
#     static_folder=dist_path,
#     static_url_path=""
# )


# @app.route("/")
# def serve_root():
#     return send_from_directory(dist_path, "index.html")


# @app.route("/<path:path>")
# def serve_files(path):
#     full_path = os.path.join(dist_path, path)

#     if os.path.exists(full_path):
#         return send_from_directory(dist_path, path)

#     return send_from_directory(dist_path, "index.html")