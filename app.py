from flask import Flask, render_template, request, jsonify

app = Flask(__name__)

donations = []

@app.route('/')
def home():
    return render_template('index.html')


@app.route('/donate', methods=['POST'])
def donate():
    data = request.get_json()

    donation = {
        "id": len(donations) + 1,
        "name": data.get("name"),
        "food": data.get("food"),
        "quantity": data.get("quantity"),
        "location": data.get("location"),
        "phone": data.get("phone"),
        "expiry": data.get("expiry")
    }

    donations.append(donation)

    return jsonify({
        "message": "Food donation submitted successfully!",
        "donation": donation
    })


@app.route('/donations')
def get_donations():
    return jsonify(donations)


@app.route('/claim/<int:donation_id>', methods=['POST'])
def claim(donation_id):
    for donation in donations:
        if donation["id"] == donation_id:
            donations.remove(donation)
            return jsonify({"message": "Donation claimed successfully!"})

    return jsonify({"message": "Donation not found"}), 404


if __name__ == '__main__':
    app.run(debug=True)