import os
import json
from flask import Flask, request, Response

app = Flask(__name__)

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
DICT_PATH = os.path.join(BASE_DIR, 'dictionary.json')


# Task 1
# http://127.0.0.1:8550/prime_number/31
@app.route('/prime_number/<number>')
def check_prime(number):
    num = int(number)
    is_prime = True

    if num < 2:
        is_prime = False
    else:
        for i in range(2, num):
            if num % i == 0:
                is_prime = False
                break

    result = {
        "Number": num,
        "isPrime": is_prime
    }
    return result


# Task 2 JSON
# http://127.0.0.1:8550/translate/hello
@app.route('/translate/<word>')
def translate_word(word):
    with open(DICT_PATH, 'r', encoding='utf-8') as file:
        dictionary = json.load(file)

    search_word = word.lower()
    found_english = None
    found_finnish = None

    for en_key in dictionary:
        if en_key.lower() == search_word:
            found_english = en_key
            found_finnish = dictionary[en_key]
            break

    if found_finnish is not None:
        result = {
            "English": found_english,
            "Finnish": found_finnish
        }
        return result

    error_body = {
        "error": "Word not found"
    }
    json_response = json.dumps(error_body)
    return Response(response=json_response, status=404, mimetype="application/json")


# http://127.0.0.1:8550/words
@app.route('/words')
def get_all_words():
    with open(DICT_PATH, 'r', encoding='utf-8') as file:
        dictionary = json.load(file)

    words_list = []
    for en_key in dictionary:
        words_list.append(en_key)

    json_response = json.dumps(words_list)
    return Response(response=json_response, status=200, mimetype="application/json")


# Task 3 dictionary.json
# http://127.0.0.1:8550/add?en=book&fi=kirja
@app.route('/add')
def add_word():
    en_word = request.args.get('en')
    fi_word = request.args.get('fi')

    if not en_word or not fi_word:
        error_body = {
            "error": "Missing en or fi parameter"
        }
        json_response = json.dumps(error_body)
        return Response(response=json_response, status=400, mimetype="application/json")

    with open(DICT_PATH, 'r', encoding='utf-8') as file:
        dictionary = json.load(file)

    dictionary[en_word.lower()] = fi_word.lower()

    with open(DICT_PATH, 'w', encoding='utf-8') as file:
        json.dump(dictionary, file, ensure_ascii=False, indent=2)

    result = {
        "message": "Word added successfully",
        "English": en_word.lower(),
        "Finnish": fi_word.lower()
    }
    return result


if __name__ == '__main__':
    app.run(host='127.0.0.1', port=8550, use_reloader=True)
