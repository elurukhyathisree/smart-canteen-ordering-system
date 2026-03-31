from flask import Flask, request, jsonify
from db import get_db
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

# 🔐 Login
@app.route('/login', methods=['POST'])
def login():
    data = request.json
    db = get_db()
    cursor = db.cursor()

    cursor.execute("SELECT * FROM users WHERE student_id=%s AND password=%s",
                   (data['student_id'], data['password']))
    user = cursor.fetchone()

    if user:
        return jsonify({"status": "success"})
    else:
        return jsonify({"status": "fail"})

# 🛒 Place Order
@app.route('/order', methods=['POST'])
def order():
    data = request.json
    db = get_db()
    cursor = db.cursor()

    cursor.execute("INSERT INTO orders (student_id, items, total) VALUES (%s, %s, %s)",
                   (data['student_id'], data['items'], data['total']))
    db.commit()

    return jsonify({"status": "order placed"})

# 📜 Order History
@app.route('/history/<student_id>')
def history(student_id):
    db = get_db()
    cursor = db.cursor()

    cursor.execute("SELECT items, total FROM orders WHERE student_id=%s", (student_id,))
    orders = cursor.fetchall()

    return jsonify(orders)

app.run(debug=True)