from flask import Flask, jsonify, render_template

app = Flask(
    __name__,
    template_folder="../frontend",
    static_folder="../frontend",
    static_url_path="/static"
)


@app.route("/")
def home():
    return render_template("index.html")


@app.route("/api/status")
def status():
    return jsonify({
        "message": "Welcome to QyxPath!",
        "status": "Backend connected successfully"
    })


if __name__ == "__main__":
    app.run(debug=True)